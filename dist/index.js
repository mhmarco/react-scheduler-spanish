var Jo = Object.defineProperty;
var qo = (e, r, t) => r in e ? Jo(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var fr = (e, r, t) => (qo(e, typeof r != "symbol" ? r + "" : r, t), t);
import { jsx as h, jsxs as F, Fragment as Ie } from "react/jsx-runtime";
import * as re from "react";
import bt, { useRef as ue, useContext as lt, useMemo as ke, useLayoutEffect as pn, useDebugValue as hr, createElement as Qo, createContext as Qn, useState as he, useCallback as ae, useEffect as ge, forwardRef as er, useImperativeHandle as po } from "react";
import { createPortal as es } from "react-dom";
var Le = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Gt = {}, ts = {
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
var pr;
function ns() {
  if (pr)
    return Se;
  pr = 1;
  var e = Symbol.for("react.element"), r = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), i = Symbol.for("react.context"), c = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), a = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), C = Symbol.for("react.offscreen"), b;
  b = Symbol.for("react.module.reference");
  function x(m) {
    if (typeof m == "object" && m !== null) {
      var P = m.$$typeof;
      switch (P) {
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
                case v:
                case d:
                case s:
                  return m;
                default:
                  return P;
              }
          }
        case r:
          return P;
      }
    }
  }
  return Se.ContextConsumer = i, Se.ContextProvider = s, Se.Element = e, Se.ForwardRef = l, Se.Fragment = t, Se.Lazy = v, Se.Memo = d, Se.Portal = r, Se.Profiler = o, Se.StrictMode = n, Se.Suspense = a, Se.SuspenseList = u, Se.isAsyncMode = function() {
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
    return x(m) === v;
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
    return typeof m == "string" || typeof m == "function" || m === t || m === o || m === n || m === a || m === u || m === C || typeof m == "object" && m !== null && (m.$$typeof === v || m.$$typeof === d || m.$$typeof === s || m.$$typeof === i || m.$$typeof === l || m.$$typeof === b || m.getModuleId !== void 0);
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
var mr;
function rs() {
  return mr || (mr = 1, process.env.NODE_ENV !== "production" && function() {
    var e = Symbol.for("react.element"), r = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), i = Symbol.for("react.context"), c = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), a = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), C = Symbol.for("react.offscreen"), b = !1, x = !1, m = !1, P = !1, X = !1, L;
    L = Symbol.for("react.module.reference");
    function j(E) {
      return !!(typeof E == "string" || typeof E == "function" || E === t || E === o || X || E === n || E === a || E === u || P || E === C || b || x || m || typeof E == "object" && E !== null && (E.$$typeof === v || E.$$typeof === d || E.$$typeof === s || E.$$typeof === i || E.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      E.$$typeof === L || E.getModuleId !== void 0));
    }
    function p(E) {
      if (typeof E == "object" && E !== null) {
        var J = E.$$typeof;
        switch (J) {
          case e:
            var te = E.type;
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
                  case v:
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
    var y = i, f = s, _ = e, $ = l, S = t, B = v, W = d, O = r, A = o, T = n, V = a, R = u, k = !1, I = !1;
    function q(E) {
      return k || (k = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function oe(E) {
      return I || (I = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function z(E) {
      return p(E) === i;
    }
    function N(E) {
      return p(E) === s;
    }
    function Y(E) {
      return typeof E == "object" && E !== null && E.$$typeof === e;
    }
    function ne(E) {
      return p(E) === l;
    }
    function M(E) {
      return p(E) === t;
    }
    function G(E) {
      return p(E) === v;
    }
    function D(E) {
      return p(E) === d;
    }
    function ee(E) {
      return p(E) === r;
    }
    function Z(E) {
      return p(E) === o;
    }
    function H(E) {
      return p(E) === n;
    }
    function g(E) {
      return p(E) === a;
    }
    function U(E) {
      return p(E) === u;
    }
    Ce.ContextConsumer = y, Ce.ContextProvider = f, Ce.Element = _, Ce.ForwardRef = $, Ce.Fragment = S, Ce.Lazy = B, Ce.Memo = W, Ce.Portal = O, Ce.Profiler = A, Ce.StrictMode = T, Ce.Suspense = V, Ce.SuspenseList = R, Ce.isAsyncMode = q, Ce.isConcurrentMode = oe, Ce.isContextConsumer = z, Ce.isContextProvider = N, Ce.isElement = Y, Ce.isForwardRef = ne, Ce.isFragment = M, Ce.isLazy = G, Ce.isMemo = D, Ce.isPortal = ee, Ce.isProfiler = Z, Ce.isStrictMode = H, Ce.isSuspense = g, Ce.isSuspenseList = U, Ce.isValidElementType = j, Ce.typeOf = p;
  }()), Ce;
}
(function(e) {
  process.env.NODE_ENV === "production" ? e.exports = ns() : e.exports = rs();
})(ts);
function os(e) {
  function r(z, N, Y, ne, M) {
    for (var G = 0, D = 0, ee = 0, Z = 0, H, g, U = 0, E = 0, J, te = J = H = 0, K = 0, ce = 0, me = 0, le = 0, ve = Y.length, De = ve - 1, be, se = "", pe = "", Ne = "", Ue = "", Fe; K < ve; ) {
      if (g = Y.charCodeAt(K), K === De && D + Z + ee + G !== 0 && (D !== 0 && (g = D === 47 ? 10 : 47), Z = ee = G = 0, ve++, De++), D + Z + ee + G === 0) {
        if (K === De && (0 < ce && (se = se.replace(v, "")), 0 < se.trim().length)) {
          switch (g) {
            case 32:
            case 9:
            case 59:
            case 13:
            case 10:
              break;
            default:
              se += Y.charAt(K);
          }
          g = 59;
        }
        switch (g) {
          case 123:
            for (se = se.trim(), H = se.charCodeAt(0), J = 1, le = ++K; K < ve; ) {
              switch (g = Y.charCodeAt(K)) {
                case 123:
                  J++;
                  break;
                case 125:
                  J--;
                  break;
                case 47:
                  switch (g = Y.charCodeAt(K + 1)) {
                    case 42:
                    case 47:
                      e: {
                        for (te = K + 1; te < De; ++te)
                          switch (Y.charCodeAt(te)) {
                            case 47:
                              if (g === 42 && Y.charCodeAt(te - 1) === 42 && K + 2 !== te) {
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
                  for (; K++ < De && Y.charCodeAt(K) !== g; )
                    ;
              }
              if (J === 0)
                break;
              K++;
            }
            switch (J = Y.substring(le, K), H === 0 && (H = (se = se.replace(d, "").trim()).charCodeAt(0)), H) {
              case 64:
                switch (0 < ce && (se = se.replace(v, "")), g = se.charCodeAt(1), g) {
                  case 100:
                  case 109:
                  case 115:
                  case 45:
                    ce = N;
                    break;
                  default:
                    ce = V;
                }
                if (J = r(N, ce, J, g, M + 1), le = J.length, 0 < k && (ce = t(V, se, me), Fe = c(3, J, ce, N, O, W, le, g, M, ne), se = ce.join(""), Fe !== void 0 && (le = (J = Fe.trim()).length) === 0 && (g = 0, J = "")), 0 < le)
                  switch (g) {
                    case 115:
                      se = se.replace(y, i);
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
                J = r(N, t(N, se, me), J, ne, M + 1);
            }
            Ne += J, J = me = ce = te = H = 0, se = "", g = Y.charCodeAt(++K);
            break;
          case 125:
          case 59:
            if (se = (0 < ce ? se.replace(v, "") : se).trim(), 1 < (le = se.length))
              switch (te === 0 && (H = se.charCodeAt(0), H === 45 || 96 < H && 123 > H) && (le = (se = se.replace(" ", ":")).length), 0 < k && (Fe = c(1, se, N, z, O, W, pe.length, ne, M, ne)) !== void 0 && (le = (se = Fe.trim()).length) === 0 && (se = "\0\0"), H = se.charCodeAt(0), g = se.charCodeAt(1), H) {
                case 0:
                  break;
                case 64:
                  if (g === 105 || g === 99) {
                    Ue += se + Y.charAt(K);
                    break;
                  }
                default:
                  se.charCodeAt(le - 1) !== 58 && (pe += o(se, H, g, se.charCodeAt(2)));
              }
            me = ce = te = H = 0, se = "", g = Y.charCodeAt(++K);
        }
      }
      switch (g) {
        case 13:
        case 10:
          D === 47 ? D = 0 : 1 + H === 0 && ne !== 107 && 0 < se.length && (ce = 1, se += "\0"), 0 < k * q && c(0, se, N, z, O, W, pe.length, ne, M, ne), W = 1, O++;
          break;
        case 59:
        case 125:
          if (D + Z + ee + G === 0) {
            W++;
            break;
          }
        default:
          switch (W++, be = Y.charAt(K), g) {
            case 9:
            case 32:
              if (Z + G + D === 0)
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
              Z + D + G === 0 && (ce = me = 1, be = "\f" + be);
              break;
            case 108:
              if (Z + D + G + A === 0 && 0 < te)
                switch (K - te) {
                  case 2:
                    U === 112 && Y.charCodeAt(K - 3) === 58 && (A = U);
                  case 8:
                    E === 111 && (A = E);
                }
              break;
            case 58:
              Z + D + G === 0 && (te = K);
              break;
            case 44:
              D + ee + Z + G === 0 && (ce = 1, be += "\r");
              break;
            case 34:
            case 39:
              D === 0 && (Z = Z === g ? 0 : Z === 0 ? g : Z);
              break;
            case 91:
              Z + D + ee === 0 && G++;
              break;
            case 93:
              Z + D + ee === 0 && G--;
              break;
            case 41:
              Z + D + G === 0 && ee--;
              break;
            case 40:
              if (Z + D + G === 0) {
                if (H === 0)
                  switch (2 * U + 3 * E) {
                    case 533:
                      break;
                    default:
                      H = 1;
                  }
                ee++;
              }
              break;
            case 64:
              D + ee + Z + G + te + J === 0 && (J = 1);
              break;
            case 42:
            case 47:
              if (!(0 < Z + G + ee))
                switch (D) {
                  case 0:
                    switch (2 * g + 3 * Y.charCodeAt(K + 1)) {
                      case 235:
                        D = 47;
                        break;
                      case 220:
                        le = K, D = 42;
                    }
                    break;
                  case 42:
                    g === 47 && U === 42 && le + 2 !== K && (Y.charCodeAt(le + 2) === 33 && (pe += Y.substring(le, K + 1)), be = "", D = 0);
                }
          }
          D === 0 && (se += be);
      }
      E = U, U = g, K++;
    }
    if (le = pe.length, 0 < le) {
      if (ce = N, 0 < k && (Fe = c(2, pe, ce, z, O, W, le, ne, M, ne), Fe !== void 0 && (pe = Fe).length === 0))
        return Ue + pe + Ne;
      if (pe = ce.join(",") + "{" + pe + "}", T * A !== 0) {
        switch (T !== 2 || s(pe, 2) || (A = 0), A) {
          case 111:
            pe = pe.replace(j, ":-moz-$1") + pe;
            break;
          case 112:
            pe = pe.replace(L, "::-webkit-input-$1") + pe.replace(L, "::-moz-$1") + pe.replace(L, ":-ms-input-$1") + pe;
        }
        A = 0;
      }
    }
    return Ue + pe + Ne;
  }
  function t(z, N, Y) {
    var ne = N.trim().split(m);
    N = ne;
    var M = ne.length, G = z.length;
    switch (G) {
      case 0:
      case 1:
        var D = 0;
        for (z = G === 0 ? "" : z[0] + " "; D < M; ++D)
          N[D] = n(z, N[D], Y).trim();
        break;
      default:
        var ee = D = 0;
        for (N = []; D < M; ++D)
          for (var Z = 0; Z < G; ++Z)
            N[ee++] = n(z[Z] + " ", ne[D], Y).trim();
    }
    return N;
  }
  function n(z, N, Y) {
    var ne = N.charCodeAt(0);
    switch (33 > ne && (ne = (N = N.trim()).charCodeAt(0)), ne) {
      case 38:
        return N.replace(P, "$1" + z.trim());
      case 58:
        return z.trim() + N.replace(P, "$1" + z.trim());
      default:
        if (0 < 1 * Y && 0 < N.indexOf("\f"))
          return N.replace(P, (z.charCodeAt(0) === 58 ? "" : "$1") + z.trim());
    }
    return z + N;
  }
  function o(z, N, Y, ne) {
    var M = z + ";", G = 2 * N + 3 * Y + 4 * ne;
    if (G === 944) {
      z = M.indexOf(":", 9) + 1;
      var D = M.substring(z, M.length - 1).trim();
      return D = M.substring(0, z).trim() + D + ";", T === 1 || T === 2 && s(D, 1) ? "-webkit-" + D + D : D;
    }
    if (T === 0 || T === 2 && !s(M, 1))
      return M;
    switch (G) {
      case 1015:
        return M.charCodeAt(10) === 97 ? "-webkit-" + M + M : M;
      case 951:
        return M.charCodeAt(3) === 116 ? "-webkit-" + M + M : M;
      case 963:
        return M.charCodeAt(5) === 110 ? "-webkit-" + M + M : M;
      case 1009:
        if (M.charCodeAt(4) !== 100)
          break;
      case 969:
      case 942:
        return "-webkit-" + M + M;
      case 978:
        return "-webkit-" + M + "-moz-" + M + M;
      case 1019:
      case 983:
        return "-webkit-" + M + "-moz-" + M + "-ms-" + M + M;
      case 883:
        if (M.charCodeAt(8) === 45)
          return "-webkit-" + M + M;
        if (0 < M.indexOf("image-set(", 11))
          return M.replace(B, "$1-webkit-$2") + M;
        break;
      case 932:
        if (M.charCodeAt(4) === 45)
          switch (M.charCodeAt(5)) {
            case 103:
              return "-webkit-box-" + M.replace("-grow", "") + "-webkit-" + M + "-ms-" + M.replace("grow", "positive") + M;
            case 115:
              return "-webkit-" + M + "-ms-" + M.replace("shrink", "negative") + M;
            case 98:
              return "-webkit-" + M + "-ms-" + M.replace("basis", "preferred-size") + M;
          }
        return "-webkit-" + M + "-ms-" + M + M;
      case 964:
        return "-webkit-" + M + "-ms-flex-" + M + M;
      case 1023:
        if (M.charCodeAt(8) !== 99)
          break;
        return D = M.substring(M.indexOf(":", 15)).replace("flex-", "").replace("space-between", "justify"), "-webkit-box-pack" + D + "-webkit-" + M + "-ms-flex-pack" + D + M;
      case 1005:
        return b.test(M) ? M.replace(C, ":-webkit-") + M.replace(C, ":-moz-") + M : M;
      case 1e3:
        switch (D = M.substring(13).trim(), N = D.indexOf("-") + 1, D.charCodeAt(0) + D.charCodeAt(N)) {
          case 226:
            D = M.replace(p, "tb");
            break;
          case 232:
            D = M.replace(p, "tb-rl");
            break;
          case 220:
            D = M.replace(p, "lr");
            break;
          default:
            return M;
        }
        return "-webkit-" + M + "-ms-" + D + M;
      case 1017:
        if (M.indexOf("sticky", 9) === -1)
          break;
      case 975:
        switch (N = (M = z).length - 10, D = (M.charCodeAt(N) === 33 ? M.substring(0, N) : M).substring(z.indexOf(":", 7) + 1).trim(), G = D.charCodeAt(0) + (D.charCodeAt(7) | 0)) {
          case 203:
            if (111 > D.charCodeAt(8))
              break;
          case 115:
            M = M.replace(D, "-webkit-" + D) + ";" + M;
            break;
          case 207:
          case 102:
            M = M.replace(D, "-webkit-" + (102 < G ? "inline-" : "") + "box") + ";" + M.replace(D, "-webkit-" + D) + ";" + M.replace(D, "-ms-" + D + "box") + ";" + M;
        }
        return M + ";";
      case 938:
        if (M.charCodeAt(5) === 45)
          switch (M.charCodeAt(6)) {
            case 105:
              return D = M.replace("-items", ""), "-webkit-" + M + "-webkit-box-" + D + "-ms-flex-" + D + M;
            case 115:
              return "-webkit-" + M + "-ms-flex-item-" + M.replace(_, "") + M;
            default:
              return "-webkit-" + M + "-ms-flex-line-pack" + M.replace("align-content", "").replace(_, "") + M;
          }
        break;
      case 973:
      case 989:
        if (M.charCodeAt(3) !== 45 || M.charCodeAt(4) === 122)
          break;
      case 931:
      case 953:
        if (S.test(z) === !0)
          return (D = z.substring(z.indexOf(":") + 1)).charCodeAt(0) === 115 ? o(z.replace("stretch", "fill-available"), N, Y, ne).replace(":fill-available", ":stretch") : M.replace(D, "-webkit-" + D) + M.replace(D, "-moz-" + D.replace("fill-", "")) + M;
        break;
      case 962:
        if (M = "-webkit-" + M + (M.charCodeAt(5) === 102 ? "-ms-" + M : "") + M, Y + ne === 211 && M.charCodeAt(13) === 105 && 0 < M.indexOf("transform", 10))
          return M.substring(0, M.indexOf(";", 27) + 1).replace(x, "$1-webkit-$2") + M;
    }
    return M;
  }
  function s(z, N) {
    var Y = z.indexOf(N === 1 ? ":" : "{"), ne = z.substring(0, N !== 3 ? Y : 10);
    return Y = z.substring(Y + 1, z.length - 1), I(N !== 2 ? ne : ne.replace($, "$1"), Y, N);
  }
  function i(z, N) {
    var Y = o(N, N.charCodeAt(0), N.charCodeAt(1), N.charCodeAt(2));
    return Y !== N + ";" ? Y.replace(f, " or ($1)").substring(4) : "(" + N + ")";
  }
  function c(z, N, Y, ne, M, G, D, ee, Z, H) {
    for (var g = 0, U = N, E; g < k; ++g)
      switch (E = R[g].call(u, z, U, Y, ne, M, G, D, ee, Z, H)) {
        case void 0:
        case !1:
        case !0:
        case null:
          break;
        default:
          U = E;
      }
    if (U !== N)
      return U;
  }
  function l(z) {
    switch (z) {
      case void 0:
      case null:
        k = R.length = 0;
        break;
      default:
        if (typeof z == "function")
          R[k++] = z;
        else if (typeof z == "object")
          for (var N = 0, Y = z.length; N < Y; ++N)
            l(z[N]);
        else
          q = !!z | 0;
    }
    return l;
  }
  function a(z) {
    return z = z.prefix, z !== void 0 && (I = null, z ? typeof z != "function" ? T = 1 : (T = 2, I = z) : T = 0), a;
  }
  function u(z, N) {
    var Y = z;
    if (33 > Y.charCodeAt(0) && (Y = Y.trim()), oe = Y, Y = [oe], 0 < k) {
      var ne = c(-1, N, Y, Y, O, W, 0, 0, 0, 0);
      ne !== void 0 && typeof ne == "string" && (N = ne);
    }
    var M = r(V, Y, N, 0, 0);
    return 0 < k && (ne = c(-2, M, Y, Y, O, W, M.length, 0, 0, 0), ne !== void 0 && (M = ne)), oe = "", A = 0, W = O = 1, M;
  }
  var d = /^\0+/g, v = /[\0\r\f]/g, C = /: */g, b = /zoo|gra/, x = /([,: ])(transform)/g, m = /,\r+?/g, P = /([\t\r\n ])*\f?&/g, X = /@(k\w+)\s*(\S*)\s*/, L = /::(place)/g, j = /:(read-only)/g, p = /[svh]\w+-[tblr]{2}/, y = /\(\s*(.*)\s*\)/g, f = /([\s\S]*?);/g, _ = /-self|flex-/g, $ = /[^]*?(:[rp][el]a[\w-]+)[^]*/, S = /stretch|:\s*\w+\-(?:conte|avail)/, B = /([^-])(image-set\()/, W = 1, O = 1, A = 0, T = 1, V = [], R = [], k = 0, I = null, q = 0, oe = "";
  return u.use = l, u.set = a, e !== void 0 && a(e), u;
}
var ss = {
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
function is(e) {
  var r = /* @__PURE__ */ Object.create(null);
  return function(t) {
    return r[t] === void 0 && (r[t] = e(t)), r[t];
  };
}
var as = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, gr = /* @__PURE__ */ is(
  function(e) {
    return as.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), En = {}, cs = {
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
var yr;
function ls() {
  if (yr)
    return $e;
  yr = 1;
  var e = typeof Symbol == "function" && Symbol.for, r = e ? Symbol.for("react.element") : 60103, t = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, s = e ? Symbol.for("react.profiler") : 60114, i = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, l = e ? Symbol.for("react.async_mode") : 60111, a = e ? Symbol.for("react.concurrent_mode") : 60111, u = e ? Symbol.for("react.forward_ref") : 60112, d = e ? Symbol.for("react.suspense") : 60113, v = e ? Symbol.for("react.suspense_list") : 60120, C = e ? Symbol.for("react.memo") : 60115, b = e ? Symbol.for("react.lazy") : 60116, x = e ? Symbol.for("react.block") : 60121, m = e ? Symbol.for("react.fundamental") : 60117, P = e ? Symbol.for("react.responder") : 60118, X = e ? Symbol.for("react.scope") : 60119;
  function L(p) {
    if (typeof p == "object" && p !== null) {
      var y = p.$$typeof;
      switch (y) {
        case r:
          switch (p = p.type, p) {
            case l:
            case a:
            case n:
            case s:
            case o:
            case d:
              return p;
            default:
              switch (p = p && p.$$typeof, p) {
                case c:
                case u:
                case b:
                case C:
                case i:
                  return p;
                default:
                  return y;
              }
          }
        case t:
          return y;
      }
    }
  }
  function j(p) {
    return L(p) === a;
  }
  return $e.AsyncMode = l, $e.ConcurrentMode = a, $e.ContextConsumer = c, $e.ContextProvider = i, $e.Element = r, $e.ForwardRef = u, $e.Fragment = n, $e.Lazy = b, $e.Memo = C, $e.Portal = t, $e.Profiler = s, $e.StrictMode = o, $e.Suspense = d, $e.isAsyncMode = function(p) {
    return j(p) || L(p) === l;
  }, $e.isConcurrentMode = j, $e.isContextConsumer = function(p) {
    return L(p) === c;
  }, $e.isContextProvider = function(p) {
    return L(p) === i;
  }, $e.isElement = function(p) {
    return typeof p == "object" && p !== null && p.$$typeof === r;
  }, $e.isForwardRef = function(p) {
    return L(p) === u;
  }, $e.isFragment = function(p) {
    return L(p) === n;
  }, $e.isLazy = function(p) {
    return L(p) === b;
  }, $e.isMemo = function(p) {
    return L(p) === C;
  }, $e.isPortal = function(p) {
    return L(p) === t;
  }, $e.isProfiler = function(p) {
    return L(p) === s;
  }, $e.isStrictMode = function(p) {
    return L(p) === o;
  }, $e.isSuspense = function(p) {
    return L(p) === d;
  }, $e.isValidElementType = function(p) {
    return typeof p == "string" || typeof p == "function" || p === n || p === a || p === s || p === o || p === d || p === v || typeof p == "object" && p !== null && (p.$$typeof === b || p.$$typeof === C || p.$$typeof === i || p.$$typeof === c || p.$$typeof === u || p.$$typeof === m || p.$$typeof === P || p.$$typeof === X || p.$$typeof === x);
  }, $e.typeOf = L, $e;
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
var vr;
function ds() {
  return vr || (vr = 1, process.env.NODE_ENV !== "production" && function() {
    var e = typeof Symbol == "function" && Symbol.for, r = e ? Symbol.for("react.element") : 60103, t = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, s = e ? Symbol.for("react.profiler") : 60114, i = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, l = e ? Symbol.for("react.async_mode") : 60111, a = e ? Symbol.for("react.concurrent_mode") : 60111, u = e ? Symbol.for("react.forward_ref") : 60112, d = e ? Symbol.for("react.suspense") : 60113, v = e ? Symbol.for("react.suspense_list") : 60120, C = e ? Symbol.for("react.memo") : 60115, b = e ? Symbol.for("react.lazy") : 60116, x = e ? Symbol.for("react.block") : 60121, m = e ? Symbol.for("react.fundamental") : 60117, P = e ? Symbol.for("react.responder") : 60118, X = e ? Symbol.for("react.scope") : 60119;
    function L(g) {
      return typeof g == "string" || typeof g == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      g === n || g === a || g === s || g === o || g === d || g === v || typeof g == "object" && g !== null && (g.$$typeof === b || g.$$typeof === C || g.$$typeof === i || g.$$typeof === c || g.$$typeof === u || g.$$typeof === m || g.$$typeof === P || g.$$typeof === X || g.$$typeof === x);
    }
    function j(g) {
      if (typeof g == "object" && g !== null) {
        var U = g.$$typeof;
        switch (U) {
          case r:
            var E = g.type;
            switch (E) {
              case l:
              case a:
              case n:
              case s:
              case o:
              case d:
                return E;
              default:
                var J = E && E.$$typeof;
                switch (J) {
                  case c:
                  case u:
                  case b:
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
    var p = l, y = a, f = c, _ = i, $ = r, S = u, B = n, W = b, O = C, A = t, T = s, V = o, R = d, k = !1;
    function I(g) {
      return k || (k = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), q(g) || j(g) === l;
    }
    function q(g) {
      return j(g) === a;
    }
    function oe(g) {
      return j(g) === c;
    }
    function z(g) {
      return j(g) === i;
    }
    function N(g) {
      return typeof g == "object" && g !== null && g.$$typeof === r;
    }
    function Y(g) {
      return j(g) === u;
    }
    function ne(g) {
      return j(g) === n;
    }
    function M(g) {
      return j(g) === b;
    }
    function G(g) {
      return j(g) === C;
    }
    function D(g) {
      return j(g) === t;
    }
    function ee(g) {
      return j(g) === s;
    }
    function Z(g) {
      return j(g) === o;
    }
    function H(g) {
      return j(g) === d;
    }
    Me.AsyncMode = p, Me.ConcurrentMode = y, Me.ContextConsumer = f, Me.ContextProvider = _, Me.Element = $, Me.ForwardRef = S, Me.Fragment = B, Me.Lazy = W, Me.Memo = O, Me.Portal = A, Me.Profiler = T, Me.StrictMode = V, Me.Suspense = R, Me.isAsyncMode = I, Me.isConcurrentMode = q, Me.isContextConsumer = oe, Me.isContextProvider = z, Me.isElement = N, Me.isForwardRef = Y, Me.isFragment = ne, Me.isLazy = M, Me.isMemo = G, Me.isPortal = D, Me.isProfiler = ee, Me.isStrictMode = Z, Me.isSuspense = H, Me.isValidElementType = L, Me.typeOf = j;
  }()), Me;
}
(function(e) {
  process.env.NODE_ENV === "production" ? e.exports = ls() : e.exports = ds();
})(cs);
var tr = En, us = {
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
}, fs = {
  name: !0,
  length: !0,
  prototype: !0,
  caller: !0,
  callee: !0,
  arguments: !0,
  arity: !0
}, hs = {
  $$typeof: !0,
  render: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0
}, mo = {
  $$typeof: !0,
  compare: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0,
  type: !0
}, nr = {};
nr[tr.ForwardRef] = hs;
nr[tr.Memo] = mo;
function xr(e) {
  return tr.isMemo(e) ? mo : nr[e.$$typeof] || us;
}
var ps = Object.defineProperty, ms = Object.getOwnPropertyNames, br = Object.getOwnPropertySymbols, gs = Object.getOwnPropertyDescriptor, ys = Object.getPrototypeOf, wr = Object.prototype;
function go(e, r, t) {
  if (typeof r != "string") {
    if (wr) {
      var n = ys(r);
      n && n !== wr && go(e, n, t);
    }
    var o = ms(r);
    br && (o = o.concat(br(r)));
    for (var s = xr(e), i = xr(r), c = 0; c < o.length; ++c) {
      var l = o[c];
      if (!fs[l] && !(t && t[l]) && !(i && i[l]) && !(s && s[l])) {
        var a = gs(r, l);
        try {
          ps(e, l, a);
        } catch {
        }
      }
    }
  }
  return e;
}
var vs = go;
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
var Sr = function(e, r) {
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
var Lt = typeof process < "u" && process.env !== void 0 && (process.env.REACT_APP_SC_ATTR || process.env.SC_ATTR) || "data-styled", or = typeof window < "u" && "HTMLElement" in window, xs = Boolean(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : typeof process < "u" && process.env !== void 0 && (process.env.REACT_APP_SC_DISABLE_SPEEDY !== void 0 && process.env.REACT_APP_SC_DISABLE_SPEEDY !== "" ? process.env.REACT_APP_SC_DISABLE_SPEEDY !== "false" && process.env.REACT_APP_SC_DISABLE_SPEEDY : process.env.SC_DISABLE_SPEEDY !== void 0 && process.env.SC_DISABLE_SPEEDY !== "" ? process.env.SC_DISABLE_SPEEDY !== "false" && process.env.SC_DISABLE_SPEEDY : process.env.NODE_ENV !== "production")), bs = {}, ws = process.env.NODE_ENV !== "production" ? { 1: `Cannot create styled-component for component: %s.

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
function Ss() {
  for (var e = arguments.length <= 0 ? void 0 : arguments[0], r = [], t = 1, n = arguments.length; t < n; t += 1)
    r.push(t < 0 || arguments.length <= t ? void 0 : arguments[t]);
  return r.forEach(function(o) {
    e = e.replace(/%[a-z]/, o);
  }), e;
}
function at(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  throw process.env.NODE_ENV === "production" ? new Error("An error occurred. See https://git.io/JUIaE#" + e + " for more information." + (t.length > 0 ? " Args: " + t.join(", ") : "")) : new Error(Ss.apply(void 0, [ws[e]].concat(t)).trim());
}
var Cs = function() {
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
}, $s = function(e) {
  return ln.get(e);
}, Ms = function(e, r) {
  r >= Vt && (Vt = r + 1), on.set(e, r), ln.set(r, e);
}, ks = "style[" + Lt + '][data-styled-version="5.3.8"]', Ds = new RegExp("^" + Lt + '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'), Es = function(e, r, t) {
  for (var n, o = t.split(","), s = 0, i = o.length; s < i; s++)
    (n = o[s]) && e.registerName(r, n);
}, _s = function(e, r) {
  for (var t = (r.textContent || "").split(`/*!sc*/
`), n = [], o = 0, s = t.length; o < s; o++) {
    var i = t[o].trim();
    if (i) {
      var c = i.match(Ds);
      if (c) {
        var l = 0 | parseInt(c[1], 10), a = c[2];
        l !== 0 && (Ms(a, l), Es(e, a, c[3]), e.getTag().insertRules(l, n)), n.length = 0;
      } else
        n.push(i);
    }
  }
}, Ts = function() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : null;
}, yo = function(e) {
  var r = document.head, t = e || r, n = document.createElement("style"), o = function(c) {
    for (var l = c.childNodes, a = l.length; a >= 0; a--) {
      var u = l[a];
      if (u && u.nodeType === 1 && u.hasAttribute(Lt))
        return u;
    }
  }(t), s = o !== void 0 ? o.nextSibling : null;
  n.setAttribute(Lt, "active"), n.setAttribute("data-styled-version", "5.3.8");
  var i = Ts();
  return i && n.setAttribute("nonce", i), t.insertBefore(n, s), n;
}, Ps = function() {
  function e(t) {
    var n = this.element = yo(t);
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
}(), As = function() {
  function e(t) {
    var n = this.element = yo(t);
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
}(), Os = function() {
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
}(), Cr = or, Is = { isServer: !or, useCSSOMInjection: !xs }, dn = function() {
  function e(t, n, o) {
    t === void 0 && (t = ht), n === void 0 && (n = {}), this.options = qe({}, Is, {}, t), this.gs = n, this.names = new Map(o), this.server = !!t.isServer, !this.server && or && Cr && (Cr = !1, function(s) {
      for (var i = document.querySelectorAll(ks), c = 0, l = i.length; c < l; c++) {
        var a = i[c];
        a && a.getAttribute(Lt) !== "active" && (_s(s, a), a.parentNode && a.parentNode.removeChild(a));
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
    return this.tag || (this.tag = (o = (n = this.options).isServer, s = n.useCSSOMInjection, i = n.target, t = o ? new Os(i) : s ? new Ps(i) : new As(i), new Cs(t)));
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
        var c = $s(i);
        if (c !== void 0) {
          var l = t.names.get(c), a = n.getGroup(i);
          if (l && a && l.size) {
            var u = Lt + ".g" + i + '[id="' + c + '"]', d = "";
            l !== void 0 && l.forEach(function(v) {
              v.length > 0 && (d += v + ",");
            }), s += "" + a + u + '{content:"' + d + `"}/*!sc*/
`;
          }
        }
      }
      return s;
    }(this);
  }, e;
}(), Ys = /(a)(d)/gi, $r = function(e) {
  return String.fromCharCode(e + (e > 25 ? 39 : 97));
};
function Pn(e) {
  var r, t = "";
  for (r = Math.abs(e); r > 52; r = r / 52 | 0)
    t = $r(r % 52) + t;
  return ($r(r % 52) + t).replace(Ys, "$1-$2");
}
var yt = function(e, r) {
  for (var t = r.length; t; )
    e = 33 * e ^ r.charCodeAt(--t);
  return e;
}, vo = function(e) {
  return yt(5381, e);
};
function xo(e) {
  for (var r = 0; r < e.length; r += 1) {
    var t = e[r];
    if (Yt(t) && !rr(t))
      return !1;
  }
  return !0;
}
var Ls = vo("5.3.8"), Rs = function() {
  function e(r, t, n) {
    this.rules = r, this.staticRulesId = "", this.isStatic = process.env.NODE_ENV === "production" && (n === void 0 || n.isStatic) && xo(r), this.componentId = t, this.baseHash = yt(Ls, t), this.baseStyle = n, dn.registerId(t);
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
      for (var a = this.rules.length, u = yt(this.baseHash, n.hash), d = "", v = 0; v < a; v++) {
        var C = this.rules[v];
        if (typeof C == "string")
          d += C, process.env.NODE_ENV !== "production" && (u = yt(u, C + v));
        else if (C) {
          var b = wt(C, r, t, n), x = Array.isArray(b) ? b.join("") : b;
          u = yt(u, x + v), d += x;
        }
      }
      if (d) {
        var m = Pn(u >>> 0);
        if (!t.hasNameForId(o, m)) {
          var P = n(d, "." + m, void 0, o);
          t.insertRules(o, m, P);
        }
        s.push(m);
      }
    }
    return s.join(" ");
  }, e;
}(), Ns = /^\s*\/\/.*$/gm, Fs = [":", "[", ".", "#"];
function zs(e) {
  var r, t, n, o, s = e === void 0 ? ht : e, i = s.options, c = i === void 0 ? ht : i, l = s.plugins, a = l === void 0 ? cn : l, u = new os(c), d = [], v = function(x) {
    function m(P) {
      if (P)
        try {
          x(P + "}");
        } catch {
        }
    }
    return function(P, X, L, j, p, y, f, _, $, S) {
      switch (P) {
        case 1:
          if ($ === 0 && X.charCodeAt(0) === 64)
            return x(X + ";"), "";
          break;
        case 2:
          if (_ === 0)
            return X + "/*|*/";
          break;
        case 3:
          switch (_) {
            case 102:
            case 112:
              return x(L[0] + X), "";
            default:
              return X + (S === 0 ? "/*|*/" : "");
          }
        case -2:
          X.split("/*|*/}").forEach(m);
      }
    };
  }(function(x) {
    d.push(x);
  }), C = function(x, m, P) {
    return m === 0 && Fs.indexOf(P[t.length]) !== -1 || P.match(o) ? x : "." + r;
  };
  function b(x, m, P, X) {
    X === void 0 && (X = "&");
    var L = x.replace(Ns, ""), j = m && P ? P + " " + m + " { " + L + " }" : L;
    return r = X, t = m, n = new RegExp("\\" + t + "\\b", "g"), o = new RegExp("(\\" + t + "\\b){2,}"), u(P || !m ? "" : m, j);
  }
  return u.use([].concat(a, [function(x, m, P) {
    x === 2 && P.length && P[0].lastIndexOf(t) > 0 && (P[0] = P[0].replace(n, C));
  }, v, function(x) {
    if (x === -2) {
      var m = d;
      return d = [], m;
    }
  }])), b.hash = a.length ? a.reduce(function(x, m) {
    return m.name || at(15), yt(x, m.name);
  }, 5381).toString() : "", b;
}
var bo = bt.createContext();
bo.Consumer;
var wo = bt.createContext(), Hs = (wo.Consumer, new dn()), An = zs();
function So() {
  return lt(bo) || Hs;
}
function Co() {
  return lt(wo) || An;
}
var $o = function() {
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
}(), Bs = /([A-Z])/, Ws = /([A-Z])/g, js = /^ms-/, Zs = function(e) {
  return "-" + e.toLowerCase();
};
function Mr(e) {
  return Bs.test(e) ? e.replace(Ws, Zs).replace(js, "-ms-") : e;
}
var kr = function(e) {
  return e == null || e === !1 || e === "";
};
function wt(e, r, t, n) {
  if (Array.isArray(e)) {
    for (var o, s = [], i = 0, c = e.length; i < c; i += 1)
      (o = wt(e[i], r, t, n)) !== "" && (Array.isArray(o) ? s.push.apply(s, o) : s.push(o));
    return s;
  }
  if (kr(e))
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
  return e instanceof $o ? t ? (e.inject(t, n), e.getName(n)) : e : _n(e) ? function u(d, v) {
    var C, b, x = [];
    for (var m in d)
      d.hasOwnProperty(m) && !kr(d[m]) && (Array.isArray(d[m]) && d[m].isCss || Yt(d[m]) ? x.push(Mr(m) + ":", d[m], ";") : _n(d[m]) ? x.push.apply(x, u(d[m], m)) : x.push(Mr(m) + ": " + (C = m, (b = d[m]) == null || typeof b == "boolean" || b === "" ? "" : typeof b != "number" || b === 0 || C in ss ? String(b).trim() : b + "px") + ";"));
    return v ? [v + " {"].concat(x, ["}"]) : x;
  }(e) : e.toString();
}
var Dr = function(e) {
  return Array.isArray(e) && (e.isCss = !0), e;
};
function Ct(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  return Yt(e) || _n(e) ? Dr(wt(Sr(cn, [e].concat(t)))) : t.length === 0 && e.length === 1 && typeof e[0] == "string" ? e : Dr(wt(Sr(e, t)));
}
var Er = /invalid hook call/i, Qt = /* @__PURE__ */ new Set(), Mo = function(e, r) {
  if (process.env.NODE_ENV !== "production") {
    var t = "The component " + e + (r ? ' with the id of "' + r + '"' : "") + ` has been created dynamically.
You may see this warning because you've called styled inside another component.
To resolve this only create new StyledComponents outside of any render method and function component.`, n = console.error;
    try {
      var o = !0;
      console.error = function(s) {
        if (Er.test(s))
          o = !1, Qt.delete(t);
        else {
          for (var i = arguments.length, c = new Array(i > 1 ? i - 1 : 0), l = 1; l < i; l++)
            c[l - 1] = arguments[l];
          n.apply(void 0, [s].concat(c));
        }
      }, ue(), o && !Qt.has(t) && (console.warn(t), Qt.add(t));
    } catch (s) {
      Er.test(s.message) && Qt.delete(t);
    } finally {
      console.error = n;
    }
  }
}, ko = function(e, r, t) {
  return t === void 0 && (t = ht), e.theme !== t.theme && e.theme || r || t.theme;
}, Vs = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, Gs = /(^-|-$)/g;
function wn(e) {
  return e.replace(Vs, "-").replace(Gs, "");
}
var sr = function(e) {
  return Pn(vo(e) >>> 0);
};
function en(e) {
  return typeof e == "string" && (process.env.NODE_ENV === "production" || e.charAt(0) === e.charAt(0).toLowerCase());
}
var On = function(e) {
  return typeof e == "function" || typeof e == "object" && e !== null && !Array.isArray(e);
}, Us = function(e) {
  return e !== "__proto__" && e !== "constructor" && e !== "prototype";
};
function Xs(e, r, t) {
  var n = e[t];
  On(r) && On(n) ? Do(n, r) : e[t] = r;
}
function Do(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  for (var o = 0, s = t; o < s.length; o++) {
    var i = s[o];
    if (On(i))
      for (var c in i)
        Us(c) && Xs(e, i[c], c);
  }
  return e;
}
var Rt = bt.createContext();
Rt.Consumer;
function Ks(e) {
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
function Eo(e, r, t) {
  var n = rr(e), o = !en(e), s = r.attrs, i = s === void 0 ? cn : s, c = r.componentId, l = c === void 0 ? function(X, L) {
    var j = typeof X != "string" ? "sc" : wn(X);
    Sn[j] = (Sn[j] || 0) + 1;
    var p = j + "-" + sr("5.3.8" + j + Sn[j]);
    return L ? L + "-" + p : p;
  }(r.displayName, r.parentComponentId) : c, a = r.displayName, u = a === void 0 ? function(X) {
    return en(X) ? "styled." + X : "Styled(" + Tn(X) + ")";
  }(e) : a, d = r.displayName && r.componentId ? wn(r.displayName) + "-" + r.componentId : r.componentId || l, v = n && e.attrs ? Array.prototype.concat(e.attrs, i).filter(Boolean) : i, C = r.shouldForwardProp;
  n && e.shouldForwardProp && (C = r.shouldForwardProp ? function(X, L, j) {
    return e.shouldForwardProp(X, L, j) && r.shouldForwardProp(X, L, j);
  } : e.shouldForwardProp);
  var b, x = new Rs(t, d, n ? e.componentStyle : void 0), m = x.isStatic && i.length === 0, P = function(X, L) {
    return function(j, p, y, f) {
      var _ = j.attrs, $ = j.componentStyle, S = j.defaultProps, B = j.foldedComponentIds, W = j.shouldForwardProp, O = j.styledComponentId, A = j.target;
      process.env.NODE_ENV !== "production" && hr(O);
      var T = function(ne, M, G) {
        ne === void 0 && (ne = ht);
        var D = qe({}, M, { theme: ne }), ee = {};
        return G.forEach(function(Z) {
          var H, g, U, E = Z;
          for (H in Yt(E) && (E = E(D)), E)
            D[H] = ee[H] = H === "className" ? (g = ee[H], U = E[H], g && U ? g + " " + U : g || U) : E[H];
        }), [D, ee];
      }(ko(p, lt(Rt), S) || ht, p, _), V = T[0], R = T[1], k = function(ne, M, G, D) {
        var ee = So(), Z = Co(), H = M ? ne.generateAndInjectStyles(ht, ee, Z) : ne.generateAndInjectStyles(G, ee, Z);
        return process.env.NODE_ENV !== "production" && hr(H), process.env.NODE_ENV !== "production" && !M && D && D(H), H;
      }($, f, V, process.env.NODE_ENV !== "production" ? j.warnTooManyClasses : void 0), I = y, q = R.$as || p.$as || R.as || p.as || A, oe = en(q), z = R !== p ? qe({}, p, {}, R) : p, N = {};
      for (var Y in z)
        Y[0] !== "$" && Y !== "as" && (Y === "forwardedAs" ? N.as = z[Y] : (W ? W(Y, gr, q) : !oe || gr(Y)) && (N[Y] = z[Y]));
      return p.style && R.style !== p.style && (N.style = qe({}, p.style, {}, R.style)), N.className = Array.prototype.concat(B, O, k !== O ? k : null, p.className, R.className).filter(Boolean).join(" "), N.ref = I, Qo(q, N);
    }(b, X, L, m);
  };
  return P.displayName = u, (b = bt.forwardRef(P)).attrs = v, b.componentStyle = x, b.displayName = u, b.shouldForwardProp = C, b.foldedComponentIds = n ? Array.prototype.concat(e.foldedComponentIds, e.styledComponentId) : cn, b.styledComponentId = d, b.target = n ? e.target : e, b.withComponent = function(X) {
    var L = r.componentId, j = function(y, f) {
      if (y == null)
        return {};
      var _, $, S = {}, B = Object.keys(y);
      for ($ = 0; $ < B.length; $++)
        _ = B[$], f.indexOf(_) >= 0 || (S[_] = y[_]);
      return S;
    }(r, ["componentId"]), p = L && L + "-" + (en(X) ? X : wn(Tn(X)));
    return Eo(X, qe({}, j, { attrs: v, componentId: p }), t);
  }, Object.defineProperty(b, "defaultProps", { get: function() {
    return this._foldedDefaultProps;
  }, set: function(X) {
    this._foldedDefaultProps = n ? Do({}, e.defaultProps, X) : X;
  } }), process.env.NODE_ENV !== "production" && (Mo(u, d), b.warnTooManyClasses = function(X, L) {
    var j = {}, p = !1;
    return function(y) {
      if (!p && (j[y] = !0, Object.keys(j).length >= 200)) {
        var f = L ? ' with the id of "' + L + '"' : "";
        console.warn("Over 200 classes were generated for component " + X + f + `.
Consider using the attrs method, together with a style object for frequently changed styles.
Example:
  const Component = styled.div.attrs(props => ({
    style: {
      background: props.background,
    },
  }))\`width: 100%;\`

  <Component />`), p = !0, j = {};
      }
    };
  }(u, d)), b.toString = function() {
    return "." + b.styledComponentId;
  }, o && vs(b, e, { attrs: !0, componentStyle: !0, displayName: !0, foldedComponentIds: !0, shouldForwardProp: !0, styledComponentId: !0, target: !0, withComponent: !0 }), b;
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
  }(Eo, e);
};
["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "big", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "marquee", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "text", "textPath", "tspan"].forEach(function(e) {
  In[e] = In(e);
});
var Js = function() {
  function e(t, n) {
    this.rules = t, this.componentId = n, this.isStatic = xo(t), dn.registerId(this.componentId + 1);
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
function qs(e) {
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  var o = Ct.apply(void 0, [e].concat(t)), s = "sc-global-" + sr(JSON.stringify(o)), i = new Js(o, s);
  function c(a) {
    var u = So(), d = Co(), v = lt(Rt), C = ue(u.allocateGSInstance(s)).current;
    return process.env.NODE_ENV !== "production" && bt.Children.count(a.children) && console.warn("The global style component " + s + " was given child JSX. createGlobalStyle does not render children."), process.env.NODE_ENV !== "production" && o.some(function(b) {
      return typeof b == "string" && b.indexOf("@import") !== -1;
    }) && console.warn("Please do not use @import CSS syntax in createGlobalStyle at this time, as the CSSOM APIs we use in production do not handle it well. Instead, we recommend using a library such as react-helmet to inject a typical <link> meta tag to the stylesheet, or simply embedding it manually in your index.html <head> section for a simpler app."), u.server && l(C, a, u, v, d), pn(function() {
      if (!u.server)
        return l(C, a, u, v, d), function() {
          return i.removeStyles(C, u);
        };
    }, [C, a, u, v, d]), null;
  }
  function l(a, u, d, v, C) {
    if (i.isStatic)
      i.renderStyles(a, bs, d, C);
    else {
      var b = qe({}, u, { theme: ko(u, v, c.defaultProps) });
      i.renderStyles(a, b, d, C);
    }
  }
  return process.env.NODE_ENV !== "production" && Mo(s), bt.memo(c);
}
function Ge(e) {
  process.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn("`keyframes` cannot be used on ReactNative, only on the web. To do animation in ReactNative please use Animated.");
  for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
    t[n - 1] = arguments[n];
  var o = Ct.apply(void 0, [e].concat(t)).join(""), s = sr(o);
  return new $o(s, o);
}
var mn = function() {
  return lt(Rt);
};
process.env.NODE_ENV !== "production" && typeof navigator < "u" && navigator.product === "ReactNative" && console.warn(`It looks like you've imported 'styled-components' on React Native.
Perhaps you're looking to import 'styled-components/native'?
Read more about this at https://www.styled-components.com/docs/basics#react-native`), process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && typeof window < "u" && (window["__styled-components-init__"] = window["__styled-components-init__"] || 0, window["__styled-components-init__"] === 1 && console.warn(`It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.

See https://s-c.sh/2BAXzed for more info.`), window["__styled-components-init__"] += 1);
const w = In;
var St = {}, Qs = {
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
    var t = 1e3, n = 6e4, o = 36e5, s = "millisecond", i = "second", c = "minute", l = "hour", a = "day", u = "week", d = "month", v = "quarter", C = "year", b = "date", x = "Invalid Date", m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, P = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, X = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(O) {
      var A = ["th", "st", "nd", "rd"], T = O % 100;
      return "[" + O + (A[(T - 20) % 10] || A[T] || A[0]) + "]";
    } }, L = function(O, A, T) {
      var V = String(O);
      return !V || V.length >= A ? O : "" + Array(A + 1 - V.length).join(T) + O;
    }, j = { s: L, z: function(O) {
      var A = -O.utcOffset(), T = Math.abs(A), V = Math.floor(T / 60), R = T % 60;
      return (A <= 0 ? "+" : "-") + L(V, 2, "0") + ":" + L(R, 2, "0");
    }, m: function O(A, T) {
      if (A.date() < T.date())
        return -O(T, A);
      var V = 12 * (T.year() - A.year()) + (T.month() - A.month()), R = A.clone().add(V, d), k = T - R < 0, I = A.clone().add(V + (k ? -1 : 1), d);
      return +(-(V + (T - R) / (k ? R - I : I - R)) || 0);
    }, a: function(O) {
      return O < 0 ? Math.ceil(O) || 0 : Math.floor(O);
    }, p: function(O) {
      return { M: d, y: C, w: u, d: a, D: b, h: l, m: c, s: i, ms: s, Q: v }[O] || String(O || "").toLowerCase().replace(/s$/, "");
    }, u: function(O) {
      return O === void 0;
    } }, p = "en", y = {};
    y[p] = X;
    var f = function(O) {
      return O instanceof B;
    }, _ = function O(A, T, V) {
      var R;
      if (!A)
        return p;
      if (typeof A == "string") {
        var k = A.toLowerCase();
        y[k] && (R = k), T && (y[k] = T, R = k);
        var I = A.split("-");
        if (!R && I.length > 1)
          return O(I[0]);
      } else {
        var q = A.name;
        y[q] = A, R = q;
      }
      return !V && R && (p = R), R || !V && p;
    }, $ = function(O, A) {
      if (f(O))
        return O.clone();
      var T = typeof A == "object" ? A : {};
      return T.date = O, T.args = arguments, new B(T);
    }, S = j;
    S.l = _, S.i = f, S.w = function(O, A) {
      return $(O, { locale: A.$L, utc: A.$u, x: A.$x, $offset: A.$offset });
    };
    var B = function() {
      function O(T) {
        this.$L = _(T.locale, null, !0), this.parse(T);
      }
      var A = O.prototype;
      return A.parse = function(T) {
        this.$d = function(V) {
          var R = V.date, k = V.utc;
          if (R === null)
            return new Date(NaN);
          if (S.u(R))
            return new Date();
          if (R instanceof Date)
            return new Date(R);
          if (typeof R == "string" && !/Z$/i.test(R)) {
            var I = R.match(m);
            if (I) {
              var q = I[2] - 1 || 0, oe = (I[7] || "0").substring(0, 3);
              return k ? new Date(Date.UTC(I[1], q, I[3] || 1, I[4] || 0, I[5] || 0, I[6] || 0, oe)) : new Date(I[1], q, I[3] || 1, I[4] || 0, I[5] || 0, I[6] || 0, oe);
            }
          }
          return new Date(R);
        }(T), this.$x = T.x || {}, this.init();
      }, A.init = function() {
        var T = this.$d;
        this.$y = T.getFullYear(), this.$M = T.getMonth(), this.$D = T.getDate(), this.$W = T.getDay(), this.$H = T.getHours(), this.$m = T.getMinutes(), this.$s = T.getSeconds(), this.$ms = T.getMilliseconds();
      }, A.$utils = function() {
        return S;
      }, A.isValid = function() {
        return this.$d.toString() !== x;
      }, A.isSame = function(T, V) {
        var R = $(T);
        return this.startOf(V) <= R && R <= this.endOf(V);
      }, A.isAfter = function(T, V) {
        return $(T) < this.startOf(V);
      }, A.isBefore = function(T, V) {
        return this.endOf(V) < $(T);
      }, A.$g = function(T, V, R) {
        return S.u(T) ? this[V] : this.set(R, T);
      }, A.unix = function() {
        return Math.floor(this.valueOf() / 1e3);
      }, A.valueOf = function() {
        return this.$d.getTime();
      }, A.startOf = function(T, V) {
        var R = this, k = !!S.u(V) || V, I = S.p(T), q = function(D, ee) {
          var Z = S.w(R.$u ? Date.UTC(R.$y, ee, D) : new Date(R.$y, ee, D), R);
          return k ? Z : Z.endOf(a);
        }, oe = function(D, ee) {
          return S.w(R.toDate()[D].apply(R.toDate("s"), (k ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(ee)), R);
        }, z = this.$W, N = this.$M, Y = this.$D, ne = "set" + (this.$u ? "UTC" : "");
        switch (I) {
          case C:
            return k ? q(1, 0) : q(31, 11);
          case d:
            return k ? q(1, N) : q(0, N + 1);
          case u:
            var M = this.$locale().weekStart || 0, G = (z < M ? z + 7 : z) - M;
            return q(k ? Y - G : Y + (6 - G), N);
          case a:
          case b:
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
      }, A.endOf = function(T) {
        return this.startOf(T, !1);
      }, A.$set = function(T, V) {
        var R, k = S.p(T), I = "set" + (this.$u ? "UTC" : ""), q = (R = {}, R[a] = I + "Date", R[b] = I + "Date", R[d] = I + "Month", R[C] = I + "FullYear", R[l] = I + "Hours", R[c] = I + "Minutes", R[i] = I + "Seconds", R[s] = I + "Milliseconds", R)[k], oe = k === a ? this.$D + (V - this.$W) : V;
        if (k === d || k === C) {
          var z = this.clone().set(b, 1);
          z.$d[q](oe), z.init(), this.$d = z.set(b, Math.min(this.$D, z.daysInMonth())).$d;
        } else
          q && this.$d[q](oe);
        return this.init(), this;
      }, A.set = function(T, V) {
        return this.clone().$set(T, V);
      }, A.get = function(T) {
        return this[S.p(T)]();
      }, A.add = function(T, V) {
        var R, k = this;
        T = Number(T);
        var I = S.p(V), q = function(N) {
          var Y = $(k);
          return S.w(Y.date(Y.date() + Math.round(N * T)), k);
        };
        if (I === d)
          return this.set(d, this.$M + T);
        if (I === C)
          return this.set(C, this.$y + T);
        if (I === a)
          return q(1);
        if (I === u)
          return q(7);
        var oe = (R = {}, R[c] = n, R[l] = o, R[i] = t, R)[I] || 1, z = this.$d.getTime() + T * oe;
        return S.w(z, this);
      }, A.subtract = function(T, V) {
        return this.add(-1 * T, V);
      }, A.format = function(T) {
        var V = this, R = this.$locale();
        if (!this.isValid())
          return R.invalidDate || x;
        var k = T || "YYYY-MM-DDTHH:mm:ssZ", I = S.z(this), q = this.$H, oe = this.$m, z = this.$M, N = R.weekdays, Y = R.months, ne = function(ee, Z, H, g) {
          return ee && (ee[Z] || ee(V, k)) || H[Z].slice(0, g);
        }, M = function(ee) {
          return S.s(q % 12 || 12, ee, "0");
        }, G = R.meridiem || function(ee, Z, H) {
          var g = ee < 12 ? "AM" : "PM";
          return H ? g.toLowerCase() : g;
        }, D = { YY: String(this.$y).slice(-2), YYYY: this.$y, M: z + 1, MM: S.s(z + 1, 2, "0"), MMM: ne(R.monthsShort, z, Y, 3), MMMM: ne(Y, z), D: this.$D, DD: S.s(this.$D, 2, "0"), d: String(this.$W), dd: ne(R.weekdaysMin, this.$W, N, 2), ddd: ne(R.weekdaysShort, this.$W, N, 3), dddd: N[this.$W], H: String(q), HH: S.s(q, 2, "0"), h: M(1), hh: M(2), a: G(q, oe, !0), A: G(q, oe, !1), m: String(oe), mm: S.s(oe, 2, "0"), s: String(this.$s), ss: S.s(this.$s, 2, "0"), SSS: S.s(this.$ms, 3, "0"), Z: I };
        return k.replace(P, function(ee, Z) {
          return Z || D[ee] || I.replace(":", "");
        });
      }, A.utcOffset = function() {
        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
      }, A.diff = function(T, V, R) {
        var k, I = S.p(V), q = $(T), oe = (q.utcOffset() - this.utcOffset()) * n, z = this - q, N = S.m(this, q);
        return N = (k = {}, k[C] = N / 12, k[d] = N, k[v] = N / 3, k[u] = (z - oe) / 6048e5, k[a] = (z - oe) / 864e5, k[l] = z / o, k[c] = z / n, k[i] = z / t, k)[I] || z, R ? N : S.a(N);
      }, A.daysInMonth = function() {
        return this.endOf(d).$D;
      }, A.$locale = function() {
        return y[this.$L];
      }, A.locale = function(T, V) {
        if (!T)
          return this.$L;
        var R = this.clone(), k = _(T, V, !0);
        return k && (R.$L = k), R;
      }, A.clone = function() {
        return S.w(this.$d, this);
      }, A.toDate = function() {
        return new Date(this.valueOf());
      }, A.toJSON = function() {
        return this.isValid() ? this.toISOString() : null;
      }, A.toISOString = function() {
        return this.$d.toISOString();
      }, A.toString = function() {
        return this.$d.toUTCString();
      }, O;
    }(), W = B.prototype;
    return $.prototype = W, [["$ms", s], ["$s", i], ["$m", c], ["$H", l], ["$W", a], ["$M", d], ["$y", C], ["$D", b]].forEach(function(O) {
      W[O[1]] = function(A) {
        return this.$g(A, O[0], O[1]);
      };
    }), $.extend = function(O, A) {
      return O.$i || (O(A, B, $), O.$i = !0), $;
    }, $.locale = _, $.isDayjs = f, $.unix = function(O) {
      return $(1e3 * O);
    }, $.en = y[p], $.Ls = y, $.p = {}, $;
  });
})(Qs);
const Je = St;
var Yn = {}, ei = {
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
        var P = this.$utils().u;
        if (P(x))
          return this.$u ? 0 : P(this.$offset) ? d.call(this) : this.$offset;
        if (typeof x == "string" && (x = function(p) {
          p === void 0 && (p = "");
          var y = p.match(n);
          if (!y)
            return null;
          var f = ("" + y[0]).match(o) || ["-", 0, 0], _ = f[0], $ = 60 * +f[1] + +f[2];
          return $ === 0 ? 0 : _ === "+" ? $ : -$;
        }(x), x === null))
          return this;
        var X = Math.abs(x) <= 16 ? 60 * x : x, L = this;
        if (m)
          return L.$offset = X, L.$u = x === 0, L;
        if (x !== 0) {
          var j = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
          (L = this.local().add(X + j, t)).$offset = X, L.$x.$localOffset = j;
        } else
          L = this.utc();
        return L;
      };
      var v = l.format;
      l.format = function(x) {
        var m = x || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
        return v.call(this, m);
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
      var b = l.diff;
      l.diff = function(x, m, P) {
        if (x && this.$u === x.$u)
          return b.call(this, x, m, P);
        var X = this.local(), L = c(x).local();
        return b.call(X, L, m, P);
      };
    };
  });
})(ei);
const ti = Yn;
var Ln = {}, ni = {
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
        var v = i(this).startOf(n).date(a).startOf(t).subtract(1, "millisecond"), C = this.diff(v, t, !0);
        return C < 0 ? i(this).startOf("week").week() : Math.ceil(C);
      }, c.weeks = function(l) {
        return l === void 0 && (l = null), this.week(l);
      };
    };
  });
})(ni);
const ri = Ln;
var Rn = {}, oi = {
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
})(oi);
const si = Rn;
var Nn = {}, ii = {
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
        var u, d, v, C, b = i(this), x = (u = this.isoWeekYear(), d = this.$u, v = (d ? s.utc : s)().year(u).startOf("year"), C = 4 - v.isoWeekday(), v.isoWeekday() > 4 && (C += 7), v.add(C, t));
        return b.diff(x, "week") + 1;
      }, c.isoWeekday = function(a) {
        return this.$utils().u(a) ? this.day() || 7 : this.day(this.day() % 7 ? a : a - 7);
      };
      var l = c.startOf;
      c.startOf = function(a, u) {
        var d = this.$utils(), v = !!d.u(u) || u;
        return d.p(a) === "isoweek" ? v ? this.date(this.date() - (this.isoWeekday() - 1)).startOf("day") : this.date(this.date() - 1 - (this.isoWeekday() - 1) + 7).endOf("day") : l.bind(this)(a, u);
      };
    };
  });
})(ii);
const ai = Nn;
var Fn = {}, ci = {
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
        var a = o(s), u = o(i), d = (l = l || "()")[0] === "(", v = l[1] === ")";
        return (d ? this.isAfter(a, c) : !this.isBefore(a, c)) && (v ? this.isBefore(u, c) : !this.isAfter(u, c)) || (d ? this.isBefore(a, c) : !this.isAfter(a, c)) && (v ? this.isAfter(u, c) : !this.isBefore(u, c));
      };
    };
  });
})(ci);
const li = Fn;
var zn = {}, di = {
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
})(di);
const ui = zn;
var Hn = {}, fi = {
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
})(fi);
const hi = Hn;
var Bn = {}, pi = {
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
    var t, n, o = 1e3, s = 6e4, i = 36e5, c = 864e5, l = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, a = 31536e6, u = 2592e6, d = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/, v = { years: a, months: u, days: c, hours: i, minutes: s, seconds: o, milliseconds: 1, weeks: 6048e5 }, C = function(p) {
      return p instanceof j;
    }, b = function(p, y, f) {
      return new j(p, f, y.$l);
    }, x = function(p) {
      return n.p(p) + "s";
    }, m = function(p) {
      return p < 0;
    }, P = function(p) {
      return m(p) ? Math.ceil(p) : Math.floor(p);
    }, X = function(p) {
      return Math.abs(p);
    }, L = function(p, y) {
      return p ? m(p) ? { negative: !0, format: "" + X(p) + y } : { negative: !1, format: "" + p + y } : { negative: !1, format: "" };
    }, j = function() {
      function p(f, _, $) {
        var S = this;
        if (this.$d = {}, this.$l = $, f === void 0 && (this.$ms = 0, this.parseFromMilliseconds()), _)
          return b(f * v[x(_)], this);
        if (typeof f == "number")
          return this.$ms = f, this.parseFromMilliseconds(), this;
        if (typeof f == "object")
          return Object.keys(f).forEach(function(O) {
            S.$d[x(O)] = f[O];
          }), this.calMilliseconds(), this;
        if (typeof f == "string") {
          var B = f.match(d);
          if (B) {
            var W = B.slice(2).map(function(O) {
              return O != null ? Number(O) : 0;
            });
            return this.$d.years = W[0], this.$d.months = W[1], this.$d.weeks = W[2], this.$d.days = W[3], this.$d.hours = W[4], this.$d.minutes = W[5], this.$d.seconds = W[6], this.calMilliseconds(), this;
          }
        }
        return this;
      }
      var y = p.prototype;
      return y.calMilliseconds = function() {
        var f = this;
        this.$ms = Object.keys(this.$d).reduce(function(_, $) {
          return _ + (f.$d[$] || 0) * v[$];
        }, 0);
      }, y.parseFromMilliseconds = function() {
        var f = this.$ms;
        this.$d.years = P(f / a), f %= a, this.$d.months = P(f / u), f %= u, this.$d.days = P(f / c), f %= c, this.$d.hours = P(f / i), f %= i, this.$d.minutes = P(f / s), f %= s, this.$d.seconds = P(f / o), f %= o, this.$d.milliseconds = f;
      }, y.toISOString = function() {
        var f = L(this.$d.years, "Y"), _ = L(this.$d.months, "M"), $ = +this.$d.days || 0;
        this.$d.weeks && ($ += 7 * this.$d.weeks);
        var S = L($, "D"), B = L(this.$d.hours, "H"), W = L(this.$d.minutes, "M"), O = this.$d.seconds || 0;
        this.$d.milliseconds && (O += this.$d.milliseconds / 1e3);
        var A = L(O, "S"), T = f.negative || _.negative || S.negative || B.negative || W.negative || A.negative, V = B.format || W.format || A.format ? "T" : "", R = (T ? "-" : "") + "P" + f.format + _.format + S.format + V + B.format + W.format + A.format;
        return R === "P" || R === "-P" ? "P0D" : R;
      }, y.toJSON = function() {
        return this.toISOString();
      }, y.format = function(f) {
        var _ = f || "YYYY-MM-DDTHH:mm:ss", $ = { Y: this.$d.years, YY: n.s(this.$d.years, 2, "0"), YYYY: n.s(this.$d.years, 4, "0"), M: this.$d.months, MM: n.s(this.$d.months, 2, "0"), D: this.$d.days, DD: n.s(this.$d.days, 2, "0"), H: this.$d.hours, HH: n.s(this.$d.hours, 2, "0"), m: this.$d.minutes, mm: n.s(this.$d.minutes, 2, "0"), s: this.$d.seconds, ss: n.s(this.$d.seconds, 2, "0"), SSS: n.s(this.$d.milliseconds, 3, "0") };
        return _.replace(l, function(S, B) {
          return B || String($[S]);
        });
      }, y.as = function(f) {
        return this.$ms / v[x(f)];
      }, y.get = function(f) {
        var _ = this.$ms, $ = x(f);
        return $ === "milliseconds" ? _ %= 1e3 : _ = $ === "weeks" ? P(_ / v[$]) : this.$d[$], _ === 0 ? 0 : _;
      }, y.add = function(f, _, $) {
        var S;
        return S = _ ? f * v[x(_)] : C(f) ? f.$ms : b(f, this).$ms, b(this.$ms + S * ($ ? -1 : 1), this);
      }, y.subtract = function(f, _) {
        return this.add(f, _, !0);
      }, y.locale = function(f) {
        var _ = this.clone();
        return _.$l = f, _;
      }, y.clone = function() {
        return b(this.$ms, this);
      }, y.humanize = function(f) {
        return t().add(this.$ms, "ms").locale(this.$l).fromNow(!f);
      }, y.milliseconds = function() {
        return this.get("milliseconds");
      }, y.asMilliseconds = function() {
        return this.as("milliseconds");
      }, y.seconds = function() {
        return this.get("seconds");
      }, y.asSeconds = function() {
        return this.as("seconds");
      }, y.minutes = function() {
        return this.get("minutes");
      }, y.asMinutes = function() {
        return this.as("minutes");
      }, y.hours = function() {
        return this.get("hours");
      }, y.asHours = function() {
        return this.as("hours");
      }, y.days = function() {
        return this.get("days");
      }, y.asDays = function() {
        return this.as("days");
      }, y.weeks = function() {
        return this.get("weeks");
      }, y.asWeeks = function() {
        return this.as("weeks");
      }, y.months = function() {
        return this.get("months");
      }, y.asMonths = function() {
        return this.as("months");
      }, y.years = function() {
        return this.get("years");
      }, y.asYears = function() {
        return this.as("years");
      }, p;
    }();
    return function(p, y, f) {
      t = f, n = f().$utils(), f.duration = function(S, B) {
        var W = f.locale();
        return b(S, { $l: W }, B);
      }, f.isDuration = C;
      var _ = y.prototype.add, $ = y.prototype.subtract;
      y.prototype.add = function(S, B) {
        return C(S) && (S = S.asMilliseconds()), _.bind(this)(S, B);
      }, y.prototype.subtract = function(S, B) {
        return C(S) && (S = S.asMilliseconds()), $.bind(this)(S, B);
      };
    };
  });
})(pi);
const mi = Bn;
Je.extend(ti);
Je.extend(ri);
Je.extend(si);
Je.extend(ai);
Je.extend(li);
Je.extend(ui);
Je.extend(hi);
Je.extend(mi);
const Q = (e) => Je.utc(e), _o = () => {
  const e = new Date();
  return new Date(
    Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds())
  );
};
let To = _o;
const gi = (e) => {
  To = e ?? _o;
}, _e = () => Je.utc(To()), Zt = "reactSchedulerOutsideWrapper", Ve = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif", yi = qs`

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
`, vi = {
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
}, xi = {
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
w.div`
  margin: 10rem 10rem;
  position: relative;
  width: 40vw;
  height: 40vh;
`;
const Pe = 50, et = 24, Mt = 16, Ot = 40, un = Ot + Mt + et, Nt = 84, ye = 56, ze = 196, Xe = 12, Re = 50, Ft = 24, Ut = 16, Wn = 40, bi = Ft + Ut + Wn, _r = 24, Tr = 52, pt = {
  topRow: `600 14px ${Ve}`,
  middleRow: `400 10px ${Ve}`,
  bottomRow: {
    name: `600 14px ${Ve}`,
    number: `600 10px ${Ve}`,
    hoursInDay: `400 9px ${Ve}`
  }
}, It = 3, Po = 12, fn = 24, Ao = "reactSchedulerCanvasHeaderWrapper", Oo = "reactSchedulerCanvasWrapper", ct = Zt, wi = 4, gn = 48, ft = 5, Si = 40, Pr = 8, ir = et / 2 + 2, Io = Mt / 2 + et + 1, Ar = 2, Ye = 60, He = 21, Yo = 58, Lo = "reactSchedulerBody", Or = (e) => e % 4 === 0 && e % 100 > 0 || e % 400 === 0 ? 366 : 365, ar = (e) => {
  const r = e.day();
  return r !== 0 && r !== 6;
}, Ro = (e, r) => Q(`${e.year}-${e.month + 1}-${e.dayOfMonth}`).add(r, "months").daysInMonth(), No = (e) => ({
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
}, Ci = (e, r, t, n, o, s = []) => {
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
}, $i = (e, r, t, n) => {
  e.setLineDash([5, 5]), e.strokeStyle = n.colors.border, e.moveTo(r + 0.5, 0.5), e.lineTo(r + 0.5, t + 0.5), e.stroke();
}, Mi = (e, r, t, n, o, s = []) => {
  let i = 0, c = -(n.dayOfMonth - 1) * Xe;
  const l = r * ye + s.length * He;
  for (let a = 0; a <= t; a++) {
    const d = Q(`${n.year}-${n.month + 1}-${n.dayOfMonth}`).add(
      a,
      "weeks"
    ).isSame(_e(), "week");
    for (let v = 0; v < r; v++) {
      const C = lr(v, s);
      cr(e, i, v * ye + C, Nt, !0, d, o);
    }
    i += Nt;
  }
  for (let a = 0; a < t; a++) {
    const u = Ro(n, a) * Xe;
    $i(e, c, l, o), c += u;
  }
}, ki = (e, r, t, n, o, s = []) => {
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
}, Di = (e, r, t, n, o = "group") => {
  const s = t * ye + r * He, i = e.canvas.width;
  e.fillStyle = o === "subcontract" ? n.colors.subcontractBorder + "40" : o === "provider" ? n.colors.subcontractBorder + "2E" : o === "warning" ? n.colors.unassignedBorder + "26" : n.mode === "dark" ? n.colors.primary + "80" : "#E9EFEC", e.fillRect(0, s, i, He);
}, Ei = (e, r, t, n, o, s, i = [], c = -1, l = -1, a = []) => {
  if (e.clearRect(0, 0, e.canvas.width, e.canvas.height), !!document.getElementById(Oo)) {
    switch (r) {
      case 0:
        Mi(e, t, n, o, s, i);
        break;
      case 1:
        Ci(e, t, n, o, s, i);
        break;
      case 2:
        ki(e, t, n, o, s, i);
        break;
    }
    for (let d = 0; d < i.length; d++) {
      const v = d === c ? "subcontract" : d === l ? "warning" : a.includes(d) ? "provider" : "group";
      Di(e, d, i[d], s, v);
    }
    if (r === 1) {
      const d = Q(`${o.year}-${o.month + 1}-${o.dayOfMonth}`), v = t * ye + i.length * He;
      e.strokeStyle = s.mode === "dark" ? s.colors.today : "#5C8374", e.setLineDash([]);
      for (let C = 0; C <= n; C++)
        if (d.add(C, "days").date() === 1) {
          const b = C * Pe + 0.5;
          e.beginPath(), e.moveTo(b, 0), e.lineTo(b, v), e.stroke();
        }
    }
  }
};
var _i = "Expected a function", Ir = 0 / 0, Ti = "[object Symbol]", Pi = /^\s+|\s+$/g, Ai = /^[-+]0x[0-9a-f]+$/i, Oi = /^0b[01]+$/i, Ii = /^0o[0-7]+$/i, Yi = parseInt, Li = typeof Le == "object" && Le && Le.Object === Object && Le, Ri = typeof self == "object" && self && self.Object === Object && self, Ni = Li || Ri || Function("return this")(), Fi = Object.prototype, zi = Fi.toString, Hi = Math.max, Bi = Math.min, Cn = function() {
  return Ni.Date.now();
};
function Wi(e, r, t) {
  var n, o, s, i, c, l, a = 0, u = !1, d = !1, v = !0;
  if (typeof e != "function")
    throw new TypeError(_i);
  r = Yr(r) || 0, jn(t) && (u = !!t.leading, d = "maxWait" in t, s = d ? Hi(Yr(t.maxWait) || 0, r) : s, v = "trailing" in t ? !!t.trailing : v);
  function C(y) {
    var f = n, _ = o;
    return n = o = void 0, a = y, i = e.apply(_, f), i;
  }
  function b(y) {
    return a = y, c = setTimeout(P, r), u ? C(y) : i;
  }
  function x(y) {
    var f = y - l, _ = y - a, $ = r - f;
    return d ? Bi($, s - _) : $;
  }
  function m(y) {
    var f = y - l, _ = y - a;
    return l === void 0 || f >= r || f < 0 || d && _ >= s;
  }
  function P() {
    var y = Cn();
    if (m(y))
      return X(y);
    c = setTimeout(P, x(y));
  }
  function X(y) {
    return c = void 0, v && n ? C(y) : (n = o = void 0, i);
  }
  function L() {
    c !== void 0 && clearTimeout(c), a = 0, n = l = o = c = void 0;
  }
  function j() {
    return c === void 0 ? i : X(Cn());
  }
  function p() {
    var y = Cn(), f = m(y);
    if (n = arguments, o = this, l = y, f) {
      if (c === void 0)
        return b(l);
      if (d)
        return c = setTimeout(P, r), C(l);
    }
    return c === void 0 && (c = setTimeout(P, r)), i;
  }
  return p.cancel = L, p.flush = j, p;
}
function jn(e) {
  var r = typeof e;
  return !!e && (r == "object" || r == "function");
}
function ji(e) {
  return !!e && typeof e == "object";
}
function Zi(e) {
  return typeof e == "symbol" || ji(e) && zi.call(e) == Ti;
}
function Yr(e) {
  if (typeof e == "number")
    return e;
  if (Zi(e))
    return Ir;
  if (jn(e)) {
    var r = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = jn(r) ? r + "" : r;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = e.replace(Pi, "");
  var t = Oi.test(e);
  return t || Ii.test(e) ? Yi(e.slice(2), t ? 2 : 8) : Ai.test(e) ? Ir : +e;
}
var Zn = Wi;
const sn = [0, 1, 2];
var Xt = /* @__PURE__ */ ((e) => (e[e.Tour = 0] = "Tour", e[e.Transfer = 1] = "Transfer", e))(Xt || {});
const Fo = (e) => sn.includes(e), Pt = (e) => {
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
}, Vi = (e) => Pt(e) / It, yn = (e, r) => {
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
}, Gi = (e, r) => {
  const t = yn(e, r);
  return {
    startDate: t.startDate.toDate(),
    endDate: t.endDate.toDate()
  };
}, dr = () => {
  var t;
  const e = ((t = document.getElementById(ct)) == null ? void 0 : t.clientWidth) || 0;
  return Math.max(0, e - ze) * It;
}, zo = Qn({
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
}), Ui = ({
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
  const { zoom: a, maxRecordsPerPage: u = 50 } = n, [d, v] = he(a), [C, b] = he(_e()), [x, m] = he(null), [P, X] = he(!1), [L, j] = he(Pt(d)), p = sn[d] !== sn[sn.length - 1], y = d !== 0, f = ke(() => Gi(C, d), [C, d]), _ = yn(C, d).startDate, $ = Q(_).dayOfYear(), S = No(_), B = ue(null), W = ue(!1), O = ue(null), [A, T] = he([{ x: 0, y: 0 }]), V = ae(
    (Z, H = "auto") => {
      var U, E, J, te;
      const g = dr();
      switch (Z) {
        case "back":
          return (U = B.current) == null ? void 0 : U.scrollTo({
            behavior: H,
            left: g / 3
          });
        case "forward":
          return (E = B.current) == null ? void 0 : E.scrollTo({
            behavior: H,
            left: g / 3
          });
        case "middle": {
          const K = g / It / 4;
          return (J = B.current) == null ? void 0 : J.scrollTo({
            behavior: H,
            left: g / 2 - K
          });
        }
        default:
          return (te = B.current) == null ? void 0 : te.scrollTo({
            behavior: H,
            left: g / 2
          });
      }
    },
    []
  ), R = (Z) => {
    T(Z);
  }, k = ae(
    (Z) => {
      const H = Vi(d);
      let g;
      switch (d) {
        case 0:
          g = H * 7;
          break;
        case 1:
          g = H;
          break;
        case 2:
          g = Math.ceil(H / fn);
          break;
      }
      Zn(() => {
        switch ((Z === "forward" || Z === "back") && (W.current = !0), O.current = Z, Z) {
          case "back":
            b((E) => E.subtract(g, "days"));
            break;
          case "forward":
            b((E) => E.add(g, "days"));
            break;
          case "middle":
            b(_e());
            break;
        }
        s == null || s(f);
      }, 300)();
    },
    [s, f, d]
  );
  ge(() => {
    O.current && (V(O.current), O.current = null);
  }, [C, V]), ge(() => {
    B.current = document.getElementById(ct), j(Pt(d));
  }, [d]), ge(() => {
    const Z = () => j(Pt(d));
    return window.addEventListener("resize", Z), () => window.removeEventListener("resize", Z);
  }, [d]), ge(() => {
    s == null || s(f);
  }, [s, f]), ge(() => {
    X(!1);
  }, [o]), ge(() => {
    P || (V("middle"), X(!0), b(o));
  }, [o, P, V]);
  const I = () => {
    t || (b(
      (Z) => d === 2 ? Z.add(_r, "hours") : Z.add(Ar, "weeks")
    ), s == null || s(f));
  }, q = ae(() => {
    t || k("forward");
  }, [t, k]), oe = () => {
    t || (b(
      (Z) => d === 2 ? Z.subtract(_r, "hours") : Z.subtract(Ar, "weeks")
    ), s == null || s(f));
  }, z = ae(() => {
    !P || t || k("back");
  }, [P, t, k]), N = ae(() => {
    t || (O.current = "middle", b(_e()), m(null), s == null || s(f));
  }, [t, s, f]), Y = ae(
    (Z) => {
      if (t)
        return;
      const H = Q(Z).startOf("day");
      H.isValid() && (O.current = "middle", b(H), m(H), s == null || s(f));
    },
    [t, s, f]
  );
  ge(() => {
    if (!x)
      return;
    const Z = () => m(null);
    return document.addEventListener("mousedown", Z, { once: !0 }), () => document.removeEventListener("mousedown", Z);
  }, [x]);
  const ne = () => G(d + 1), M = () => G(d - 1), G = (Z) => {
    Fo(Z) && (v(Z), j(Pt(Z)), s == null || s(f));
  }, D = () => i == null ? void 0 : i(), { Provider: ee } = zo;
  return /* @__PURE__ */ h(
    ee,
    {
      value: {
        data: e,
        config: n,
        handleGoNext: I,
        handleScrollNext: q,
        handleGoPrev: oe,
        handleScrollPrev: z,
        handleGoToday: N,
        goToDate: Y,
        zoomIn: ne,
        zoomOut: M,
        setZoom: G,
        zoom: d,
        isNextZoom: p,
        isPrevZoom: y,
        date: C,
        jumpDate: x,
        isLoading: t,
        cols: L,
        startDate: S,
        dayOfYear: $,
        toggleDisplayActiveUnits: D,
        tilesCoords: A,
        updateTilesCoords: R,
        recordsThreshold: u,
        onClearFilterData: c,
        suppressNextSlideRef: W,
        toolbarActions: l
      },
      children: r
    }
  );
}, Qe = () => lt(zo), Ho = (e, r, t) => {
  const n = Math.max(0, r), o = Math.max(0, t);
  e.canvas.width = n * window.devicePixelRatio, e.canvas.height = o * window.devicePixelRatio, e.canvas.style.width = n + "px", e.canvas.style.height = o + "px", e.scale(window.devicePixelRatio, window.devicePixelRatio);
}, Bo = () => {
  var e;
  return typeof window < "u" && !!((e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches);
}, Wo = (e, r) => {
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
}, Xi = 5, Lr = (e, r) => {
  const t = Math.abs(r.x - e.x), n = Math.abs(r.y - e.y);
  return Math.sqrt(t * t + n * n) > Xi;
}, At = (e, r, t) => {
  const n = t.getBoundingClientRect();
  return {
    x: e - n.left + t.scrollLeft,
    y: r - n.top + t.scrollTop
  };
}, Ki = ({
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
    resourceOnly: v = !1,
    isValidDrop: C
  } = i, [b, x] = he("idle"), [m, P] = he(null), [X, L] = he({ x: 0, y: 0 }), [j, p] = he({ width: 0, height: 48 }), [y, f] = he(null), [_, $] = he(!0), S = ue({ x: 0, y: 0 }), B = ue({ x: 0, y: 0 }), W = ue({ x: 0, y: 0 }), O = ue(null), A = ue(null), T = ue(0), V = ue(null), R = ae(
    (G) => !u || G.draggable === !1 ? !1 : d ? d(G) : !0,
    [u, d]
  ), k = ae(
    (G, D) => {
      const ee = Wo(D, l), Z = Math.floor(ee / ye);
      let H;
      switch (t) {
        case 0:
          H = Xe * 7;
          break;
        case 1:
          H = Pe;
          break;
        case 2:
          H = Re;
          break;
        default:
          H = Pe;
      }
      const g = Math.floor(G / H);
      let U;
      const E = _e().year(n.year).month(n.month).date(n.dayOfMonth).hour(n.hour).minute(0).second(0).millisecond(0);
      switch (t) {
        case 0:
          U = E.add(g * 7, "days").toDate();
          break;
        case 1:
          U = E.add(g, "days").toDate();
          break;
        case 2:
          U = E.add(g, "hours").toDate();
          break;
        default:
          U = E.toDate();
      }
      return { snappedDate: U, snappedResourceIndex: Z };
    },
    [t, n, l]
  ), I = ae(
    (G, D, ee, Z) => {
      const H = [], g = D.getTime(), U = ee.getTime(), E = a.find((te) => te.id === Z);
      if (!E)
        return H;
      const J = [];
      for (const te of E.data)
        Array.isArray(te) ? J.push(...te) : J.push(te);
      for (const te of J) {
        if (te.segmentId === G.segmentId)
          continue;
        const K = te.startDate.getTime(), ce = te.endDate.getTime();
        if (g >= K && g < ce || U > K && U <= ce || g <= K && U >= ce) {
          const le = new Date(Math.max(g, K)), ve = new Date(Math.min(U, ce)), De = ve.getTime() - le.getTime();
          H.push({
            event: te,
            conflictStart: le,
            conflictEnd: ve,
            overlapDuration: De
          });
        }
      }
      return H;
    },
    [a]
  ), q = ae(
    (G, D, ee, Z) => {
      const H = [], g = D.getTime(), U = ee.getTime(), E = Q(D).format("YYYY-MM-DD"), J = a.find((K) => K.id === Z);
      if (!J)
        return H;
      const te = [];
      for (const K of J.data)
        Array.isArray(K) ? te.push(...K) : te.push(K);
      for (const K of te) {
        if (K.segmentId === G.segmentId)
          continue;
        const ce = K.startDate.getTime(), me = K.endDate.getTime(), le = Q(K.startDate).format("YYYY-MM-DD"), ve = Q(K.endDate).format("YYYY-MM-DD"), De = Q(ee).format("YYYY-MM-DD");
        if (!(le === E || ve === E || le === De || ve === De || Q(K.startDate).isBefore(D, "day") && Q(K.endDate).isAfter(ee, "day")) || g >= ce && g < me || U > ce && U <= me || g <= ce && U >= me)
          continue;
        let pe, Ne;
        me <= g ? (pe = g - me, Ne = "before") : (pe = ce - U, Ne = "after"), H.push({
          event: K,
          timeGap: pe,
          position: Ne
        });
      }
      return H.sort((K, ce) => K.timeGap - ce.timeGap);
    },
    [a]
  ), oe = ae(
    (G, D, ee) => {
      const Z = k(D, ee);
      let H, g;
      if (v)
        H = G.startDate, g = G.endDate;
      else {
        const me = Q(G.endDate).diff(G.startDate);
        H = Z.snappedDate, g = Q(H).add(me, "milliseconds").toDate();
      }
      let U = 0, E = "", J;
      for (const me of e) {
        const le = Math.max(me.data.length, 1);
        if (Z.snappedResourceIndex < U + le) {
          E = me.id, J = me.capacity;
          break;
        }
        U += le;
      }
      if (!E)
        return null;
      let te = !0;
      J !== void 0 && G.totalPassengers !== void 0 && (te = G.totalPassengers <= J);
      const K = I(G, H, g, E), ce = K.length === 0 ? q(G, H, g, E) : [];
      return {
        startDate: H,
        endDate: g,
        resourceId: E,
        resourceIndex: Z.snappedResourceIndex,
        resourceCapacity: J,
        hasCapacity: te,
        conflicts: K,
        hasConflict: K.length > 0,
        nearbyEvents: ce
      };
    },
    [k, e, v, I, q]
  ), z = ae(
    (G, D) => {
      if (!s)
        return;
      const ee = Date.now();
      if (ee - T.current < 100)
        return;
      T.current = ee;
      const Z = {
        event: G,
        currentStartDate: D.startDate,
        currentEndDate: D.endDate,
        currentResourceId: D.resourceId,
        conflicts: D.conflicts
      };
      s(Z);
    },
    [s]
  ), N = ae(
    (G, D) => {
      if (!R(G) || !c.current)
        return;
      D.preventDefault(), D.stopPropagation();
      const ee = D.target.closest('[style*="left"]');
      let Z = 0, H = 0;
      ee && ee.style.left && ee.style.top && (Z = parseInt(ee.style.left), H = parseInt(ee.style.top));
      const g = At(
        D.clientX,
        D.clientY,
        c.current
      );
      S.current = { x: Z, y: H }, B.current = { x: D.clientX, y: D.clientY }, W.current = {
        x: g.x - Z,
        // Offset from mouse to tile's left edge
        y: 20
        // No Y offset - ghost follows mouse vertically
      }, V.current = {
        startDate: G.startDate,
        endDate: G.endDate,
        resourceId: ""
        // Will be determined from data structure
      };
      for (const J of e) {
        for (const te of J.data)
          if (te.some((K) => K.segmentId === G.segmentId)) {
            V.current.resourceId = J.id;
            break;
          }
        if (V.current.resourceId)
          break;
      }
      P(G), x("potential"), L({ x: Z, y: H });
      let U = 100, E = 48;
      if (ee) {
        const J = ee.getBoundingClientRect();
        U = J.width, E = J.height;
      }
      p({ width: U, height: E });
    },
    [R, c, e, t]
  ), Y = ae(
    (G) => {
      if (!c.current)
        return;
      let D = c.current;
      for (; D && D !== document.body; ) {
        const K = window.getComputedStyle(D);
        if (D.scrollHeight > D.clientHeight && (K.overflowY === "auto" || K.overflowY === "scroll" || K.overflow === "auto" || K.overflow === "scroll"))
          break;
        D = D.parentElement;
      }
      (!D || D === document.body) && (D = document.documentElement);
      const ee = D.getBoundingClientRect(), Z = G.clientY, H = 50, g = 12, U = Z - ee.top, E = ee.bottom - Z;
      let J = !1, te = 0;
      U < H && U > 0 ? (J = !0, te = -g * (1 - U / H)) : E < H && E > 0 && (J = !0, te = g * (1 - E / H)), J ? (A.current && cancelAnimationFrame(A.current), A.current = requestAnimationFrame(() => {
        D.scrollTop += te, b === "dragging" && Y(G);
      })) : A.current && (cancelAnimationFrame(A.current), A.current = null);
    },
    [c, b]
  ), ne = ae(
    (G) => {
      if (b === "idle" || b === "animating" || !m || !c.current)
        return;
      const D = { x: G.clientX, y: G.clientY };
      if (b === "potential")
        if (Lr(B.current, D))
          x("dragging");
        else
          return;
      Y(G);
      const ee = At(
        G.clientX,
        G.clientY,
        c.current
      );
      O.current && cancelAnimationFrame(O.current), O.current = requestAnimationFrame(() => {
        const Z = {
          x: ee.x - W.current.x,
          y: ee.y - W.current.y
        };
        L(Z);
        const H = oe(m, ee.x, ee.y);
        if (H && C) {
          const g = {
            event: m,
            currentStartDate: H.startDate,
            currentEndDate: H.endDate,
            currentResourceId: H.resourceId,
            conflicts: H.conflicts
          };
          H.hasConflict = !C(g);
        }
        if (f(H), H) {
          const g = H.hasCapacity !== !1;
          $(g), z(m, H);
        }
      });
    },
    [b, m, c, oe, z, C, Y]
  ), M = ae(
    async (G) => {
      if (b === "idle" || b === "animating")
        return;
      const D = { x: G.clientX, y: G.clientY };
      if (!Lr(B.current, D) || b === "potential") {
        x("idle"), P(null), f(null);
        return;
      }
      if (!m || !y || !V.current) {
        x("idle"), P(null), f(null);
        return;
      }
      if (y.hasCapacity === !1) {
        $(!1), x("animating"), L(S.current), setTimeout(() => {
          x("idle"), P(null), f(null), $(!0);
        }, 300);
        return;
      }
      const Z = {
        event: m,
        originalStartDate: V.current.startDate,
        originalEndDate: V.current.endDate,
        originalResourceId: V.current.resourceId,
        newStartDate: y.startDate,
        newEndDate: y.endDate,
        newResourceId: y.resourceId,
        hasConflict: y.hasConflict,
        conflicts: y.conflicts
      };
      let H = !0;
      if (o)
        try {
          const g = o(Z);
          H = g instanceof Promise ? await g : g;
        } catch {
          H = !1;
        }
      H ? ($(!0), x("idle"), P(null), f(null)) : ($(!1), x("animating"), L(S.current), setTimeout(() => {
        x("idle"), P(null), f(null), $(!0);
      }, 300));
    },
    [b, m, y, o, C]
  );
  return ge(() => {
    if (b === "potential" || b === "dragging") {
      const G = (ee) => ne(ee), D = (ee) => M(ee);
      return document.addEventListener("mousemove", G), document.addEventListener("mouseup", D), () => {
        document.removeEventListener("mousemove", G), document.removeEventListener("mouseup", D);
      };
    } else
      return () => {
      };
  }, [b, ne, M]), ge(() => () => {
    O.current && (cancelAnimationFrame(O.current), O.current = null), A.current && (cancelAnimationFrame(A.current), A.current = null);
  }, []), ge(() => {
    (b === "idle" || b === "animating") && (O.current && (cancelAnimationFrame(O.current), O.current = null), A.current && (cancelAnimationFrame(A.current), A.current = null));
  }, [b]), ge(() => {
    (b === "dragging" || b === "potential") && (b === "dragging" ? (x("animating"), L(S.current), setTimeout(() => {
      x("idle"), P(null), f(null);
    }, 300)) : (x("idle"), P(null), f(null)));
  }, [t]), ge(() => {
    if ((b === "dragging" || b === "potential") && m) {
      let G = !1;
      for (const D of e) {
        for (const ee of D.data)
          if (ee.some((Z) => Z.segmentId === m.segmentId)) {
            G = !0;
            break;
          }
        if (G)
          break;
      }
      G || (b === "dragging" ? (x("animating"), L(S.current), setTimeout(() => {
        x("idle"), P(null), f(null);
      }, 300)) : (x("idle"), P(null), f(null)));
    }
  }, [e, b, m]), {
    dragState: b,
    draggedEvent: m,
    ghostPosition: X,
    ghostDimensions: j,
    dropTarget: y,
    isValidDrop: _,
    handleDragStart: N,
    isDraggable: R,
    draggingEventId: (m == null ? void 0 : m.segmentId) || null,
    resourceOnly: v
  };
}, ur = (e, r, t) => {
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
  const { enabled: u = !1, isSelectable: d } = i, v = u && !!o, C = ae((g) => {
    let U = 0;
    for (const E of a)
      E <= g && U++;
    return g * ye + U * He;
  }, [a]), [b, x] = he("idle"), [m, P] = he(null), [X, L] = he(null), [j, p] = he(null), [y, f] = he(!1), [_, $] = he([]), [S, B] = he(!1), W = ue(null), O = ue(null), A = ue(null), T = ue(null), V = ae(() => {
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
  }, [t]), R = ae(
    (g) => ur(Math.floor(g / V()), t, n),
    [t, n, V]
  ), k = ae(
    (g) => {
      const U = Wo(g, a), E = Math.floor(U / ye);
      let J = 0;
      for (const te of e) {
        const K = Math.max(te.data.length, 1);
        if (E < J + K)
          return {
            resourceId: te.id,
            resourceIndex: E,
            resourceLabel: te.label
          };
        J += K;
      }
      return null;
    },
    [e, a]
  ), I = ae(
    (g) => {
      const U = V();
      return Math.floor(g / U) * U;
    },
    [V]
  ), q = ae(
    (g, U, E, J = []) => {
      const te = [], ce = (r || e).find((ve) => ve.id === g), me = U.getTime(), le = E.getTime();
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
      if (!v || l || !c.current || g.button !== 0)
        return;
      const U = g.target;
      if (U.closest("[data-segment-id]") || U.closest("[data-multi-select-ui]"))
        return;
      const E = At(g.clientX, g.clientY, c.current), J = k(E.y);
      if (!J)
        return;
      W.current = { x: g.clientX, y: g.clientY }, O.current = J.resourceIndex;
      const te = I(E.x), K = V(), ce = C(J.resourceIndex);
      P(E), L(E), p({
        x: te,
        y: ce,
        width: K,
        height: ye
      }), x("selecting");
    },
    [v, l, c, k, I, V, C]
  ), z = ae(
    (g) => {
      L(g);
      const U = V(), E = I((m == null ? void 0 : m.x) || 0), J = I(g.x), te = C(O.current), K = Math.min(E, J), ce = Math.max(E, J) + U;
      p({ x: K, y: te, width: ce - K, height: ye });
    },
    [m, V, I, C]
  ), N = ae(() => {
    T.current && (cancelAnimationFrame(T.current), T.current = null);
  }, []), Y = ae(
    (g, U) => {
      const E = document.getElementById(ct);
      if (!E || !c.current)
        return;
      const J = E.getBoundingClientRect(), te = 60, K = 12, ce = g - (J.left + ze), me = J.right - g;
      let le = 0;
      ce < te ? le = -K * (1 - Math.max(0, ce) / te) : me < te && (le = K * (1 - Math.max(0, me) / te)), N(), le !== 0 && (T.current = requestAnimationFrame(() => {
        E.scrollLeft += le, z(At(g, U, c.current)), Y(g, U);
      }));
    },
    [c, z, N]
  ), ne = ae(
    (g) => {
      if (b !== "selecting" || !c.current || O.current === null)
        return;
      const U = At(g.clientX, g.clientY, c.current);
      A.current && cancelAnimationFrame(A.current), A.current = requestAnimationFrame(() => z(U)), Y(g.clientX, g.clientY);
    },
    [b, c, z, Y]
  ), M = ae(
    (g) => {
      if (b !== "selecting")
        return;
      if (N(), !c.current || !m || !W.current) {
        x("idle"), P(null), L(null), p(null);
        return;
      }
      const U = At(g.clientX, g.clientY, c.current), E = k(m.y);
      if (!E) {
        x("idle"), P(null), L(null), p(null);
        return;
      }
      const J = Math.min(m.x, U.x), te = Math.max(m.x, U.x), K = R(J), ce = R(te), me = Q(ce).endOf("day").toDate();
      if (d && !d(E.resourceId, K, me)) {
        x("idle"), P(null), L(null), p(null);
        return;
      }
      const le = q(
        E.resourceId,
        K,
        me,
        _
      ), ve = le.length > 0, De = {
        startDate: K,
        endDate: me,
        resourceId: E.resourceId,
        resourceLabel: E.resourceLabel,
        zoomLevel: t,
        hasConflict: ve,
        conflicts: ve ? le : void 0
      };
      if (y)
        $((be) => [...be, De]), B(!0);
      else if (o) {
        const be = o(De), se = (pe) => {
          pe != null && pe.continueMultiSelect && (f(!0), $([De]), B(!0));
        };
        be instanceof Promise ? be.then(se) : se(be);
      }
      x("idle"), P(null), L(null), p(null), W.current = null, O.current = null;
    },
    [
      b,
      c,
      m,
      k,
      R,
      d,
      o,
      t,
      y,
      q,
      _,
      N
    ]
  ), G = ae(() => {
    if (_.length > 0 && s) {
      B(!1);
      const g = s(_), U = (E) => {
        E != null && E.continueMultiSelect ? B(!0) : ($([]), f(!1), B(!1));
      };
      g instanceof Promise ? g.then(U) : U(g);
      return;
    }
    $([]), f(!1), B(!1);
  }, [_, s]), D = ae(() => {
    $([]), f(!1), B(!1);
  }, []), ee = ae((g) => {
    $((U) => {
      const E = U.filter((J, te) => te !== g);
      return E.length === 0 && (f(!1), B(!1)), E;
    });
  }, []), Z = ae(
    (g, U) => {
      $((E) => E.map((J, te) => {
        if (te !== g)
          return J;
        const K = { ...J, ...U }, ce = E.filter((le, ve) => ve !== g), me = q(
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
  ), H = ae(
    (g) => {
      g.key === "Escape" && (b === "selecting" ? (N(), x("idle"), P(null), L(null), p(null), W.current = null, O.current = null) : y && _.length > 0 && ($([]), f(!1), B(!1)));
    },
    [b, y, _.length, N]
  );
  return ge(() => {
    if (b === "selecting")
      return document.addEventListener("mousemove", ne), document.addEventListener("mouseup", M), document.addEventListener("keydown", H), () => {
        document.removeEventListener("mousemove", ne), document.removeEventListener("mouseup", M), document.removeEventListener("keydown", H);
      };
  }, [b, ne, M, H]), ge(() => {
    if (y && _.length > 0)
      return document.addEventListener("keydown", H), () => {
        document.removeEventListener("keydown", H);
      };
  }, [y, _.length, H]), ge(() => () => {
    A.current && (cancelAnimationFrame(A.current), A.current = null), N();
  }, [N]), ge(() => {
    l && b === "selecting" && (N(), x("idle"), P(null), L(null), p(null), W.current = null, O.current = null);
  }, [l, b, N]), {
    selectionState: b,
    selectionStart: m,
    selectionEnd: X,
    selectionBox: j,
    handleGridMouseDown: oe,
    isEnabled: v,
    pendingSelections: _,
    confirmSelections: G,
    clearSelections: D,
    removeSelection: ee,
    updateSelection: Z,
    isMultiSelectActive: y,
    hasUnconfirmedSelections: S
  };
}, Qi = w.div`
  height: calc(100vh - headerHeight);
  position: relative;
`, ea = w.div`
  position: relative;
`, ta = w.canvas``;
w.canvas``;
const na = w.canvas`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  opacity: 0;
`, Rr = w.span`
  width: 1px;
  height: 100%;
  position: absolute;
  top: 0;
  left: ${({ position: e }) => e === "left" ? 0 : "auto"};
  right: ${({ position: e }) => e === "right" ? 0 : "auto"};
`, ra = [], oa = er(function({ zoom: r, rows: t, data: n, baseData: o, onTileClick: s, onTileContextMenu: i, onEventDrop: c, onEventDrag: l, draggableConfig: a, onDragStateChange: u, onTimeRangeSelect: d, onMultiTimeRangeSelect: v, clickToAddConfig: C, separatorRowIndices: b = [], subcontractSeparatorIndex: x = -1, warningSeparatorIndex: m = -1, providerSeparatorIndices: P = ra, fadingUnitIds: X }, L) {
  const j = ue(!1), { handleScrollNext: p, handleScrollPrev: y, date: f, isLoading: _, cols: $, startDate: S, suppressNextSlideRef: B, config: W } = Qe(), O = ue(null), A = ue(null), T = ue(t), V = ue(f), R = ue(null), k = ue(null), I = ue(null), q = ue(null), [oe, z] = he(!1), N = mn(), {
    dragState: Y,
    draggedEvent: ne,
    ghostPosition: M,
    ghostDimensions: G,
    dropTarget: D,
    isValidDrop: ee,
    handleDragStart: Z,
    isDraggable: H,
    draggingEventId: g,
    resourceOnly: U
  } = Ki({
    data: n,
    baseData: o || n,
    zoom: r,
    startDate: S,
    onEventDrop: c,
    onEventDrag: l,
    draggableConfig: a,
    gridRef: q,
    separatorRowIndices: b
  });
  ge(() => {
    const xe = Y === "dragging" || Y === "potential";
    z(xe), u && u(xe);
  }, [Y, u]);
  const E = ue(!1), J = ue(f), te = ue(null);
  ge(() => {
    var ie;
    const xe = J.current;
    if (J.current = f, !E.current) {
      E.current = !0;
      return;
    }
    if (B != null && B.current) {
      B.current = !1;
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
  }, [f, B]);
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
    onMultiTimeRangeSelect: v,
    clickToAddConfig: C,
    gridRef: q,
    isDragging: oe,
    separatorRowIndices: b
  }), Ue = ae((xe) => {
    xe.preventDefault();
  }, []), Fe = ae((xe) => {
    xe.preventDefault();
  }, []), kt = b.length * He, tt = ae(
    (xe) => {
      const Te = dr(), Be = t * ye + 1 + kt;
      Ho(xe, Te, Be), Ei(xe, r, t, $, S, N, b, x, m, P);
    },
    [$, S, t, r, N, b, x, m, P, kt]
  );
  return ge(() => {
    if (!O.current)
      return;
    const xe = O.current.getContext("2d");
    if (!xe)
      return;
    const Te = () => tt(xe);
    return window.addEventListener("resize", Te), () => window.removeEventListener("resize", Te);
  }, [tt]), ge(() => {
    var de;
    const xe = T.current, Te = V.current;
    if (T.current = t, V.current = f, xe === t || !f.isSame(Te, "day") || Bo())
      return;
    const Be = O.current, Ae = A.current;
    if (!Be || !Ae || Be.width === 0 || Be.height === 0)
      return;
    const nt = Ae.getContext("2d");
    if (!nt)
      return;
    Ae.width = Be.width, Ae.height = Be.height, Ae.style.width = Be.style.width, Ae.style.height = Be.style.height, nt.setTransform(1, 0, 0, 1, 0, 0), nt.clearRect(0, 0, Ae.width, Ae.height), nt.drawImage(Be, 0, 0), (de = R.current) == null || de.cancel(), Ae.style.opacity = "1";
    const ie = Ae.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: "ease" });
    ie.onfinish = () => {
      Ae.style.opacity = "0";
    }, R.current = ie;
  }, [t, f]), ge(() => {
    const xe = O.current;
    if (!xe)
      return;
    xe.style.letterSpacing = "1px";
    const Te = xe.getContext("2d");
    Te && tt(Te);
  }, [f, t, r, tt]), ge(() => {
    if (!k.current)
      return;
    const xe = new IntersectionObserver(
      (Te) => {
        Te[0].isIntersecting && !j.current && (j.current = !0, p(), setTimeout(() => {
          j.current = !1;
        }, 1e3));
      },
      { root: document.getElementById(ct) }
    );
    return xe.observe(k.current), () => {
      xe.disconnect();
    };
  }, [p]), ge(() => {
    if (!I.current)
      return;
    const xe = new IntersectionObserver(
      (Te) => {
        Te[0].isIntersecting && !j.current && (j.current = !0, y(), setTimeout(() => {
          j.current = !1;
        }, 1e3));
      },
      {
        root: document.getElementById(ct),
        rootMargin: `0px 0px 0px -${ze}px`
      }
    );
    return xe.observe(I.current), () => {
      xe.disconnect();
    };
  }, [y]), /* @__PURE__ */ F(Qi, { id: Oo, children: [
    /* @__PURE__ */ F(
      ea,
      {
        ref: (xe) => {
          typeof L == "function" ? L(xe) : L && (L.current = xe), q.current = xe;
        },
        onMouseDown: me,
        style: { cursor: d ? "crosshair" : "default" },
        children: [
          /* @__PURE__ */ h(Rr, { position: "left", ref: I }),
          /* @__PURE__ */ h(qn, { isLoading: _, position: "left" }),
          /* @__PURE__ */ h(
            ta,
            {
              ref: O,
              onDragStart: Ue,
              onDragOver: Fe,
              style: { userSelect: Y === "dragging" ? "none" : "auto" }
            }
          ),
          /* @__PURE__ */ h(na, { ref: A, "aria-hidden": !0 }),
          /* @__PURE__ */ h($u, { zoom: r, startDate: S }),
          /* @__PURE__ */ h(Eu, { zoom: r, startDate: S }),
          /* @__PURE__ */ h(
            Dd,
            {
              data: n,
              zoom: r,
              onTileClick: s,
              onTileContextMenu: i,
              onDragStart: Z,
              isDraggable: H,
              draggingEventId: g,
              separatorRowIndices: b,
              fadingUnitIds: X,
              highlightedSegmentId: (W == null ? void 0 : W.highlightedSegmentId) ?? null,
              focusedUnitIds: (W == null ? void 0 : W.focusedUnitIds) ?? null,
              leavingSegmentIds: (W == null ? void 0 : W.leavingSegmentIds) ?? null,
              ghostProject: (W == null ? void 0 : W.ghostProject) ?? null
            }
          ),
          /* @__PURE__ */ h(Rr, { ref: k, position: "right" }),
          /* @__PURE__ */ h(qn, { isLoading: _, position: "right" }),
          (Y === "dragging" || Y === "animating") && /* @__PURE__ */ h(
            eu,
            {
              draggedEvent: ne,
              ghostPosition: M,
              ghostDimensions: G,
              dropTarget: D,
              isValidDrop: ee,
              dragState: Y,
              zoom: r,
              data: n,
              resourceOnly: U,
              separatorRowIndices: b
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
            wu,
            {
              selections: le,
              data: n,
              zoom: r,
              startDate: S,
              onRemove: be,
              onUpdate: se,
              separatorRowIndices: b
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
}), Ee = (e, r = "12h") => Q(e).format(r === "24h" ? "HH:mm" : "h:mm A"), jo = (e) => {
  const r = Je.duration(e, "seconds"), t = r.hours(), n = r.minutes();
  return { hours: t, minutes: n };
}, Zo = (e) => {
  let r = 0, t = 0, n = 0;
  return e.forEach((o) => {
    r += o.minutes;
    const s = Math.floor(r / Ye);
    t += o.hours + s, n += r % Ye, n >= Ye && (t++, n -= Ye);
  }), { hours: t, minutes: n };
}, Vo = (e, r) => {
  let t = Pr;
  switch (r) {
    case 0:
      t = Si;
      break;
    case 1:
      t = Pr;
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
    const u = Q(a.startDate).isoWeek(), d = Q(a.startDate).isoWeekday(), v = Q(a.endDate).isoWeek(), C = Q(a.endDate).isoWeekday(), { hours: b, minutes: x } = jo(a.occupancy);
    if (n === u) {
      const m = (ft + 1 - d) * b, P = (ft + 1 - d) * x;
      return { hours: Math.max(0, m), minutes: P };
    } else if (n === v) {
      const m = C > ft ? ft * b : C * b, P = C > ft ? ft * x : C * x;
      return { hours: m, minutes: P };
    } else if (Q(r).isBetween(a.startDate, a.endDate))
      return { hours: ft * b, minutes: ft * x };
    return { hours: 0, minutes: 0 };
  }), { hours: s, minutes: i } = Zo(o), { free: c, overtime: l } = Vo({ hours: s, minutes: i }, t);
  return {
    taken: { hours: Math.max(0, s), minutes: Math.max(0, i) },
    free: c,
    overtime: l
  };
}, ia = (e, r, t, n) => {
  const o = r.isoWeekday(), s = e.map((u) => {
    const { hours: d, minutes: v } = jo(u.occupancy);
    return o <= (n ? 7 : 5) ? { hours: d, minutes: v } : { hours: 0, minutes: 0 };
  }), { hours: i, minutes: c } = Zo(s), { free: l, overtime: a } = Vo({ hours: i, minutes: c }, t);
  return {
    taken: { hours: Math.max(0, i), minutes: Math.max(0, c) },
    free: l,
    overtime: a
  };
}, aa = (e, r) => {
  let t = 0;
  e.forEach((c) => {
    const l = Q(c.startDate).hour(), a = Q(c.endDate).hour(), u = r.hour(), d = Q(c.endDate).minute(), v = Q(c.startDate).minute();
    l < u && a > u ? t += Ye : l === u && a === u && v && d ? t += d ? d - v : Ye - v : l === u && a >= u ? t += v ? Ye - v : Ye : a === u && d && (t += d);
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
  ).add(u - 1, l), v = Math.ceil(t.y / ye), C = n.findIndex((X, L, j) => j.slice(0, L + 1).reduce((y, f) => y + f, 0) >= v), b = s === 2 ? (u + 1) * a : u * a, x = (v - 1) * ye + ye, m = ca(
    o[C],
    C,
    d,
    s,
    i
  ), P = Q(e.startDate).isSame(Q(e.endDate), "day");
  return {
    coords: { x: b, y: x },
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
      isOneDayEvent: P,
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
    const v = "__auto_cat_" + d, C = u.min === u.max ? u.min + " pax" : u.min + "-" + u.max + " pax";
    l.push({ id: v, name: C, minPassengers: u.min, maxPassengers: u.max });
    for (const b of u.values)
      a.set(b, v);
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
}, Nr = /* @__PURE__ */ new WeakMap(), pa = (e) => {
  const r = Nr.get(e);
  if (r)
    return r;
  const t = [...e].sort((o, s) => {
    const i = Q(o.startDate), c = Q(s.startDate), l = i.startOf("day").diff(c.startOf("day"), "day");
    return l !== 0 ? l : i.diff(c);
  }), n = ha(t);
  return Nr.set(e, n), n;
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
  }, [o, a]), v = ae(() => {
    n(0), s(0);
  }, []), C = t + a[o].length, b = ke(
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
    rowsPerItem: b,
    totalRowsPerPage: ga(a[o]),
    next: u,
    previous: d,
    reset: v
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
    function n(v) {
      return v && typeof v == "object" && "default" in v ? v : { default: v };
    }
    var o = n(t);
    function s(v) {
      return v % 10 < 5 && v % 10 > 1 && ~~(v / 10) % 10 != 1;
    }
    function i(v, C, b) {
      var x = v + " ";
      switch (b) {
        case "m":
          return C ? "minuta" : "minutę";
        case "mm":
          return x + (s(v) ? "minuty" : "minut");
        case "h":
          return C ? "godzina" : "godzinę";
        case "hh":
          return x + (s(v) ? "godziny" : "godzin");
        case "MM":
          return x + (s(v) ? "miesiące" : "miesięcy");
        case "yy":
          return x + (s(v) ? "lata" : "lat");
      }
    }
    var c = "stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia".split("_"), l = "styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień".split("_"), a = /D MMMM/, u = function(v, C) {
      return a.test(C) ? c[v.month()] : l[v.month()];
    };
    u.s = l, u.f = c;
    var d = { name: "pl", weekdays: "niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota".split("_"), weekdaysShort: "ndz_pon_wt_śr_czw_pt_sob".split("_"), weekdaysMin: "Nd_Pn_Wt_Śr_Cz_Pt_So".split("_"), months: u, monthsShort: "sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru".split("_"), ordinal: function(v) {
      return v + ".";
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
    fr(this, "locales", Oa);
  }
  getLocales() {
    return this.locales;
  }
  addLocales(r) {
    this.locales.push(r);
  }
}
const hn = new Ia(), Go = Qn({
  localesData: hn.getLocales(),
  currentLocale: hn.getLocales()[0],
  setCurrentLocale: () => {
  }
}), Ya = ({ children: e, lang: r, translations: t }) => {
  const [n, o] = he("en"), s = hn.getLocales(), i = ae(() => {
    const d = s.find((v) => v.id === n);
    return typeof (d == null ? void 0 : d.dayjsTranslations) == "object" && Je.locale(d.dayjsTranslations), d || s[0];
  }, [n, s]), [c, l] = he(i()), a = (d) => {
    localStorage.setItem("locale", d.translateCode), l(d);
  };
  ge(() => {
    t == null || t.forEach((d) => {
      s.find((C) => C.id === d.id) || hn.addLocales(d);
    });
  }, [s, t]), ge(() => {
    const d = localStorage.getItem("locale"), v = r ?? d ?? "en";
    localStorage.setItem("locale", v), o(v), l(i());
  }, [i, r]);
  const { Provider: u } = Go;
  return /* @__PURE__ */ h(u, { value: { currentLocale: c, localesData: s, setCurrentLocale: a }, children: e });
}, mt = () => lt(Go).currentLocale.lang, La = (e) => /* @__PURE__ */ re.createElement("svg", { id: "Layer_1", xmlns: "http://www.w3.org/2000/svg", xmlnsXlink: "http://www.w3.org/1999/xlink", viewBox: "0 0 514 440", ...e }, /* @__PURE__ */ re.createElement("defs", null, /* @__PURE__ */ re.createElement("style", null, ".cls-1{fill:#fff;}.cls-2{fill:#dbf0fd;}.cls-3{fill:#1c222f;}.cls-4{fill:url(#radial-gradient);}"), /* @__PURE__ */ re.createElement("radialGradient", { id: "radial-gradient", cx: 256.33, cy: 218.64, fx: 256.33, fy: 218.64, r: 206.09, gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ re.createElement("stop", { offset: 0.47, stopColor: "#ccc" }), /* @__PURE__ */ re.createElement("stop", { offset: 0.49, stopColor: "#ccc", stopOpacity: 0.95 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.59, stopColor: "#ccc", stopOpacity: 0.67 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.69, stopColor: "#ccc", stopOpacity: 0.43 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.78, stopColor: "#ccc", stopOpacity: 0.24 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.87, stopColor: "#ccc", stopOpacity: 0.11 }), /* @__PURE__ */ re.createElement("stop", { offset: 0.94, stopColor: "#ccc", stopOpacity: 0.03 }), /* @__PURE__ */ re.createElement("stop", { offset: 1, stopColor: "#ccc", stopOpacity: 0 }))), /* @__PURE__ */ re.createElement("path", { className: "cls-4", d: "m462.42,66.49v-1h-2.13V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-49.92V12.55h-1v52.94h-49.81V12.55h-1v52.94h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v49.92h-2.13v1h2.13v49.81h-2.13v1h2.13v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h49.81v53.06h1v-53.06h49.92v53.06h1v-53.06h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13v-1h-2.13v-49.81h2.13v-1h-2.13v-49.92h2.13Zm-54.06,0v49.92h-49.81v-49.92h49.81Zm-152.54,151.65h-49.92v-49.92h49.92v49.92Zm1-49.92h49.81v49.92h-49.81v-49.92Zm-51.92,49.92h-49.81v-49.92h49.81v49.92Zm0,1v49.81h-49.81v-49.81h49.81Zm1,0h49.92v49.81h-49.92v-49.81Zm50.92,0h49.81v49.81h-49.81v-49.81Zm50.81,0h49.92v49.81h-49.92v-49.81Zm0-1v-49.92h49.92v49.92h-49.92Zm0-50.92v-49.81h49.92v49.81h-49.92Zm-1,0h-49.81v-49.81h49.81v49.81Zm-50.81,0h-49.92v-49.81h49.92v49.81Zm-50.92,0h-49.81v-49.81h49.81v49.81Zm-50.81,0h-49.92v-49.81h49.92v49.81Zm0,1v49.92h-49.92v-49.92h49.92Zm0,50.92v49.81h-49.92v-49.81h49.92Zm0,50.81v49.92h-49.92v-49.92h49.92Zm1,0h49.81v49.92h-49.81v-49.92Zm50.81,0h49.92v49.92h-49.92v-49.92Zm50.92,0h49.81v49.92h-49.81v-49.92Zm50.81,0h49.92v49.92h-49.92v-49.92Zm50.92,0h49.81v49.92h-49.81v-49.92Zm0-1v-49.81h49.81v49.81h-49.81Zm0-50.81v-49.92h49.81v49.92h-49.81Zm0-50.92v-49.81h49.81v49.81h-49.81Zm-1-100.73v49.92h-49.92v-49.92h49.92Zm-50.92,0v49.92h-49.81v-49.92h49.81Zm-50.81,0v49.92h-49.92v-49.92h49.92Zm-50.92,0v49.92h-49.81v-49.92h49.81Zm-50.81,0v49.92h-49.92v-49.92h49.92Zm-100.73,0h49.81v49.92h-49.81v-49.92Zm0,50.92h49.81v49.81h-49.81v-49.81Zm0,50.81h49.81v49.92h-49.81v-49.92Zm0,50.92h49.81v49.81h-49.81v-49.81Zm0,50.81h49.81v49.92h-49.81v-49.92Zm0,100.73v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm50.81,0v-49.81h49.92v49.81h-49.92Zm50.92,0v-49.81h49.81v49.81h-49.81Zm100.73,0h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Zm0-50.92h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Zm0-50.92h-49.92v-49.81h49.92v49.81Zm0-50.81h-49.92v-49.92h49.92v49.92Z" }), /* @__PURE__ */ re.createElement("path", { className: "cls-1", d: "m418.99,155.87l-48.04,18.79v108.18h-227.53v-108.18l-48.04-18.79,38.34-27.86,42.94,13.48h161.03l42.94-13.48,38.34,27.86Zm-229.89-87.54c2.6-2.6,4.23-5.54,4.56-7.85,2.63,1.44,5.25,1.63,6.66.22,1.41-1.42,1.22-4.04-.23-6.66,2.31-.34,5.25-1.97,7.84-4.58,4.09-4.1,5.79-9.04,3.8-11.04-2-2-6.94-.29-11.03,3.81-2.42,2.42-3.99,5.13-4.47,7.35-3.13-2.38-6.62-3.01-8.33-1.29s-1.08,5.21,1.31,8.33c-2.23.48-4.93,2.06-7.35,4.48-4.09,4.1-5.79,9.04-3.8,11.04,2,2,6.94.29,11.03-3.81Zm10.82-2.58c1.28,1.28,3.55,1.1,5.06-.41,1.51-1.51,1.69-3.77.41-5.06-1.28-1.28-3.55-1.1-5.06.41-1.51,1.51-1.69,3.77-.41,5.06Z" }), /* @__PURE__ */ re.createElement("path", { className: "cls-2", d: "m251.22,145.7c-.21-.72.21-1.48.93-1.68.72-.21,1.48.21,1.68.93.75,2.63,1.57,5.34,2.43,8.06.23.72-.17,1.48-.89,1.71-.14.04-.28.06-.41.06-.58,0-1.11-.37-1.3-.95-.87-2.74-1.69-5.48-2.46-8.13Zm-3.07-25.31c-.48-2.83-.87-5.63-1.17-8.3-.08-.75-.76-1.29-1.5-1.2-.75.08-1.28.76-1.2,1.5.31,2.72.71,5.56,1.19,8.45.11.66.69,1.13,1.34,1.13.07,0,.15,0,.23-.02.74-.12,1.24-.83,1.12-1.57Zm-3.2-15.22s.04,0,.06,0c.75-.03,1.33-.67,1.3-1.42-.07-1.55-.1-3.07-.1-4.53,0-1.31.03-2.58.08-3.81.03-.75-.55-1.39-1.3-1.42-.72-.02-1.39.55-1.42,1.3-.06,1.27-.08,2.57-.08,3.92,0,1.5.04,3.07.11,4.65.03.73.63,1.3,1.36,1.3Zm.6-16.88c.08.01.15.02.22.02.65,0,1.23-.47,1.34-1.14.47-2.88,1.14-5.56,1.98-7.97.25-.71-.13-1.49-.84-1.73-.71-.25-1.49.13-1.73.84-.89,2.56-1.6,5.39-2.1,8.42-.12.74.38,1.44,1.12,1.56Zm3.46,49.2c.16.62.71,1.03,1.32,1.03.11,0,.22-.01.33-.04.73-.18,1.17-.92.99-1.65-.7-2.78-1.35-5.53-1.91-8.19-.16-.74-.88-1.2-1.61-1.05-.73.16-1.2.88-1.05,1.61.57,2.69,1.23,5.48,1.94,8.28Zm16.4-73.89c.64-.08,1.28-.09,1.95-.12,1.95,0,3.88.34,5.75,1.02.15.06.31.08.46.08.56,0,1.08-.34,1.28-.9.26-.71-.11-1.49-.82-1.74-2.16-.78-4.41-1.18-6.67-1.18h0c-.76,0-1.52.05-2.27.14-.75.09-1.28.77-1.19,1.51.09.75.77,1.28,1.51,1.19Zm-16.95,29.4c-.25.71.12,1.49.83,1.74,2.87,1.01,5.66,1.82,8.28,2.4.1.02.2.03.3.03.62,0,1.19-.43,1.33-1.07.16-.73-.3-1.46-1.03-1.62-2.51-.56-5.19-1.34-7.96-2.31-.71-.25-1.49.12-1.74.83Zm35-17.62c.16.61.71,1.01,1.31,1.01.12,0,.24-.02.36-.05.73-.2,1.15-.94.96-1.67-.78-2.9-2.34-5.61-4.5-7.85-.52-.54-1.39-.56-1.92-.03-.54.52-.56,1.38-.03,1.92,1.84,1.9,3.16,4.21,3.83,6.67Zm-9.33,19.12c-2.25.77-4.91,1.12-7.86,1.05-.75-.03-1.38.57-1.4,1.32-.02.75.57,1.38,1.32,1.4.29,0,.57.01.86.01,2.95,0,5.63-.41,7.95-1.2.71-.24,1.09-1.02.84-1.73-.24-.71-1.02-1.09-1.73-.84Zm11-12.44c-.73-.16-1.46.31-1.62,1.04-.62,2.84-1.68,5.23-3.16,7.09-.47.59-.37,1.44.22,1.91.25.2.55.29.84.29.4,0,.8-.18,1.07-.51,1.74-2.19,2.98-4.95,3.68-8.2.16-.73-.31-1.46-1.04-1.62Zm-33.61-9.51c.44,0,.86-.21,1.13-.6,1.58-2.34,3.44-4.23,5.51-5.63.62-.42.79-1.27.37-1.89-.42-.62-1.27-.79-1.89-.37-2.37,1.6-4.47,3.74-6.25,6.36-.42.62-.26,1.47.36,1.89.23.16.5.23.76.23Zm-17.85,15.17c2.56,1.38,5.14,2.66,7.67,3.8.18.08.37.12.56.12.52,0,1.01-.3,1.24-.8.31-.68,0-1.49-.68-1.8-2.47-1.11-4.99-2.36-7.5-3.72-.66-.36-1.49-.11-1.84.55-.36.66-.11,1.49.55,1.84Zm-25.71-38.23c4.09-4.1-4.68,1.35-6.68-.64-2-2,3.54-10.69-.56-6.58-4.09,4.1-4.86,7.57-2.87,9.56,2,2,6.01,1.77,10.1-2.34Zm121.24,179.57c0,6.06-4.91,10.97-10.97,10.97s-10.97-4.91-10.97-10.97,4.91-10.97,10.97-10.97,10.97,4.91,10.97,10.97Zm-5.51-.85c0-3.53-2.86-6.38-6.38-6.38s-6.38,2.86-6.38,6.38,2.86,6.38,6.38,6.38,6.38-2.86,6.38-6.38Zm-84.1,31.49c-1.86,1.86-1.86,4.87,0,6.73.93.93,2.15,1.4,3.37,1.4s2.44-.47,3.37-1.39c6.97-6.97,18.31-6.97,25.28,0,1.86,1.86,4.87,1.86,6.73,0,1.86-1.86,1.86-4.87,0-6.73-10.68-10.68-28.06-10.68-38.75,0Zm-47.36-41.78c2.19-1.14,4.69-1.36,7.05-.62,1.43.45,2.96-.35,3.41-1.78.45-1.43-.35-2.96-1.78-3.41-3.74-1.18-7.72-.83-11.2.99-3.48,1.81-6.04,4.87-7.22,8.62-.45,1.43.35,2.96,1.78,3.41.27.09.55.13.82.13,1.16,0,2.23-.74,2.59-1.91.74-2.36,2.35-4.28,4.54-5.42Zm139.73,7.33c.27,0,.55-.04.82-.13,1.43-.45,2.23-1.98,1.78-3.41-2.43-7.72-10.69-12.04-18.41-9.6-1.43.45-2.23,1.98-1.78,3.41.45,1.43,1.98,2.23,3.41,1.78,4.87-1.53,10.06,1.18,11.59,6.05.37,1.16,1.44,1.91,2.59,1.91Zm-144.88,3.81c0-6.06,4.91-10.97,10.97-10.97s10.97,4.91,10.97,10.97-4.91,10.97-10.97,10.97-10.97-4.91-10.97-10.97Zm3.65-.85c0,3.53,2.86,6.38,6.38,6.38s6.38-2.86,6.38-6.38-2.86-6.38-6.38-6.38-6.38,2.86-6.38,6.38Zm18.69-157.72c.91.91,1.93,1.87,3.05,2.85.26.23.58.34.9.34.38,0,.76-.16,1.02-.46.49-.57.44-1.43-.13-1.92-1.07-.94-2.05-1.85-2.91-2.72-.53-.53-1.39-.54-1.92,0-.53.53-.54,1.39,0,1.92Zm16.89,12.95c.22.14.47.21.72.21.45,0,.9-.23,1.16-.64.4-.64.2-1.48-.43-1.87-2.41-1.51-4.75-3.08-6.95-4.67-.61-.44-1.46-.3-1.9.3-.44.61-.3,1.46.3,1.9,2.25,1.62,4.63,3.23,7.1,4.77Zm-25.94-22.7c2-2-4-2-7.43-5.42-3.43-3.43-3-8.98-4.99-6.98-1.99,2-.83,6.39,2.6,9.82,3.43,3.43,7.83,4.58,9.82,2.58Zm137.37,101.16h-78.49c-.09-.25-.18-.52-.27-.77-.24-.71-1.02-1.09-1.73-.84-.67.23-1.03.94-.86,1.61h-79.68l-10.81,12.8h185.72l-13.89-12.8Zm-148.6-93.53c4.09-4.1-4.71,1.02-6.7-.98s3.56-10.35-.53-6.25c-4.09,4.1-5.79,9.04-3.8,11.04,2,2,6.94.29,11.03-3.81Zm211.17,194.3h-29.32v14.55s-209.51.67-218.27-4.49c-7.39-4.36-5.84-98.04-5.84-98.04h-3.42v87.98h-30.68c-10.34,0-18.72,8.38-18.72,18.72h0c0,10.34,8.38,18.72,18.72,18.72h287.53c10.34,0,18.72-8.38,18.72-18.72h0c0-10.34-8.38-18.72-18.72-18.72Z" }), /* @__PURE__ */ re.createElement("path", { className: "cls-3", d: "m274.16,260.36c.53.53.53,1.39,0,1.92-.27.27-.61.4-.96.4s-.7-.13-.96-.4c-8.3-8.3-21.8-8.3-30.09,0-.53.53-1.39.53-1.92,0-.53-.53-.53-1.39,0-1.92,9.36-9.36,24.58-9.36,33.94,0Zm-97.05-187.21c-1.35-1.35-1.61-3.53-.71-6.13.78-2.28,2.38-4.7,4.51-6.83,1.93-1.94,4.11-3.42,6.18-4.27-.55-.94-.97-1.91-1.23-2.86-.09-.35-.15-.68-.2-1.01l-5.62-1.9c-.71-.24-1.09-1.01-.85-1.72.24-.71,1.01-1.1,1.72-.85l4.93,1.66c.23-.71.6-1.34,1.11-1.86.52-.52,1.14-.89,1.85-1.12l-1.67-4.92c-.24-.71.14-1.48.85-1.73.71-.24,1.48.14,1.73.85l1.91,5.62c.33.05.67.11,1.02.2.95.25,1.92.68,2.87,1.22.84-2.08,2.33-4.27,4.26-6.19,4.77-4.78,10.34-6.42,12.96-3.82,1.35,1.35,1.61,3.53.71,6.13-.78,2.28-2.38,4.7-4.51,6.83-2.14,2.14-4.61,3.74-6.87,4.52.42,1.1.62,2.18.61,3.18.06,0,.12-.03.18-.03,1.36-.11,2.61.33,3.52,1.23.91.91,1.35,2.16,1.24,3.51-.1,1.28-.69,2.51-1.64,3.47-.96.96-2.19,1.54-3.46,1.65-.14.01-.28.02-.41.02-1.2,0-2.29-.44-3.1-1.25-.91-.91-1.35-2.15-1.24-3.51,0-.06.02-.11.03-.17-.02,0-.05,0-.07,0-.65,0-1.35-.09-2.07-.28-.34-.09-.69-.23-1.03-.36-.77,2.27-2.36,4.74-4.52,6.9-3.25,3.25-6.86,5.05-9.66,5.05-1.32,0-2.46-.4-3.3-1.23Zm24.19-11.45c-.5.5-.81,1.13-.86,1.76-.04.55.11,1.04.45,1.37.33.33.82.5,1.37.45.63-.05,1.26-.36,1.76-.86.5-.5.81-1.13.86-1.76.04-.55-.11-1.04-.45-1.37h0c-.3-.3-.71-.46-1.19-.46-.06,0-.12,0-.18,0-.63.05-1.26.36-1.76.86Zm-3.51-12.55c.31.26.62.52.91.81.82.82,1.52,1.69,2.1,2.58,1.95-.56,4.2-2.01,6.2-4,1.81-1.81,3.22-3.92,3.86-5.79.52-1.52.5-2.76-.06-3.32-1.11-1.11-5.11-.19-9.11,3.81-1.88,1.88-3.27,4.01-3.89,5.91Zm-9.29,3.22c.42,1.6,1.51,3.36,2.98,4.83,1.47,1.47,3.23,2.55,4.83,2.97,1.35.36,2.47.21,3.07-.39,1.25-1.26.5-4.81-2.6-7.9-1.47-1.47-3.23-2.55-4.83-2.97-.49-.13-.95-.19-1.36-.19-.73,0-1.32.2-1.7.58-.6.6-.74,1.72-.38,3.07Zm-9.46,18.86c1.11,1.1,5.11.19,9.11-3.81,1.98-1.98,3.44-4.28,3.99-6.22-.9-.58-1.78-1.27-2.58-2.07-.29-.29-.55-.61-.81-.91-1.88.62-4.04,2.04-5.9,3.9-1.81,1.81-3.22,3.92-3.86,5.79-.52,1.52-.5,2.76.06,3.32Zm136.18,140.83c-.72.23-1.12.99-.89,1.71.23.72.99,1.12,1.71.89,5.58-1.76,11.54,1.36,13.3,6.93.18.58.72.95,1.3.95.14,0,.27-.02.41-.06.72-.23,1.12-.99.89-1.71-2.2-7.01-9.7-10.92-16.71-8.71Zm-110.38,16.16c0,4.27-3.47,7.74-7.74,7.74s-7.74-3.47-7.74-7.74,3.47-7.74,7.74-7.74,7.74,3.47,7.74,7.74Zm-2.72,0c0-2.77-2.25-5.02-5.02-5.02s-5.02,2.25-5.02,5.02,2.25,5.02,5.02,5.02,5.02-2.25,5.02-5.02Zm-3.76-13.57c.71.23,1.48-.17,1.71-.89.23-.72-.17-1.48-.89-1.71-7.01-2.21-14.5,1.71-16.71,8.71-.23.72.17,1.48.89,1.71.14.04.27.06.41.06.58,0,1.11-.37,1.3-.95,1.75-5.58,7.72-8.69,13.3-6.93Zm221.99-58.56c-.06.49-.39.91-.85,1.09l-47.17,18.45v107.25c0,.75-.61,1.36-1.36,1.36h-227.53c-.75,0-1.36-.61-1.36-1.36v-107.25l-47.17-18.45c-.46-.18-.79-.6-.85-1.09-.06-.49.15-.98.55-1.27l38.34-27.86c.35-.25.8-.33,1.21-.2l42.74,13.42h160.61l42.74-13.42c.41-.13.86-.06,1.21.2l38.34,27.86c.4.29.61.78.55,1.27Zm-81.28,17.26h28.6l-28.6-28.53v28.53Zm-161.03,0h158.31v-30.45h-158.31v30.45Zm-23.23-11.91l19.32-19.27-40.15-12.6-35.78,25.99,44.89,17.56,11.71-11.68Zm-8.09,11.91h28.6v-28.53l-28.6,28.53Zm222.88,2.72h-224.81v105.46h224.81v-105.46Zm46.59-20.51l-35.78-25.99-40.14,12.6,31.03,30.95,44.89-17.56Zm-91.14,72.66c0,4.27-3.47,7.74-7.74,7.74s-7.74-3.47-7.74-7.74,3.47-7.74,7.74-7.74,7.74,3.47,7.74,7.74Zm-2.72,0c0-2.77-2.25-5.02-5.02-5.02s-5.02,2.25-5.02,5.02,2.25,5.02,5.02,5.02,5.02-2.25,5.02-5.02Z" })), Ra = w.div`
  height: 440px;
  width: 514px;
  position: relative;
`, Na = w.p`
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
  return /* @__PURE__ */ F(Ra, { onClick: e, children: [
    /* @__PURE__ */ h(La, {}),
    /* @__PURE__ */ h(Na, { children: r })
  ] });
}, za = w.div`
  position: relative;
  display: flex;
`, Ha = w.div`
  position: relative;
  margin-left: ${ze};
  display: flex;
  flex-direction: column;
  contain: paint;
`, Ba = w.div`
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
  onMultiTimeRangeSelect: v,
  clickToAddConfig: C
}) => {
  const [b, x] = he(ja), [m, P] = he(e), [X, L] = he(!1), [j, p] = he(!1), [y, f] = he(""), [_, $] = he(/* @__PURE__ */ new Set()), [S, B] = he(/* @__PURE__ */ new Set()), W = ue([]);
  ge(() => () => W.current.forEach(clearTimeout), []);
  const {
    zoom: O,
    startDate: A,
    isLoading: T,
    config: { includeTakenHoursOnWeekendsInDayView: V, showTooltip: R, showThemeToggle: k, hourFormat: I }
  } = Qe(), q = ue(null), oe = ue(null), [z, N] = he(124), {
    page: Y,
    projectsPerPerson: ne,
    rowsPerItem: M,
    currentPageNum: G,
    pagesAmount: D,
    next: ee,
    previous: Z,
    reset: H
  } = ya(m), { effectiveCategories: g, effectivePage: U } = ke(() => {
    if (t && t.length > 0)
      return { effectiveCategories: t, effectivePage: Y };
    const ie = ua(Y);
    if (ie.categories.length === 0)
      return { effectiveCategories: void 0, effectivePage: Y };
    const de = Y.map((fe) => {
      if (fe.isSubcontract || fe.isUnassigned || fe.capacity == null)
        return fe;
      const we = ie.capacityToCategoryId.get(fe.capacity);
      return we ? { ...fe, categoryId: we } : fe;
    });
    return { effectiveCategories: ie.categories, effectivePage: de };
  }, [t, Y]), E = ae(
    (ie) => {
      if (_.has(ie)) {
        $((fe) => {
          const we = new Set(fe);
          return we.delete(ie), we;
        });
        return;
      }
      if (Bo()) {
        $((fe) => new Set(fe).add(ie));
        return;
      }
      B((fe) => new Set(fe).add(ie));
      const de = setTimeout(() => {
        $((fe) => new Set(fe).add(ie)), B((fe) => {
          const we = new Set(fe);
          return we.delete(ie), we;
        });
      }, 190);
      W.current.push(de);
    },
    [_]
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
    Y.forEach((Oe, st) => fe.set(Oe.id, st));
    const we = [], We = [], ut = [], Ke = [];
    let Dt = 0, gt = -1, Kt = -1;
    const rt = [], ot = (Oe) => {
      for (const st of Oe) {
        const Et = fe.get(st.id) ?? 0, _t = M[Et];
        we.push(st), We.push(_t), ut.push(ne[Et]), Dt += _t;
      }
    };
    for (const Oe of ie)
      if (Oe.type === "unassigned" || Oe.type === "subcontract" || Oe.type === "category" && de) {
        const Et = Oe.type === "unassigned" ? "__unassigned__" : Oe.type === "subcontract" ? it : Oe.category.id, _t = _.has(Et);
        if (Oe.type === "subcontract" && (gt = Ke.length), Oe.type === "unassigned" && (Kt = Ke.length), Ke.push(Dt), _t)
          continue;
        if (Oe.type !== "subcontract") {
          ot(Oe.items);
          continue;
        }
        const { loose: xn, providers: bn } = Vn(Oe.items);
        ot(xn);
        for (const Jt of bn)
          rt.push(Ke.length), Ke.push(Dt), _.has(an(Jt.id)) || ot(Jt.items);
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
  }, [U, g, Y, _, M, ne]), Ue = ke(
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
          L(!1);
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
          V,
          Ke
        );
        x({
          coords: { x: Et, y: _t },
          mouseCoords: Oe,
          resourceIndex: xn,
          disposition: bn,
          reservationData: Jt,
          tileBounds: st
        }), L(!0);
      },
      4
    )
  ), tt = ue(
    Zn((ie, de) => {
      H(), P(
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
    f(de), tt.current.cancel(), de ? tt.current(e, de) : (H(), P(e));
  }, Ae = ae(() => {
    kt.current.cancel(), L(!1);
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
      A,
      le,
      De,
      O,
      I ?? "12h"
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
    A,
    O,
    I,
    e
  ]), ge(() => {
    y ? (tt.current.cancel(), tt.current(e, y)) : P(e);
  }, [e, y]), pn(() => {
    const ie = oe.current;
    if (!ie)
      return;
    const de = () => N(ie.offsetHeight);
    de();
    const fe = new ResizeObserver(de);
    return fe.observe(ie), () => fe.disconnect();
  }, []), /* @__PURE__ */ F(za, { children: [
    /* @__PURE__ */ h(
      bl,
      {
        headerHeight: z,
        data: U,
        categories: g,
        pageNum: G,
        pagesAmount: D,
        rows: M,
        onLoadNext: ee,
        onLoadPrevious: Z,
        searchInputValue: y,
        onSearchInputChange: Be,
        onItemClick: s,
        collapsedGroups: _,
        fadingGroups: S,
        onToggleGroup: E,
        allGroupIds: J,
        onExpandAll: te,
        onCollapseAll: K,
        unassignedCount: Ue
      }
    ),
    /* @__PURE__ */ F(Ha, { children: [
      /* @__PURE__ */ h(
        ql,
        {
          ref: oe,
          zoom: O,
          topBarWidth: c,
          showThemeToggle: k,
          toggleTheme: i
        }
      ),
      e.length ? /* @__PURE__ */ h(
        oa,
        {
          data: me,
          baseData: r || e,
          zoom: O,
          rows: ve,
          ref: q,
          onTileClick: n,
          onTileContextMenu: o && nt,
          onEventDrop: l,
          onEventDrag: a,
          draggableConfig: u,
          onDragStateChange: p,
          onTimeRangeSelect: d,
          onMultiTimeRangeSelect: v,
          clickToAddConfig: C,
          separatorRowIndices: be,
          subcontractSeparatorIndex: se,
          warningSeparatorIndex: Ue > 0 ? pe : -1,
          providerSeparatorIndices: Ne,
          fadingUnitIds: ce
        }
      ) : /* @__PURE__ */ h(Ba, { width: c, children: T ? /* @__PURE__ */ h(qn, { isLoading: T, position: "left" }) : /* @__PURE__ */ h(Fa, {}) }),
      R && /* @__PURE__ */ h(Bd, { tooltipData: b, visible: X && !j })
    ] })
  ] });
}, Ga = w.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 9px 16px 9px ${ze + 16}px;
  border-bottom: 1px solid ${({ theme: e }) => e.colors.border};
  background: ${({ theme: e }) => e.mode === "dark" ? e.colors.primary : "#fff"};
`, Fr = w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: ${({ $at: e }) => e === "end" ? "flex-end" : "flex-start"};
`, Ua = w.span`
  width: 1px;
  height: 20px;
  background: #c8d5cd;
  margin: 0 3px;
`, Xa = w.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
`, zr = w.button`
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
`, Ka = w.button`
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
`, Ja = w.div`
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
`, Hr = w.button`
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
`, qa = w.label`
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
`, Qa = w.span`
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
  const e = document.getElementById(Lo);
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
  return /* @__PURE__ */ F(Ga, { width: 0, children: [
    /* @__PURE__ */ F(Fr, { $at: "start", children: [
      /* @__PURE__ */ F(Xa, { children: [
        /* @__PURE__ */ h(zr, { onClick: n, "aria-label": "Anterior", children: /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "m15 18-6-6 6-6" }) }) }),
        /* @__PURE__ */ h(Ka, { onClick: o, children: "Hoy" }),
        /* @__PURE__ */ h(zr, { onClick: t, "aria-label": "Siguiente", children: /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "m9 18 6-6-6-6" }) }) })
      ] }),
      e.showViewSwitcher !== !1 && /* @__PURE__ */ F(Ie, { children: [
        /* @__PURE__ */ h(Ua, {}),
        /* @__PURE__ */ F(Ja, { children: [
          /* @__PURE__ */ h("button", { className: r === 2 ? "on" : "", onClick: () => s(2), children: "Día" }),
          /* @__PURE__ */ h("button", { className: r === 0 ? "on" : "", onClick: () => s(0), children: "Semana" }),
          /* @__PURE__ */ h("button", { className: r === 1 ? "on" : "", onClick: () => s(1), children: "Mes" })
        ] })
      ] }),
      e.showJumpToDate !== !1 && /* @__PURE__ */ F(qa, { children: [
        /* @__PURE__ */ F(Ht, { children: [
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
              var d, v;
              try {
                (v = (d = u.currentTarget).showPicker) == null || v.call(d);
              } catch {
              }
            },
            onChange: (u) => u.target.value && i(u.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ F(Fr, { $at: "end", children: [
      e.showFilterButton !== !1 && a >= 0 && /* @__PURE__ */ F(Hr, { $primary: !!a, onClick: c, children: [
        /* @__PURE__ */ h(Ht, { children: /* @__PURE__ */ h("path", { d: "M4 6.5h16l-6 7v4.5l-4 2v-6.5z" }) }),
        "Filtros",
        !!a && /* @__PURE__ */ h(Qa, { children: a })
      ] }),
      e.showFullscreenButton !== !1 && /* @__PURE__ */ F(Hr, { onClick: ec, children: [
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
w.button`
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
const vc = w.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${Yo}px;
  box-sizing: border-box;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 16px 8px;
  border-top: 1px solid #e0e8e3;
  background: #f3f7f4;
  font-family: ${Ve};
`, xc = w.div`
  flex: none;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #74897f;
  white-space: nowrap;
  line-height: 1.3;
`, bc = w.div`
  position: relative;
  flex: 1;
  height: 40px;
  background: #fff;
  border: 1px solid #c8d5cd;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
`, wc = w.div`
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
`, Sc = w.span`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 1px;
  background: #e0e8e3;
`, Cc = w.div`
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 5px;
  top: 18px;
  display: flex;
  align-items: flex-end;
  gap: 2px;
`, $c = w.div`
  flex: 1;
  border-radius: 2px 2px 0 0;
  min-height: 3px;
`, Mc = w.div`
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
`, kc = w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  background: rgba(15, 125, 102, 0.1);
  border: 1.6px solid ${({ theme: e }) => e.colors.today};
  border-radius: 6px;
  pointer-events: none;
`, Dc = w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  background: rgba(58, 76, 70, 0.06);
  border: 1.4px dashed #7d938b;
  border-radius: 6px;
  z-index: 1;
  pointer-events: none;
`, Ec = w.div`
  position: absolute;
  top: 16px;
  bottom: 0;
  width: 1px;
  background: #3a4c46;
  z-index: 3;
  pointer-events: none;
`, _c = w.div`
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
`, Br = "#cdd8d2", Wr = [178, 216, 195], Tc = [15, 125, 102], Pc = (e) => {
  const r = Math.min(1, Math.max(0, e)), t = (n) => Math.round(Wr[n] + (Tc[n] - Wr[n]) * r);
  return `rgb(${t(0)}, ${t(1)}, ${t(2)})`;
}, Ac = () => {
  const { date: e, zoom: r, data: t, goToDate: n, config: o } = Qe(), s = mt(), i = ue(null), [c, l] = he(null), a = ke(
    () => Array.from({ length: 12 }, ($, S) => _e().month(S).format("MMM").toUpperCase()),
    [s]
  ), u = ke(() => _e().startOf("day"), []), { domainStart: d, domainEnd: v, domainDays: C } = ke(() => {
    const $ = u.subtract(3, "month").startOf("month"), S = u.add(9, "month").endOf("month");
    return { domainStart: $, domainEnd: S, domainDays: S.diff($, "day") + 1 };
  }, [u]), b = ($) => $.diff(d, "day") / C * 100, x = ($) => Math.min(100, Math.max(0, $)), m = ke(() => {
    const $ = [];
    let S = d.startOf("month");
    for (; S.isBefore(v); )
      $.push(S), S = S.add(1, "month");
    return $;
  }, [d, v]), P = o == null ? void 0 : o.yearCounts, X = ke(() => {
    const $ = Math.ceil(C / 7), S = new Array($).fill(0), B = (k) => {
      const I = k.diff(d, "day");
      return I < 0 || I >= C ? -1 : Math.floor(I / 7);
    };
    if (P && P.length)
      for (const k of P) {
        const I = B(Q(k.date));
        I >= 0 && (S[I] += k.count);
      }
    else
      for (const k of t ?? [])
        for (const I of k.data ?? []) {
          const q = B(Q(I.startDate));
          q >= 0 && (S[q] += 1);
        }
    const W = Math.max(0, ...S);
    if (W <= 0)
      return S.map(() => ({ h: 0, color: Br }));
    const O = S.filter((k) => k > 0).sort((k, I) => k - I), A = O.length >> 1, T = O.length % 2 ? O[A] : (O[A - 1] + O[A]) / 2, V = T > 0 ? W / T : 1, R = Math.min(1, Math.max(0.45, 1 / (1 + Math.log2(Math.max(1, V)))));
    return S.map(
      (k) => k > 0 ? { h: Math.min(100, 100 * Math.pow(k / W, R)), color: Pc(k / W) } : { h: 0, color: Br }
    );
  }, [t, P, d, C]), L = b(u), j = ($) => {
    const { startDate: S, endDate: B } = yn($, r), W = x(b(S));
    return { left: W, width: x(b(B)) - W, startDate: S, endDate: B };
  }, p = j(e), y = c ? j(c.d) : null, f = ($) => `${$.date()} ${a[$.month()]}`, _ = ($) => {
    var W;
    const S = (W = i.current) == null ? void 0 : W.getBoundingClientRect();
    if (!S)
      return null;
    const B = Math.min(1, Math.max(0, ($ - S.left) / S.width));
    return { f: B, d: d.add(Math.round(B * (C - 1)), "day") };
  };
  return /* @__PURE__ */ F(vc, { "data-tour": "planner-navegar", children: [
    /* @__PURE__ */ F(xc, { children: [
      "Navegar",
      /* @__PURE__ */ h("br", {}),
      "por fecha"
    ] }),
    /* @__PURE__ */ F(
      bc,
      {
        ref: i,
        onClick: ($) => {
          const S = _($.clientX);
          S && n(S.d.toDate());
        },
        onMouseMove: ($) => {
          const S = _($.clientX);
          S && l({ left: S.f * 100, d: S.d });
        },
        onMouseLeave: () => l(null),
        children: [
          /* @__PURE__ */ h(wc, { children: m.map(($, S) => /* @__PURE__ */ h("span", { style: { left: `${b($)}%` }, children: S === 0 || $.month() === 0 ? `${a[$.month()]} ${$.format("YY")}` : a[$.month()] }, S)) }),
          m.map(
            ($, S) => S === 0 ? null : /* @__PURE__ */ h(Sc, { style: { left: `${b($)}%` } }, S)
          ),
          /* @__PURE__ */ h(Cc, { children: X.map(($, S) => /* @__PURE__ */ h($c, { style: { height: `${$.h}%`, background: $.color } }, S)) }),
          /* @__PURE__ */ h(kc, { style: { left: `${p.left}%`, width: `${p.width}%` } }),
          /* @__PURE__ */ h(Mc, { style: { left: `${x(L)}%` }, children: /* @__PURE__ */ h("span", { children: "HOY" }) }),
          c && y && /* @__PURE__ */ F(Ie, { children: [
            /* @__PURE__ */ h(Dc, { style: { left: `${y.left}%`, width: `${y.width}%` } }),
            /* @__PURE__ */ h(Ec, { style: { left: `${c.left}%` } }),
            /* @__PURE__ */ h(_c, { style: { left: `${c.left}%` }, children: `Ir a ${f(c.d)}` })
          ] })
        ]
      }
    )
  ] });
}, Uo = Qn(/* @__PURE__ */ new Map()), Oc = () => lt(Uo), Ic = 10500, Yc = 60, Lc = 600, Rc = (e) => {
  var l;
  const r = document.getElementById(ct), t = r == null ? void 0 : r.querySelector(`[data-segment-id="${CSS.escape(e)}"]`);
  if (!r || !t)
    return !1;
  const n = r.getBoundingClientRect(), o = (l = document.getElementById(Ao)) == null ? void 0 : l.getBoundingClientRect(), s = t.getBoundingClientRect(), i = Math.max((o == null ? void 0 : o.bottom) ?? n.top, n.top, 0), c = Math.min(n.bottom, window.innerHeight);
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
        return l.forEach((v, C) => {
          var b;
          ((b = d.get(C)) == null ? void 0 : b.key) === c && d.delete(C);
        }), d;
      });
    }, Ic);
    return n.current.add(a), i.map((u) => u.segmentId);
  }, []);
  return { pulses: e, pulseTiles: o };
}, Fc = w.div`
  position: absolute;
  inset: 0;
  background-color: ${({ theme: e }) => e.colors.gridBackground};
`, zc = w.div`
  position: absolute;
  top: 0;
  bottom: ${({ $footer: e }) => e ? Yo : 0}px;
  left: 0;
  right: 0;
  display: flex;
  overflow-x: ${({ showScroll: e }) => e ? "scroll" : "hidden"};
  background-color: ${({ theme: e }) => e.colors.gridBackground};
`, Hc = w.div`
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
  onTimeRangeSelect: v,
  onMultiTimeRangeSelect: C,
  clickToAddConfig: b
}) => {
  const { goToDate: x, handleGoToday: m, zoomIn: P, zoomOut: X, zoom: L } = Qe(), { pulses: j, pulseTiles: p } = Nc();
  return po(
    d,
    () => ({
      goToDate: x,
      goToToday: m,
      setZoom: (y) => {
        if (!Fo(y))
          return;
        const f = y - L;
        if (f > 0)
          for (let _ = 0; _ < f; _++)
            P();
        else
          for (let _ = 0; _ < Math.abs(f); _++)
            X();
      },
      pulseTiles: p
    }),
    [x, m, L, P, X, p]
  ), /* @__PURE__ */ h(Uo.Provider, { value: j, children: /* @__PURE__ */ h(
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
      onTimeRangeSelect: v,
      onMultiTimeRangeSelect: C,
      clickToAddConfig: b
    }
  ) });
}, Ou = er(function({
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
  onItemClick: v,
  isLoading: C,
  onEventDrop: b,
  onEventDrag: x,
  draggableConfig: m,
  onTimeRangeSelect: P,
  onMultiTimeRangeSelect: X,
  clickToAddConfig: L,
  now: j
}, p) {
  var k;
  gi(j);
  const y = ke(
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
  ), f = ue(null), _ = ue(null), [$, S] = he((k = f.current) == null ? void 0 : k.clientWidth), B = ke(() => s ? Q(s) : _e(), [s]), [W, O] = he(y.defaultTheme ?? "light"), A = () => {
    O(W === "light" ? "dark" : "light");
  }, T = W === "light" ? vi : xi, V = y.theme ? y.theme[T.mode] : {}, R = {
    ...T,
    colors: {
      ...T.colors,
      ...V
    }
  };
  return po(
    p,
    () => ({
      goToDate: (I) => {
        var q;
        return (q = _.current) == null ? void 0 : q.goToDate(I);
      },
      goToToday: () => {
        var I;
        return (I = _.current) == null ? void 0 : I.goToToday();
      },
      setZoom: (I) => {
        var q;
        return (q = _.current) == null ? void 0 : q.setZoom(I);
      },
      pulseTiles: (I) => {
        var q;
        return ((q = _.current) == null ? void 0 : q.pulseTiles(I)) ?? [];
      }
    }),
    []
  ), pn(() => {
    const I = () => {
      f.current && S(f.current.clientWidth);
    };
    I(), window.addEventListener("resize", I);
    let q;
    const oe = f.current;
    return oe && typeof ResizeObserver < "u" && (q = new ResizeObserver(I), q.observe(oe)), () => {
      window.removeEventListener("resize", I), q == null || q.disconnect();
    };
  }, []), /* @__PURE__ */ F(Ie, { children: [
    /* @__PURE__ */ h(yi, {}),
    /* @__PURE__ */ h(Ks, { theme: R, children: /* @__PURE__ */ h(Ya, { lang: y.lang, translations: y.translations, children: /* @__PURE__ */ h(
      Ui,
      {
        data: r,
        isLoading: !!C,
        config: y,
        onRangeChange: i,
        defaultStartDate: B,
        handleToggleDisplayActiveUnits: a,
        onClearFilterData: u,
        toolbarActions: d,
        children: /* @__PURE__ */ F(Fc, { id: Lo, children: [
          /* @__PURE__ */ h(
            zc,
            {
              showScroll: !!r.length,
              $footer: y.showOverview !== !1 && !!r.length,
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
                  onItemClick: v,
                  toggleTheme: A,
                  onEventDrop: b,
                  onEventDrag: x,
                  draggableConfig: m,
                  schedulerRef: _,
                  onTimeRangeSelect: P,
                  onMultiTimeRangeSelect: X,
                  clickToAddConfig: L
                }
              ) })
            }
          ),
          y.showOverview !== !1 && !!r.length && /* @__PURE__ */ h(Ac, {})
        ] })
      }
    ) }) })
  ] });
}), Wc = w.div`
  padding: 4px 11px 0;
  width: 100%;
  border-top: ${({ intent: e, theme: r }) => e === "next" ? `1px solid ${r.colors.border}` : "none"};
`, jc = w.button`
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
`, Zc = w.div`
  position: absolute;
  max-height: 16px;
  margin: 0 4px 0 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`, Vc = w.p`
  ${zt}
  margin-left: 14px;
  width: 100%;
  text-align: center;
`, jr = ({
  intent: e,
  onClick: r,
  icon: t,
  isVisible: n,
  pageNum: o,
  pagesAmount: s
}) => {
  const { loadNext: i, loadPrevious: c } = mt(), l = e === "next" ? `${i} ${o + 2}/${s}` : `${c} ${o}/${s}`;
  return /* @__PURE__ */ h(Wc, { intent: e, children: /* @__PURE__ */ F(jc, { onClick: r, isVisible: n, children: [
    t && /* @__PURE__ */ h(Zc, { children: t }),
    /* @__PURE__ */ h(Vc, { children: l })
  ] }) });
}, Gc = w.div`
  min-width: ${ze + "px"};
  max-width: ${ze + "px"};
  min-height: 100vh;
  position: sticky;
  left: 0;
  background-color: ${({ theme: e }) => e.colors.background};
  box-shadow: 0px 4px 15px rgba(39, 55, 75, 0.16);
  z-index: 2;
`, Uc = w.div`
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
`, Xc = w.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding-right: 10px;
`, Kc = w.input`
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
`, Jc = w.div`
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
`, tn = w.div`
  ${({ $fading: e }) => e && Ct`
      opacity: 0;
      @media (prefers-reduced-motion: no-preference) {
        animation: ${qc} 180ms ease forwards;
      }
    `}
`, Qc = w.button`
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
`, tl = w.div`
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
`, nl = w.div`
  display: flex;
  align-items: center;
`, rl = w.div`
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
`, ol = w.img`
  object-fit: cover;
  height: 100%;
  width: 100%;
`, sl = w.div`
  display: flex;
  flex-direction: column;
  flex: 1 0 0;
`, Zr = w.p`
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
`, il = w.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 3px;
  line-height: 1;
  max-width: 148px;
`, al = w.span`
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
`, cl = w.span`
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
`, ll = (e) => !!e && /^(https?:|data:|blob:|\/)/.test(e), dl = () => /* @__PURE__ */ F("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": !0, children: [
  /* @__PURE__ */ h("circle", { cx: "9", cy: "8", r: "3.2" }),
  /* @__PURE__ */ h("path", { d: "M3.4 19c0-3.3 2.5-5.3 5.6-5.3s5.6 2 5.6 5.3z" }),
  /* @__PURE__ */ h("circle", { cx: "16.8", cy: "8.6", r: "2.5" }),
  /* @__PURE__ */ h("path", { d: "M15.2 14c2.5.1 4.4 1.9 4.4 5h-2.8" })
] }), ul = () => /* @__PURE__ */ F("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: [
  /* @__PURE__ */ h("rect", { x: "4.5", y: "2.5", width: "15", height: "17.5", rx: "3.4" }),
  /* @__PURE__ */ h("rect", { x: "6.6", y: "4.6", width: "10.8", height: "2.4", rx: ".7", fill: "#fff", fillOpacity: ".5" }),
  /* @__PURE__ */ h("rect", { x: "6.6", y: "8.6", width: "10.8", height: "5", rx: "1.3", fill: "#fff", fillOpacity: ".92" }),
  /* @__PURE__ */ h("circle", { cx: "7.4", cy: "17.4", r: "1.05", fill: "#fff", fillOpacity: ".92" }),
  /* @__PURE__ */ h("circle", { cx: "16.6", cy: "17.4", r: "1.05", fill: "#fff", fillOpacity: ".92" })
] }), fl = () => /* @__PURE__ */ F("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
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
    children: /* @__PURE__ */ F(nl, { children: [
      /* @__PURE__ */ h(rl, { $provider: o, children: ll(r.icon) ? /* @__PURE__ */ h(ol, { src: r.icon, alt: "" }) : o && !s ? /* @__PURE__ */ h(fl, {}) : /* @__PURE__ */ h(ul, {}) }),
      /* @__PURE__ */ F(sl, { children: [
        /* @__PURE__ */ h(Zr, { isMain: !0, children: r.title }),
        r.capacity != null || r.plate ? /* @__PURE__ */ F(il, { children: [
          r.capacity != null && /* @__PURE__ */ F(al, { title: `${r.capacity} pasajeros`, children: [
            /* @__PURE__ */ h(dl, {}),
            r.capacity
          ] }),
          r.plate && /* @__PURE__ */ h(cl, { title: r.plate, children: r.plate })
        ] }) : r.subtitle && /* @__PURE__ */ h(Zr, { children: r.subtitle })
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
}, ml = w.div`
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
`, gl = w.span`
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
`, yl = w.span`
  font-size: 9.5px;
  font-weight: 700;
  opacity: 0.75;
  color: ${({ theme: e, $variant: r }) => vt(e, r).text};
  flex-shrink: 0;
`, vl = w.span`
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
`, xl = w.div`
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
  return /* @__PURE__ */ F(ml, { $variant: o, $tone: s, onClick: n, title: e, children: [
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
    s ? /* @__PURE__ */ F(vl, { $tone: s, $pulse: s === "warning" && t, children: [
      /* @__PURE__ */ h("svg", { width: "10", height: "10", viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", children: s === "ok" ? /* @__PURE__ */ h(
        "path",
        {
          d: "M2.5 6.5L5 9L9.5 3.5",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      ) : /* @__PURE__ */ F(Ie, { children: [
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
  fadingGroups: v,
  onToggleGroup: C,
  allGroupIds: b,
  onExpandAll: x,
  onCollapseAll: m,
  unassignedCount: P
}) => {
  const [X, L] = he(!1), j = mt(), p = () => L((k) => !k), y = r ? [...r].sort((k, I) => k.maxPassengers - I.maxPassengers) : [], f = y.length > 0, _ = b.length > 0, $ = _ && d.size === b.length;
  _ && d.size;
  const S = e.filter((k) => k.isUnassigned), B = j.unassigned ?? "No unit assigned", W = e.filter((k) => k.isSubcontract), O = j.subcontract ?? "Subcontract", A = Vn(W), T = (k) => {
    const I = e.indexOf(k);
    return /* @__PURE__ */ h(
      hl,
      {
        id: k.id,
        item: k.label,
        rows: n[I],
        onItemClick: u,
        isSubcontract: k.isSubcontract,
        nested: !!k.provider
      },
      k.id
    );
  }, V = (k) => {
    const I = e.filter(
      (N) => !N.isSubcontract && N.categoryId === k.id
    );
    if (I.length === 0)
      return null;
    const q = d.has(k.id), oe = v.has(k.id), z = k.name;
    return /* @__PURE__ */ F("div", { children: [
      /* @__PURE__ */ h(
        nn,
        {
          label: z,
          count: I.length,
          isCollapsed: q || oe,
          onToggle: () => C(k.id),
          variant: "category"
        }
      ),
      !q && /* @__PURE__ */ h(tn, { $fading: oe, children: I.map(T) })
    ] }, k.id);
  }, R = e.filter(
    (k) => !k.isSubcontract && !k.isUnassigned && (!k.categoryId || !f)
  );
  return /* @__PURE__ */ F(Gc, { children: [
    /* @__PURE__ */ F(Uc, { $height: t, children: [
      /* @__PURE__ */ F(Xc, { children: [
        /* @__PURE__ */ F(Jc, { isFocused: X, children: [
          /* @__PURE__ */ h(
            Kc,
            {
              placeholder: j.search,
              value: l,
              onChange: a,
              onFocus: p,
              onBlur: p
            }
          ),
          /* @__PURE__ */ h($n, { iconName: "search" })
        ] }),
        _ && /* @__PURE__ */ h(
          Qc,
          {
            title: $ ? "Expand all" : "Collapse all",
            onClick: $ ? x : m,
            $allCollapsed: $,
            children: /* @__PURE__ */ h("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", children: $ ? /* @__PURE__ */ F(Ie, { children: [
              /* @__PURE__ */ h("path", { d: "M4 6.5L8 3L12 6.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
              /* @__PURE__ */ h("path", { d: "M4 13L8 9.5L12 13", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }) : /* @__PURE__ */ F(Ie, { children: [
              /* @__PURE__ */ h("path", { d: "M4 3L8 6.5L12 3", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
              /* @__PURE__ */ h("path", { d: "M4 9.5L8 13L12 9.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }) })
          }
        )
      ] }),
      /* @__PURE__ */ h(
        jr,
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
    S.length > 0 && /* @__PURE__ */ F(Ie, { children: [
      /* @__PURE__ */ h(
        nn,
        {
          label: B,
          count: P,
          isCollapsed: d.has("__unassigned__") || v.has("__unassigned__"),
          onToggle: () => C("__unassigned__"),
          variant: "unassigned"
        }
      ),
      !d.has("__unassigned__") && /* @__PURE__ */ h(tn, { $fading: v.has("__unassigned__"), children: S.map(T) })
    ] }),
    f ? y.map(V) : R.map(T),
    f && R.length > 0 && R.map(T),
    W.length > 0 && /* @__PURE__ */ F(Ie, { children: [
      /* @__PURE__ */ h(
        nn,
        {
          label: O,
          count: W.length,
          isCollapsed: d.has(it) || v.has(it),
          onToggle: () => C(it),
          variant: "subcontract"
        }
      ),
      !d.has(it) && /* @__PURE__ */ F(tn, { $fading: v.has(it), children: [
        A.loose.map(T),
        A.providers.map((k) => {
          const I = an(k.id);
          return /* @__PURE__ */ F("div", { children: [
            /* @__PURE__ */ h(
              nn,
              {
                label: k.name,
                count: k.items.length,
                isCollapsed: d.has(I) || v.has(I),
                onToggle: () => C(I),
                variant: "provider"
              }
            ),
            !d.has(I) && /* @__PURE__ */ h(tn, { $fading: v.has(I), children: k.items.map(T) })
          ] }, I);
        })
      ] })
    ] }),
    /* @__PURE__ */ h(
      jr,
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
}, wl = w.div`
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
}`, Cl = w.div`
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
    topText: v,
    bottomText: C,
    strokeStyle: b,
    labelBetweenCells: x
  } = e;
  t.beginPath();
  const m = b ?? (r.mode === "dark" ? r.colors.border : "#E4EAE7");
  if (t.strokeStyle = m, t.setLineDash([]), l && a && c) {
    t.fillStyle = r.colors.gridBackground, t.fillRect(n, o, s, i), x ? (t.moveTo(n, o), t.lineTo(n + s, o), t.stroke(), t.moveTo(n, o + i), t.lineTo(n + s, o + i), t.stroke(), t.moveTo(n + s / 2, o + i), t.lineTo(n + s / 2, o + i - 5), t.stroke()) : (t.moveTo(n, o + i - 0.5), t.lineTo(n + s, o + i - 0.5), t.stroke()), t.font = a;
    const P = n + s / 2 - t.measureText(l).width / 2;
    t.textBaseline = "middle", t.fillStyle = r.mode === "dark" ? r.colors.textPrimary : "#184546", t.fillText(l, P, c);
  }
  if (u && d && v && C) {
    t.fillStyle = d, t.fillRect(n, o, s, i), t.beginPath(), t.moveTo(n, o + i - 0.5), t.lineTo(n + s, o + i - 0.5), t.stroke(), t.font = v.font;
    const P = n + s / 2 - t.measureText(v.label).width / 2;
    t.fillStyle = v.color, t.fillText(v.label, P, v.y), t.font = C.font;
    const X = n + s / 2 - t.measureText(C.label).width / 2;
    t.fillStyle = C.color, t.fillText(C.label, X, C.y);
  }
}, Ml = (e, r, t, n, o = Mt) => {
  const s = et + o, i = s + 13, c = s + 27;
  let l = 0;
  for (let a = 0; a < r; a++) {
    const u = No(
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
      const b = l + Pe / 2, x = i - 13 / 2;
      e.save(), e.fillStyle = n.colors.today, e.beginPath(), e.roundRect ? e.roundRect(b - 30 / 2, x, 30, 13, 5) : e.rect(b - 30 / 2, x, 30, 13), e.fill(), e.fillStyle = "#fff", e.font = `800 8.5px ${Ve}`, e.textAlign = "center", e.textBaseline = "middle", e.fillText("HOY", b, x + 13 / 2 + 0.5), e.restore();
    }
    l += Pe;
  }
}, kl = (e, r, t, n) => {
  let o = -(t.dayOfMonth - 1) * Xe;
  const s = et;
  let c = t.month;
  for (let l = 0; l < r; l++) {
    c >= Po && (c = 0);
    const a = Ro(t, l) * Xe;
    dt(
      {
        ctx: e,
        x: o,
        y: s,
        width: a,
        height: Mt,
        textYPos: Io,
        label: _e().month(c).format("MMMM").toUpperCase(),
        font: pt.bottomRow.number
      },
      n
    ), o += a, c++;
  }
}, Dl = " ".repeat(98), El = (e, r, t) => {
  const o = Q(`${r.year}-${r.month + 1}-${r.dayOfMonth}`);
  let s = -r.dayOfMonth * Pe + Pe;
  for (let i = 0; i < Po; i++) {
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
    let d = (c + a) % Tr;
    d <= 0 && (d += Tr), u !== 1 && a === 0 && (l = -u * Pe + Pe), dt(
      {
        ctx: e,
        x: l,
        y: s,
        width: o,
        height: Mt,
        textYPos: Io,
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
  let c = 0, l = 0, a = (Or(s) - t + 1) * Xe, u = 0;
  for (; c + u <= i; )
    l > 0 && (a = Or(s + l) * Xe), u + a > i && l > 0 && (a = Math.ceil((i - u) / Xe) * Xe), dt(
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
    const v = Q(
      `${t.year}-${t.month + 1}-${t.dayOfMonth}T${t.hour}:00:00`
    ), b = Q(`${t.year}-${t.month + d + 1}-01T:23:59:59`).endOf("month"), x = b.format("MMMM").toUpperCase(), m = b.diff(v, "hour") + 1, P = d === 0 ? m * Re : r * Re;
    dt(
      {
        ctx: e,
        x: u,
        y: 0,
        width: P,
        height: Ft,
        textYPos: ir,
        label: x,
        font: pt.topRow
      },
      n
    ), u += P;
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
}, Nl = w.div`
  position: sticky;
  top: 0;
  /* Rows must scroll BEHIND the day-header. Tiles now isolate their internal z-indexes (stripe 3 / cluster 6), but as a
     defensive margin keep the header above the tiles' escaping max (6) in case a host stacking context defeats them. */
  z-index: 10;
`, Fl = w.div`
  position: sticky;
  left: 0;
  width: ${({ $width: e }) => e}px;
  z-index: 3;
`, zl = w.div`
  height: ${({ $height: e }) => e ?? un}px;
  display: block;
`, Hl = w.canvas``, Bl = {
  transfer: /* @__PURE__ */ F(Ie, { children: [
    /* @__PURE__ */ h("path", { d: "M4 8h13l-3-3" }),
    /* @__PURE__ */ h("path", { d: "M20 16H7l3 3" })
  ] }),
  sun: /* @__PURE__ */ F(Ie, { children: [
    /* @__PURE__ */ h("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ h("path", { d: "M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" })
  ] }),
  tour: /* @__PURE__ */ F(Ie, { children: [
    /* @__PURE__ */ h("path", { d: "M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z" }),
    /* @__PURE__ */ h("circle", { cx: "12", cy: "10", r: "2.4" })
  ] }),
  person: /* @__PURE__ */ F(Ie, { children: [
    /* @__PURE__ */ h("circle", { cx: "12", cy: "7.5", r: "3.4" }),
    /* @__PURE__ */ h("path", { d: "M4.5 20c0-4 3.4-6.4 7.5-6.4S19.5 16 19.5 20z" })
  ] }),
  check: /* @__PURE__ */ h("path", { d: "M20 6 9 17l-5-5" }),
  warn: /* @__PURE__ */ F(Ie, { children: [
    /* @__PURE__ */ h("path", { d: "M12 3 2 20h20z" }),
    /* @__PURE__ */ h("path", { d: "M12 9v5M12 17h.01" })
  ] }),
  clock: /* @__PURE__ */ F(Ie, { children: [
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
}, jl = (e, r) => e === "lost" ? Ze.crit : e === "confirmed" ? Ze.ok : r === "notificado" ? Ze.info : Ze.warn, Zl = w.div`
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 8px 16px 8px ${ze + 16}px;
  border-bottom: 1px solid ${({ theme: e }) => e.colors.border};
  background: ${({ theme: e }) => e.colors.gridBackground};
  overflow-x: auto;
`, Vr = w.span`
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
`, rn = w.span`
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
`, Vl = w.span`
  display: inline-flex;
  align-items: center;
  font-size: 9px;
  font-weight: 800;
  color: ${({ theme: e }) => e.colors.subcontractText};
  background: ${({ theme: e }) => e.colors.subcontractBg};
  border: 1px solid ${({ theme: e }) => e.colors.subcontractBorder};
  padding: 1px 5px;
  border-radius: 5px;
`, Gl = w.span`
  width: 1px;
  height: 16px;
  background: ${({ theme: e }) => e.colors.border};
  flex: none;
`, Ul = w.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 600;
  color: #3a4c46;
  white-space: nowrap;
  flex: none;
`, Xl = w.span`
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
], Jl = () => /* @__PURE__ */ F(Zl, { children: [
  /* @__PURE__ */ h(Vr, { children: "Leyenda" }),
  /* @__PURE__ */ F(rn, { children: [
    /* @__PURE__ */ h(je, { name: "transfer" }),
    " Transfer"
  ] }),
  /* @__PURE__ */ F(rn, { children: [
    /* @__PURE__ */ h(je, { name: "sun" }),
    " Gira 1 día"
  ] }),
  /* @__PURE__ */ F(rn, { children: [
    /* @__PURE__ */ h(je, { name: "tour" }),
    " Gira multidía"
  ] }),
  /* @__PURE__ */ F(rn, { children: [
    /* @__PURE__ */ h(Vl, { children: "SUB" }),
    " Subcontrato"
  ] }),
  /* @__PURE__ */ h(Gl, {}),
  /* @__PURE__ */ F(Vr, { children: [
    "Estado ",
    /* @__PURE__ */ h("em", { children: "ícono en la esquina" })
  ] }),
  Kl.map((e) => /* @__PURE__ */ F(Ul, { children: [
    /* @__PURE__ */ h(Xl, { style: { color: e.color }, children: /* @__PURE__ */ h(je, { name: e.icon, strokeWidth: e.icon === "check" ? 2.6 : 2.2 }) }),
    e.label
  ] }, e.label))
] }), ql = er(function({ zoom: r, topBarWidth: t, showThemeToggle: n, toggleTheme: o }, s) {
  const { week: i } = mt(), { date: c, cols: l, dayOfYear: a, startDate: u, config: d } = Qe(), v = ue(null), C = mn(), b = d.showWeekRow !== !1, x = d.hourFormat ?? "12h", m = r === 2 ? bi : r === 1 && !b ? et + Ot : un, P = ae(
    (X) => {
      const L = dr(), j = m + 1;
      Ho(X, L, j), Rl(X, r, l, u, i, a, C, b, x);
    },
    [l, a, u, i, r, C, b, x, m]
  );
  return ge(() => {
    if (!v.current)
      return;
    const X = v.current.getContext("2d");
    if (!X)
      return;
    const L = () => P(X);
    return window.addEventListener("resize", L), () => window.removeEventListener("resize", L);
  }, [P]), ge(() => {
    const X = v.current;
    if (!X)
      return;
    X.style.letterSpacing = "1px";
    const L = X.getContext("2d");
    L && P(L);
  }, [c, r, P]), /* @__PURE__ */ F(Nl, { ref: s, children: [
    (d.showTopbar !== !1 || d.showLegend !== !1) && /* @__PURE__ */ F(Fl, { $width: t, children: [
      d.showTopbar !== !1 && /* @__PURE__ */ h(tc, { width: t, showThemeToggle: n, toggleTheme: o }),
      d.showLegend !== !1 && /* @__PURE__ */ h(Jl, {})
    ] }),
    /* @__PURE__ */ h(zl, { $height: m, id: Ao, children: /* @__PURE__ */ h(Hl, { ref: v }) })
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
  const i = e * ye + wi, c = r.hour(), l = t.hour();
  let a, u, d, v;
  switch (s) {
    case 2: {
      a = Q(n), u = Q(o), d = Q(r).hour(c).minute(0), v = Q(t).hour(l).minute(0);
      break;
    }
    default: {
      a = Q(n).hour(0).minute(0), u = Q(o).hour(23).minute(59), d = r, v = t;
      break;
    }
  }
  return {
    ...Ql(
      { startDate: a, endDate: u },
      { startDate: d, endDate: v },
      s
    ),
    y: i
  };
}, Xo = (e) => {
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
w.div`
  margin: 10px 16px;
  position: relative;
  display: flex;
  font-size: 10px;
  letter-spacing: 0.5px;
  line-height: 12px;
`;
w.p`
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
`, rd = w.button`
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
`, od = w.div`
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
`, Gr = w.div`
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  line-height: 1.12;
  ${({ $pad: e }) => e && "padding-right: 24px;"}
`, sd = w.span`
  flex: none;
  opacity: 0.95;
  display: inline-flex;
  & svg {
    width: 15px;
    height: 15px;
  }
`, id = w.span`
  ${$t}
  flex: 0 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 550;
`, ad = w.span`
  ${$t}
  flex: 0 1 auto;
  min-width: 0;
  font-size: 10.5px;
  font-weight: 600;
  opacity: 0.92;
`, cd = w.span`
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
`, ld = w.div`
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
`, Ur = w.div`
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 4px;
  top: ${({ $sm: e }) => e ? "3px" : "5px"};
  right: ${({ $sm: e }) => e ? "3px" : "6px"};
`, Xr = w.span`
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
`, Kr = w.span`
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
`, pd = w.span`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  --pulse-ring: ${({ $color: e }) => e};
  --pulse-glow: ${({ $color: e }) => `${e}73`};
  animation:
    ${dd} 2160ms ease-out var(--pulse-delay, 0ms) both,
    ${ud} 9600ms linear var(--pulse-delay, 0ms) both;
`, md = w.span`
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
`, gd = w.div`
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
`, Jr = w.span`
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
`, vd = w.div`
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
`, xd = w.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 10px;
  min-width: 0;
`, bd = w.div`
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
`, wd = w.div`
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
`, Sd = w.span`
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
`, Cd = w.span`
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
  dimmed: v = !1,
  leaving: C = !1,
  ghost: b = !1,
  ghostBadge: x = "",
  pulse: m
}) => {
  const { date: P, config: X } = Qe(), L = X.hourFormat ?? "12h", j = yn(P, t), { y: p, x: y, width: f } = ed(
    e,
    j.startDate,
    j.endDate,
    r.startDate,
    r.endDate,
    t
  ), { colors: _ } = mn(), $ = ue(null), S = Q(r.startDate).isSame(Q(r.endDate), "day"), B = r.eventType === Xt.Tour, W = r.eventType === Xt.Transfer, O = S && (B || W);
  if (b)
    return /* @__PURE__ */ F(vd, { style: { left: `${y}px`, top: `${p + a}px`, width: `${f}px` }, children: [
      /* @__PURE__ */ F(xd, { children: [
        /* @__PURE__ */ F(bd, { children: [
          /* @__PURE__ */ h(je, { name: W ? "transfer" : "tour" }),
          r.title
        ] }),
        /* @__PURE__ */ F(wd, { children: [
          /* @__PURE__ */ h(je, { name: "check", strokeWidth: 2.6 }),
          "flota propia"
        ] })
      ] }),
      x && /* @__PURE__ */ h(Sd, { children: x })
    ] });
  const A = (Y) => {
    Y.button === 0 && ($.current = { x: Y.clientX, y: Y.clientY }, l && i && (Y.preventDefault(), i(r, Y)));
  }, T = (Y) => {
    s && (Y.preventDefault(), s(r, { x: Y.clientX, y: Y.clientY }));
  }, V = (Y) => {
    if ($.current) {
      const ne = Math.abs(Y.clientX - $.current.x), M = Math.abs(Y.clientY - $.current.y);
      Math.sqrt(ne * ne + M * M) <= 5 && (o == null || o(r)), $.current = null;
    } else
      o == null || o(r);
  }, R = {
    left: `${y}px`,
    top: `${p + a}px`,
    backgroundColor: `${r.bgColor ?? _.defaultTile}`,
    width: `${f}px`,
    color: Xo(r.bgColor ?? "")
  }, k = !n && r.readiness ? xt[r.readiness] : null, I = n && r.subcontractConfirmed === !1, q = m ? { "--pulse-delay": `${m.delayMs}ms` } : void 0, oe = m ? jl(m.kind, n ? void 0 : r.readiness) : "", z = (Y) => m ? /* @__PURE__ */ h(
    md,
    {
      $color: oe,
      style: q,
      children: Y
    },
    `${m.key}-${r.readiness ?? ""}-${String(r.subcontractConfirmed)}`
  ) : Y, N = (Y) => /* @__PURE__ */ F(
    rd,
    {
      "data-segment-id": r.segmentId,
      style: R,
      onClick: V,
      onMouseDown: A,
      onContextMenu: T,
      onDragStart: (ne) => ne.preventDefault(),
      isDraggable: l,
      isDragging: c,
      $unconfirmed: I,
      $exiting: u,
      $highlighted: d,
      $dimmed: v,
      $leaving: C,
      $pulsing: !!m,
      children: [
        m && /* @__PURE__ */ h(pd, { $color: oe, style: q, "aria-hidden": !0 }, m.key),
        C && /* @__PURE__ */ h(Cd, { children: "Sub" }),
        Y
      ]
    }
  );
  return N(
    O ? /* @__PURE__ */ F(Ie, { children: [
      (n || k) && /* @__PURE__ */ h(Ur, { $sm: !0, children: z(
        n ? /* @__PURE__ */ h(Kr, { children: "SUB" }) : k && /* @__PURE__ */ h(Xr, { $sm: !0, style: { color: k.color }, children: /* @__PURE__ */ h(je, { name: k.icon, strokeWidth: k.icon === "check" ? 2.6 : 2.2 }) })
      ) }),
      /* @__PURE__ */ F(gd, { $transfer: W, children: [
        /* @__PURE__ */ h(je, { name: W ? "transfer" : "sun", strokeWidth: 2.4 }),
        f >= $d && /* @__PURE__ */ F(Ie, { children: [
          /* @__PURE__ */ h(Jr, { children: Ee(r.startDate, L) }),
          !W && /* @__PURE__ */ h(Jr, { $end: !0, children: Ee(r.endDate, L) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ F(Ie, { children: [
      /* @__PURE__ */ h(Ur, { children: (n || k) && z(
        n ? /* @__PURE__ */ h(Kr, { children: "SUB" }) : k && /* @__PURE__ */ h(Xr, { style: { color: k.color }, children: /* @__PURE__ */ h(je, { name: k.icon, strokeWidth: k.icon === "check" ? 2.6 : 2.2 }) })
      ) }),
      r.bookingNumber && /* @__PURE__ */ h(cd, { children: r.bookingNumber }),
      /* @__PURE__ */ F(od, { children: [
        /* @__PURE__ */ F(Gr, { $pad: !0, children: [
          /* @__PURE__ */ h(sd, { children: /* @__PURE__ */ h(je, { name: W ? "transfer" : "tour" }) }),
          /* @__PURE__ */ h(id, { children: r.title })
        ] }),
        r.subtitle && /* @__PURE__ */ h(Gr, { children: /* @__PURE__ */ h(ad, { children: r.subtitle }) }),
        r.driver && /* @__PURE__ */ F(ld, { children: [
          /* @__PURE__ */ h(je, { name: "person" }),
          r.driver
        ] })
      ] })
    ] })
  );
}, qr = (e, r) => {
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
  ghostProject: v
}) => {
  const C = Oc(), { nodes: b, liveMap: x } = ke(() => {
    const y = /* @__PURE__ */ new Map(), f = !!u && u.length > 0;
    let _ = 0;
    return { nodes: e.map((S, B) => {
      B > 0 && (_ += Math.max(e[B - 1].data.length, 1));
      const W = !!(l != null && l.has(S.id)), O = f && !u.includes(S.id), A = qr(_, c), T = v && S.id === v.targetUnitId ? /* @__PURE__ */ h(
        Mn,
        {
          row: _,
          data: Md(v),
          zoom: r,
          yOffset: A,
          isDragging: !1,
          isDraggable: !1,
          ghost: !0,
          ghostBadge: v.badge
        },
        `ghost-${S.id}`
      ) : null;
      if (!S.data.some((R) => R.length > 0))
        return T ? [T] : [];
      const V = S.data.map(
        (R, k) => R.map((I) => {
          const q = i === I.segmentId, oe = s ? s(I) : !1, z = k + _, N = qr(z, c);
          return y.set(I.segmentId, {
            project: I,
            absoluteRow: z,
            yOffset: N,
            isSubcontract: !!S.isSubcontract,
            faded: W
          }), /* @__PURE__ */ h(
            Mn,
            {
              row: z,
              data: I,
              zoom: r,
              isSubcontract: S.isSubcontract,
              onTileClick: t,
              onTileContextMenu: n,
              onDragStart: o,
              isDragging: q,
              isDraggable: oe,
              yOffset: N,
              exiting: W,
              highlighted: a != null && I.segmentId === a,
              dimmed: O,
              leaving: !!(d != null && d.includes(I.segmentId)),
              pulse: C.get(I.segmentId)
            },
            I.segmentId
          );
        })
      );
      return T ? [...V, [T]] : V;
    }).flat(2), liveMap: y };
  }, [e, t, n, r, o, s, i, c, l, a, u, d, v, C]), m = ue(/* @__PURE__ */ new Map()), P = ue([]), [X, L] = he([]);
  ge(() => () => P.current.forEach(clearTimeout), []), ge(() => {
    const y = m.current;
    m.current = x;
    const f = [];
    if (y.forEach((S, B) => {
      !x.has(B) && !S.faded && f.push(S);
    }), L((S) => {
      let B = S.filter((W) => !x.has(W.project.segmentId));
      for (const W of f)
        B.some((O) => O.project.segmentId === W.project.segmentId) || (B = [...B, W]);
      return B;
    }), !f.length)
      return;
    const _ = new Set(f.map((S) => S.project.segmentId)), $ = setTimeout(() => {
      L((S) => S.filter((B) => !_.has(B.project.segmentId)));
    }, 220);
    P.current.push($);
  }, [x]);
  const j = [];
  m.current !== x && m.current.forEach((y, f) => {
    !x.has(f) && !y.faded && !X.some((_) => _.project.segmentId === f) && j.push(y);
  });
  const p = [...X, ...j].filter((y) => !x.has(y.project.segmentId)).map((y) => /* @__PURE__ */ h(
    Mn,
    {
      row: y.absoluteRow,
      data: y.project,
      zoom: r,
      isSubcontract: y.isSubcontract,
      yOffset: y.yOffset,
      isDragging: !1,
      isDraggable: !1,
      exiting: !0
    },
    y.project.segmentId
  ));
  return /* @__PURE__ */ h(Ie, { children: [...b, ...p] });
}, Dd = kd;
w.div`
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
w.div`
  width: 100%;
  margin-top: 2px;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  letter-spacing: 0.5px;
  background-color: white;
`;
w.label`
  font-size: 14px;
`;
w.input`
  width: 45px;
  height: 18px;
  font-size: 14px;
  border: 1px solid #0a11eb;
  border-radius: 4px;
  background-color: white;
  outline: none;
`;
w.input`
  height: 18px;
  width: 18px;
`;
w.button`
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
w.form`
  background-color: rgba(255, 255, 255, 0.75);
`;
const Ed = w.div`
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
`, _d = w.div`
  padding: 10px 12px;
  border-bottom: 1px solid ${({ theme: e }) => e.colors.border};
`, Td = w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
`, Pd = w.span`
  font-size: 10px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.accent};
  letter-spacing: 0.5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`, Ad = w.span`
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
`, Qr = w.div`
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
`, Od = w.div`
  ${zt}
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`, Id = w.div`
  font-size: 11px;
  color: ${({ theme: e }) => e.colors.placeholder};
  margin-top: 2px;
  overflow-wrap: anywhere;
`, Yd = w.div`
  padding: 10px 12px;
`, Ld = w.div`
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
`, eo = w.div`
  flex: 1;
  ${({ $isEnd: e }) => e && "opacity: 0.8;"}
`, to = w.div`
  font-size: 9px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
`, no = w.div`
  display: flex;
  flex-direction: column;
  line-height: 1.4;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme: e }) => e.colors.textPrimary};
`, ro = w.span`
  color: ${({ theme: e }) => e.colors.textPrimary};
`, oo = w.span`
  color: ${({ theme: e }) => e.colors.accent};
  font-weight: 600;
`, Rd = w.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${({ theme: e }) => e.colors.border};
`, Nd = w.div`
  min-width: 0;
`, Fd = w.div`
  font-size: 9px;
  font-weight: 500;
  color: ${({ theme: e }) => e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.3px;
`, zd = w.div`
  font-size: 11px;
  font-weight: 500;
  color: ${({ theme: e }) => e.colors.textPrimary};
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`, so = w.div`
  padding-top: 8px;
  border-top: 1px solid ${({ theme: e }) => e.colors.border};
  margin-top: 8px;
`, Bt = w.div`
  margin-bottom: 6px;
  &:last-child {
    margin-bottom: 0;
  }
`, Wt = w.div`
  font-size: 9px;
  font-weight: 600;
  color: ${({ theme: e }) => e.colors.placeholder};
  text-transform: uppercase;
  letter-spacing: 0.3px;
  margin-bottom: 2px;
`, jt = w.div`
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
w.div``;
w.span``;
w.span``;
w.div``;
w.div``;
w.span``;
w.span``;
w.div``;
w.div``;
w.span``;
w.span``;
w.div``;
w.div``;
w.div``;
w.span``;
w.div``;
w.div``;
w.div``;
w.div``;
w.p``;
w.span``;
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
    const m = o.current, { width: P, height: X } = m.getBoundingClientRect(), L = m.parentElement;
    if (!L)
      return;
    const j = L.getBoundingClientRect(), p = 12, y = 4, f = j.height - t.y, _ = j.width - t.x;
    let $ = t.x + p, S = t.y + p, B = "below";
    _ < P + p && ($ = t.x - P - p), f < X + p && (S = t.y - X - p, B = "above"), $ = Math.max(y, Math.min($, j.width - P - y)), S = Math.max(y, Math.min(S, j.height - X - y)), i(B), m.style.left = `${$}px`, m.style.top = `${S}px`;
  }, [t]);
  const a = n.reservationType === Xt.Tour, u = a && n.isOneDayEvent, d = a ? u ? "sun" : "tour" : "transfer", v = a ? u ? l.oneDay : l.tour : l.transfer, C = n.readiness ? xt[n.readiness] : null, b = n.subcontractConfirmed === void 0 ? null : Wl[n.subcontractConfirmed ? "confirmed" : "unconfirmed"], x = [
    ...n.subcontractConfirmed ? n.subcontractDetails ?? [] : [],
    n.groupName && { label: l.groupName, value: n.groupName },
    n.driver && { label: l.driver, value: n.driver },
    n.passengers && { label: l.passengers, value: String(n.passengers) },
    n.flightNumber && { label: l.flightNumber, value: n.flightNumber }
  ].filter(Boolean);
  return /* @__PURE__ */ F(Ed, { ref: o, $position: s, $visible: r, children: [
    /* @__PURE__ */ F(_d, { children: [
      /* @__PURE__ */ F(Td, { children: [
        /* @__PURE__ */ h(Pd, { children: n.bookingNumber }),
        /* @__PURE__ */ F(Ad, { children: [
          /* @__PURE__ */ h(je, { name: d, strokeWidth: 2.4 }),
          v
        ] })
      ] }),
      /* @__PURE__ */ h(Od, { children: n.eventName }),
      n.client && /* @__PURE__ */ h(Id, { children: n.client }),
      C && /* @__PURE__ */ F(Qr, { style: { color: C.color }, children: [
        /* @__PURE__ */ h(je, { name: C.icon, strokeWidth: C.icon === "check" ? 2.6 : 2.2 }),
        n.readinessNote || C.label
      ] }),
      b && /* @__PURE__ */ F(Qr, { style: { color: b.color }, children: [
        /* @__PURE__ */ h(je, { name: b.icon, strokeWidth: b.icon === "check" ? 2.6 : 2.2 }),
        b.label
      ] })
    ] }),
    /* @__PURE__ */ F(Yd, { children: [
      /* @__PURE__ */ F(Ld, { children: [
        /* @__PURE__ */ F(eo, { children: [
          /* @__PURE__ */ h(to, { children: l.startDate }),
          /* @__PURE__ */ F(no, { children: [
            /* @__PURE__ */ h(ro, { children: n.startDate }),
            /* @__PURE__ */ h(oo, { children: n.startTime })
          ] })
        ] }),
        a && n.endDate && /* @__PURE__ */ F(eo, { $isEnd: !0, children: [
          /* @__PURE__ */ h(to, { children: l.endDate }),
          /* @__PURE__ */ F(no, { children: [
            /* @__PURE__ */ h(ro, { children: n.endDate }),
            /* @__PURE__ */ h(oo, { children: n.endTime })
          ] })
        ] })
      ] }),
      x.length > 0 && /* @__PURE__ */ h(Rd, { children: x.map((m, P) => /* @__PURE__ */ F(Nd, { children: [
        /* @__PURE__ */ h(Fd, { children: m.label }),
        /* @__PURE__ */ h(zd, { children: m.value })
      ] }, P)) }),
      (n.departureAddress || n.destinationAddress || n.returnAddress) && /* @__PURE__ */ F(so, { children: [
        n.departureAddress && /* @__PURE__ */ F(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.salida }),
          /* @__PURE__ */ h(jt, { children: n.departureAddress })
        ] }),
        n.destinationAddress && /* @__PURE__ */ F(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.destino }),
          /* @__PURE__ */ h(jt, { children: n.destinationAddress })
        ] }),
        n.returnAddress && /* @__PURE__ */ F(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.regreso }),
          /* @__PURE__ */ h(jt, { children: n.returnAddress })
        ] })
      ] }),
      (n.serviceNotes || n.reservationNotes) && /* @__PURE__ */ F(so, { children: [
        n.serviceNotes && /* @__PURE__ */ F(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.serviceNotes }),
          /* @__PURE__ */ h(jt, { children: n.serviceNotes })
        ] }),
        n.reservationNotes && /* @__PURE__ */ F(Bt, { children: [
          /* @__PURE__ */ h(Wt, { children: l.reservationNotes }),
          /* @__PURE__ */ h(jt, { children: n.reservationNotes })
        ] })
      ] })
    ] })
  ] });
};
w.div`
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
w.div`
  width: 20px;
  height: 20px;
  background-color: ${({ theme: e }) => e.colors.button};
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: ${({ theme: e }) => e.mode === "light" ? "4px" : "34px"};
  transition: left 0.3s ease;
`;
w.div`
  position: absolute;
  top: 5px;
  left: ${({ theme: e }) => e.mode === "light" ? "38px" : "4px"};
  transition: left 0.3s ease;
`;
const Wd = w.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
`, jd = w.div`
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
`, Zd = w.div`
  margin: 10px 16px;
  position: relative;
  display: flex;
  font-size: 10px;
  letter-spacing: 0.5px;
  line-height: 12px;
`, io = w.p`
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
`, Vd = w.p`
  ${zt}
  ${$t}
`, Gd = w.div`
  position: sticky;
  left: ${ze + 16}px;
  overflow: hidden;
`, Ud = w.div`
  position: absolute;
  height: ${gn}px;
  border-radius: 4px;
  border: 3px dashed ${({ $isValid: e, $hasConflict: r }) => e ? r ? "#F44336" : "#4CAF50" : "#757575"};
  background-color: ${({ $isValid: e, $hasConflict: r }) => e ? r ? "rgba(244, 67, 54, 0.4)" : "rgba(76, 175, 80, 0.4)" : "rgba(117, 117, 117, 0.4)"};
  pointer-events: none;
`, Xd = w.div`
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
`, Kd = w.div`
  position: absolute;
  left: 0;
  width: 100%;
  background-color: ${({ $isValid: e = !0, $hasConflict: r }) => e ? r ? "rgba(244, 67, 54, 0.4)" : "rgba(76, 175, 80, 0.4)" : "rgba(117, 117, 117, 0.4)"};
  pointer-events: none;
`, Jd = w.div`
  position: absolute;
  left: 0;
  width: 100%;
  background-color: rgba(117, 117, 117, 0.5);
  pointer-events: none;
  z-index: 999;
`, qd = w.div`
  position: absolute;
  width: 6px;
  background-color: ${({ $isValid: e, $hasConflict: r }) => e ? r ? "#F44336" : "#4CAF50" : "#757575"};
  pointer-events: none;
  border-radius: 3px;
  box-shadow: 0 0 16px ${({ $isValid: e, $hasConflict: r }) => e ? r ? "rgba(244, 67, 54, 0.8)" : "rgba(76, 175, 80, 0.8)" : "rgba(117, 117, 117, 0.8)"};
`, ao = w.div`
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
`, co = w.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-weight: 600;
  color: #F44336;
  font-size: 13px;
`, lo = w.div`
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
`, uo = w.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`, kn = w.div`
  padding: 10px 12px;
  background-color: #FFF3E0;
  border-left: 4px solid #FF9800;
  border-radius: 4px;
`, Dn = w.div`
  font-weight: 600;
  color: #E65100;
  margin-bottom: 6px;
  font-size: 12px;
`, Tt = w.div`
  color: #555;
  font-size: 11px;
  margin-top: 4px;
  padding: 3px 6px;
  background-color: rgba(255, 255, 255, 0.6);
  border-radius: 3px;
  font-weight: 500;
`, fo = w.div`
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
  const a = mt(), { config: u } = Qe(), d = u.hourFormat ?? "12h", v = (y) => {
    let f = 0;
    for (const _ of l)
      _ <= y && f++;
    return y * ye + f * He;
  }, [C, b] = he(null), [x, m] = he(0), P = ae((y = 400, f = 300) => {
    const $ = t.width, S = 48, B = document.getElementById("react-scheduler");
    if (!B)
      return {
        x: r.x + $ + 16,
        y: r.y
      };
    const W = B.scrollLeft, O = B.scrollTop, A = B.clientWidth, T = B.clientHeight, V = r.x - W, R = r.y - O, k = {
      left: ze + 16,
      // Avoid left column
      right: A - 16,
      top: 16,
      bottom: T - 16
    }, I = k.right - (V + $), q = V - k.left, oe = k.bottom - (R + S), z = R - k.top;
    let N, Y;
    return I >= y + 16 ? N = V + $ + 16 : q >= y + 16 ? N = V - y - 16 : I >= q ? (N = V + $ + 16, N + y > k.right && (N = k.right - y)) : (N = V - y - 16, N < k.left && (N = k.left)), oe >= f + 16 ? Y = R + S + 16 : z >= f + 16 ? Y = R - f - 16 : oe >= z ? (Y = R + S + 16, Y + f > k.bottom && (Y = k.bottom - f)) : (Y = R - f - 16, Y < k.top && (Y = k.top)), N = Math.max(k.left, Math.min(N, k.right - y)), Y = Math.max(k.top, Math.min(Y, k.bottom - f)), {
      x: N + W,
      y: Y + O
    };
  }, [r.x, r.y, t.width]);
  ge(() => {
    s === "dragging" && e && x === 0 ? m(r.x) : s === "idle" && m(0);
  }, [s, e, r.x, x]), ge(() => {
    b(s === "animating" && e ? { x: 0, y: 0 } : null);
  }, [s, e]);
  const X = ke(() => {
    if (!e || !e.totalPassengers || s === "idle" || s === "potential")
      return [];
    const y = [];
    let f = 0;
    for (const _ of i) {
      const $ = Math.max(_.data.length, 1);
      if (_.capacity !== void 0 && e.totalPassengers > _.capacity)
        for (let S = 0; S < $; S++)
          y.push(f + S);
      f += $;
    }
    return y;
  }, [e, i, s]);
  if (!e || s === "idle" || s === "potential")
    return null;
  const L = s === "animating", j = Xo(e.bgColor ?? ""), p = () => {
    if (!n)
      return "";
    const y = `${Q(n.startDate).format("MMM D")}, ${Ee(n.startDate, d)}`, f = Ee(n.endDate, d);
    return `${y} - ${f}`;
  };
  return /* @__PURE__ */ F(Wd, { children: [
    X.map((y) => /* @__PURE__ */ h(
      Jd,
      {
        style: {
          top: `${v(y)}px`,
          height: `${ye}px`
        }
      },
      y
    )),
    n && s === "dragging" && /* @__PURE__ */ h(
      Kd,
      {
        $isValid: o,
        $hasConflict: n.hasConflict,
        style: {
          top: `${v(n.resourceIndex)}px`,
          height: `${ye}px`
        }
      }
    ),
    n && s === "dragging" && !c && /* @__PURE__ */ F(Ie, { children: [
      /* @__PURE__ */ h(
        Ud,
        {
          $isValid: o,
          $hasConflict: n.hasConflict,
          style: {
            left: `${r.x}px`,
            top: `${v(n.resourceIndex) + (ye - 48) / 2}px`,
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
            top: `${v(n.resourceIndex) + (ye - 48) / 2}px`
          },
          children: p()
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
          top: `${v(n.resourceIndex)}px`,
          height: `${ye}px`
        }
      }
    ),
    n && o && n.hasConflict && n.conflicts && n.conflicts.length > 0 && s === "dragging" && (() => {
      const y = P(400, 300);
      return /* @__PURE__ */ F(
        ao,
        {
          style: {
            left: `${y.x}px`,
            top: `${y.y}px`
          },
          children: [
            /* @__PURE__ */ F(co, { children: [
              /* @__PURE__ */ h(lo, { children: "!" }),
              n.conflicts.length,
              " ",
              n.conflicts.length > 1 ? a.conflicts.detectedPlural : a.conflicts.detected,
              " ",
              a.conflicts.detectedSuffix
            ] }),
            /* @__PURE__ */ h(uo, { children: n.conflicts.map((f, _) => {
              const $ = Q(n.startDate).format("YYYY-MM-DD"), S = Q(n.endDate).format("YYYY-MM-DD"), B = Q(f.event.startDate).format("YYYY-MM-DD"), W = Q(f.event.endDate).format("YYYY-MM-DD"), O = Q(f.conflictStart).format("YYYY-MM-DD"), A = Q(f.conflictEnd).format("YYYY-MM-DD"), T = $ !== S, V = B !== W, R = O !== A, k = T ? `${Q(n.startDate).format("MMM D")}, ${Ee(n.startDate, d)}` : Ee(n.startDate, d), I = T ? `${Q(n.endDate).format("MMM D")}, ${Ee(n.endDate, d)}` : Ee(n.endDate, d), q = V ? `${Q(f.event.startDate).format("MMM D")}, ${Ee(f.event.startDate, d)}` : Ee(f.event.startDate, d), oe = V ? `${Q(f.event.endDate).format("MMM D")}, ${Ee(f.event.endDate, d)}` : Ee(f.event.endDate, d), z = R ? `${Q(f.conflictStart).format("MMM D")}, ${Ee(f.conflictStart, d)}` : Ee(f.conflictStart, d), N = R ? `${Q(f.conflictEnd).format("MMM D")}, ${Ee(f.conflictEnd, d)}` : Ee(f.conflictEnd, d), Y = R ? "" : Q(f.conflictStart).format("MMM D"), ne = n.startDate.getTime(), M = n.endDate.getTime(), G = f.event.startDate.getTime(), D = f.event.endDate.getTime(), ee = ne >= G && ne < D, Z = M > G && M <= D, H = ne <= G && M >= D, g = G <= ne && D >= M;
              let U = !1, E = !1, J = !1, te = !1, K = "";
              return H || g ? (U = !0, E = !0, J = !0, te = !0, K = `⚠️ ${a.conflicts.changeBoth}`) : ee && Z ? (U = !0, E = !0, J = !0, te = !0, K = `⚠️ ${a.conflicts.changeBoth}`) : ee ? (U = !0, te = !0, K = `⚠️ ${a.conflicts.changeStart}`) : Z && (E = !0, J = !0, K = `⚠️ ${a.conflicts.changeEnd}`), /* @__PURE__ */ F(kn, { children: [
                /* @__PURE__ */ F(Dn, { children: [
                  a.conflicts.conflictsWith,
                  ": ",
                  f.event.title,
                  f.event.subtitle && ` - ${f.event.subtitle}`
                ] }),
                /* @__PURE__ */ F(Tt, { children: [
                  /* @__PURE__ */ h("strong", { children: e.title }),
                  " ",
                  a.conflicts.movingTo,
                  ":",
                  " ",
                  U ? /* @__PURE__ */ h("span", { style: { color: "#D32F2F", fontWeight: 700 }, children: k }) : k,
                  " ",
                  a.conflicts.to,
                  " ",
                  E ? /* @__PURE__ */ h("span", { style: { color: "#D32F2F", fontWeight: 700 }, children: I }) : I
                ] }),
                /* @__PURE__ */ F(Tt, { children: [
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
                /* @__PURE__ */ F(fo, { children: [
                  a.conflicts.conflictTime,
                  ": ",
                  Y && `${Y}, `,
                  z,
                  " - ",
                  N
                ] }),
                K && /* @__PURE__ */ h(Tt, { style: {
                  backgroundColor: "#FFEBEE",
                  color: "#C62828",
                  fontWeight: 600,
                  marginTop: "6px",
                  border: "1px solid #EF5350"
                }, children: K })
              ] }, _);
            }) })
          ]
        }
      );
    })(),
    n && o && !n.hasConflict && n.nearbyEvents && n.nearbyEvents.length > 0 && s === "dragging" && (() => {
      const y = P(400, 400);
      return /* @__PURE__ */ F(
        ao,
        {
          style: {
            left: `${y.x}px`,
            top: `${y.y}px`,
            borderColor: "#4CAF50"
          },
          children: [
            /* @__PURE__ */ F(co, { style: { color: "#2E7D32" }, children: [
              /* @__PURE__ */ h(lo, { style: { backgroundColor: "#4CAF50" }, children: "✓" }),
              n.nearbyEvents.length,
              " ",
              n.nearbyEvents.length > 1 ? a.conflicts.nearbyEvents : a.conflicts.nearbyEvent
            ] }),
            /* @__PURE__ */ F(uo, { children: [
              (() => {
                const f = n.nearbyEvents.some((B) => B.position === "before"), _ = n.nearbyEvents.some((B) => B.position === "after"), $ = Ee(n.startDate, d), S = Ee(n.endDate, d);
                return /* @__PURE__ */ F(kn, { style: { backgroundColor: "#F1F8E9", borderLeftColor: "#8BC34A" }, children: [
                  /* @__PURE__ */ F(Dn, { style: { color: "#33691E" }, children: [
                    a.conflicts.yourEvent,
                    ": ",
                    e.title,
                    e.subtitle && ` - ${e.subtitle}`
                  ] }),
                  /* @__PURE__ */ F(Tt, { style: { fontWeight: 600 }, children: [
                    Q(n.startDate).format("MMM D"),
                    ":",
                    " ",
                    f ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: $ }) : $,
                    " ",
                    a.conflicts.to,
                    " ",
                    _ ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: S }) : S
                  ] }),
                  /* @__PURE__ */ h(Tt, { style: {
                    backgroundColor: "#DCEDC8",
                    marginTop: "4px",
                    fontSize: "10px",
                    color: "#558B2F"
                  }, children: a.conflicts.sameDay })
                ] });
              })(),
              n.nearbyEvents.map((f, _) => {
                const $ = Q(f.event.startDate).format("YYYY-MM-DD"), S = Q(f.event.endDate).format("YYYY-MM-DD"), B = $ !== S, W = B ? `${Q(f.event.startDate).format("MMM D")}, ${Ee(f.event.startDate, d)}` : Ee(f.event.startDate, d), O = B ? `${Q(f.event.endDate).format("MMM D")}, ${Ee(f.event.endDate, d)}` : Ee(f.event.endDate, d), A = Q(f.event.startDate).format("MMM D"), T = Math.floor(f.timeGap / (1e3 * 60 * 60)), V = Math.floor(f.timeGap % (1e3 * 60 * 60) / (1e3 * 60)), R = T > 0 ? `${T}h ${V}m` : `${V}m`, k = f.position === "after", I = f.position === "before";
                return /* @__PURE__ */ F(kn, { style: { backgroundColor: "#E8F5E9", borderLeftColor: "#4CAF50" }, children: [
                  /* @__PURE__ */ F(Dn, { style: { color: "#1B5E20" }, children: [
                    f.event.title,
                    f.event.subtitle && ` - ${f.event.subtitle}`
                  ] }),
                  /* @__PURE__ */ F(Tt, { children: [
                    !B && `${A}: `,
                    k ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: W }) : W,
                    " ",
                    a.conflicts.to,
                    " ",
                    I ? /* @__PURE__ */ h("span", { style: { color: "#2E7D32", fontWeight: 700 }, children: O }) : O
                  ] }),
                  /* @__PURE__ */ F(fo, { style: { backgroundColor: "#C8E6C9", borderColor: "#4CAF50", color: "#1B5E20" }, children: [
                    R,
                    " ",
                    f.position === "before" ? a.conflicts.before : a.conflicts.after
                  ] })
                ] }, _);
              })
            ] })
          ]
        }
      );
    })(),
    /* @__PURE__ */ h(
      jd,
      {
        $isAnimating: L,
        $animateToX: C == null ? void 0 : C.x,
        $animateToY: C == null ? void 0 : C.y,
        style: {
          left: L ? `${(C == null ? void 0 : C.x) ?? 0}px` : "0",
          top: L ? `${(C == null ? void 0 : C.y) ?? 0}px` : "0",
          transform: L ? void 0 : `translate3d(${c ? x : r.x}px, ${r.y}px, 0)`,
          backgroundColor: e.bgColor ?? "rgb(114, 141, 226)",
          width: `${t.width}px`,
          color: j
        },
        children: /* @__PURE__ */ h(Zd, { children: /* @__PURE__ */ F(Gd, { children: [
          /* @__PURE__ */ h(io, { $bold: !0, children: e.title }),
          e.subtitle && /* @__PURE__ */ h(io, { children: e.subtitle }),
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
`, nu = w.div`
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
`, iu = w.div`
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
`, au = w.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`, cu = w.span`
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
`, lu = w.span`
  font-size: 13px;
  font-weight: 500;
  color: white;
  background: rgba(0, 0, 0, 0.2);
  padding: 4px 10px;
  border-radius: 4px;
`, du = w.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
`;
w.div`
  display: none;
`;
w.div`
  display: none;
`;
w.button`
  display: none;
`;
const uu = w.div`
  display: flex;
  gap: 8px;
`, ho = w.button`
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
  var b;
  const o = mt().multiSelect, s = ke(() => e.filter((x) => x.hasConflict).length, [e]), i = e.length === 1 ? (o == null ? void 0 : o.selectionPending) || "selection pending" : (o == null ? void 0 : o.selectionsPending) || "selection(s) pending", c = `${(o == null ? void 0 : o.clickToRemove) || "Click × on selections to remove"} • ${(o == null ? void 0 : o.pressEscToClear) || "Press Esc to clear all"}`, l = (o == null ? void 0 : o.clearAll) || "Clear All", a = e.length === 1 ? (o == null ? void 0 : o.confirmSelection) || "Confirm Selection" : (o == null ? void 0 : o.confirmSelections) || "Confirm Selections", u = e.length === 1 ? (o == null ? void 0 : o.confirmWithConflict) || "Confirm with Conflict" : (o == null ? void 0 : o.confirmWithConflicts) || "Confirm with Conflicts", d = s === 1 ? (o == null ? void 0 : o.conflictWarning) || "1 selection has conflicts" : ((b = o == null ? void 0 : o.conflictsWarning) == null ? void 0 : b.replace("{count}", String(s))) || `${s} selections have conflicts`;
  if (e.length === 0)
    return null;
  const v = s > 0, C = /* @__PURE__ */ F(iu, { $hasConflicts: v, "data-multi-select-ui": !0, children: [
    /* @__PURE__ */ F(au, { children: [
      /* @__PURE__ */ F(cu, { $hasConflicts: v, children: [
        e.length,
        " ",
        i
      ] }),
      v && /* @__PURE__ */ F(lu, { children: [
        "⚠️ ",
        d
      ] }),
      /* @__PURE__ */ h(du, { children: c })
    ] }),
    /* @__PURE__ */ F(uu, { children: [
      /* @__PURE__ */ F(ho, { variant: "secondary", onClick: t, children: [
        "✕ ",
        l
      ] }),
      /* @__PURE__ */ h(ho, { variant: "primary", $hasConflicts: v, onClick: r, children: v ? `⚠️ ${u}` : `✓ ${a}` })
    ] })
  ] });
  return es(C, document.body);
}, hu = fu, pu = (e, r, t, n) => {
  const o = Q(ur(0, t, n)), s = Q(e), i = Q(r);
  switch (t) {
    case 0:
      return {
        cellsFromStart: Math.floor(s.diff(o, "days") / 7),
        cellSpan: Math.max(1, Math.ceil(i.diff(s, "days") / 7) + 1)
      };
    case 2:
      return {
        cellsFromStart: s.diff(o, "hours"),
        cellSpan: Math.max(1, i.diff(s, "hours") + 1)
      };
    default:
      return {
        cellsFromStart: s.diff(o, "days"),
        cellSpan: Math.max(1, i.diff(s, "days") + 1)
      };
  }
}, mu = Ge`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`, gu = w.div`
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
  animation: ${mu} 0.2s ease-out;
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
`, yu = w.span`
  font-size: 11px;
  font-weight: 500;
  color: ${({ $hasConflict: e }) => e ? "#b45309" : "#15803d"};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
`, vu = w.span`
  font-size: 12px;
  margin-right: 4px;
  flex-shrink: 0;
  cursor: help;
`, xu = w.button`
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
`, bu = ({
  selections: e,
  data: r,
  zoom: t,
  startDate: n,
  onRemove: o,
  onUpdate: s,
  separatorRowIndices: i = []
}) => {
  const [c, l] = he(null), [a, u] = he({ x: 0, y: 0 }), d = ue(null), v = ke(() => {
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
  }, [t]), C = ke(() => e.map((p, y) => {
    let f = 0, _ = !1;
    for (const T of r) {
      if (T.id === p.resourceId) {
        _ = !0;
        break;
      }
      f += Math.max(T.data.length, 1);
    }
    if (!_)
      return null;
    const { cellsFromStart: $, cellSpan: S } = pu(p.startDate, p.endDate, t, n), B = $ * v;
    let W = 0;
    for (const T of i)
      T <= f && W++;
    const O = f * ye + W * He, A = S * v;
    return {
      index: y,
      selection: p,
      x: B,
      y: O,
      width: A,
      height: ye
    };
  }), [e, r, t, n, v]), b = (p, y) => {
    const f = Q(p).format("MMM D"), _ = Q(y).format("MMM D");
    return f === _ ? f : `${f} - ${_}`;
  }, x = (p) => !p.hasConflict || !p.conflicts ? "" : `⚠️ Conflicts with:
${p.conflicts.map((f) => {
    const _ = (f.overlapDuration / 36e5).toFixed(1);
    return `• ${f.event.title} (${_}h overlap)`;
  }).join(`
`)}`, m = ae(
    (p) => {
      let y = 0;
      for (const f of r) {
        const _ = Math.max(f.data.length, 1);
        if (p >= y * ye && p < (y + _) * ye)
          return {
            resourceId: f.id,
            resourceLabel: f.label
          };
        y += _;
      }
      return null;
    },
    [r]
  ), P = ae(
    (p) => ur(Math.floor(p / v), t, n),
    [t, n, v]
  ), X = ae(
    (p, y) => {
      !s || (p.preventDefault(), p.stopPropagation(), !C[y]) || (d.current = { x: p.clientX, y: p.clientY }, l(y), u({ x: 0, y: 0 }));
    },
    [s, C]
  ), L = ae(
    (p) => {
      if (c === null || !d.current)
        return;
      const y = p.clientX - d.current.x, f = p.clientY - d.current.y, _ = Math.round(y / v) * v, $ = Math.round(f / ye) * ye;
      u({ x: _, y: $ });
    },
    [c, v]
  ), j = ae(() => {
    if (c === null || !s) {
      l(null), u({ x: 0, y: 0 }), d.current = null;
      return;
    }
    const p = C[c];
    if (!p) {
      l(null), u({ x: 0, y: 0 }), d.current = null;
      return;
    }
    const y = p.x + a.x, f = p.y + a.y, _ = m(f + ye / 2);
    if (!_) {
      l(null), u({ x: 0, y: 0 }), d.current = null;
      return;
    }
    const $ = P(y), S = e[c], B = S.endDate.getTime() - S.startDate.getTime(), W = new Date($.getTime() + B);
    s(c, {
      startDate: $,
      endDate: W,
      resourceId: _.resourceId,
      resourceLabel: _.resourceLabel
    }), l(null), u({ x: 0, y: 0 }), d.current = null;
  }, [c, a, C, e, s, m, P]);
  return ge(() => {
    if (c !== null)
      return document.addEventListener("mousemove", L), document.addEventListener("mouseup", j), () => {
        document.removeEventListener("mousemove", L), document.removeEventListener("mouseup", j);
      };
  }, [c, L, j]), /* @__PURE__ */ h(Ie, { children: C.map((p) => {
    if (!p)
      return null;
    const y = p.selection.hasConflict || !1, f = c === p.index, _ = f ? p.x + a.x : p.x, $ = f ? p.y + a.y : p.y;
    return /* @__PURE__ */ F(
      gu,
      {
        $hasConflict: y,
        $isDragging: f,
        style: {
          left: _,
          top: $,
          width: p.width,
          height: p.height
        },
        "data-multi-select-ui": !0,
        onMouseDown: (S) => X(S, p.index),
        children: [
          y && /* @__PURE__ */ h(vu, { title: x(p.selection), children: "⚠️" }),
          /* @__PURE__ */ h(yu, { $hasConflict: y, children: b(p.selection.startDate, p.selection.endDate) }),
          /* @__PURE__ */ h(
            xu,
            {
              onClick: (S) => {
                S.stopPropagation(), o(p.index);
              },
              onMouseDown: (S) => S.stopPropagation(),
              title: y ? "Remove conflicting selection" : "Remove selection",
              children: "×"
            }
          )
        ]
      },
      p.index
    );
  }) });
}, wu = bu, Ko = (e, r, t, n) => {
  if (r === 2)
    return null;
  const o = r === 0 ? Xe * 7 : Pe, s = _e().year(t.year).month(t.month).date(t.dayOfMonth).startOf("day"), i = e.startOf("day"), c = r === 0 ? i.startOf("week").diff(s.startOf("week"), "week") : i.diff(s, "days");
  return c < 0 || c >= n ? null : { x: c * o, width: o };
}, Su = w.div`
  position: absolute;
  top: 0;
  bottom: 0;
  pointer-events: none;
  background: ${({ theme: e }) => e.colors.today}12;
`, Cu = ({ zoom: e, startDate: r }) => {
  const { cols: t } = Qe(), n = ke(
    () => Ko(_e(), e, r, t),
    [e, r, t]
  );
  return n ? /* @__PURE__ */ h(Su, { style: { left: `${n.x}px`, width: `${n.width}px` }, "aria-hidden": !0 }) : null;
}, $u = Cu, Mu = "#2f6fed", ku = w.div`
  position: absolute;
  top: 0;
  bottom: 0;
  pointer-events: none;
  background: ${Mu}1c;
`, Du = ({ zoom: e, startDate: r }) => {
  const { cols: t, jumpDate: n } = Qe(), o = ke(() => !n || n.isSame(_e(), "day") ? null : Ko(n, e, r, t), [n, e, r, t]);
  return o ? /* @__PURE__ */ h(ku, { style: { left: `${o.x}px`, width: `${o.width}px` }, "aria-hidden": !0 }) : null;
}, Eu = Du;
export {
  xt as READINESS,
  Ou as Scheduler,
  je as TileIcon,
  jl as tilePulseColor
};
