var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
(async () => {
  (function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload")) return;
    for (const r of document.querySelectorAll('link[rel="modulepreload"]')) n(r);
    new MutationObserver((r) => {
      for (const a of r) if (a.type === "childList") for (const c of a.addedNodes) c.tagName === "LINK" && c.rel === "modulepreload" && n(c);
    }).observe(document, {
      childList: true,
      subtree: true
    });
    function t(r) {
      const a = {};
      return r.integrity && (a.integrity = r.integrity), r.referrerPolicy && (a.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? a.credentials = "include" : r.crossOrigin === "anonymous" ? a.credentials = "omit" : a.credentials = "same-origin", a;
    }
    function n(r) {
      if (r.ep) return;
      r.ep = true;
      const a = t(r);
      fetch(r.href, a);
    }
  })();
  var Kh = {
    exports: {}
  }, Wr = {};
  var ny;
  function T_() {
    if (ny) return Wr;
    ny = 1;
    var l = Symbol.for("react.transitional.element"), e = Symbol.for("react.fragment");
    function t(n, r, a) {
      var c = null;
      if (a !== void 0 && (c = "" + a), r.key !== void 0 && (c = "" + r.key), "key" in r) {
        a = {};
        for (var f in r) f !== "key" && (a[f] = r[f]);
      } else a = r;
      return r = a.ref, {
        $$typeof: l,
        type: n,
        key: c,
        ref: r !== void 0 ? r : null,
        props: a
      };
    }
    return Wr.Fragment = e, Wr.jsx = t, Wr.jsxs = t, Wr;
  }
  var ly;
  function D_() {
    return ly || (ly = 1, Kh.exports = T_()), Kh.exports;
  }
  var ge = D_(), Xh = {
    exports: {}
  }, pe = {};
  var sy;
  function E_() {
    if (sy) return pe;
    sy = 1;
    var l = Symbol.for("react.transitional.element"), e = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), a = Symbol.for("react.consumer"), c = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), v = Symbol.iterator;
    function S(C) {
      return C === null || typeof C != "object" ? null : (C = v && C[v] || C["@@iterator"], typeof C == "function" ? C : null);
    }
    var x = {
      isMounted: function() {
        return false;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, _ = Object.assign, k = {};
    function T(C, H, Z) {
      this.props = C, this.context = H, this.refs = k, this.updater = Z || x;
    }
    T.prototype.isReactComponent = {}, T.prototype.setState = function(C, H) {
      if (typeof C != "object" && typeof C != "function" && C != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, C, H, "setState");
    }, T.prototype.forceUpdate = function(C) {
      this.updater.enqueueForceUpdate(this, C, "forceUpdate");
    };
    function j() {
    }
    j.prototype = T.prototype;
    function L(C, H, Z) {
      this.props = C, this.context = H, this.refs = k, this.updater = Z || x;
    }
    var Q = L.prototype = new j();
    Q.constructor = L, _(Q, T.prototype), Q.isPureReactComponent = true;
    var N = Array.isArray;
    function G() {
    }
    var V = {
      H: null,
      A: null,
      T: null,
      S: null
    }, le = Object.prototype.hasOwnProperty;
    function ee(C, H, Z) {
      var $ = Z.ref;
      return {
        $$typeof: l,
        type: C,
        key: H,
        ref: $ !== void 0 ? $ : null,
        props: Z
      };
    }
    function be(C, H) {
      return ee(C.type, H, C.props);
    }
    function ae(C) {
      return typeof C == "object" && C !== null && C.$$typeof === l;
    }
    function I(C) {
      var H = {
        "=": "=0",
        ":": "=2"
      };
      return "$" + C.replace(/[=:]/g, function(Z) {
        return H[Z];
      });
    }
    var fe = /\/+/g;
    function he(C, H) {
      return typeof C == "object" && C !== null && C.key != null ? I("" + C.key) : H.toString(36);
    }
    function ye(C) {
      switch (C.status) {
        case "fulfilled":
          return C.value;
        case "rejected":
          throw C.reason;
        default:
          switch (typeof C.status == "string" ? C.then(G, G) : (C.status = "pending", C.then(function(H) {
            C.status === "pending" && (C.status = "fulfilled", C.value = H);
          }, function(H) {
            C.status === "pending" && (C.status = "rejected", C.reason = H);
          })), C.status) {
            case "fulfilled":
              return C.value;
            case "rejected":
              throw C.reason;
          }
      }
      throw C;
    }
    function R(C, H, Z, $, de) {
      var ve = typeof C;
      (ve === "undefined" || ve === "boolean") && (C = null);
      var Oe = false;
      if (C === null) Oe = true;
      else switch (ve) {
        case "bigint":
        case "string":
        case "number":
          Oe = true;
          break;
        case "object":
          switch (C.$$typeof) {
            case l:
            case e:
              Oe = true;
              break;
            case p:
              return Oe = C._init, R(Oe(C._payload), H, Z, $, de);
          }
      }
      if (Oe) return de = de(C), Oe = $ === "" ? "." + he(C, 0) : $, N(de) ? (Z = "", Oe != null && (Z = Oe.replace(fe, "$&/") + "/"), R(de, H, Z, "", function(er) {
        return er;
      })) : de != null && (ae(de) && (de = be(de, Z + (de.key == null || C && C.key === de.key ? "" : ("" + de.key).replace(fe, "$&/") + "/") + Oe)), H.push(de)), 1;
      Oe = 0;
      var zt = $ === "" ? "." : $ + ":";
      if (N(C)) for (var nt = 0; nt < C.length; nt++) $ = C[nt], ve = zt + he($, nt), Oe += R($, H, Z, ve, de);
      else if (nt = S(C), typeof nt == "function") for (C = nt.call(C), nt = 0; !($ = C.next()).done; ) $ = $.value, ve = zt + he($, nt++), Oe += R($, H, Z, ve, de);
      else if (ve === "object") {
        if (typeof C.then == "function") return R(ye(C), H, Z, $, de);
        throw H = String(C), Error("Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead.");
      }
      return Oe;
    }
    function W(C, H, Z) {
      if (C == null) return C;
      var $ = [], de = 0;
      return R(C, $, "", "", function(ve) {
        return H.call(Z, ve, de++);
      }), $;
    }
    function ie(C) {
      if (C._status === -1) {
        var H = C._result;
        H = H(), H.then(function(Z) {
          (C._status === 0 || C._status === -1) && (C._status = 1, C._result = Z);
        }, function(Z) {
          (C._status === 0 || C._status === -1) && (C._status = 2, C._result = Z);
        }), C._status === -1 && (C._status = 0, C._result = H);
      }
      if (C._status === 1) return C._result.default;
      throw C._result;
    }
    var re = typeof reportError == "function" ? reportError : function(C) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var H = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C),
          error: C
        });
        if (!window.dispatchEvent(H)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", C);
        return;
      }
      console.error(C);
    }, me = {
      map: W,
      forEach: function(C, H, Z) {
        W(C, function() {
          H.apply(this, arguments);
        }, Z);
      },
      count: function(C) {
        var H = 0;
        return W(C, function() {
          H++;
        }), H;
      },
      toArray: function(C) {
        return W(C, function(H) {
          return H;
        }) || [];
      },
      only: function(C) {
        if (!ae(C)) throw Error("React.Children.only expected to receive a single React element child.");
        return C;
      }
    };
    return pe.Activity = b, pe.Children = me, pe.Component = T, pe.Fragment = t, pe.Profiler = r, pe.PureComponent = L, pe.StrictMode = n, pe.Suspense = h, pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, pe.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(C) {
        return V.H.useMemoCache(C);
      }
    }, pe.cache = function(C) {
      return function() {
        return C.apply(null, arguments);
      };
    }, pe.cacheSignal = function() {
      return null;
    }, pe.cloneElement = function(C, H, Z) {
      if (C == null) throw Error("The argument must be a React element, but you passed " + C + ".");
      var $ = _({}, C.props), de = C.key;
      if (H != null) for (ve in H.key !== void 0 && (de = "" + H.key), H) !le.call(H, ve) || ve === "key" || ve === "__self" || ve === "__source" || ve === "ref" && H.ref === void 0 || ($[ve] = H[ve]);
      var ve = arguments.length - 2;
      if (ve === 1) $.children = Z;
      else if (1 < ve) {
        for (var Oe = Array(ve), zt = 0; zt < ve; zt++) Oe[zt] = arguments[zt + 2];
        $.children = Oe;
      }
      return ee(C.type, de, $);
    }, pe.createContext = function(C) {
      return C = {
        $$typeof: c,
        _currentValue: C,
        _currentValue2: C,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, C.Provider = C, C.Consumer = {
        $$typeof: a,
        _context: C
      }, C;
    }, pe.createElement = function(C, H, Z) {
      var $, de = {}, ve = null;
      if (H != null) for ($ in H.key !== void 0 && (ve = "" + H.key), H) le.call(H, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (de[$] = H[$]);
      var Oe = arguments.length - 2;
      if (Oe === 1) de.children = Z;
      else if (1 < Oe) {
        for (var zt = Array(Oe), nt = 0; nt < Oe; nt++) zt[nt] = arguments[nt + 2];
        de.children = zt;
      }
      if (C && C.defaultProps) for ($ in Oe = C.defaultProps, Oe) de[$] === void 0 && (de[$] = Oe[$]);
      return ee(C, ve, de);
    }, pe.createRef = function() {
      return {
        current: null
      };
    }, pe.forwardRef = function(C) {
      return {
        $$typeof: f,
        render: C
      };
    }, pe.isValidElement = ae, pe.lazy = function(C) {
      return {
        $$typeof: p,
        _payload: {
          _status: -1,
          _result: C
        },
        _init: ie
      };
    }, pe.memo = function(C, H) {
      return {
        $$typeof: g,
        type: C,
        compare: H === void 0 ? null : H
      };
    }, pe.startTransition = function(C) {
      var H = V.T, Z = {};
      V.T = Z;
      try {
        var $ = C(), de = V.S;
        de !== null && de(Z, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(G, re);
      } catch (ve) {
        re(ve);
      } finally {
        H !== null && Z.types !== null && (H.types = Z.types), V.T = H;
      }
    }, pe.unstable_useCacheRefresh = function() {
      return V.H.useCacheRefresh();
    }, pe.use = function(C) {
      return V.H.use(C);
    }, pe.useActionState = function(C, H, Z) {
      return V.H.useActionState(C, H, Z);
    }, pe.useCallback = function(C, H) {
      return V.H.useCallback(C, H);
    }, pe.useContext = function(C) {
      return V.H.useContext(C);
    }, pe.useDebugValue = function() {
    }, pe.useDeferredValue = function(C, H) {
      return V.H.useDeferredValue(C, H);
    }, pe.useEffect = function(C, H) {
      return V.H.useEffect(C, H);
    }, pe.useEffectEvent = function(C) {
      return V.H.useEffectEvent(C);
    }, pe.useId = function() {
      return V.H.useId();
    }, pe.useImperativeHandle = function(C, H, Z) {
      return V.H.useImperativeHandle(C, H, Z);
    }, pe.useInsertionEffect = function(C, H) {
      return V.H.useInsertionEffect(C, H);
    }, pe.useLayoutEffect = function(C, H) {
      return V.H.useLayoutEffect(C, H);
    }, pe.useMemo = function(C, H) {
      return V.H.useMemo(C, H);
    }, pe.useOptimistic = function(C, H) {
      return V.H.useOptimistic(C, H);
    }, pe.useReducer = function(C, H, Z) {
      return V.H.useReducer(C, H, Z);
    }, pe.useRef = function(C) {
      return V.H.useRef(C);
    }, pe.useState = function(C) {
      return V.H.useState(C);
    }, pe.useSyncExternalStore = function(C, H, Z) {
      return V.H.useSyncExternalStore(C, H, Z);
    }, pe.useTransition = function() {
      return V.H.useTransition();
    }, pe.version = "19.2.1", pe;
  }
  var ry;
  function Am() {
    return ry || (ry = 1, Xh.exports = E_()), Xh.exports;
  }
  var Pe = Am(), Qh = {
    exports: {}
  }, Zr = {}, Wh = {
    exports: {}
  }, Zh = {};
  var ay;
  function O_() {
    return ay || (ay = 1, (function(l) {
      function e(R, W) {
        var ie = R.length;
        R.push(W);
        e: for (; 0 < ie; ) {
          var re = ie - 1 >>> 1, me = R[re];
          if (0 < r(me, W)) R[re] = W, R[ie] = me, ie = re;
          else break e;
        }
      }
      function t(R) {
        return R.length === 0 ? null : R[0];
      }
      function n(R) {
        if (R.length === 0) return null;
        var W = R[0], ie = R.pop();
        if (ie !== W) {
          R[0] = ie;
          e: for (var re = 0, me = R.length, C = me >>> 1; re < C; ) {
            var H = 2 * (re + 1) - 1, Z = R[H], $ = H + 1, de = R[$];
            if (0 > r(Z, ie)) $ < me && 0 > r(de, Z) ? (R[re] = de, R[$] = ie, re = $) : (R[re] = Z, R[H] = ie, re = H);
            else if ($ < me && 0 > r(de, ie)) R[re] = de, R[$] = ie, re = $;
            else break e;
          }
        }
        return W;
      }
      function r(R, W) {
        var ie = R.sortIndex - W.sortIndex;
        return ie !== 0 ? ie : R.id - W.id;
      }
      if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
        var a = performance;
        l.unstable_now = function() {
          return a.now();
        };
      } else {
        var c = Date, f = c.now();
        l.unstable_now = function() {
          return c.now() - f;
        };
      }
      var h = [], g = [], p = 1, b = null, v = 3, S = false, x = false, _ = false, k = false, T = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
      function Q(R) {
        for (var W = t(g); W !== null; ) {
          if (W.callback === null) n(g);
          else if (W.startTime <= R) n(g), W.sortIndex = W.expirationTime, e(h, W);
          else break;
          W = t(g);
        }
      }
      function N(R) {
        if (_ = false, Q(R), !x) if (t(h) !== null) x = true, G || (G = true, I());
        else {
          var W = t(g);
          W !== null && ye(N, W.startTime - R);
        }
      }
      var G = false, V = -1, le = 5, ee = -1;
      function be() {
        return k ? true : !(l.unstable_now() - ee < le);
      }
      function ae() {
        if (k = false, G) {
          var R = l.unstable_now();
          ee = R;
          var W = true;
          try {
            e: {
              x = false, _ && (_ = false, j(V), V = -1), S = true;
              var ie = v;
              try {
                t: {
                  for (Q(R), b = t(h); b !== null && !(b.expirationTime > R && be()); ) {
                    var re = b.callback;
                    if (typeof re == "function") {
                      b.callback = null, v = b.priorityLevel;
                      var me = re(b.expirationTime <= R);
                      if (R = l.unstable_now(), typeof me == "function") {
                        b.callback = me, Q(R), W = true;
                        break t;
                      }
                      b === t(h) && n(h), Q(R);
                    } else n(h);
                    b = t(h);
                  }
                  if (b !== null) W = true;
                  else {
                    var C = t(g);
                    C !== null && ye(N, C.startTime - R), W = false;
                  }
                }
                break e;
              } finally {
                b = null, v = ie, S = false;
              }
              W = void 0;
            }
          } finally {
            W ? I() : G = false;
          }
        }
      }
      var I;
      if (typeof L == "function") I = function() {
        L(ae);
      };
      else if (typeof MessageChannel < "u") {
        var fe = new MessageChannel(), he = fe.port2;
        fe.port1.onmessage = ae, I = function() {
          he.postMessage(null);
        };
      } else I = function() {
        T(ae, 0);
      };
      function ye(R, W) {
        V = T(function() {
          R(l.unstable_now());
        }, W);
      }
      l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(R) {
        R.callback = null;
      }, l.unstable_forceFrameRate = function(R) {
        0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < R ? Math.floor(1e3 / R) : 5;
      }, l.unstable_getCurrentPriorityLevel = function() {
        return v;
      }, l.unstable_next = function(R) {
        switch (v) {
          case 1:
          case 2:
          case 3:
            var W = 3;
            break;
          default:
            W = v;
        }
        var ie = v;
        v = W;
        try {
          return R();
        } finally {
          v = ie;
        }
      }, l.unstable_requestPaint = function() {
        k = true;
      }, l.unstable_runWithPriority = function(R, W) {
        switch (R) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            R = 3;
        }
        var ie = v;
        v = R;
        try {
          return W();
        } finally {
          v = ie;
        }
      }, l.unstable_scheduleCallback = function(R, W, ie) {
        var re = l.unstable_now();
        switch (typeof ie == "object" && ie !== null ? (ie = ie.delay, ie = typeof ie == "number" && 0 < ie ? re + ie : re) : ie = re, R) {
          case 1:
            var me = -1;
            break;
          case 2:
            me = 250;
            break;
          case 5:
            me = 1073741823;
            break;
          case 4:
            me = 1e4;
            break;
          default:
            me = 5e3;
        }
        return me = ie + me, R = {
          id: p++,
          callback: W,
          priorityLevel: R,
          startTime: ie,
          expirationTime: me,
          sortIndex: -1
        }, ie > re ? (R.sortIndex = ie, e(g, R), t(h) === null && R === t(g) && (_ ? (j(V), V = -1) : _ = true, ye(N, ie - re))) : (R.sortIndex = me, e(h, R), x || S || (x = true, G || (G = true, I()))), R;
      }, l.unstable_shouldYield = be, l.unstable_wrapCallback = function(R) {
        var W = v;
        return function() {
          var ie = v;
          v = W;
          try {
            return R.apply(this, arguments);
          } finally {
            v = ie;
          }
        };
      };
    })(Zh)), Zh;
  }
  var oy;
  function B_() {
    return oy || (oy = 1, Wh.exports = O_()), Wh.exports;
  }
  var Jh = {
    exports: {}
  }, Tt = {};
  var cy;
  function R_() {
    if (cy) return Tt;
    cy = 1;
    var l = Am();
    function e(h) {
      var g = "https://react.dev/errors/" + h;
      if (1 < arguments.length) {
        g += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var p = 2; p < arguments.length; p++) g += "&args[]=" + encodeURIComponent(arguments[p]);
      }
      return "Minified React error #" + h + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function t() {
    }
    var n = {
      d: {
        f: t,
        r: function() {
          throw Error(e(522));
        },
        D: t,
        C: t,
        L: t,
        m: t,
        X: t,
        S: t,
        M: t
      },
      p: 0,
      findDOMNode: null
    }, r = Symbol.for("react.portal");
    function a(h, g, p) {
      var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: r,
        key: b == null ? null : "" + b,
        children: h,
        containerInfo: g,
        implementation: p
      };
    }
    var c = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function f(h, g) {
      if (h === "font") return "";
      if (typeof g == "string") return g === "use-credentials" ? g : "";
    }
    return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = n, Tt.createPortal = function(h, g) {
      var p = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11) throw Error(e(299));
      return a(h, g, null, p);
    }, Tt.flushSync = function(h) {
      var g = c.T, p = n.p;
      try {
        if (c.T = null, n.p = 2, h) return h();
      } finally {
        c.T = g, n.p = p, n.d.f();
      }
    }, Tt.preconnect = function(h, g) {
      typeof h == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, n.d.C(h, g));
    }, Tt.prefetchDNS = function(h) {
      typeof h == "string" && n.d.D(h);
    }, Tt.preinit = function(h, g) {
      if (typeof h == "string" && g && typeof g.as == "string") {
        var p = g.as, b = f(p, g.crossOrigin), v = typeof g.integrity == "string" ? g.integrity : void 0, S = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        p === "style" ? n.d.S(h, typeof g.precedence == "string" ? g.precedence : void 0, {
          crossOrigin: b,
          integrity: v,
          fetchPriority: S
        }) : p === "script" && n.d.X(h, {
          crossOrigin: b,
          integrity: v,
          fetchPriority: S,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0
        });
      }
    }, Tt.preinitModule = function(h, g) {
      if (typeof h == "string") if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var p = f(g.as, g.crossOrigin);
          n.d.M(h, {
            crossOrigin: p,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && n.d.M(h);
    }, Tt.preload = function(h, g) {
      if (typeof h == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
        var p = g.as, b = f(p, g.crossOrigin);
        n.d.L(h, p, {
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          type: typeof g.type == "string" ? g.type : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
          imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
          media: typeof g.media == "string" ? g.media : void 0
        });
      }
    }, Tt.preloadModule = function(h, g) {
      if (typeof h == "string") if (g) {
        var p = f(g.as, g.crossOrigin);
        n.d.m(h, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: p,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else n.d.m(h);
    }, Tt.requestFormReset = function(h) {
      n.d.r(h);
    }, Tt.unstable_batchedUpdates = function(h, g) {
      return h(g);
    }, Tt.useFormState = function(h, g, p) {
      return c.H.useFormState(h, g, p);
    }, Tt.useFormStatus = function() {
      return c.H.useHostTransitionStatus();
    }, Tt.version = "19.2.1", Tt;
  }
  var uy;
  function z_() {
    if (uy) return Jh.exports;
    uy = 1;
    function l() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (e) {
        console.error(e);
      }
    }
    return l(), Jh.exports = R_(), Jh.exports;
  }
  var fy;
  function N_() {
    if (fy) return Zr;
    fy = 1;
    var l = B_(), e = Am(), t = z_();
    function n(i) {
      var s = "https://react.dev/errors/" + i;
      if (1 < arguments.length) {
        s += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var o = 2; o < arguments.length; o++) s += "&args[]=" + encodeURIComponent(arguments[o]);
      }
      return "Minified React error #" + i + "; visit " + s + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function r(i) {
      return !(!i || i.nodeType !== 1 && i.nodeType !== 9 && i.nodeType !== 11);
    }
    function a(i) {
      var s = i, o = i;
      if (i.alternate) for (; s.return; ) s = s.return;
      else {
        i = s;
        do
          s = i, (s.flags & 4098) !== 0 && (o = s.return), i = s.return;
        while (i);
      }
      return s.tag === 3 ? o : null;
    }
    function c(i) {
      if (i.tag === 13) {
        var s = i.memoizedState;
        if (s === null && (i = i.alternate, i !== null && (s = i.memoizedState)), s !== null) return s.dehydrated;
      }
      return null;
    }
    function f(i) {
      if (i.tag === 31) {
        var s = i.memoizedState;
        if (s === null && (i = i.alternate, i !== null && (s = i.memoizedState)), s !== null) return s.dehydrated;
      }
      return null;
    }
    function h(i) {
      if (a(i) !== i) throw Error(n(188));
    }
    function g(i) {
      var s = i.alternate;
      if (!s) {
        if (s = a(i), s === null) throw Error(n(188));
        return s !== i ? null : i;
      }
      for (var o = i, u = s; ; ) {
        var d = o.return;
        if (d === null) break;
        var m = d.alternate;
        if (m === null) {
          if (u = d.return, u !== null) {
            o = u;
            continue;
          }
          break;
        }
        if (d.child === m.child) {
          for (m = d.child; m; ) {
            if (m === o) return h(d), i;
            if (m === u) return h(d), s;
            m = m.sibling;
          }
          throw Error(n(188));
        }
        if (o.return !== u.return) o = d, u = m;
        else {
          for (var y = false, w = d.child; w; ) {
            if (w === o) {
              y = true, o = d, u = m;
              break;
            }
            if (w === u) {
              y = true, u = d, o = m;
              break;
            }
            w = w.sibling;
          }
          if (!y) {
            for (w = m.child; w; ) {
              if (w === o) {
                y = true, o = m, u = d;
                break;
              }
              if (w === u) {
                y = true, u = m, o = d;
                break;
              }
              w = w.sibling;
            }
            if (!y) throw Error(n(189));
          }
        }
        if (o.alternate !== u) throw Error(n(190));
      }
      if (o.tag !== 3) throw Error(n(188));
      return o.stateNode.current === o ? i : s;
    }
    function p(i) {
      var s = i.tag;
      if (s === 5 || s === 26 || s === 27 || s === 6) return i;
      for (i = i.child; i !== null; ) {
        if (s = p(i), s !== null) return s;
        i = i.sibling;
      }
      return null;
    }
    var b = Object.assign, v = Symbol.for("react.element"), S = Symbol.for("react.transitional.element"), x = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), T = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), L = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), be = Symbol.for("react.memo_cache_sentinel"), ae = Symbol.iterator;
    function I(i) {
      return i === null || typeof i != "object" ? null : (i = ae && i[ae] || i["@@iterator"], typeof i == "function" ? i : null);
    }
    var fe = Symbol.for("react.client.reference");
    function he(i) {
      if (i == null) return null;
      if (typeof i == "function") return i.$$typeof === fe ? null : i.displayName || i.name || null;
      if (typeof i == "string") return i;
      switch (i) {
        case _:
          return "Fragment";
        case T:
          return "Profiler";
        case k:
          return "StrictMode";
        case N:
          return "Suspense";
        case G:
          return "SuspenseList";
        case ee:
          return "Activity";
      }
      if (typeof i == "object") switch (i.$$typeof) {
        case x:
          return "Portal";
        case L:
          return i.displayName || "Context";
        case j:
          return (i._context.displayName || "Context") + ".Consumer";
        case Q:
          var s = i.render;
          return i = i.displayName, i || (i = s.displayName || s.name || "", i = i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef"), i;
        case V:
          return s = i.displayName || null, s !== null ? s : he(i.type) || "Memo";
        case le:
          s = i._payload, i = i._init;
          try {
            return he(i(s));
          } catch {
          }
      }
      return null;
    }
    var ye = Array.isArray, R = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = {
      pending: false,
      data: null,
      method: null,
      action: null
    }, re = [], me = -1;
    function C(i) {
      return {
        current: i
      };
    }
    function H(i) {
      0 > me || (i.current = re[me], re[me] = null, me--);
    }
    function Z(i, s) {
      me++, re[me] = i.current, i.current = s;
    }
    var $ = C(null), de = C(null), ve = C(null), Oe = C(null);
    function zt(i, s) {
      switch (Z(ve, s), Z(de, i), Z($, null), s.nodeType) {
        case 9:
        case 11:
          i = (i = s.documentElement) && (i = i.namespaceURI) ? kb(i) : 0;
          break;
        default:
          if (i = s.tagName, s = s.namespaceURI) s = kb(s), i = Mb(s, i);
          else switch (i) {
            case "svg":
              i = 1;
              break;
            case "math":
              i = 2;
              break;
            default:
              i = 0;
          }
      }
      H($), Z($, i);
    }
    function nt() {
      H($), H(de), H(ve);
    }
    function er(i) {
      i.memoizedState !== null && Z(Oe, i);
      var s = $.current, o = Mb(s, i.type);
      s !== o && (Z(de, i), Z($, o));
    }
    function Va(i) {
      de.current === i && (H($), H(de)), Oe.current === i && (H(Oe), Gr._currentValue = ie);
    }
    var Cu, ig;
    function fl(i) {
      if (Cu === void 0) try {
        throw Error();
      } catch (o) {
        var s = o.stack.trim().match(/\n( *(at )?)/);
        Cu = s && s[1] || "", ig = -1 < o.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < o.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return `
` + Cu + i + ig;
    }
    var ku = false;
    function Mu(i, s) {
      if (!i || ku) return "";
      ku = true;
      var o = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var u = {
          DetermineComponentFrameRoot: function() {
            try {
              if (s) {
                var K = function() {
                  throw Error();
                };
                if (Object.defineProperty(K.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(K, []);
                  } catch (z) {
                    var B = z;
                  }
                  Reflect.construct(i, [], K);
                } else {
                  try {
                    K.call();
                  } catch (z) {
                    B = z;
                  }
                  i.call(K.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (z) {
                  B = z;
                }
                (K = i()) && typeof K.catch == "function" && K.catch(function() {
                });
              }
            } catch (z) {
              if (z && B && typeof z.stack == "string") return [
                z.stack,
                B.stack
              ];
            }
            return [
              null,
              null
            ];
          }
        };
        u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var d = Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot, "name");
        d && d.configurable && Object.defineProperty(u.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot"
        });
        var m = u.DetermineComponentFrameRoot(), y = m[0], w = m[1];
        if (y && w) {
          var A = y.split(`
`), O = w.split(`
`);
          for (d = u = 0; u < A.length && !A[u].includes("DetermineComponentFrameRoot"); ) u++;
          for (; d < O.length && !O[d].includes("DetermineComponentFrameRoot"); ) d++;
          if (u === A.length || d === O.length) for (u = A.length - 1, d = O.length - 1; 1 <= u && 0 <= d && A[u] !== O[d]; ) d--;
          for (; 1 <= u && 0 <= d; u--, d--) if (A[u] !== O[d]) {
            if (u !== 1 || d !== 1) do
              if (u--, d--, 0 > d || A[u] !== O[d]) {
                var U = `
` + A[u].replace(" at new ", " at ");
                return i.displayName && U.includes("<anonymous>") && (U = U.replace("<anonymous>", i.displayName)), U;
              }
            while (1 <= u && 0 <= d);
            break;
          }
        }
      } finally {
        ku = false, Error.prepareStackTrace = o;
      }
      return (o = i ? i.displayName || i.name : "") ? fl(o) : "";
    }
    function sw(i, s) {
      switch (i.tag) {
        case 26:
        case 27:
        case 5:
          return fl(i.type);
        case 16:
          return fl("Lazy");
        case 13:
          return i.child !== s && s !== null ? fl("Suspense Fallback") : fl("Suspense");
        case 19:
          return fl("SuspenseList");
        case 0:
        case 15:
          return Mu(i.type, false);
        case 11:
          return Mu(i.type.render, false);
        case 1:
          return Mu(i.type, true);
        case 31:
          return fl("Activity");
        default:
          return "";
      }
    }
    function ng(i) {
      try {
        var s = "", o = null;
        do
          s += sw(i, o), o = i, i = i.return;
        while (i);
        return s;
      } catch (u) {
        return `
Error generating stack: ` + u.message + `
` + u.stack;
      }
    }
    var Tu = Object.prototype.hasOwnProperty, Du = l.unstable_scheduleCallback, Eu = l.unstable_cancelCallback, rw = l.unstable_shouldYield, aw = l.unstable_requestPaint, Pt = l.unstable_now, ow = l.unstable_getCurrentPriorityLevel, lg = l.unstable_ImmediatePriority, sg = l.unstable_UserBlockingPriority, qa = l.unstable_NormalPriority, cw = l.unstable_LowPriority, rg = l.unstable_IdlePriority, uw = l.log, fw = l.unstable_setDisableYieldValue, tr = null, It = null;
    function kn(i) {
      if (typeof uw == "function" && fw(i), It && typeof It.setStrictMode == "function") try {
        It.setStrictMode(tr, i);
      } catch {
      }
    }
    var $t = Math.clz32 ? Math.clz32 : mw, hw = Math.log, dw = Math.LN2;
    function mw(i) {
      return i >>>= 0, i === 0 ? 32 : 31 - (hw(i) / dw | 0) | 0;
    }
    var ja = 256, Ya = 262144, Ga = 4194304;
    function hl(i) {
      var s = i & 42;
      if (s !== 0) return s;
      switch (i & -i) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return i & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return i & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return i & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return i;
      }
    }
    function Ka(i, s, o) {
      var u = i.pendingLanes;
      if (u === 0) return 0;
      var d = 0, m = i.suspendedLanes, y = i.pingedLanes;
      i = i.warmLanes;
      var w = u & 134217727;
      return w !== 0 ? (u = w & ~m, u !== 0 ? d = hl(u) : (y &= w, y !== 0 ? d = hl(y) : o || (o = w & ~i, o !== 0 && (d = hl(o))))) : (w = u & ~m, w !== 0 ? d = hl(w) : y !== 0 ? d = hl(y) : o || (o = u & ~i, o !== 0 && (d = hl(o)))), d === 0 ? 0 : s !== 0 && s !== d && (s & m) === 0 && (m = d & -d, o = s & -s, m >= o || m === 32 && (o & 4194048) !== 0) ? s : d;
    }
    function ir(i, s) {
      return (i.pendingLanes & ~(i.suspendedLanes & ~i.pingedLanes) & s) === 0;
    }
    function gw(i, s) {
      switch (i) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return s + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return s + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function ag() {
      var i = Ga;
      return Ga <<= 1, (Ga & 62914560) === 0 && (Ga = 4194304), i;
    }
    function Ou(i) {
      for (var s = [], o = 0; 31 > o; o++) s.push(i);
      return s;
    }
    function nr(i, s) {
      i.pendingLanes |= s, s !== 268435456 && (i.suspendedLanes = 0, i.pingedLanes = 0, i.warmLanes = 0);
    }
    function pw(i, s, o, u, d, m) {
      var y = i.pendingLanes;
      i.pendingLanes = o, i.suspendedLanes = 0, i.pingedLanes = 0, i.warmLanes = 0, i.expiredLanes &= o, i.entangledLanes &= o, i.errorRecoveryDisabledLanes &= o, i.shellSuspendCounter = 0;
      var w = i.entanglements, A = i.expirationTimes, O = i.hiddenUpdates;
      for (o = y & ~o; 0 < o; ) {
        var U = 31 - $t(o), K = 1 << U;
        w[U] = 0, A[U] = -1;
        var B = O[U];
        if (B !== null) for (O[U] = null, U = 0; U < B.length; U++) {
          var z = B[U];
          z !== null && (z.lane &= -536870913);
        }
        o &= ~K;
      }
      u !== 0 && og(i, u, 0), m !== 0 && d === 0 && i.tag !== 0 && (i.suspendedLanes |= m & ~(y & ~s));
    }
    function og(i, s, o) {
      i.pendingLanes |= s, i.suspendedLanes &= ~s;
      var u = 31 - $t(s);
      i.entangledLanes |= s, i.entanglements[u] = i.entanglements[u] | 1073741824 | o & 261930;
    }
    function cg(i, s) {
      var o = i.entangledLanes |= s;
      for (i = i.entanglements; o; ) {
        var u = 31 - $t(o), d = 1 << u;
        d & s | i[u] & s && (i[u] |= s), o &= ~d;
      }
    }
    function ug(i, s) {
      var o = s & -s;
      return o = (o & 42) !== 0 ? 1 : Bu(o), (o & (i.suspendedLanes | s)) !== 0 ? 0 : o;
    }
    function Bu(i) {
      switch (i) {
        case 2:
          i = 1;
          break;
        case 8:
          i = 4;
          break;
        case 32:
          i = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          i = 128;
          break;
        case 268435456:
          i = 134217728;
          break;
        default:
          i = 0;
      }
      return i;
    }
    function Ru(i) {
      return i &= -i, 2 < i ? 8 < i ? (i & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function fg() {
      var i = W.p;
      return i !== 0 ? i : (i = window.event, i === void 0 ? 32 : Fb(i.type));
    }
    function hg(i, s) {
      var o = W.p;
      try {
        return W.p = i, s();
      } finally {
        W.p = o;
      }
    }
    var Mn = Math.random().toString(36).slice(2), yt = "__reactFiber$" + Mn, qt = "__reactProps$" + Mn, Kl = "__reactContainer$" + Mn, zu = "__reactEvents$" + Mn, bw = "__reactListeners$" + Mn, yw = "__reactHandles$" + Mn, dg = "__reactResources$" + Mn, lr = "__reactMarker$" + Mn;
    function Nu(i) {
      delete i[yt], delete i[qt], delete i[zu], delete i[bw], delete i[yw];
    }
    function Xl(i) {
      var s = i[yt];
      if (s) return s;
      for (var o = i.parentNode; o; ) {
        if (s = o[Kl] || o[yt]) {
          if (o = s.alternate, s.child !== null || o !== null && o.child !== null) for (i = zb(i); i !== null; ) {
            if (o = i[yt]) return o;
            i = zb(i);
          }
          return s;
        }
        i = o, o = i.parentNode;
      }
      return null;
    }
    function Ql(i) {
      if (i = i[yt] || i[Kl]) {
        var s = i.tag;
        if (s === 5 || s === 6 || s === 13 || s === 31 || s === 26 || s === 27 || s === 3) return i;
      }
      return null;
    }
    function sr(i) {
      var s = i.tag;
      if (s === 5 || s === 26 || s === 27 || s === 6) return i.stateNode;
      throw Error(n(33));
    }
    function Wl(i) {
      var s = i[dg];
      return s || (s = i[dg] = {
        hoistableStyles: /* @__PURE__ */ new Map(),
        hoistableScripts: /* @__PURE__ */ new Map()
      }), s;
    }
    function gt(i) {
      i[lr] = true;
    }
    var mg = /* @__PURE__ */ new Set(), gg = {};
    function dl(i, s) {
      Zl(i, s), Zl(i + "Capture", s);
    }
    function Zl(i, s) {
      for (gg[i] = s, i = 0; i < s.length; i++) mg.add(s[i]);
    }
    var vw = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), pg = {}, bg = {};
    function Sw(i) {
      return Tu.call(bg, i) ? true : Tu.call(pg, i) ? false : vw.test(i) ? bg[i] = true : (pg[i] = true, false);
    }
    function Xa(i, s, o) {
      if (Sw(s)) if (o === null) i.removeAttribute(s);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
            i.removeAttribute(s);
            return;
          case "boolean":
            var u = s.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              i.removeAttribute(s);
              return;
            }
        }
        i.setAttribute(s, "" + o);
      }
    }
    function Qa(i, s, o) {
      if (o === null) i.removeAttribute(s);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            i.removeAttribute(s);
            return;
        }
        i.setAttribute(s, "" + o);
      }
    }
    function en(i, s, o, u) {
      if (u === null) i.removeAttribute(o);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            i.removeAttribute(o);
            return;
        }
        i.setAttributeNS(s, o, "" + u);
      }
    }
    function ui(i) {
      switch (typeof i) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return i;
        case "object":
          return i;
        default:
          return "";
      }
    }
    function yg(i) {
      var s = i.type;
      return (i = i.nodeName) && i.toLowerCase() === "input" && (s === "checkbox" || s === "radio");
    }
    function ww(i, s, o) {
      var u = Object.getOwnPropertyDescriptor(i.constructor.prototype, s);
      if (!i.hasOwnProperty(s) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
        var d = u.get, m = u.set;
        return Object.defineProperty(i, s, {
          configurable: true,
          get: function() {
            return d.call(this);
          },
          set: function(y) {
            o = "" + y, m.call(this, y);
          }
        }), Object.defineProperty(i, s, {
          enumerable: u.enumerable
        }), {
          getValue: function() {
            return o;
          },
          setValue: function(y) {
            o = "" + y;
          },
          stopTracking: function() {
            i._valueTracker = null, delete i[s];
          }
        };
      }
    }
    function Lu(i) {
      if (!i._valueTracker) {
        var s = yg(i) ? "checked" : "value";
        i._valueTracker = ww(i, s, "" + i[s]);
      }
    }
    function vg(i) {
      if (!i) return false;
      var s = i._valueTracker;
      if (!s) return true;
      var o = s.getValue(), u = "";
      return i && (u = yg(i) ? i.checked ? "true" : "false" : i.value), i = u, i !== o ? (s.setValue(i), true) : false;
    }
    function Wa(i) {
      if (i = i || (typeof document < "u" ? document : void 0), typeof i > "u") return null;
      try {
        return i.activeElement || i.body;
      } catch {
        return i.body;
      }
    }
    var xw = /[\n"\\]/g;
    function fi(i) {
      return i.replace(xw, function(s) {
        return "\\" + s.charCodeAt(0).toString(16) + " ";
      });
    }
    function Hu(i, s, o, u, d, m, y, w) {
      i.name = "", y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? i.type = y : i.removeAttribute("type"), s != null ? y === "number" ? (s === 0 && i.value === "" || i.value != s) && (i.value = "" + ui(s)) : i.value !== "" + ui(s) && (i.value = "" + ui(s)) : y !== "submit" && y !== "reset" || i.removeAttribute("value"), s != null ? Uu(i, y, ui(s)) : o != null ? Uu(i, y, ui(o)) : u != null && i.removeAttribute("value"), d == null && m != null && (i.defaultChecked = !!m), d != null && (i.checked = d && typeof d != "function" && typeof d != "symbol"), w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean" ? i.name = "" + ui(w) : i.removeAttribute("name");
    }
    function Sg(i, s, o, u, d, m, y, w) {
      if (m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (i.type = m), s != null || o != null) {
        if (!(m !== "submit" && m !== "reset" || s != null)) {
          Lu(i);
          return;
        }
        o = o != null ? "" + ui(o) : "", s = s != null ? "" + ui(s) : o, w || s === i.value || (i.value = s), i.defaultValue = s;
      }
      u = u ?? d, u = typeof u != "function" && typeof u != "symbol" && !!u, i.checked = w ? i.checked : !!u, i.defaultChecked = !!u, y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" && (i.name = y), Lu(i);
    }
    function Uu(i, s, o) {
      s === "number" && Wa(i.ownerDocument) === i || i.defaultValue === "" + o || (i.defaultValue = "" + o);
    }
    function Jl(i, s, o, u) {
      if (i = i.options, s) {
        s = {};
        for (var d = 0; d < o.length; d++) s["$" + o[d]] = true;
        for (o = 0; o < i.length; o++) d = s.hasOwnProperty("$" + i[o].value), i[o].selected !== d && (i[o].selected = d), d && u && (i[o].defaultSelected = true);
      } else {
        for (o = "" + ui(o), s = null, d = 0; d < i.length; d++) {
          if (i[d].value === o) {
            i[d].selected = true, u && (i[d].defaultSelected = true);
            return;
          }
          s !== null || i[d].disabled || (s = i[d]);
        }
        s !== null && (s.selected = true);
      }
    }
    function wg(i, s, o) {
      if (s != null && (s = "" + ui(s), s !== i.value && (i.value = s), o == null)) {
        i.defaultValue !== s && (i.defaultValue = s);
        return;
      }
      i.defaultValue = o != null ? "" + ui(o) : "";
    }
    function xg(i, s, o, u) {
      if (s == null) {
        if (u != null) {
          if (o != null) throw Error(n(92));
          if (ye(u)) {
            if (1 < u.length) throw Error(n(93));
            u = u[0];
          }
          o = u;
        }
        o == null && (o = ""), s = o;
      }
      o = ui(s), i.defaultValue = o, u = i.textContent, u === o && u !== "" && u !== null && (i.value = u), Lu(i);
    }
    function Fl(i, s) {
      if (s) {
        var o = i.firstChild;
        if (o && o === i.lastChild && o.nodeType === 3) {
          o.nodeValue = s;
          return;
        }
      }
      i.textContent = s;
    }
    var _w = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function _g(i, s, o) {
      var u = s.indexOf("--") === 0;
      o == null || typeof o == "boolean" || o === "" ? u ? i.setProperty(s, "") : s === "float" ? i.cssFloat = "" : i[s] = "" : u ? i.setProperty(s, o) : typeof o != "number" || o === 0 || _w.has(s) ? s === "float" ? i.cssFloat = o : i[s] = ("" + o).trim() : i[s] = o + "px";
    }
    function Ag(i, s, o) {
      if (s != null && typeof s != "object") throw Error(n(62));
      if (i = i.style, o != null) {
        for (var u in o) !o.hasOwnProperty(u) || s != null && s.hasOwnProperty(u) || (u.indexOf("--") === 0 ? i.setProperty(u, "") : u === "float" ? i.cssFloat = "" : i[u] = "");
        for (var d in s) u = s[d], s.hasOwnProperty(d) && o[d] !== u && _g(i, d, u);
      } else for (var m in s) s.hasOwnProperty(m) && _g(i, m, s[m]);
    }
    function Vu(i) {
      if (i.indexOf("-") === -1) return false;
      switch (i) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var Aw = /* @__PURE__ */ new Map([
      [
        "acceptCharset",
        "accept-charset"
      ],
      [
        "htmlFor",
        "for"
      ],
      [
        "httpEquiv",
        "http-equiv"
      ],
      [
        "crossOrigin",
        "crossorigin"
      ],
      [
        "accentHeight",
        "accent-height"
      ],
      [
        "alignmentBaseline",
        "alignment-baseline"
      ],
      [
        "arabicForm",
        "arabic-form"
      ],
      [
        "baselineShift",
        "baseline-shift"
      ],
      [
        "capHeight",
        "cap-height"
      ],
      [
        "clipPath",
        "clip-path"
      ],
      [
        "clipRule",
        "clip-rule"
      ],
      [
        "colorInterpolation",
        "color-interpolation"
      ],
      [
        "colorInterpolationFilters",
        "color-interpolation-filters"
      ],
      [
        "colorProfile",
        "color-profile"
      ],
      [
        "colorRendering",
        "color-rendering"
      ],
      [
        "dominantBaseline",
        "dominant-baseline"
      ],
      [
        "enableBackground",
        "enable-background"
      ],
      [
        "fillOpacity",
        "fill-opacity"
      ],
      [
        "fillRule",
        "fill-rule"
      ],
      [
        "floodColor",
        "flood-color"
      ],
      [
        "floodOpacity",
        "flood-opacity"
      ],
      [
        "fontFamily",
        "font-family"
      ],
      [
        "fontSize",
        "font-size"
      ],
      [
        "fontSizeAdjust",
        "font-size-adjust"
      ],
      [
        "fontStretch",
        "font-stretch"
      ],
      [
        "fontStyle",
        "font-style"
      ],
      [
        "fontVariant",
        "font-variant"
      ],
      [
        "fontWeight",
        "font-weight"
      ],
      [
        "glyphName",
        "glyph-name"
      ],
      [
        "glyphOrientationHorizontal",
        "glyph-orientation-horizontal"
      ],
      [
        "glyphOrientationVertical",
        "glyph-orientation-vertical"
      ],
      [
        "horizAdvX",
        "horiz-adv-x"
      ],
      [
        "horizOriginX",
        "horiz-origin-x"
      ],
      [
        "imageRendering",
        "image-rendering"
      ],
      [
        "letterSpacing",
        "letter-spacing"
      ],
      [
        "lightingColor",
        "lighting-color"
      ],
      [
        "markerEnd",
        "marker-end"
      ],
      [
        "markerMid",
        "marker-mid"
      ],
      [
        "markerStart",
        "marker-start"
      ],
      [
        "overlinePosition",
        "overline-position"
      ],
      [
        "overlineThickness",
        "overline-thickness"
      ],
      [
        "paintOrder",
        "paint-order"
      ],
      [
        "panose-1",
        "panose-1"
      ],
      [
        "pointerEvents",
        "pointer-events"
      ],
      [
        "renderingIntent",
        "rendering-intent"
      ],
      [
        "shapeRendering",
        "shape-rendering"
      ],
      [
        "stopColor",
        "stop-color"
      ],
      [
        "stopOpacity",
        "stop-opacity"
      ],
      [
        "strikethroughPosition",
        "strikethrough-position"
      ],
      [
        "strikethroughThickness",
        "strikethrough-thickness"
      ],
      [
        "strokeDasharray",
        "stroke-dasharray"
      ],
      [
        "strokeDashoffset",
        "stroke-dashoffset"
      ],
      [
        "strokeLinecap",
        "stroke-linecap"
      ],
      [
        "strokeLinejoin",
        "stroke-linejoin"
      ],
      [
        "strokeMiterlimit",
        "stroke-miterlimit"
      ],
      [
        "strokeOpacity",
        "stroke-opacity"
      ],
      [
        "strokeWidth",
        "stroke-width"
      ],
      [
        "textAnchor",
        "text-anchor"
      ],
      [
        "textDecoration",
        "text-decoration"
      ],
      [
        "textRendering",
        "text-rendering"
      ],
      [
        "transformOrigin",
        "transform-origin"
      ],
      [
        "underlinePosition",
        "underline-position"
      ],
      [
        "underlineThickness",
        "underline-thickness"
      ],
      [
        "unicodeBidi",
        "unicode-bidi"
      ],
      [
        "unicodeRange",
        "unicode-range"
      ],
      [
        "unitsPerEm",
        "units-per-em"
      ],
      [
        "vAlphabetic",
        "v-alphabetic"
      ],
      [
        "vHanging",
        "v-hanging"
      ],
      [
        "vIdeographic",
        "v-ideographic"
      ],
      [
        "vMathematical",
        "v-mathematical"
      ],
      [
        "vectorEffect",
        "vector-effect"
      ],
      [
        "vertAdvY",
        "vert-adv-y"
      ],
      [
        "vertOriginX",
        "vert-origin-x"
      ],
      [
        "vertOriginY",
        "vert-origin-y"
      ],
      [
        "wordSpacing",
        "word-spacing"
      ],
      [
        "writingMode",
        "writing-mode"
      ],
      [
        "xmlnsXlink",
        "xmlns:xlink"
      ],
      [
        "xHeight",
        "x-height"
      ]
    ]), Cw = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Za(i) {
      return Cw.test("" + i) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : i;
    }
    function tn() {
    }
    var qu = null;
    function ju(i) {
      return i = i.target || i.srcElement || window, i.correspondingUseElement && (i = i.correspondingUseElement), i.nodeType === 3 ? i.parentNode : i;
    }
    var Pl = null, Il = null;
    function Cg(i) {
      var s = Ql(i);
      if (s && (i = s.stateNode)) {
        var o = i[qt] || null;
        e: switch (i = s.stateNode, s.type) {
          case "input":
            if (Hu(i, o.value, o.defaultValue, o.defaultValue, o.checked, o.defaultChecked, o.type, o.name), s = o.name, o.type === "radio" && s != null) {
              for (o = i; o.parentNode; ) o = o.parentNode;
              for (o = o.querySelectorAll('input[name="' + fi("" + s) + '"][type="radio"]'), s = 0; s < o.length; s++) {
                var u = o[s];
                if (u !== i && u.form === i.form) {
                  var d = u[qt] || null;
                  if (!d) throw Error(n(90));
                  Hu(u, d.value, d.defaultValue, d.defaultValue, d.checked, d.defaultChecked, d.type, d.name);
                }
              }
              for (s = 0; s < o.length; s++) u = o[s], u.form === i.form && vg(u);
            }
            break e;
          case "textarea":
            wg(i, o.value, o.defaultValue);
            break e;
          case "select":
            s = o.value, s != null && Jl(i, !!o.multiple, s, false);
        }
      }
    }
    var Yu = false;
    function kg(i, s, o) {
      if (Yu) return i(s, o);
      Yu = true;
      try {
        var u = i(s);
        return u;
      } finally {
        if (Yu = false, (Pl !== null || Il !== null) && (Lo(), Pl && (s = Pl, i = Il, Il = Pl = null, Cg(s), i))) for (s = 0; s < i.length; s++) Cg(i[s]);
      }
    }
    function rr(i, s) {
      var o = i.stateNode;
      if (o === null) return null;
      var u = o[qt] || null;
      if (u === null) return null;
      o = u[s];
      e: switch (s) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (u = !u.disabled) || (i = i.type, u = !(i === "button" || i === "input" || i === "select" || i === "textarea")), i = !u;
          break e;
        default:
          i = false;
      }
      if (i) return null;
      if (o && typeof o != "function") throw Error(n(231, s, typeof o));
      return o;
    }
    var nn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Gu = false;
    if (nn) try {
      var ar = {};
      Object.defineProperty(ar, "passive", {
        get: function() {
          Gu = true;
        }
      }), window.addEventListener("test", ar, ar), window.removeEventListener("test", ar, ar);
    } catch {
      Gu = false;
    }
    var Tn = null, Ku = null, Ja = null;
    function Mg() {
      if (Ja) return Ja;
      var i, s = Ku, o = s.length, u, d = "value" in Tn ? Tn.value : Tn.textContent, m = d.length;
      for (i = 0; i < o && s[i] === d[i]; i++) ;
      var y = o - i;
      for (u = 1; u <= y && s[o - u] === d[m - u]; u++) ;
      return Ja = d.slice(i, 1 < u ? 1 - u : void 0);
    }
    function Fa(i) {
      var s = i.keyCode;
      return "charCode" in i ? (i = i.charCode, i === 0 && s === 13 && (i = 13)) : i = s, i === 10 && (i = 13), 32 <= i || i === 13 ? i : 0;
    }
    function Pa() {
      return true;
    }
    function Tg() {
      return false;
    }
    function jt(i) {
      function s(o, u, d, m, y) {
        this._reactName = o, this._targetInst = d, this.type = u, this.nativeEvent = m, this.target = y, this.currentTarget = null;
        for (var w in i) i.hasOwnProperty(w) && (o = i[w], this[w] = o ? o(m) : m[w]);
        return this.isDefaultPrevented = (m.defaultPrevented != null ? m.defaultPrevented : m.returnValue === false) ? Pa : Tg, this.isPropagationStopped = Tg, this;
      }
      return b(s.prototype, {
        preventDefault: function() {
          this.defaultPrevented = true;
          var o = this.nativeEvent;
          o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = false), this.isDefaultPrevented = Pa);
        },
        stopPropagation: function() {
          var o = this.nativeEvent;
          o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = true), this.isPropagationStopped = Pa);
        },
        persist: function() {
        },
        isPersistent: Pa
      }), s;
    }
    var ml = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(i) {
        return i.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Ia = jt(ml), or = b({}, ml, {
      view: 0,
      detail: 0
    }), kw = jt(or), Xu, Qu, cr, $a = b({}, or, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Zu,
      button: 0,
      buttons: 0,
      relatedTarget: function(i) {
        return i.relatedTarget === void 0 ? i.fromElement === i.srcElement ? i.toElement : i.fromElement : i.relatedTarget;
      },
      movementX: function(i) {
        return "movementX" in i ? i.movementX : (i !== cr && (cr && i.type === "mousemove" ? (Xu = i.screenX - cr.screenX, Qu = i.screenY - cr.screenY) : Qu = Xu = 0, cr = i), Xu);
      },
      movementY: function(i) {
        return "movementY" in i ? i.movementY : Qu;
      }
    }), Dg = jt($a), Mw = b({}, $a, {
      dataTransfer: 0
    }), Tw = jt(Mw), Dw = b({}, or, {
      relatedTarget: 0
    }), Wu = jt(Dw), Ew = b({}, ml, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), Ow = jt(Ew), Bw = b({}, ml, {
      clipboardData: function(i) {
        return "clipboardData" in i ? i.clipboardData : window.clipboardData;
      }
    }), Rw = jt(Bw), zw = b({}, ml, {
      data: 0
    }), Eg = jt(zw), Nw = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    }, Lw = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    }, Hw = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function Uw(i) {
      var s = this.nativeEvent;
      return s.getModifierState ? s.getModifierState(i) : (i = Hw[i]) ? !!s[i] : false;
    }
    function Zu() {
      return Uw;
    }
    var Vw = b({}, or, {
      key: function(i) {
        if (i.key) {
          var s = Nw[i.key] || i.key;
          if (s !== "Unidentified") return s;
        }
        return i.type === "keypress" ? (i = Fa(i), i === 13 ? "Enter" : String.fromCharCode(i)) : i.type === "keydown" || i.type === "keyup" ? Lw[i.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Zu,
      charCode: function(i) {
        return i.type === "keypress" ? Fa(i) : 0;
      },
      keyCode: function(i) {
        return i.type === "keydown" || i.type === "keyup" ? i.keyCode : 0;
      },
      which: function(i) {
        return i.type === "keypress" ? Fa(i) : i.type === "keydown" || i.type === "keyup" ? i.keyCode : 0;
      }
    }), qw = jt(Vw), jw = b({}, $a, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), Og = jt(jw), Yw = b({}, or, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Zu
    }), Gw = jt(Yw), Kw = b({}, ml, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), Xw = jt(Kw), Qw = b({}, $a, {
      deltaX: function(i) {
        return "deltaX" in i ? i.deltaX : "wheelDeltaX" in i ? -i.wheelDeltaX : 0;
      },
      deltaY: function(i) {
        return "deltaY" in i ? i.deltaY : "wheelDeltaY" in i ? -i.wheelDeltaY : "wheelDelta" in i ? -i.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), Ww = jt(Qw), Zw = b({}, ml, {
      newState: 0,
      oldState: 0
    }), Jw = jt(Zw), Fw = [
      9,
      13,
      27,
      32
    ], Ju = nn && "CompositionEvent" in window, ur = null;
    nn && "documentMode" in document && (ur = document.documentMode);
    var Pw = nn && "TextEvent" in window && !ur, Bg = nn && (!Ju || ur && 8 < ur && 11 >= ur), Rg = " ", zg = false;
    function Ng(i, s) {
      switch (i) {
        case "keyup":
          return Fw.indexOf(s.keyCode) !== -1;
        case "keydown":
          return s.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function Lg(i) {
      return i = i.detail, typeof i == "object" && "data" in i ? i.data : null;
    }
    var $l = false;
    function Iw(i, s) {
      switch (i) {
        case "compositionend":
          return Lg(s);
        case "keypress":
          return s.which !== 32 ? null : (zg = true, Rg);
        case "textInput":
          return i = s.data, i === Rg && zg ? null : i;
        default:
          return null;
      }
    }
    function $w(i, s) {
      if ($l) return i === "compositionend" || !Ju && Ng(i, s) ? (i = Mg(), Ja = Ku = Tn = null, $l = false, i) : null;
      switch (i) {
        case "paste":
          return null;
        case "keypress":
          if (!(s.ctrlKey || s.altKey || s.metaKey) || s.ctrlKey && s.altKey) {
            if (s.char && 1 < s.char.length) return s.char;
            if (s.which) return String.fromCharCode(s.which);
          }
          return null;
        case "compositionend":
          return Bg && s.locale !== "ko" ? null : s.data;
        default:
          return null;
      }
    }
    var ex = {
      color: true,
      date: true,
      datetime: true,
      "datetime-local": true,
      email: true,
      month: true,
      number: true,
      password: true,
      range: true,
      search: true,
      tel: true,
      text: true,
      time: true,
      url: true,
      week: true
    };
    function Hg(i) {
      var s = i && i.nodeName && i.nodeName.toLowerCase();
      return s === "input" ? !!ex[i.type] : s === "textarea";
    }
    function Ug(i, s, o, u) {
      Pl ? Il ? Il.push(u) : Il = [
        u
      ] : Pl = u, s = Go(s, "onChange"), 0 < s.length && (o = new Ia("onChange", "change", null, o, u), i.push({
        event: o,
        listeners: s
      }));
    }
    var fr = null, hr = null;
    function tx(i) {
      Sb(i, 0);
    }
    function eo(i) {
      var s = sr(i);
      if (vg(s)) return i;
    }
    function Vg(i, s) {
      if (i === "change") return s;
    }
    var qg = false;
    if (nn) {
      var Fu;
      if (nn) {
        var Pu = "oninput" in document;
        if (!Pu) {
          var jg = document.createElement("div");
          jg.setAttribute("oninput", "return;"), Pu = typeof jg.oninput == "function";
        }
        Fu = Pu;
      } else Fu = false;
      qg = Fu && (!document.documentMode || 9 < document.documentMode);
    }
    function Yg() {
      fr && (fr.detachEvent("onpropertychange", Gg), hr = fr = null);
    }
    function Gg(i) {
      if (i.propertyName === "value" && eo(hr)) {
        var s = [];
        Ug(s, hr, i, ju(i)), kg(tx, s);
      }
    }
    function ix(i, s, o) {
      i === "focusin" ? (Yg(), fr = s, hr = o, fr.attachEvent("onpropertychange", Gg)) : i === "focusout" && Yg();
    }
    function nx(i) {
      if (i === "selectionchange" || i === "keyup" || i === "keydown") return eo(hr);
    }
    function lx(i, s) {
      if (i === "click") return eo(s);
    }
    function sx(i, s) {
      if (i === "input" || i === "change") return eo(s);
    }
    function rx(i, s) {
      return i === s && (i !== 0 || 1 / i === 1 / s) || i !== i && s !== s;
    }
    var ei = typeof Object.is == "function" ? Object.is : rx;
    function dr(i, s) {
      if (ei(i, s)) return true;
      if (typeof i != "object" || i === null || typeof s != "object" || s === null) return false;
      var o = Object.keys(i), u = Object.keys(s);
      if (o.length !== u.length) return false;
      for (u = 0; u < o.length; u++) {
        var d = o[u];
        if (!Tu.call(s, d) || !ei(i[d], s[d])) return false;
      }
      return true;
    }
    function Kg(i) {
      for (; i && i.firstChild; ) i = i.firstChild;
      return i;
    }
    function Xg(i, s) {
      var o = Kg(i);
      i = 0;
      for (var u; o; ) {
        if (o.nodeType === 3) {
          if (u = i + o.textContent.length, i <= s && u >= s) return {
            node: o,
            offset: s - i
          };
          i = u;
        }
        e: {
          for (; o; ) {
            if (o.nextSibling) {
              o = o.nextSibling;
              break e;
            }
            o = o.parentNode;
          }
          o = void 0;
        }
        o = Kg(o);
      }
    }
    function Qg(i, s) {
      return i && s ? i === s ? true : i && i.nodeType === 3 ? false : s && s.nodeType === 3 ? Qg(i, s.parentNode) : "contains" in i ? i.contains(s) : i.compareDocumentPosition ? !!(i.compareDocumentPosition(s) & 16) : false : false;
    }
    function Wg(i) {
      i = i != null && i.ownerDocument != null && i.ownerDocument.defaultView != null ? i.ownerDocument.defaultView : window;
      for (var s = Wa(i.document); s instanceof i.HTMLIFrameElement; ) {
        try {
          var o = typeof s.contentWindow.location.href == "string";
        } catch {
          o = false;
        }
        if (o) i = s.contentWindow;
        else break;
        s = Wa(i.document);
      }
      return s;
    }
    function Iu(i) {
      var s = i && i.nodeName && i.nodeName.toLowerCase();
      return s && (s === "input" && (i.type === "text" || i.type === "search" || i.type === "tel" || i.type === "url" || i.type === "password") || s === "textarea" || i.contentEditable === "true");
    }
    var ax = nn && "documentMode" in document && 11 >= document.documentMode, es = null, $u = null, mr = null, ef = false;
    function Zg(i, s, o) {
      var u = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
      ef || es == null || es !== Wa(u) || (u = es, "selectionStart" in u && Iu(u) ? u = {
        start: u.selectionStart,
        end: u.selectionEnd
      } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
        anchorNode: u.anchorNode,
        anchorOffset: u.anchorOffset,
        focusNode: u.focusNode,
        focusOffset: u.focusOffset
      }), mr && dr(mr, u) || (mr = u, u = Go($u, "onSelect"), 0 < u.length && (s = new Ia("onSelect", "select", null, s, o), i.push({
        event: s,
        listeners: u
      }), s.target = es)));
    }
    function gl(i, s) {
      var o = {};
      return o[i.toLowerCase()] = s.toLowerCase(), o["Webkit" + i] = "webkit" + s, o["Moz" + i] = "moz" + s, o;
    }
    var ts = {
      animationend: gl("Animation", "AnimationEnd"),
      animationiteration: gl("Animation", "AnimationIteration"),
      animationstart: gl("Animation", "AnimationStart"),
      transitionrun: gl("Transition", "TransitionRun"),
      transitionstart: gl("Transition", "TransitionStart"),
      transitioncancel: gl("Transition", "TransitionCancel"),
      transitionend: gl("Transition", "TransitionEnd")
    }, tf = {}, Jg = {};
    nn && (Jg = document.createElement("div").style, "AnimationEvent" in window || (delete ts.animationend.animation, delete ts.animationiteration.animation, delete ts.animationstart.animation), "TransitionEvent" in window || delete ts.transitionend.transition);
    function pl(i) {
      if (tf[i]) return tf[i];
      if (!ts[i]) return i;
      var s = ts[i], o;
      for (o in s) if (s.hasOwnProperty(o) && o in Jg) return tf[i] = s[o];
      return i;
    }
    var Fg = pl("animationend"), Pg = pl("animationiteration"), Ig = pl("animationstart"), ox = pl("transitionrun"), cx = pl("transitionstart"), ux = pl("transitioncancel"), $g = pl("transitionend"), ep = /* @__PURE__ */ new Map(), nf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    nf.push("scrollEnd");
    function Ti(i, s) {
      ep.set(i, s), dl(s, [
        i
      ]);
    }
    var to = typeof reportError == "function" ? reportError : function(i) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var s = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: typeof i == "object" && i !== null && typeof i.message == "string" ? String(i.message) : String(i),
          error: i
        });
        if (!window.dispatchEvent(s)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", i);
        return;
      }
      console.error(i);
    }, hi = [], is = 0, lf = 0;
    function io() {
      for (var i = is, s = lf = is = 0; s < i; ) {
        var o = hi[s];
        hi[s++] = null;
        var u = hi[s];
        hi[s++] = null;
        var d = hi[s];
        hi[s++] = null;
        var m = hi[s];
        if (hi[s++] = null, u !== null && d !== null) {
          var y = u.pending;
          y === null ? d.next = d : (d.next = y.next, y.next = d), u.pending = d;
        }
        m !== 0 && tp(o, d, m);
      }
    }
    function no(i, s, o, u) {
      hi[is++] = i, hi[is++] = s, hi[is++] = o, hi[is++] = u, lf |= u, i.lanes |= u, i = i.alternate, i !== null && (i.lanes |= u);
    }
    function sf(i, s, o, u) {
      return no(i, s, o, u), lo(i);
    }
    function bl(i, s) {
      return no(i, null, null, s), lo(i);
    }
    function tp(i, s, o) {
      i.lanes |= o;
      var u = i.alternate;
      u !== null && (u.lanes |= o);
      for (var d = false, m = i.return; m !== null; ) m.childLanes |= o, u = m.alternate, u !== null && (u.childLanes |= o), m.tag === 22 && (i = m.stateNode, i === null || i._visibility & 1 || (d = true)), i = m, m = m.return;
      return i.tag === 3 ? (m = i.stateNode, d && s !== null && (d = 31 - $t(o), i = m.hiddenUpdates, u = i[d], u === null ? i[d] = [
        s
      ] : u.push(s), s.lane = o | 536870912), m) : null;
    }
    function lo(i) {
      if (50 < Lr) throw Lr = 0, mh = null, Error(n(185));
      for (var s = i.return; s !== null; ) i = s, s = i.return;
      return i.tag === 3 ? i.stateNode : null;
    }
    var ns = {};
    function fx(i, s, o, u) {
      this.tag = i, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = s, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function ti(i, s, o, u) {
      return new fx(i, s, o, u);
    }
    function rf(i) {
      return i = i.prototype, !(!i || !i.isReactComponent);
    }
    function ln(i, s) {
      var o = i.alternate;
      return o === null ? (o = ti(i.tag, s, i.key, i.mode), o.elementType = i.elementType, o.type = i.type, o.stateNode = i.stateNode, o.alternate = i, i.alternate = o) : (o.pendingProps = s, o.type = i.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = i.flags & 65011712, o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, s = i.dependencies, o.dependencies = s === null ? null : {
        lanes: s.lanes,
        firstContext: s.firstContext
      }, o.sibling = i.sibling, o.index = i.index, o.ref = i.ref, o.refCleanup = i.refCleanup, o;
    }
    function ip(i, s) {
      i.flags &= 65011714;
      var o = i.alternate;
      return o === null ? (i.childLanes = 0, i.lanes = s, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, s = o.dependencies, i.dependencies = s === null ? null : {
        lanes: s.lanes,
        firstContext: s.firstContext
      }), i;
    }
    function so(i, s, o, u, d, m) {
      var y = 0;
      if (u = i, typeof i == "function") rf(i) && (y = 1);
      else if (typeof i == "string") y = p_(i, o, $.current) ? 26 : i === "html" || i === "head" || i === "body" ? 27 : 5;
      else e: switch (i) {
        case ee:
          return i = ti(31, o, s, d), i.elementType = ee, i.lanes = m, i;
        case _:
          return yl(o.children, d, m, s);
        case k:
          y = 8, d |= 24;
          break;
        case T:
          return i = ti(12, o, s, d | 2), i.elementType = T, i.lanes = m, i;
        case N:
          return i = ti(13, o, s, d), i.elementType = N, i.lanes = m, i;
        case G:
          return i = ti(19, o, s, d), i.elementType = G, i.lanes = m, i;
        default:
          if (typeof i == "object" && i !== null) switch (i.$$typeof) {
            case L:
              y = 10;
              break e;
            case j:
              y = 9;
              break e;
            case Q:
              y = 11;
              break e;
            case V:
              y = 14;
              break e;
            case le:
              y = 16, u = null;
              break e;
          }
          y = 29, o = Error(n(130, i === null ? "null" : typeof i, "")), u = null;
      }
      return s = ti(y, o, s, d), s.elementType = i, s.type = u, s.lanes = m, s;
    }
    function yl(i, s, o, u) {
      return i = ti(7, i, u, s), i.lanes = o, i;
    }
    function af(i, s, o) {
      return i = ti(6, i, null, s), i.lanes = o, i;
    }
    function np(i) {
      var s = ti(18, null, null, 0);
      return s.stateNode = i, s;
    }
    function of(i, s, o) {
      return s = ti(4, i.children !== null ? i.children : [], i.key, s), s.lanes = o, s.stateNode = {
        containerInfo: i.containerInfo,
        pendingChildren: null,
        implementation: i.implementation
      }, s;
    }
    var lp = /* @__PURE__ */ new WeakMap();
    function di(i, s) {
      if (typeof i == "object" && i !== null) {
        var o = lp.get(i);
        return o !== void 0 ? o : (s = {
          value: i,
          source: s,
          stack: ng(s)
        }, lp.set(i, s), s);
      }
      return {
        value: i,
        source: s,
        stack: ng(s)
      };
    }
    var ls = [], ss = 0, ro = null, gr = 0, mi = [], gi = 0, Dn = null, Ni = 1, Li = "";
    function sn(i, s) {
      ls[ss++] = gr, ls[ss++] = ro, ro = i, gr = s;
    }
    function sp(i, s, o) {
      mi[gi++] = Ni, mi[gi++] = Li, mi[gi++] = Dn, Dn = i;
      var u = Ni;
      i = Li;
      var d = 32 - $t(u) - 1;
      u &= ~(1 << d), o += 1;
      var m = 32 - $t(s) + d;
      if (30 < m) {
        var y = d - d % 5;
        m = (u & (1 << y) - 1).toString(32), u >>= y, d -= y, Ni = 1 << 32 - $t(s) + d | o << d | u, Li = m + i;
      } else Ni = 1 << m | o << d | u, Li = i;
    }
    function cf(i) {
      i.return !== null && (sn(i, 1), sp(i, 1, 0));
    }
    function uf(i) {
      for (; i === ro; ) ro = ls[--ss], ls[ss] = null, gr = ls[--ss], ls[ss] = null;
      for (; i === Dn; ) Dn = mi[--gi], mi[gi] = null, Li = mi[--gi], mi[gi] = null, Ni = mi[--gi], mi[gi] = null;
    }
    function rp(i, s) {
      mi[gi++] = Ni, mi[gi++] = Li, mi[gi++] = Dn, Ni = s.id, Li = s.overflow, Dn = i;
    }
    var vt = null, Qe = null, Me = false, En = null, pi = false, ff = Error(n(519));
    function On(i) {
      var s = Error(n(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw pr(di(s, i)), ff;
    }
    function ap(i) {
      var s = i.stateNode, o = i.type, u = i.memoizedProps;
      switch (s[yt] = i, s[qt] = u, o) {
        case "dialog":
          Ae("cancel", s), Ae("close", s);
          break;
        case "iframe":
        case "object":
        case "embed":
          Ae("load", s);
          break;
        case "video":
        case "audio":
          for (o = 0; o < Ur.length; o++) Ae(Ur[o], s);
          break;
        case "source":
          Ae("error", s);
          break;
        case "img":
        case "image":
        case "link":
          Ae("error", s), Ae("load", s);
          break;
        case "details":
          Ae("toggle", s);
          break;
        case "input":
          Ae("invalid", s), Sg(s, u.value, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name, true);
          break;
        case "select":
          Ae("invalid", s);
          break;
        case "textarea":
          Ae("invalid", s), xg(s, u.value, u.defaultValue, u.children);
      }
      o = u.children, typeof o != "string" && typeof o != "number" && typeof o != "bigint" || s.textContent === "" + o || u.suppressHydrationWarning === true || Ab(s.textContent, o) ? (u.popover != null && (Ae("beforetoggle", s), Ae("toggle", s)), u.onScroll != null && Ae("scroll", s), u.onScrollEnd != null && Ae("scrollend", s), u.onClick != null && (s.onclick = tn), s = true) : s = false, s || On(i, true);
    }
    function op(i) {
      for (vt = i.return; vt; ) switch (vt.tag) {
        case 5:
        case 31:
        case 13:
          pi = false;
          return;
        case 27:
        case 3:
          pi = true;
          return;
        default:
          vt = vt.return;
      }
    }
    function rs(i) {
      if (i !== vt) return false;
      if (!Me) return op(i), Me = true, false;
      var s = i.tag, o;
      if ((o = s !== 3 && s !== 27) && ((o = s === 5) && (o = i.type, o = !(o !== "form" && o !== "button") || Dh(i.type, i.memoizedProps)), o = !o), o && Qe && On(i), op(i), s === 13) {
        if (i = i.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(n(317));
        Qe = Rb(i);
      } else if (s === 31) {
        if (i = i.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(n(317));
        Qe = Rb(i);
      } else s === 27 ? (s = Qe, Xn(i.type) ? (i = zh, zh = null, Qe = i) : Qe = s) : Qe = vt ? yi(i.stateNode.nextSibling) : null;
      return true;
    }
    function vl() {
      Qe = vt = null, Me = false;
    }
    function hf() {
      var i = En;
      return i !== null && (Xt === null ? Xt = i : Xt.push.apply(Xt, i), En = null), i;
    }
    function pr(i) {
      En === null ? En = [
        i
      ] : En.push(i);
    }
    var df = C(null), Sl = null, rn = null;
    function Bn(i, s, o) {
      Z(df, s._currentValue), s._currentValue = o;
    }
    function an(i) {
      i._currentValue = df.current, H(df);
    }
    function mf(i, s, o) {
      for (; i !== null; ) {
        var u = i.alternate;
        if ((i.childLanes & s) !== s ? (i.childLanes |= s, u !== null && (u.childLanes |= s)) : u !== null && (u.childLanes & s) !== s && (u.childLanes |= s), i === o) break;
        i = i.return;
      }
    }
    function gf(i, s, o, u) {
      var d = i.child;
      for (d !== null && (d.return = i); d !== null; ) {
        var m = d.dependencies;
        if (m !== null) {
          var y = d.child;
          m = m.firstContext;
          e: for (; m !== null; ) {
            var w = m;
            m = d;
            for (var A = 0; A < s.length; A++) if (w.context === s[A]) {
              m.lanes |= o, w = m.alternate, w !== null && (w.lanes |= o), mf(m.return, o, i), u || (y = null);
              break e;
            }
            m = w.next;
          }
        } else if (d.tag === 18) {
          if (y = d.return, y === null) throw Error(n(341));
          y.lanes |= o, m = y.alternate, m !== null && (m.lanes |= o), mf(y, o, i), y = null;
        } else y = d.child;
        if (y !== null) y.return = d;
        else for (y = d; y !== null; ) {
          if (y === i) {
            y = null;
            break;
          }
          if (d = y.sibling, d !== null) {
            d.return = y.return, y = d;
            break;
          }
          y = y.return;
        }
        d = y;
      }
    }
    function as(i, s, o, u) {
      i = null;
      for (var d = s, m = false; d !== null; ) {
        if (!m) {
          if ((d.flags & 524288) !== 0) m = true;
          else if ((d.flags & 262144) !== 0) break;
        }
        if (d.tag === 10) {
          var y = d.alternate;
          if (y === null) throw Error(n(387));
          if (y = y.memoizedProps, y !== null) {
            var w = d.type;
            ei(d.pendingProps.value, y.value) || (i !== null ? i.push(w) : i = [
              w
            ]);
          }
        } else if (d === Oe.current) {
          if (y = d.alternate, y === null) throw Error(n(387));
          y.memoizedState.memoizedState !== d.memoizedState.memoizedState && (i !== null ? i.push(Gr) : i = [
            Gr
          ]);
        }
        d = d.return;
      }
      i !== null && gf(s, i, o, u), s.flags |= 262144;
    }
    function ao(i) {
      for (i = i.firstContext; i !== null; ) {
        if (!ei(i.context._currentValue, i.memoizedValue)) return true;
        i = i.next;
      }
      return false;
    }
    function wl(i) {
      Sl = i, rn = null, i = i.dependencies, i !== null && (i.firstContext = null);
    }
    function St(i) {
      return cp(Sl, i);
    }
    function oo(i, s) {
      return Sl === null && wl(i), cp(i, s);
    }
    function cp(i, s) {
      var o = s._currentValue;
      if (s = {
        context: s,
        memoizedValue: o,
        next: null
      }, rn === null) {
        if (i === null) throw Error(n(308));
        rn = s, i.dependencies = {
          lanes: 0,
          firstContext: s
        }, i.flags |= 524288;
      } else rn = rn.next = s;
      return o;
    }
    var hx = typeof AbortController < "u" ? AbortController : function() {
      var i = [], s = this.signal = {
        aborted: false,
        addEventListener: function(o, u) {
          i.push(u);
        }
      };
      this.abort = function() {
        s.aborted = true, i.forEach(function(o) {
          return o();
        });
      };
    }, dx = l.unstable_scheduleCallback, mx = l.unstable_NormalPriority, at = {
      $$typeof: L,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function pf() {
      return {
        controller: new hx(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function br(i) {
      i.refCount--, i.refCount === 0 && dx(mx, function() {
        i.controller.abort();
      });
    }
    var yr = null, bf = 0, os = 0, cs = null;
    function gx(i, s) {
      if (yr === null) {
        var o = yr = [];
        bf = 0, os = Sh(), cs = {
          status: "pending",
          value: void 0,
          then: function(u) {
            o.push(u);
          }
        };
      }
      return bf++, s.then(up, up), s;
    }
    function up() {
      if (--bf === 0 && yr !== null) {
        cs !== null && (cs.status = "fulfilled");
        var i = yr;
        yr = null, os = 0, cs = null;
        for (var s = 0; s < i.length; s++) (0, i[s])();
      }
    }
    function px(i, s) {
      var o = [], u = {
        status: "pending",
        value: null,
        reason: null,
        then: function(d) {
          o.push(d);
        }
      };
      return i.then(function() {
        u.status = "fulfilled", u.value = s;
        for (var d = 0; d < o.length; d++) (0, o[d])(s);
      }, function(d) {
        for (u.status = "rejected", u.reason = d, d = 0; d < o.length; d++) (0, o[d])(void 0);
      }), u;
    }
    var fp = R.S;
    R.S = function(i, s) {
      Z0 = Pt(), typeof s == "object" && s !== null && typeof s.then == "function" && gx(i, s), fp !== null && fp(i, s);
    };
    var xl = C(null);
    function yf() {
      var i = xl.current;
      return i !== null ? i : Ge.pooledCache;
    }
    function co(i, s) {
      s === null ? Z(xl, xl.current) : Z(xl, s.pool);
    }
    function hp() {
      var i = yf();
      return i === null ? null : {
        parent: at._currentValue,
        pool: i
      };
    }
    var us = Error(n(460)), vf = Error(n(474)), uo = Error(n(542)), fo = {
      then: function() {
      }
    };
    function dp(i) {
      return i = i.status, i === "fulfilled" || i === "rejected";
    }
    function mp(i, s, o) {
      switch (o = i[o], o === void 0 ? i.push(s) : o !== s && (s.then(tn, tn), s = o), s.status) {
        case "fulfilled":
          return s.value;
        case "rejected":
          throw i = s.reason, pp(i), i;
        default:
          if (typeof s.status == "string") s.then(tn, tn);
          else {
            if (i = Ge, i !== null && 100 < i.shellSuspendCounter) throw Error(n(482));
            i = s, i.status = "pending", i.then(function(u) {
              if (s.status === "pending") {
                var d = s;
                d.status = "fulfilled", d.value = u;
              }
            }, function(u) {
              if (s.status === "pending") {
                var d = s;
                d.status = "rejected", d.reason = u;
              }
            });
          }
          switch (s.status) {
            case "fulfilled":
              return s.value;
            case "rejected":
              throw i = s.reason, pp(i), i;
          }
          throw Al = s, us;
      }
    }
    function _l(i) {
      try {
        var s = i._init;
        return s(i._payload);
      } catch (o) {
        throw o !== null && typeof o == "object" && typeof o.then == "function" ? (Al = o, us) : o;
      }
    }
    var Al = null;
    function gp() {
      if (Al === null) throw Error(n(459));
      var i = Al;
      return Al = null, i;
    }
    function pp(i) {
      if (i === us || i === uo) throw Error(n(483));
    }
    var fs = null, vr = 0;
    function ho(i) {
      var s = vr;
      return vr += 1, fs === null && (fs = []), mp(fs, i, s);
    }
    function Sr(i, s) {
      s = s.props.ref, i.ref = s !== void 0 ? s : null;
    }
    function mo(i, s) {
      throw s.$$typeof === v ? Error(n(525)) : (i = Object.prototype.toString.call(s), Error(n(31, i === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : i)));
    }
    function bp(i) {
      function s(D, M) {
        if (i) {
          var E = D.deletions;
          E === null ? (D.deletions = [
            M
          ], D.flags |= 16) : E.push(M);
        }
      }
      function o(D, M) {
        if (!i) return null;
        for (; M !== null; ) s(D, M), M = M.sibling;
        return null;
      }
      function u(D) {
        for (var M = /* @__PURE__ */ new Map(); D !== null; ) D.key !== null ? M.set(D.key, D) : M.set(D.index, D), D = D.sibling;
        return M;
      }
      function d(D, M) {
        return D = ln(D, M), D.index = 0, D.sibling = null, D;
      }
      function m(D, M, E) {
        return D.index = E, i ? (E = D.alternate, E !== null ? (E = E.index, E < M ? (D.flags |= 67108866, M) : E) : (D.flags |= 67108866, M)) : (D.flags |= 1048576, M);
      }
      function y(D) {
        return i && D.alternate === null && (D.flags |= 67108866), D;
      }
      function w(D, M, E, Y) {
        return M === null || M.tag !== 6 ? (M = af(E, D.mode, Y), M.return = D, M) : (M = d(M, E), M.return = D, M);
      }
      function A(D, M, E, Y) {
        var oe = E.type;
        return oe === _ ? U(D, M, E.props.children, Y, E.key) : M !== null && (M.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === le && _l(oe) === M.type) ? (M = d(M, E.props), Sr(M, E), M.return = D, M) : (M = so(E.type, E.key, E.props, null, D.mode, Y), Sr(M, E), M.return = D, M);
      }
      function O(D, M, E, Y) {
        return M === null || M.tag !== 4 || M.stateNode.containerInfo !== E.containerInfo || M.stateNode.implementation !== E.implementation ? (M = of(E, D.mode, Y), M.return = D, M) : (M = d(M, E.children || []), M.return = D, M);
      }
      function U(D, M, E, Y, oe) {
        return M === null || M.tag !== 7 ? (M = yl(E, D.mode, Y, oe), M.return = D, M) : (M = d(M, E), M.return = D, M);
      }
      function K(D, M, E) {
        if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint") return M = af("" + M, D.mode, E), M.return = D, M;
        if (typeof M == "object" && M !== null) {
          switch (M.$$typeof) {
            case S:
              return E = so(M.type, M.key, M.props, null, D.mode, E), Sr(E, M), E.return = D, E;
            case x:
              return M = of(M, D.mode, E), M.return = D, M;
            case le:
              return M = _l(M), K(D, M, E);
          }
          if (ye(M) || I(M)) return M = yl(M, D.mode, E, null), M.return = D, M;
          if (typeof M.then == "function") return K(D, ho(M), E);
          if (M.$$typeof === L) return K(D, oo(D, M), E);
          mo(D, M);
        }
        return null;
      }
      function B(D, M, E, Y) {
        var oe = M !== null ? M.key : null;
        if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint") return oe !== null ? null : w(D, M, "" + E, Y);
        if (typeof E == "object" && E !== null) {
          switch (E.$$typeof) {
            case S:
              return E.key === oe ? A(D, M, E, Y) : null;
            case x:
              return E.key === oe ? O(D, M, E, Y) : null;
            case le:
              return E = _l(E), B(D, M, E, Y);
          }
          if (ye(E) || I(E)) return oe !== null ? null : U(D, M, E, Y, null);
          if (typeof E.then == "function") return B(D, M, ho(E), Y);
          if (E.$$typeof === L) return B(D, M, oo(D, E), Y);
          mo(D, E);
        }
        return null;
      }
      function z(D, M, E, Y, oe) {
        if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint") return D = D.get(E) || null, w(M, D, "" + Y, oe);
        if (typeof Y == "object" && Y !== null) {
          switch (Y.$$typeof) {
            case S:
              return D = D.get(Y.key === null ? E : Y.key) || null, A(M, D, Y, oe);
            case x:
              return D = D.get(Y.key === null ? E : Y.key) || null, O(M, D, Y, oe);
            case le:
              return Y = _l(Y), z(D, M, E, Y, oe);
          }
          if (ye(Y) || I(Y)) return D = D.get(E) || null, U(M, D, Y, oe, null);
          if (typeof Y.then == "function") return z(D, M, E, ho(Y), oe);
          if (Y.$$typeof === L) return z(D, M, E, oo(M, Y), oe);
          mo(M, Y);
        }
        return null;
      }
      function ne(D, M, E, Y) {
        for (var oe = null, ze = null, se = M, xe = M = 0, ke = null; se !== null && xe < E.length; xe++) {
          se.index > xe ? (ke = se, se = null) : ke = se.sibling;
          var Ne = B(D, se, E[xe], Y);
          if (Ne === null) {
            se === null && (se = ke);
            break;
          }
          i && se && Ne.alternate === null && s(D, se), M = m(Ne, M, xe), ze === null ? oe = Ne : ze.sibling = Ne, ze = Ne, se = ke;
        }
        if (xe === E.length) return o(D, se), Me && sn(D, xe), oe;
        if (se === null) {
          for (; xe < E.length; xe++) se = K(D, E[xe], Y), se !== null && (M = m(se, M, xe), ze === null ? oe = se : ze.sibling = se, ze = se);
          return Me && sn(D, xe), oe;
        }
        for (se = u(se); xe < E.length; xe++) ke = z(se, D, xe, E[xe], Y), ke !== null && (i && ke.alternate !== null && se.delete(ke.key === null ? xe : ke.key), M = m(ke, M, xe), ze === null ? oe = ke : ze.sibling = ke, ze = ke);
        return i && se.forEach(function(Fn) {
          return s(D, Fn);
        }), Me && sn(D, xe), oe;
      }
      function ue(D, M, E, Y) {
        if (E == null) throw Error(n(151));
        for (var oe = null, ze = null, se = M, xe = M = 0, ke = null, Ne = E.next(); se !== null && !Ne.done; xe++, Ne = E.next()) {
          se.index > xe ? (ke = se, se = null) : ke = se.sibling;
          var Fn = B(D, se, Ne.value, Y);
          if (Fn === null) {
            se === null && (se = ke);
            break;
          }
          i && se && Fn.alternate === null && s(D, se), M = m(Fn, M, xe), ze === null ? oe = Fn : ze.sibling = Fn, ze = Fn, se = ke;
        }
        if (Ne.done) return o(D, se), Me && sn(D, xe), oe;
        if (se === null) {
          for (; !Ne.done; xe++, Ne = E.next()) Ne = K(D, Ne.value, Y), Ne !== null && (M = m(Ne, M, xe), ze === null ? oe = Ne : ze.sibling = Ne, ze = Ne);
          return Me && sn(D, xe), oe;
        }
        for (se = u(se); !Ne.done; xe++, Ne = E.next()) Ne = z(se, D, xe, Ne.value, Y), Ne !== null && (i && Ne.alternate !== null && se.delete(Ne.key === null ? xe : Ne.key), M = m(Ne, M, xe), ze === null ? oe = Ne : ze.sibling = Ne, ze = Ne);
        return i && se.forEach(function(M_) {
          return s(D, M_);
        }), Me && sn(D, xe), oe;
      }
      function je(D, M, E, Y) {
        if (typeof E == "object" && E !== null && E.type === _ && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
          switch (E.$$typeof) {
            case S:
              e: {
                for (var oe = E.key; M !== null; ) {
                  if (M.key === oe) {
                    if (oe = E.type, oe === _) {
                      if (M.tag === 7) {
                        o(D, M.sibling), Y = d(M, E.props.children), Y.return = D, D = Y;
                        break e;
                      }
                    } else if (M.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === le && _l(oe) === M.type) {
                      o(D, M.sibling), Y = d(M, E.props), Sr(Y, E), Y.return = D, D = Y;
                      break e;
                    }
                    o(D, M);
                    break;
                  } else s(D, M);
                  M = M.sibling;
                }
                E.type === _ ? (Y = yl(E.props.children, D.mode, Y, E.key), Y.return = D, D = Y) : (Y = so(E.type, E.key, E.props, null, D.mode, Y), Sr(Y, E), Y.return = D, D = Y);
              }
              return y(D);
            case x:
              e: {
                for (oe = E.key; M !== null; ) {
                  if (M.key === oe) if (M.tag === 4 && M.stateNode.containerInfo === E.containerInfo && M.stateNode.implementation === E.implementation) {
                    o(D, M.sibling), Y = d(M, E.children || []), Y.return = D, D = Y;
                    break e;
                  } else {
                    o(D, M);
                    break;
                  }
                  else s(D, M);
                  M = M.sibling;
                }
                Y = of(E, D.mode, Y), Y.return = D, D = Y;
              }
              return y(D);
            case le:
              return E = _l(E), je(D, M, E, Y);
          }
          if (ye(E)) return ne(D, M, E, Y);
          if (I(E)) {
            if (oe = I(E), typeof oe != "function") throw Error(n(150));
            return E = oe.call(E), ue(D, M, E, Y);
          }
          if (typeof E.then == "function") return je(D, M, ho(E), Y);
          if (E.$$typeof === L) return je(D, M, oo(D, E), Y);
          mo(D, E);
        }
        return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, M !== null && M.tag === 6 ? (o(D, M.sibling), Y = d(M, E), Y.return = D, D = Y) : (o(D, M), Y = af(E, D.mode, Y), Y.return = D, D = Y), y(D)) : o(D, M);
      }
      return function(D, M, E, Y) {
        try {
          vr = 0;
          var oe = je(D, M, E, Y);
          return fs = null, oe;
        } catch (se) {
          if (se === us || se === uo) throw se;
          var ze = ti(29, se, null, D.mode);
          return ze.lanes = Y, ze.return = D, ze;
        } finally {
        }
      };
    }
    var Cl = bp(true), yp = bp(false), Rn = false;
    function Sf(i) {
      i.updateQueue = {
        baseState: i.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null
        },
        callbacks: null
      };
    }
    function wf(i, s) {
      i = i.updateQueue, s.updateQueue === i && (s.updateQueue = {
        baseState: i.baseState,
        firstBaseUpdate: i.firstBaseUpdate,
        lastBaseUpdate: i.lastBaseUpdate,
        shared: i.shared,
        callbacks: null
      });
    }
    function zn(i) {
      return {
        lane: i,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      };
    }
    function Nn(i, s, o) {
      var u = i.updateQueue;
      if (u === null) return null;
      if (u = u.shared, (Le & 2) !== 0) {
        var d = u.pending;
        return d === null ? s.next = s : (s.next = d.next, d.next = s), u.pending = s, s = lo(i), tp(i, null, o), s;
      }
      return no(i, u, s, o), lo(i);
    }
    function wr(i, s, o) {
      if (s = s.updateQueue, s !== null && (s = s.shared, (o & 4194048) !== 0)) {
        var u = s.lanes;
        u &= i.pendingLanes, o |= u, s.lanes = o, cg(i, o);
      }
    }
    function xf(i, s) {
      var o = i.updateQueue, u = i.alternate;
      if (u !== null && (u = u.updateQueue, o === u)) {
        var d = null, m = null;
        if (o = o.firstBaseUpdate, o !== null) {
          do {
            var y = {
              lane: o.lane,
              tag: o.tag,
              payload: o.payload,
              callback: null,
              next: null
            };
            m === null ? d = m = y : m = m.next = y, o = o.next;
          } while (o !== null);
          m === null ? d = m = s : m = m.next = s;
        } else d = m = s;
        o = {
          baseState: u.baseState,
          firstBaseUpdate: d,
          lastBaseUpdate: m,
          shared: u.shared,
          callbacks: u.callbacks
        }, i.updateQueue = o;
        return;
      }
      i = o.lastBaseUpdate, i === null ? o.firstBaseUpdate = s : i.next = s, o.lastBaseUpdate = s;
    }
    var _f = false;
    function xr() {
      if (_f) {
        var i = cs;
        if (i !== null) throw i;
      }
    }
    function _r(i, s, o, u) {
      _f = false;
      var d = i.updateQueue;
      Rn = false;
      var m = d.firstBaseUpdate, y = d.lastBaseUpdate, w = d.shared.pending;
      if (w !== null) {
        d.shared.pending = null;
        var A = w, O = A.next;
        A.next = null, y === null ? m = O : y.next = O, y = A;
        var U = i.alternate;
        U !== null && (U = U.updateQueue, w = U.lastBaseUpdate, w !== y && (w === null ? U.firstBaseUpdate = O : w.next = O, U.lastBaseUpdate = A));
      }
      if (m !== null) {
        var K = d.baseState;
        y = 0, U = O = A = null, w = m;
        do {
          var B = w.lane & -536870913, z = B !== w.lane;
          if (z ? (Ce & B) === B : (u & B) === B) {
            B !== 0 && B === os && (_f = true), U !== null && (U = U.next = {
              lane: 0,
              tag: w.tag,
              payload: w.payload,
              callback: null,
              next: null
            });
            e: {
              var ne = i, ue = w;
              B = s;
              var je = o;
              switch (ue.tag) {
                case 1:
                  if (ne = ue.payload, typeof ne == "function") {
                    K = ne.call(je, K, B);
                    break e;
                  }
                  K = ne;
                  break e;
                case 3:
                  ne.flags = ne.flags & -65537 | 128;
                case 0:
                  if (ne = ue.payload, B = typeof ne == "function" ? ne.call(je, K, B) : ne, B == null) break e;
                  K = b({}, K, B);
                  break e;
                case 2:
                  Rn = true;
              }
            }
            B = w.callback, B !== null && (i.flags |= 64, z && (i.flags |= 8192), z = d.callbacks, z === null ? d.callbacks = [
              B
            ] : z.push(B));
          } else z = {
            lane: B,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          }, U === null ? (O = U = z, A = K) : U = U.next = z, y |= B;
          if (w = w.next, w === null) {
            if (w = d.shared.pending, w === null) break;
            z = w, w = z.next, z.next = null, d.lastBaseUpdate = z, d.shared.pending = null;
          }
        } while (true);
        U === null && (A = K), d.baseState = A, d.firstBaseUpdate = O, d.lastBaseUpdate = U, m === null && (d.shared.lanes = 0), qn |= y, i.lanes = y, i.memoizedState = K;
      }
    }
    function vp(i, s) {
      if (typeof i != "function") throw Error(n(191, i));
      i.call(s);
    }
    function Sp(i, s) {
      var o = i.callbacks;
      if (o !== null) for (i.callbacks = null, i = 0; i < o.length; i++) vp(o[i], s);
    }
    var hs = C(null), go = C(0);
    function wp(i, s) {
      i = pn, Z(go, i), Z(hs, s), pn = i | s.baseLanes;
    }
    function Af() {
      Z(go, pn), Z(hs, hs.current);
    }
    function Cf() {
      pn = go.current, H(hs), H(go);
    }
    var ii = C(null), bi = null;
    function Ln(i) {
      var s = i.alternate;
      Z(lt, lt.current & 1), Z(ii, i), bi === null && (s === null || hs.current !== null || s.memoizedState !== null) && (bi = i);
    }
    function kf(i) {
      Z(lt, lt.current), Z(ii, i), bi === null && (bi = i);
    }
    function xp(i) {
      i.tag === 22 ? (Z(lt, lt.current), Z(ii, i), bi === null && (bi = i)) : Hn();
    }
    function Hn() {
      Z(lt, lt.current), Z(ii, ii.current);
    }
    function ni(i) {
      H(ii), bi === i && (bi = null), H(lt);
    }
    var lt = C(0);
    function po(i) {
      for (var s = i; s !== null; ) {
        if (s.tag === 13) {
          var o = s.memoizedState;
          if (o !== null && (o = o.dehydrated, o === null || Bh(o) || Rh(o))) return s;
        } else if (s.tag === 19 && (s.memoizedProps.revealOrder === "forwards" || s.memoizedProps.revealOrder === "backwards" || s.memoizedProps.revealOrder === "unstable_legacy-backwards" || s.memoizedProps.revealOrder === "together")) {
          if ((s.flags & 128) !== 0) return s;
        } else if (s.child !== null) {
          s.child.return = s, s = s.child;
          continue;
        }
        if (s === i) break;
        for (; s.sibling === null; ) {
          if (s.return === null || s.return === i) return null;
          s = s.return;
        }
        s.sibling.return = s.return, s = s.sibling;
      }
      return null;
    }
    var on = 0, Se = null, Ve = null, ot = null, bo = false, ds = false, kl = false, yo = 0, Ar = 0, ms = null, bx = 0;
    function et() {
      throw Error(n(321));
    }
    function Mf(i, s) {
      if (s === null) return false;
      for (var o = 0; o < s.length && o < i.length; o++) if (!ei(i[o], s[o])) return false;
      return true;
    }
    function Tf(i, s, o, u, d, m) {
      return on = m, Se = s, s.memoizedState = null, s.updateQueue = null, s.lanes = 0, R.H = i === null || i.memoizedState === null ? s0 : Gf, kl = false, m = o(u, d), kl = false, ds && (m = Ap(s, o, u, d)), _p(i), m;
    }
    function _p(i) {
      R.H = Mr;
      var s = Ve !== null && Ve.next !== null;
      if (on = 0, ot = Ve = Se = null, bo = false, Ar = 0, ms = null, s) throw Error(n(300));
      i === null || ct || (i = i.dependencies, i !== null && ao(i) && (ct = true));
    }
    function Ap(i, s, o, u) {
      Se = i;
      var d = 0;
      do {
        if (ds && (ms = null), Ar = 0, ds = false, 25 <= d) throw Error(n(301));
        if (d += 1, ot = Ve = null, i.updateQueue != null) {
          var m = i.updateQueue;
          m.lastEffect = null, m.events = null, m.stores = null, m.memoCache != null && (m.memoCache.index = 0);
        }
        R.H = r0, m = s(o, u);
      } while (ds);
      return m;
    }
    function yx() {
      var i = R.H, s = i.useState()[0];
      return s = typeof s.then == "function" ? Cr(s) : s, i = i.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== i && (Se.flags |= 1024), s;
    }
    function Df() {
      var i = yo !== 0;
      return yo = 0, i;
    }
    function Ef(i, s, o) {
      s.updateQueue = i.updateQueue, s.flags &= -2053, i.lanes &= ~o;
    }
    function Of(i) {
      if (bo) {
        for (i = i.memoizedState; i !== null; ) {
          var s = i.queue;
          s !== null && (s.pending = null), i = i.next;
        }
        bo = false;
      }
      on = 0, ot = Ve = Se = null, ds = false, Ar = yo = 0, ms = null;
    }
    function Nt() {
      var i = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return ot === null ? Se.memoizedState = ot = i : ot = ot.next = i, ot;
    }
    function st() {
      if (Ve === null) {
        var i = Se.alternate;
        i = i !== null ? i.memoizedState : null;
      } else i = Ve.next;
      var s = ot === null ? Se.memoizedState : ot.next;
      if (s !== null) ot = s, Ve = i;
      else {
        if (i === null) throw Se.alternate === null ? Error(n(467)) : Error(n(310));
        Ve = i, i = {
          memoizedState: Ve.memoizedState,
          baseState: Ve.baseState,
          baseQueue: Ve.baseQueue,
          queue: Ve.queue,
          next: null
        }, ot === null ? Se.memoizedState = ot = i : ot = ot.next = i;
      }
      return ot;
    }
    function vo() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      };
    }
    function Cr(i) {
      var s = Ar;
      return Ar += 1, ms === null && (ms = []), i = mp(ms, i, s), s = Se, (ot === null ? s.memoizedState : ot.next) === null && (s = s.alternate, R.H = s === null || s.memoizedState === null ? s0 : Gf), i;
    }
    function So(i) {
      if (i !== null && typeof i == "object") {
        if (typeof i.then == "function") return Cr(i);
        if (i.$$typeof === L) return St(i);
      }
      throw Error(n(438, String(i)));
    }
    function Bf(i) {
      var s = null, o = Se.updateQueue;
      if (o !== null && (s = o.memoCache), s == null) {
        var u = Se.alternate;
        u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (s = {
          data: u.data.map(function(d) {
            return d.slice();
          }),
          index: 0
        })));
      }
      if (s == null && (s = {
        data: [],
        index: 0
      }), o === null && (o = vo(), Se.updateQueue = o), o.memoCache = s, o = s.data[s.index], o === void 0) for (o = s.data[s.index] = Array(i), u = 0; u < i; u++) o[u] = be;
      return s.index++, o;
    }
    function cn(i, s) {
      return typeof s == "function" ? s(i) : s;
    }
    function wo(i) {
      var s = st();
      return Rf(s, Ve, i);
    }
    function Rf(i, s, o) {
      var u = i.queue;
      if (u === null) throw Error(n(311));
      u.lastRenderedReducer = o;
      var d = i.baseQueue, m = u.pending;
      if (m !== null) {
        if (d !== null) {
          var y = d.next;
          d.next = m.next, m.next = y;
        }
        s.baseQueue = d = m, u.pending = null;
      }
      if (m = i.baseState, d === null) i.memoizedState = m;
      else {
        s = d.next;
        var w = y = null, A = null, O = s, U = false;
        do {
          var K = O.lane & -536870913;
          if (K !== O.lane ? (Ce & K) === K : (on & K) === K) {
            var B = O.revertLane;
            if (B === 0) A !== null && (A = A.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), K === os && (U = true);
            else if ((on & B) === B) {
              O = O.next, B === os && (U = true);
              continue;
            } else K = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, A === null ? (w = A = K, y = m) : A = A.next = K, Se.lanes |= B, qn |= B;
            K = O.action, kl && o(m, K), m = O.hasEagerState ? O.eagerState : o(m, K);
          } else B = {
            lane: K,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, A === null ? (w = A = B, y = m) : A = A.next = B, Se.lanes |= K, qn |= K;
          O = O.next;
        } while (O !== null && O !== s);
        if (A === null ? y = m : A.next = w, !ei(m, i.memoizedState) && (ct = true, U && (o = cs, o !== null))) throw o;
        i.memoizedState = m, i.baseState = y, i.baseQueue = A, u.lastRenderedState = m;
      }
      return d === null && (u.lanes = 0), [
        i.memoizedState,
        u.dispatch
      ];
    }
    function zf(i) {
      var s = st(), o = s.queue;
      if (o === null) throw Error(n(311));
      o.lastRenderedReducer = i;
      var u = o.dispatch, d = o.pending, m = s.memoizedState;
      if (d !== null) {
        o.pending = null;
        var y = d = d.next;
        do
          m = i(m, y.action), y = y.next;
        while (y !== d);
        ei(m, s.memoizedState) || (ct = true), s.memoizedState = m, s.baseQueue === null && (s.baseState = m), o.lastRenderedState = m;
      }
      return [
        m,
        u
      ];
    }
    function Cp(i, s, o) {
      var u = Se, d = st(), m = Me;
      if (m) {
        if (o === void 0) throw Error(n(407));
        o = o();
      } else o = s();
      var y = !ei((Ve || d).memoizedState, o);
      if (y && (d.memoizedState = o, ct = true), d = d.queue, Hf(Tp.bind(null, u, d, i), [
        i
      ]), d.getSnapshot !== s || y || ot !== null && ot.memoizedState.tag & 1) {
        if (u.flags |= 2048, gs(9, {
          destroy: void 0
        }, Mp.bind(null, u, d, o, s), null), Ge === null) throw Error(n(349));
        m || (on & 127) !== 0 || kp(u, s, o);
      }
      return o;
    }
    function kp(i, s, o) {
      i.flags |= 16384, i = {
        getSnapshot: s,
        value: o
      }, s = Se.updateQueue, s === null ? (s = vo(), Se.updateQueue = s, s.stores = [
        i
      ]) : (o = s.stores, o === null ? s.stores = [
        i
      ] : o.push(i));
    }
    function Mp(i, s, o, u) {
      s.value = o, s.getSnapshot = u, Dp(s) && Ep(i);
    }
    function Tp(i, s, o) {
      return o(function() {
        Dp(s) && Ep(i);
      });
    }
    function Dp(i) {
      var s = i.getSnapshot;
      i = i.value;
      try {
        var o = s();
        return !ei(i, o);
      } catch {
        return true;
      }
    }
    function Ep(i) {
      var s = bl(i, 2);
      s !== null && Qt(s, i, 2);
    }
    function Nf(i) {
      var s = Nt();
      if (typeof i == "function") {
        var o = i;
        if (i = o(), kl) {
          kn(true);
          try {
            o();
          } finally {
            kn(false);
          }
        }
      }
      return s.memoizedState = s.baseState = i, s.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cn,
        lastRenderedState: i
      }, s;
    }
    function Op(i, s, o, u) {
      return i.baseState = o, Rf(i, Ve, typeof u == "function" ? u : cn);
    }
    function vx(i, s, o, u, d) {
      if (Ao(i)) throw Error(n(485));
      if (i = s.action, i !== null) {
        var m = {
          payload: d,
          action: i,
          next: null,
          isTransition: true,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(y) {
            m.listeners.push(y);
          }
        };
        R.T !== null ? o(true) : m.isTransition = false, u(m), o = s.pending, o === null ? (m.next = s.pending = m, Bp(s, m)) : (m.next = o.next, s.pending = o.next = m);
      }
    }
    function Bp(i, s) {
      var o = s.action, u = s.payload, d = i.state;
      if (s.isTransition) {
        var m = R.T, y = {};
        R.T = y;
        try {
          var w = o(d, u), A = R.S;
          A !== null && A(y, w), Rp(i, s, w);
        } catch (O) {
          Lf(i, s, O);
        } finally {
          m !== null && y.types !== null && (m.types = y.types), R.T = m;
        }
      } else try {
        m = o(d, u), Rp(i, s, m);
      } catch (O) {
        Lf(i, s, O);
      }
    }
    function Rp(i, s, o) {
      o !== null && typeof o == "object" && typeof o.then == "function" ? o.then(function(u) {
        zp(i, s, u);
      }, function(u) {
        return Lf(i, s, u);
      }) : zp(i, s, o);
    }
    function zp(i, s, o) {
      s.status = "fulfilled", s.value = o, Np(s), i.state = o, s = i.pending, s !== null && (o = s.next, o === s ? i.pending = null : (o = o.next, s.next = o, Bp(i, o)));
    }
    function Lf(i, s, o) {
      var u = i.pending;
      if (i.pending = null, u !== null) {
        u = u.next;
        do
          s.status = "rejected", s.reason = o, Np(s), s = s.next;
        while (s !== u);
      }
      i.action = null;
    }
    function Np(i) {
      i = i.listeners;
      for (var s = 0; s < i.length; s++) (0, i[s])();
    }
    function Lp(i, s) {
      return s;
    }
    function Hp(i, s) {
      if (Me) {
        var o = Ge.formState;
        if (o !== null) {
          e: {
            var u = Se;
            if (Me) {
              if (Qe) {
                t: {
                  for (var d = Qe, m = pi; d.nodeType !== 8; ) {
                    if (!m) {
                      d = null;
                      break t;
                    }
                    if (d = yi(d.nextSibling), d === null) {
                      d = null;
                      break t;
                    }
                  }
                  m = d.data, d = m === "F!" || m === "F" ? d : null;
                }
                if (d) {
                  Qe = yi(d.nextSibling), u = d.data === "F!";
                  break e;
                }
              }
              On(u);
            }
            u = false;
          }
          u && (s = o[0]);
        }
      }
      return o = Nt(), o.memoizedState = o.baseState = s, u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Lp,
        lastRenderedState: s
      }, o.queue = u, o = i0.bind(null, Se, u), u.dispatch = o, u = Nf(false), m = Yf.bind(null, Se, false, u.queue), u = Nt(), d = {
        state: s,
        dispatch: null,
        action: i,
        pending: null
      }, u.queue = d, o = vx.bind(null, Se, d, m, o), d.dispatch = o, u.memoizedState = i, [
        s,
        o,
        false
      ];
    }
    function Up(i) {
      var s = st();
      return Vp(s, Ve, i);
    }
    function Vp(i, s, o) {
      if (s = Rf(i, s, Lp)[0], i = wo(cn)[0], typeof s == "object" && s !== null && typeof s.then == "function") try {
        var u = Cr(s);
      } catch (y) {
        throw y === us ? uo : y;
      }
      else u = s;
      s = st();
      var d = s.queue, m = d.dispatch;
      return o !== s.memoizedState && (Se.flags |= 2048, gs(9, {
        destroy: void 0
      }, Sx.bind(null, d, o), null)), [
        u,
        m,
        i
      ];
    }
    function Sx(i, s) {
      i.action = s;
    }
    function qp(i) {
      var s = st(), o = Ve;
      if (o !== null) return Vp(s, o, i);
      st(), s = s.memoizedState, o = st();
      var u = o.queue.dispatch;
      return o.memoizedState = i, [
        s,
        u,
        false
      ];
    }
    function gs(i, s, o, u) {
      return i = {
        tag: i,
        create: o,
        deps: u,
        inst: s,
        next: null
      }, s = Se.updateQueue, s === null && (s = vo(), Se.updateQueue = s), o = s.lastEffect, o === null ? s.lastEffect = i.next = i : (u = o.next, o.next = i, i.next = u, s.lastEffect = i), i;
    }
    function jp() {
      return st().memoizedState;
    }
    function xo(i, s, o, u) {
      var d = Nt();
      Se.flags |= i, d.memoizedState = gs(1 | s, {
        destroy: void 0
      }, o, u === void 0 ? null : u);
    }
    function _o(i, s, o, u) {
      var d = st();
      u = u === void 0 ? null : u;
      var m = d.memoizedState.inst;
      Ve !== null && u !== null && Mf(u, Ve.memoizedState.deps) ? d.memoizedState = gs(s, m, o, u) : (Se.flags |= i, d.memoizedState = gs(1 | s, m, o, u));
    }
    function Yp(i, s) {
      xo(8390656, 8, i, s);
    }
    function Hf(i, s) {
      _o(2048, 8, i, s);
    }
    function wx(i) {
      Se.flags |= 4;
      var s = Se.updateQueue;
      if (s === null) s = vo(), Se.updateQueue = s, s.events = [
        i
      ];
      else {
        var o = s.events;
        o === null ? s.events = [
          i
        ] : o.push(i);
      }
    }
    function Gp(i) {
      var s = st().memoizedState;
      return wx({
        ref: s,
        nextImpl: i
      }), function() {
        if ((Le & 2) !== 0) throw Error(n(440));
        return s.impl.apply(void 0, arguments);
      };
    }
    function Kp(i, s) {
      return _o(4, 2, i, s);
    }
    function Xp(i, s) {
      return _o(4, 4, i, s);
    }
    function Qp(i, s) {
      if (typeof s == "function") {
        i = i();
        var o = s(i);
        return function() {
          typeof o == "function" ? o() : s(null);
        };
      }
      if (s != null) return i = i(), s.current = i, function() {
        s.current = null;
      };
    }
    function Wp(i, s, o) {
      o = o != null ? o.concat([
        i
      ]) : null, _o(4, 4, Qp.bind(null, s, i), o);
    }
    function Uf() {
    }
    function Zp(i, s) {
      var o = st();
      s = s === void 0 ? null : s;
      var u = o.memoizedState;
      return s !== null && Mf(s, u[1]) ? u[0] : (o.memoizedState = [
        i,
        s
      ], i);
    }
    function Jp(i, s) {
      var o = st();
      s = s === void 0 ? null : s;
      var u = o.memoizedState;
      if (s !== null && Mf(s, u[1])) return u[0];
      if (u = i(), kl) {
        kn(true);
        try {
          i();
        } finally {
          kn(false);
        }
      }
      return o.memoizedState = [
        u,
        s
      ], u;
    }
    function Vf(i, s, o) {
      return o === void 0 || (on & 1073741824) !== 0 && (Ce & 261930) === 0 ? i.memoizedState = s : (i.memoizedState = o, i = F0(), Se.lanes |= i, qn |= i, o);
    }
    function Fp(i, s, o, u) {
      return ei(o, s) ? o : hs.current !== null ? (i = Vf(i, o, u), ei(i, s) || (ct = true), i) : (on & 42) === 0 || (on & 1073741824) !== 0 && (Ce & 261930) === 0 ? (ct = true, i.memoizedState = o) : (i = F0(), Se.lanes |= i, qn |= i, s);
    }
    function Pp(i, s, o, u, d) {
      var m = W.p;
      W.p = m !== 0 && 8 > m ? m : 8;
      var y = R.T, w = {};
      R.T = w, Yf(i, false, s, o);
      try {
        var A = d(), O = R.S;
        if (O !== null && O(w, A), A !== null && typeof A == "object" && typeof A.then == "function") {
          var U = px(A, u);
          kr(i, s, U, ri(i));
        } else kr(i, s, u, ri(i));
      } catch (K) {
        kr(i, s, {
          then: function() {
          },
          status: "rejected",
          reason: K
        }, ri());
      } finally {
        W.p = m, y !== null && w.types !== null && (y.types = w.types), R.T = y;
      }
    }
    function xx() {
    }
    function qf(i, s, o, u) {
      if (i.tag !== 5) throw Error(n(476));
      var d = Ip(i).queue;
      Pp(i, d, s, ie, o === null ? xx : function() {
        return $p(i), o(u);
      });
    }
    function Ip(i) {
      var s = i.memoizedState;
      if (s !== null) return s;
      s = {
        memoizedState: ie,
        baseState: ie,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: cn,
          lastRenderedState: ie
        },
        next: null
      };
      var o = {};
      return s.next = {
        memoizedState: o,
        baseState: o,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: cn,
          lastRenderedState: o
        },
        next: null
      }, i.memoizedState = s, i = i.alternate, i !== null && (i.memoizedState = s), s;
    }
    function $p(i) {
      var s = Ip(i);
      s.next === null && (s = i.alternate.memoizedState), kr(i, s.next.queue, {}, ri());
    }
    function jf() {
      return St(Gr);
    }
    function e0() {
      return st().memoizedState;
    }
    function t0() {
      return st().memoizedState;
    }
    function _x(i) {
      for (var s = i.return; s !== null; ) {
        switch (s.tag) {
          case 24:
          case 3:
            var o = ri();
            i = zn(o);
            var u = Nn(s, i, o);
            u !== null && (Qt(u, s, o), wr(u, s, o)), s = {
              cache: pf()
            }, i.payload = s;
            return;
        }
        s = s.return;
      }
    }
    function Ax(i, s, o) {
      var u = ri();
      o = {
        lane: u,
        revertLane: 0,
        gesture: null,
        action: o,
        hasEagerState: false,
        eagerState: null,
        next: null
      }, Ao(i) ? n0(s, o) : (o = sf(i, s, o, u), o !== null && (Qt(o, i, u), l0(o, s, u)));
    }
    function i0(i, s, o) {
      var u = ri();
      kr(i, s, o, u);
    }
    function kr(i, s, o, u) {
      var d = {
        lane: u,
        revertLane: 0,
        gesture: null,
        action: o,
        hasEagerState: false,
        eagerState: null,
        next: null
      };
      if (Ao(i)) n0(s, d);
      else {
        var m = i.alternate;
        if (i.lanes === 0 && (m === null || m.lanes === 0) && (m = s.lastRenderedReducer, m !== null)) try {
          var y = s.lastRenderedState, w = m(y, o);
          if (d.hasEagerState = true, d.eagerState = w, ei(w, y)) return no(i, s, d, 0), Ge === null && io(), false;
        } catch {
        } finally {
        }
        if (o = sf(i, s, d, u), o !== null) return Qt(o, i, u), l0(o, s, u), true;
      }
      return false;
    }
    function Yf(i, s, o, u) {
      if (u = {
        lane: 2,
        revertLane: Sh(),
        gesture: null,
        action: u,
        hasEagerState: false,
        eagerState: null,
        next: null
      }, Ao(i)) {
        if (s) throw Error(n(479));
      } else s = sf(i, o, u, 2), s !== null && Qt(s, i, 2);
    }
    function Ao(i) {
      var s = i.alternate;
      return i === Se || s !== null && s === Se;
    }
    function n0(i, s) {
      ds = bo = true;
      var o = i.pending;
      o === null ? s.next = s : (s.next = o.next, o.next = s), i.pending = s;
    }
    function l0(i, s, o) {
      if ((o & 4194048) !== 0) {
        var u = s.lanes;
        u &= i.pendingLanes, o |= u, s.lanes = o, cg(i, o);
      }
    }
    var Mr = {
      readContext: St,
      use: So,
      useCallback: et,
      useContext: et,
      useEffect: et,
      useImperativeHandle: et,
      useLayoutEffect: et,
      useInsertionEffect: et,
      useMemo: et,
      useReducer: et,
      useRef: et,
      useState: et,
      useDebugValue: et,
      useDeferredValue: et,
      useTransition: et,
      useSyncExternalStore: et,
      useId: et,
      useHostTransitionStatus: et,
      useFormState: et,
      useActionState: et,
      useOptimistic: et,
      useMemoCache: et,
      useCacheRefresh: et
    };
    Mr.useEffectEvent = et;
    var s0 = {
      readContext: St,
      use: So,
      useCallback: function(i, s) {
        return Nt().memoizedState = [
          i,
          s === void 0 ? null : s
        ], i;
      },
      useContext: St,
      useEffect: Yp,
      useImperativeHandle: function(i, s, o) {
        o = o != null ? o.concat([
          i
        ]) : null, xo(4194308, 4, Qp.bind(null, s, i), o);
      },
      useLayoutEffect: function(i, s) {
        return xo(4194308, 4, i, s);
      },
      useInsertionEffect: function(i, s) {
        xo(4, 2, i, s);
      },
      useMemo: function(i, s) {
        var o = Nt();
        s = s === void 0 ? null : s;
        var u = i();
        if (kl) {
          kn(true);
          try {
            i();
          } finally {
            kn(false);
          }
        }
        return o.memoizedState = [
          u,
          s
        ], u;
      },
      useReducer: function(i, s, o) {
        var u = Nt();
        if (o !== void 0) {
          var d = o(s);
          if (kl) {
            kn(true);
            try {
              o(s);
            } finally {
              kn(false);
            }
          }
        } else d = s;
        return u.memoizedState = u.baseState = d, i = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: i,
          lastRenderedState: d
        }, u.queue = i, i = i.dispatch = Ax.bind(null, Se, i), [
          u.memoizedState,
          i
        ];
      },
      useRef: function(i) {
        var s = Nt();
        return i = {
          current: i
        }, s.memoizedState = i;
      },
      useState: function(i) {
        i = Nf(i);
        var s = i.queue, o = i0.bind(null, Se, s);
        return s.dispatch = o, [
          i.memoizedState,
          o
        ];
      },
      useDebugValue: Uf,
      useDeferredValue: function(i, s) {
        var o = Nt();
        return Vf(o, i, s);
      },
      useTransition: function() {
        var i = Nf(false);
        return i = Pp.bind(null, Se, i.queue, true, false), Nt().memoizedState = i, [
          false,
          i
        ];
      },
      useSyncExternalStore: function(i, s, o) {
        var u = Se, d = Nt();
        if (Me) {
          if (o === void 0) throw Error(n(407));
          o = o();
        } else {
          if (o = s(), Ge === null) throw Error(n(349));
          (Ce & 127) !== 0 || kp(u, s, o);
        }
        d.memoizedState = o;
        var m = {
          value: o,
          getSnapshot: s
        };
        return d.queue = m, Yp(Tp.bind(null, u, m, i), [
          i
        ]), u.flags |= 2048, gs(9, {
          destroy: void 0
        }, Mp.bind(null, u, m, o, s), null), o;
      },
      useId: function() {
        var i = Nt(), s = Ge.identifierPrefix;
        if (Me) {
          var o = Li, u = Ni;
          o = (u & ~(1 << 32 - $t(u) - 1)).toString(32) + o, s = "_" + s + "R_" + o, o = yo++, 0 < o && (s += "H" + o.toString(32)), s += "_";
        } else o = bx++, s = "_" + s + "r_" + o.toString(32) + "_";
        return i.memoizedState = s;
      },
      useHostTransitionStatus: jf,
      useFormState: Hp,
      useActionState: Hp,
      useOptimistic: function(i) {
        var s = Nt();
        s.memoizedState = s.baseState = i;
        var o = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return s.queue = o, s = Yf.bind(null, Se, true, o), o.dispatch = s, [
          i,
          s
        ];
      },
      useMemoCache: Bf,
      useCacheRefresh: function() {
        return Nt().memoizedState = _x.bind(null, Se);
      },
      useEffectEvent: function(i) {
        var s = Nt(), o = {
          impl: i
        };
        return s.memoizedState = o, function() {
          if ((Le & 2) !== 0) throw Error(n(440));
          return o.impl.apply(void 0, arguments);
        };
      }
    }, Gf = {
      readContext: St,
      use: So,
      useCallback: Zp,
      useContext: St,
      useEffect: Hf,
      useImperativeHandle: Wp,
      useInsertionEffect: Kp,
      useLayoutEffect: Xp,
      useMemo: Jp,
      useReducer: wo,
      useRef: jp,
      useState: function() {
        return wo(cn);
      },
      useDebugValue: Uf,
      useDeferredValue: function(i, s) {
        var o = st();
        return Fp(o, Ve.memoizedState, i, s);
      },
      useTransition: function() {
        var i = wo(cn)[0], s = st().memoizedState;
        return [
          typeof i == "boolean" ? i : Cr(i),
          s
        ];
      },
      useSyncExternalStore: Cp,
      useId: e0,
      useHostTransitionStatus: jf,
      useFormState: Up,
      useActionState: Up,
      useOptimistic: function(i, s) {
        var o = st();
        return Op(o, Ve, i, s);
      },
      useMemoCache: Bf,
      useCacheRefresh: t0
    };
    Gf.useEffectEvent = Gp;
    var r0 = {
      readContext: St,
      use: So,
      useCallback: Zp,
      useContext: St,
      useEffect: Hf,
      useImperativeHandle: Wp,
      useInsertionEffect: Kp,
      useLayoutEffect: Xp,
      useMemo: Jp,
      useReducer: zf,
      useRef: jp,
      useState: function() {
        return zf(cn);
      },
      useDebugValue: Uf,
      useDeferredValue: function(i, s) {
        var o = st();
        return Ve === null ? Vf(o, i, s) : Fp(o, Ve.memoizedState, i, s);
      },
      useTransition: function() {
        var i = zf(cn)[0], s = st().memoizedState;
        return [
          typeof i == "boolean" ? i : Cr(i),
          s
        ];
      },
      useSyncExternalStore: Cp,
      useId: e0,
      useHostTransitionStatus: jf,
      useFormState: qp,
      useActionState: qp,
      useOptimistic: function(i, s) {
        var o = st();
        return Ve !== null ? Op(o, Ve, i, s) : (o.baseState = i, [
          i,
          o.queue.dispatch
        ]);
      },
      useMemoCache: Bf,
      useCacheRefresh: t0
    };
    r0.useEffectEvent = Gp;
    function Kf(i, s, o, u) {
      s = i.memoizedState, o = o(u, s), o = o == null ? s : b({}, s, o), i.memoizedState = o, i.lanes === 0 && (i.updateQueue.baseState = o);
    }
    var Xf = {
      enqueueSetState: function(i, s, o) {
        i = i._reactInternals;
        var u = ri(), d = zn(u);
        d.payload = s, o != null && (d.callback = o), s = Nn(i, d, u), s !== null && (Qt(s, i, u), wr(s, i, u));
      },
      enqueueReplaceState: function(i, s, o) {
        i = i._reactInternals;
        var u = ri(), d = zn(u);
        d.tag = 1, d.payload = s, o != null && (d.callback = o), s = Nn(i, d, u), s !== null && (Qt(s, i, u), wr(s, i, u));
      },
      enqueueForceUpdate: function(i, s) {
        i = i._reactInternals;
        var o = ri(), u = zn(o);
        u.tag = 2, s != null && (u.callback = s), s = Nn(i, u, o), s !== null && (Qt(s, i, o), wr(s, i, o));
      }
    };
    function a0(i, s, o, u, d, m, y) {
      return i = i.stateNode, typeof i.shouldComponentUpdate == "function" ? i.shouldComponentUpdate(u, m, y) : s.prototype && s.prototype.isPureReactComponent ? !dr(o, u) || !dr(d, m) : true;
    }
    function o0(i, s, o, u) {
      i = s.state, typeof s.componentWillReceiveProps == "function" && s.componentWillReceiveProps(o, u), typeof s.UNSAFE_componentWillReceiveProps == "function" && s.UNSAFE_componentWillReceiveProps(o, u), s.state !== i && Xf.enqueueReplaceState(s, s.state, null);
    }
    function Ml(i, s) {
      var o = s;
      if ("ref" in s) {
        o = {};
        for (var u in s) u !== "ref" && (o[u] = s[u]);
      }
      if (i = i.defaultProps) {
        o === s && (o = b({}, o));
        for (var d in i) o[d] === void 0 && (o[d] = i[d]);
      }
      return o;
    }
    function c0(i) {
      to(i);
    }
    function u0(i) {
      console.error(i);
    }
    function f0(i) {
      to(i);
    }
    function Co(i, s) {
      try {
        var o = i.onUncaughtError;
        o(s.value, {
          componentStack: s.stack
        });
      } catch (u) {
        setTimeout(function() {
          throw u;
        });
      }
    }
    function h0(i, s, o) {
      try {
        var u = i.onCaughtError;
        u(o.value, {
          componentStack: o.stack,
          errorBoundary: s.tag === 1 ? s.stateNode : null
        });
      } catch (d) {
        setTimeout(function() {
          throw d;
        });
      }
    }
    function Qf(i, s, o) {
      return o = zn(o), o.tag = 3, o.payload = {
        element: null
      }, o.callback = function() {
        Co(i, s);
      }, o;
    }
    function d0(i) {
      return i = zn(i), i.tag = 3, i;
    }
    function m0(i, s, o, u) {
      var d = o.type.getDerivedStateFromError;
      if (typeof d == "function") {
        var m = u.value;
        i.payload = function() {
          return d(m);
        }, i.callback = function() {
          h0(s, o, u);
        };
      }
      var y = o.stateNode;
      y !== null && typeof y.componentDidCatch == "function" && (i.callback = function() {
        h0(s, o, u), typeof d != "function" && (jn === null ? jn = /* @__PURE__ */ new Set([
          this
        ]) : jn.add(this));
        var w = u.stack;
        this.componentDidCatch(u.value, {
          componentStack: w !== null ? w : ""
        });
      });
    }
    function Cx(i, s, o, u, d) {
      if (o.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
        if (s = o.alternate, s !== null && as(s, o, d, true), o = ii.current, o !== null) {
          switch (o.tag) {
            case 31:
            case 13:
              return bi === null ? Ho() : o.alternate === null && tt === 0 && (tt = 3), o.flags &= -257, o.flags |= 65536, o.lanes = d, u === fo ? o.flags |= 16384 : (s = o.updateQueue, s === null ? o.updateQueue = /* @__PURE__ */ new Set([
                u
              ]) : s.add(u), bh(i, u, d)), false;
            case 22:
              return o.flags |= 65536, u === fo ? o.flags |= 16384 : (s = o.updateQueue, s === null ? (s = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([
                  u
                ])
              }, o.updateQueue = s) : (o = s.retryQueue, o === null ? s.retryQueue = /* @__PURE__ */ new Set([
                u
              ]) : o.add(u)), bh(i, u, d)), false;
          }
          throw Error(n(435, o.tag));
        }
        return bh(i, u, d), Ho(), false;
      }
      if (Me) return s = ii.current, s !== null ? ((s.flags & 65536) === 0 && (s.flags |= 256), s.flags |= 65536, s.lanes = d, u !== ff && (i = Error(n(422), {
        cause: u
      }), pr(di(i, o)))) : (u !== ff && (s = Error(n(423), {
        cause: u
      }), pr(di(s, o))), i = i.current.alternate, i.flags |= 65536, d &= -d, i.lanes |= d, u = di(u, o), d = Qf(i.stateNode, u, d), xf(i, d), tt !== 4 && (tt = 2)), false;
      var m = Error(n(520), {
        cause: u
      });
      if (m = di(m, o), Nr === null ? Nr = [
        m
      ] : Nr.push(m), tt !== 4 && (tt = 2), s === null) return true;
      u = di(u, o), o = s;
      do {
        switch (o.tag) {
          case 3:
            return o.flags |= 65536, i = d & -d, o.lanes |= i, i = Qf(o.stateNode, u, i), xf(o, i), false;
          case 1:
            if (s = o.type, m = o.stateNode, (o.flags & 128) === 0 && (typeof s.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (jn === null || !jn.has(m)))) return o.flags |= 65536, d &= -d, o.lanes |= d, d = d0(d), m0(d, i, o, u), xf(o, d), false;
        }
        o = o.return;
      } while (o !== null);
      return false;
    }
    var Wf = Error(n(461)), ct = false;
    function wt(i, s, o, u) {
      s.child = i === null ? yp(s, null, o, u) : Cl(s, i.child, o, u);
    }
    function g0(i, s, o, u, d) {
      o = o.render;
      var m = s.ref;
      if ("ref" in u) {
        var y = {};
        for (var w in u) w !== "ref" && (y[w] = u[w]);
      } else y = u;
      return wl(s), u = Tf(i, s, o, y, m, d), w = Df(), i !== null && !ct ? (Ef(i, s, d), un(i, s, d)) : (Me && w && cf(s), s.flags |= 1, wt(i, s, u, d), s.child);
    }
    function p0(i, s, o, u, d) {
      if (i === null) {
        var m = o.type;
        return typeof m == "function" && !rf(m) && m.defaultProps === void 0 && o.compare === null ? (s.tag = 15, s.type = m, b0(i, s, m, u, d)) : (i = so(o.type, null, u, s, s.mode, d), i.ref = s.ref, i.return = s, s.child = i);
      }
      if (m = i.child, !th(i, d)) {
        var y = m.memoizedProps;
        if (o = o.compare, o = o !== null ? o : dr, o(y, u) && i.ref === s.ref) return un(i, s, d);
      }
      return s.flags |= 1, i = ln(m, u), i.ref = s.ref, i.return = s, s.child = i;
    }
    function b0(i, s, o, u, d) {
      if (i !== null) {
        var m = i.memoizedProps;
        if (dr(m, u) && i.ref === s.ref) if (ct = false, s.pendingProps = u = m, th(i, d)) (i.flags & 131072) !== 0 && (ct = true);
        else return s.lanes = i.lanes, un(i, s, d);
      }
      return Zf(i, s, o, u, d);
    }
    function y0(i, s, o, u) {
      var d = u.children, m = i !== null ? i.memoizedState : null;
      if (i === null && s.stateNode === null && (s.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), u.mode === "hidden") {
        if ((s.flags & 128) !== 0) {
          if (m = m !== null ? m.baseLanes | o : o, i !== null) {
            for (u = s.child = i.child, d = 0; u !== null; ) d = d | u.lanes | u.childLanes, u = u.sibling;
            u = d & ~m;
          } else u = 0, s.child = null;
          return v0(i, s, m, o, u);
        }
        if ((o & 536870912) !== 0) s.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, i !== null && co(s, m !== null ? m.cachePool : null), m !== null ? wp(s, m) : Af(), xp(s);
        else return u = s.lanes = 536870912, v0(i, s, m !== null ? m.baseLanes | o : o, o, u);
      } else m !== null ? (co(s, m.cachePool), wp(s, m), Hn(), s.memoizedState = null) : (i !== null && co(s, null), Af(), Hn());
      return wt(i, s, d, o), s.child;
    }
    function Tr(i, s) {
      return i !== null && i.tag === 22 || s.stateNode !== null || (s.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), s.sibling;
    }
    function v0(i, s, o, u, d) {
      var m = yf();
      return m = m === null ? null : {
        parent: at._currentValue,
        pool: m
      }, s.memoizedState = {
        baseLanes: o,
        cachePool: m
      }, i !== null && co(s, null), Af(), xp(s), i !== null && as(i, s, u, true), s.childLanes = d, null;
    }
    function ko(i, s) {
      return s = To({
        mode: s.mode,
        children: s.children
      }, i.mode), s.ref = i.ref, i.child = s, s.return = i, s;
    }
    function S0(i, s, o) {
      return Cl(s, i.child, null, o), i = ko(s, s.pendingProps), i.flags |= 2, ni(s), s.memoizedState = null, i;
    }
    function kx(i, s, o) {
      var u = s.pendingProps, d = (s.flags & 128) !== 0;
      if (s.flags &= -129, i === null) {
        if (Me) {
          if (u.mode === "hidden") return i = ko(s, u), s.lanes = 536870912, Tr(null, i);
          if (kf(s), (i = Qe) ? (i = Bb(i, pi), i = i !== null && i.data === "&" ? i : null, i !== null && (s.memoizedState = {
            dehydrated: i,
            treeContext: Dn !== null ? {
              id: Ni,
              overflow: Li
            } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, o = np(i), o.return = s, s.child = o, vt = s, Qe = null)) : i = null, i === null) throw On(s);
          return s.lanes = 536870912, null;
        }
        return ko(s, u);
      }
      var m = i.memoizedState;
      if (m !== null) {
        var y = m.dehydrated;
        if (kf(s), d) if (s.flags & 256) s.flags &= -257, s = S0(i, s, o);
        else if (s.memoizedState !== null) s.child = i.child, s.flags |= 128, s = null;
        else throw Error(n(558));
        else if (ct || as(i, s, o, false), d = (o & i.childLanes) !== 0, ct || d) {
          if (u = Ge, u !== null && (y = ug(u, o), y !== 0 && y !== m.retryLane)) throw m.retryLane = y, bl(i, y), Qt(u, i, y), Wf;
          Ho(), s = S0(i, s, o);
        } else i = m.treeContext, Qe = yi(y.nextSibling), vt = s, Me = true, En = null, pi = false, i !== null && rp(s, i), s = ko(s, u), s.flags |= 4096;
        return s;
      }
      return i = ln(i.child, {
        mode: u.mode,
        children: u.children
      }), i.ref = s.ref, s.child = i, i.return = s, i;
    }
    function Mo(i, s) {
      var o = s.ref;
      if (o === null) i !== null && i.ref !== null && (s.flags |= 4194816);
      else {
        if (typeof o != "function" && typeof o != "object") throw Error(n(284));
        (i === null || i.ref !== o) && (s.flags |= 4194816);
      }
    }
    function Zf(i, s, o, u, d) {
      return wl(s), o = Tf(i, s, o, u, void 0, d), u = Df(), i !== null && !ct ? (Ef(i, s, d), un(i, s, d)) : (Me && u && cf(s), s.flags |= 1, wt(i, s, o, d), s.child);
    }
    function w0(i, s, o, u, d, m) {
      return wl(s), s.updateQueue = null, o = Ap(s, u, o, d), _p(i), u = Df(), i !== null && !ct ? (Ef(i, s, m), un(i, s, m)) : (Me && u && cf(s), s.flags |= 1, wt(i, s, o, m), s.child);
    }
    function x0(i, s, o, u, d) {
      if (wl(s), s.stateNode === null) {
        var m = ns, y = o.contextType;
        typeof y == "object" && y !== null && (m = St(y)), m = new o(u, m), s.memoizedState = m.state !== null && m.state !== void 0 ? m.state : null, m.updater = Xf, s.stateNode = m, m._reactInternals = s, m = s.stateNode, m.props = u, m.state = s.memoizedState, m.refs = {}, Sf(s), y = o.contextType, m.context = typeof y == "object" && y !== null ? St(y) : ns, m.state = s.memoizedState, y = o.getDerivedStateFromProps, typeof y == "function" && (Kf(s, o, y, u), m.state = s.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof m.getSnapshotBeforeUpdate == "function" || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (y = m.state, typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount(), y !== m.state && Xf.enqueueReplaceState(m, m.state, null), _r(s, u, m, d), xr(), m.state = s.memoizedState), typeof m.componentDidMount == "function" && (s.flags |= 4194308), u = true;
      } else if (i === null) {
        m = s.stateNode;
        var w = s.memoizedProps, A = Ml(o, w);
        m.props = A;
        var O = m.context, U = o.contextType;
        y = ns, typeof U == "object" && U !== null && (y = St(U));
        var K = o.getDerivedStateFromProps;
        U = typeof K == "function" || typeof m.getSnapshotBeforeUpdate == "function", w = s.pendingProps !== w, U || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (w || O !== y) && o0(s, m, u, y), Rn = false;
        var B = s.memoizedState;
        m.state = B, _r(s, u, m, d), xr(), O = s.memoizedState, w || B !== O || Rn ? (typeof K == "function" && (Kf(s, o, K, u), O = s.memoizedState), (A = Rn || a0(s, o, A, u, B, O, y)) ? (U || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (s.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (s.flags |= 4194308), s.memoizedProps = u, s.memoizedState = O), m.props = u, m.state = O, m.context = y, u = A) : (typeof m.componentDidMount == "function" && (s.flags |= 4194308), u = false);
      } else {
        m = s.stateNode, wf(i, s), y = s.memoizedProps, U = Ml(o, y), m.props = U, K = s.pendingProps, B = m.context, O = o.contextType, A = ns, typeof O == "object" && O !== null && (A = St(O)), w = o.getDerivedStateFromProps, (O = typeof w == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (y !== K || B !== A) && o0(s, m, u, A), Rn = false, B = s.memoizedState, m.state = B, _r(s, u, m, d), xr();
        var z = s.memoizedState;
        y !== K || B !== z || Rn || i !== null && i.dependencies !== null && ao(i.dependencies) ? (typeof w == "function" && (Kf(s, o, w, u), z = s.memoizedState), (U = Rn || a0(s, o, U, u, B, z, A) || i !== null && i.dependencies !== null && ao(i.dependencies)) ? (O || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(u, z, A), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(u, z, A)), typeof m.componentDidUpdate == "function" && (s.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (s.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || y === i.memoizedProps && B === i.memoizedState || (s.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || y === i.memoizedProps && B === i.memoizedState || (s.flags |= 1024), s.memoizedProps = u, s.memoizedState = z), m.props = u, m.state = z, m.context = A, u = U) : (typeof m.componentDidUpdate != "function" || y === i.memoizedProps && B === i.memoizedState || (s.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || y === i.memoizedProps && B === i.memoizedState || (s.flags |= 1024), u = false);
      }
      return m = u, Mo(i, s), u = (s.flags & 128) !== 0, m || u ? (m = s.stateNode, o = u && typeof o.getDerivedStateFromError != "function" ? null : m.render(), s.flags |= 1, i !== null && u ? (s.child = Cl(s, i.child, null, d), s.child = Cl(s, null, o, d)) : wt(i, s, o, d), s.memoizedState = m.state, i = s.child) : i = un(i, s, d), i;
    }
    function _0(i, s, o, u) {
      return vl(), s.flags |= 256, wt(i, s, o, u), s.child;
    }
    var Jf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function Ff(i) {
      return {
        baseLanes: i,
        cachePool: hp()
      };
    }
    function Pf(i, s, o) {
      return i = i !== null ? i.childLanes & ~o : 0, s && (i |= si), i;
    }
    function A0(i, s, o) {
      var u = s.pendingProps, d = false, m = (s.flags & 128) !== 0, y;
      if ((y = m) || (y = i !== null && i.memoizedState === null ? false : (lt.current & 2) !== 0), y && (d = true, s.flags &= -129), y = (s.flags & 32) !== 0, s.flags &= -33, i === null) {
        if (Me) {
          if (d ? Ln(s) : Hn(), (i = Qe) ? (i = Bb(i, pi), i = i !== null && i.data !== "&" ? i : null, i !== null && (s.memoizedState = {
            dehydrated: i,
            treeContext: Dn !== null ? {
              id: Ni,
              overflow: Li
            } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, o = np(i), o.return = s, s.child = o, vt = s, Qe = null)) : i = null, i === null) throw On(s);
          return Rh(i) ? s.lanes = 32 : s.lanes = 536870912, null;
        }
        var w = u.children;
        return u = u.fallback, d ? (Hn(), d = s.mode, w = To({
          mode: "hidden",
          children: w
        }, d), u = yl(u, d, o, null), w.return = s, u.return = s, w.sibling = u, s.child = w, u = s.child, u.memoizedState = Ff(o), u.childLanes = Pf(i, y, o), s.memoizedState = Jf, Tr(null, u)) : (Ln(s), If(s, w));
      }
      var A = i.memoizedState;
      if (A !== null && (w = A.dehydrated, w !== null)) {
        if (m) s.flags & 256 ? (Ln(s), s.flags &= -257, s = $f(i, s, o)) : s.memoizedState !== null ? (Hn(), s.child = i.child, s.flags |= 128, s = null) : (Hn(), w = u.fallback, d = s.mode, u = To({
          mode: "visible",
          children: u.children
        }, d), w = yl(w, d, o, null), w.flags |= 2, u.return = s, w.return = s, u.sibling = w, s.child = u, Cl(s, i.child, null, o), u = s.child, u.memoizedState = Ff(o), u.childLanes = Pf(i, y, o), s.memoizedState = Jf, s = Tr(null, u));
        else if (Ln(s), Rh(w)) {
          if (y = w.nextSibling && w.nextSibling.dataset, y) var O = y.dgst;
          y = O, u = Error(n(419)), u.stack = "", u.digest = y, pr({
            value: u,
            source: null,
            stack: null
          }), s = $f(i, s, o);
        } else if (ct || as(i, s, o, false), y = (o & i.childLanes) !== 0, ct || y) {
          if (y = Ge, y !== null && (u = ug(y, o), u !== 0 && u !== A.retryLane)) throw A.retryLane = u, bl(i, u), Qt(y, i, u), Wf;
          Bh(w) || Ho(), s = $f(i, s, o);
        } else Bh(w) ? (s.flags |= 192, s.child = i.child, s = null) : (i = A.treeContext, Qe = yi(w.nextSibling), vt = s, Me = true, En = null, pi = false, i !== null && rp(s, i), s = If(s, u.children), s.flags |= 4096);
        return s;
      }
      return d ? (Hn(), w = u.fallback, d = s.mode, A = i.child, O = A.sibling, u = ln(A, {
        mode: "hidden",
        children: u.children
      }), u.subtreeFlags = A.subtreeFlags & 65011712, O !== null ? w = ln(O, w) : (w = yl(w, d, o, null), w.flags |= 2), w.return = s, u.return = s, u.sibling = w, s.child = u, Tr(null, u), u = s.child, w = i.child.memoizedState, w === null ? w = Ff(o) : (d = w.cachePool, d !== null ? (A = at._currentValue, d = d.parent !== A ? {
        parent: A,
        pool: A
      } : d) : d = hp(), w = {
        baseLanes: w.baseLanes | o,
        cachePool: d
      }), u.memoizedState = w, u.childLanes = Pf(i, y, o), s.memoizedState = Jf, Tr(i.child, u)) : (Ln(s), o = i.child, i = o.sibling, o = ln(o, {
        mode: "visible",
        children: u.children
      }), o.return = s, o.sibling = null, i !== null && (y = s.deletions, y === null ? (s.deletions = [
        i
      ], s.flags |= 16) : y.push(i)), s.child = o, s.memoizedState = null, o);
    }
    function If(i, s) {
      return s = To({
        mode: "visible",
        children: s
      }, i.mode), s.return = i, i.child = s;
    }
    function To(i, s) {
      return i = ti(22, i, null, s), i.lanes = 0, i;
    }
    function $f(i, s, o) {
      return Cl(s, i.child, null, o), i = If(s, s.pendingProps.children), i.flags |= 2, s.memoizedState = null, i;
    }
    function C0(i, s, o) {
      i.lanes |= s;
      var u = i.alternate;
      u !== null && (u.lanes |= s), mf(i.return, s, o);
    }
    function eh(i, s, o, u, d, m) {
      var y = i.memoizedState;
      y === null ? i.memoizedState = {
        isBackwards: s,
        rendering: null,
        renderingStartTime: 0,
        last: u,
        tail: o,
        tailMode: d,
        treeForkCount: m
      } : (y.isBackwards = s, y.rendering = null, y.renderingStartTime = 0, y.last = u, y.tail = o, y.tailMode = d, y.treeForkCount = m);
    }
    function k0(i, s, o) {
      var u = s.pendingProps, d = u.revealOrder, m = u.tail;
      u = u.children;
      var y = lt.current, w = (y & 2) !== 0;
      if (w ? (y = y & 1 | 2, s.flags |= 128) : y &= 1, Z(lt, y), wt(i, s, u, o), u = Me ? gr : 0, !w && i !== null && (i.flags & 128) !== 0) e: for (i = s.child; i !== null; ) {
        if (i.tag === 13) i.memoizedState !== null && C0(i, o, s);
        else if (i.tag === 19) C0(i, o, s);
        else if (i.child !== null) {
          i.child.return = i, i = i.child;
          continue;
        }
        if (i === s) break e;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === s) break e;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
      switch (d) {
        case "forwards":
          for (o = s.child, d = null; o !== null; ) i = o.alternate, i !== null && po(i) === null && (d = o), o = o.sibling;
          o = d, o === null ? (d = s.child, s.child = null) : (d = o.sibling, o.sibling = null), eh(s, false, d, o, m, u);
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (o = null, d = s.child, s.child = null; d !== null; ) {
            if (i = d.alternate, i !== null && po(i) === null) {
              s.child = d;
              break;
            }
            i = d.sibling, d.sibling = o, o = d, d = i;
          }
          eh(s, true, o, null, m, u);
          break;
        case "together":
          eh(s, false, null, null, void 0, u);
          break;
        default:
          s.memoizedState = null;
      }
      return s.child;
    }
    function un(i, s, o) {
      if (i !== null && (s.dependencies = i.dependencies), qn |= s.lanes, (o & s.childLanes) === 0) if (i !== null) {
        if (as(i, s, o, false), (o & s.childLanes) === 0) return null;
      } else return null;
      if (i !== null && s.child !== i.child) throw Error(n(153));
      if (s.child !== null) {
        for (i = s.child, o = ln(i, i.pendingProps), s.child = o, o.return = s; i.sibling !== null; ) i = i.sibling, o = o.sibling = ln(i, i.pendingProps), o.return = s;
        o.sibling = null;
      }
      return s.child;
    }
    function th(i, s) {
      return (i.lanes & s) !== 0 ? true : (i = i.dependencies, !!(i !== null && ao(i)));
    }
    function Mx(i, s, o) {
      switch (s.tag) {
        case 3:
          zt(s, s.stateNode.containerInfo), Bn(s, at, i.memoizedState.cache), vl();
          break;
        case 27:
        case 5:
          er(s);
          break;
        case 4:
          zt(s, s.stateNode.containerInfo);
          break;
        case 10:
          Bn(s, s.type, s.memoizedProps.value);
          break;
        case 31:
          if (s.memoizedState !== null) return s.flags |= 128, kf(s), null;
          break;
        case 13:
          var u = s.memoizedState;
          if (u !== null) return u.dehydrated !== null ? (Ln(s), s.flags |= 128, null) : (o & s.child.childLanes) !== 0 ? A0(i, s, o) : (Ln(s), i = un(i, s, o), i !== null ? i.sibling : null);
          Ln(s);
          break;
        case 19:
          var d = (i.flags & 128) !== 0;
          if (u = (o & s.childLanes) !== 0, u || (as(i, s, o, false), u = (o & s.childLanes) !== 0), d) {
            if (u) return k0(i, s, o);
            s.flags |= 128;
          }
          if (d = s.memoizedState, d !== null && (d.rendering = null, d.tail = null, d.lastEffect = null), Z(lt, lt.current), u) break;
          return null;
        case 22:
          return s.lanes = 0, y0(i, s, o, s.pendingProps);
        case 24:
          Bn(s, at, i.memoizedState.cache);
      }
      return un(i, s, o);
    }
    function M0(i, s, o) {
      if (i !== null) if (i.memoizedProps !== s.pendingProps) ct = true;
      else {
        if (!th(i, o) && (s.flags & 128) === 0) return ct = false, Mx(i, s, o);
        ct = (i.flags & 131072) !== 0;
      }
      else ct = false, Me && (s.flags & 1048576) !== 0 && sp(s, gr, s.index);
      switch (s.lanes = 0, s.tag) {
        case 16:
          e: {
            var u = s.pendingProps;
            if (i = _l(s.elementType), s.type = i, typeof i == "function") rf(i) ? (u = Ml(i, u), s.tag = 1, s = x0(null, s, i, u, o)) : (s.tag = 0, s = Zf(null, s, i, u, o));
            else {
              if (i != null) {
                var d = i.$$typeof;
                if (d === Q) {
                  s.tag = 11, s = g0(null, s, i, u, o);
                  break e;
                } else if (d === V) {
                  s.tag = 14, s = p0(null, s, i, u, o);
                  break e;
                }
              }
              throw s = he(i) || i, Error(n(306, s, ""));
            }
          }
          return s;
        case 0:
          return Zf(i, s, s.type, s.pendingProps, o);
        case 1:
          return u = s.type, d = Ml(u, s.pendingProps), x0(i, s, u, d, o);
        case 3:
          e: {
            if (zt(s, s.stateNode.containerInfo), i === null) throw Error(n(387));
            u = s.pendingProps;
            var m = s.memoizedState;
            d = m.element, wf(i, s), _r(s, u, null, o);
            var y = s.memoizedState;
            if (u = y.cache, Bn(s, at, u), u !== m.cache && gf(s, [
              at
            ], o, true), xr(), u = y.element, m.isDehydrated) if (m = {
              element: u,
              isDehydrated: false,
              cache: y.cache
            }, s.updateQueue.baseState = m, s.memoizedState = m, s.flags & 256) {
              s = _0(i, s, u, o);
              break e;
            } else if (u !== d) {
              d = di(Error(n(424)), s), pr(d), s = _0(i, s, u, o);
              break e;
            } else {
              switch (i = s.stateNode.containerInfo, i.nodeType) {
                case 9:
                  i = i.body;
                  break;
                default:
                  i = i.nodeName === "HTML" ? i.ownerDocument.body : i;
              }
              for (Qe = yi(i.firstChild), vt = s, Me = true, En = null, pi = true, o = yp(s, null, u, o), s.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
            }
            else {
              if (vl(), u === d) {
                s = un(i, s, o);
                break e;
              }
              wt(i, s, u, o);
            }
            s = s.child;
          }
          return s;
        case 26:
          return Mo(i, s), i === null ? (o = Ub(s.type, null, s.pendingProps, null)) ? s.memoizedState = o : Me || (o = s.type, i = s.pendingProps, u = Ko(ve.current).createElement(o), u[yt] = s, u[qt] = i, xt(u, o, i), gt(u), s.stateNode = u) : s.memoizedState = Ub(s.type, i.memoizedProps, s.pendingProps, i.memoizedState), null;
        case 27:
          return er(s), i === null && Me && (u = s.stateNode = Nb(s.type, s.pendingProps, ve.current), vt = s, pi = true, d = Qe, Xn(s.type) ? (zh = d, Qe = yi(u.firstChild)) : Qe = d), wt(i, s, s.pendingProps.children, o), Mo(i, s), i === null && (s.flags |= 4194304), s.child;
        case 5:
          return i === null && Me && ((d = u = Qe) && (u = n_(u, s.type, s.pendingProps, pi), u !== null ? (s.stateNode = u, vt = s, Qe = yi(u.firstChild), pi = false, d = true) : d = false), d || On(s)), er(s), d = s.type, m = s.pendingProps, y = i !== null ? i.memoizedProps : null, u = m.children, Dh(d, m) ? u = null : y !== null && Dh(d, y) && (s.flags |= 32), s.memoizedState !== null && (d = Tf(i, s, yx, null, null, o), Gr._currentValue = d), Mo(i, s), wt(i, s, u, o), s.child;
        case 6:
          return i === null && Me && ((i = o = Qe) && (o = l_(o, s.pendingProps, pi), o !== null ? (s.stateNode = o, vt = s, Qe = null, i = true) : i = false), i || On(s)), null;
        case 13:
          return A0(i, s, o);
        case 4:
          return zt(s, s.stateNode.containerInfo), u = s.pendingProps, i === null ? s.child = Cl(s, null, u, o) : wt(i, s, u, o), s.child;
        case 11:
          return g0(i, s, s.type, s.pendingProps, o);
        case 7:
          return wt(i, s, s.pendingProps, o), s.child;
        case 8:
          return wt(i, s, s.pendingProps.children, o), s.child;
        case 12:
          return wt(i, s, s.pendingProps.children, o), s.child;
        case 10:
          return u = s.pendingProps, Bn(s, s.type, u.value), wt(i, s, u.children, o), s.child;
        case 9:
          return d = s.type._context, u = s.pendingProps.children, wl(s), d = St(d), u = u(d), s.flags |= 1, wt(i, s, u, o), s.child;
        case 14:
          return p0(i, s, s.type, s.pendingProps, o);
        case 15:
          return b0(i, s, s.type, s.pendingProps, o);
        case 19:
          return k0(i, s, o);
        case 31:
          return kx(i, s, o);
        case 22:
          return y0(i, s, o, s.pendingProps);
        case 24:
          return wl(s), u = St(at), i === null ? (d = yf(), d === null && (d = Ge, m = pf(), d.pooledCache = m, m.refCount++, m !== null && (d.pooledCacheLanes |= o), d = m), s.memoizedState = {
            parent: u,
            cache: d
          }, Sf(s), Bn(s, at, d)) : ((i.lanes & o) !== 0 && (wf(i, s), _r(s, null, null, o), xr()), d = i.memoizedState, m = s.memoizedState, d.parent !== u ? (d = {
            parent: u,
            cache: u
          }, s.memoizedState = d, s.lanes === 0 && (s.memoizedState = s.updateQueue.baseState = d), Bn(s, at, u)) : (u = m.cache, Bn(s, at, u), u !== d.cache && gf(s, [
            at
          ], o, true))), wt(i, s, s.pendingProps.children, o), s.child;
        case 29:
          throw s.pendingProps;
      }
      throw Error(n(156, s.tag));
    }
    function fn(i) {
      i.flags |= 4;
    }
    function ih(i, s, o, u, d) {
      if ((s = (i.mode & 32) !== 0) && (s = false), s) {
        if (i.flags |= 16777216, (d & 335544128) === d) if (i.stateNode.complete) i.flags |= 8192;
        else if (eb()) i.flags |= 8192;
        else throw Al = fo, vf;
      } else i.flags &= -16777217;
    }
    function T0(i, s) {
      if (s.type !== "stylesheet" || (s.state.loading & 4) !== 0) i.flags &= -16777217;
      else if (i.flags |= 16777216, !Gb(s)) if (eb()) i.flags |= 8192;
      else throw Al = fo, vf;
    }
    function Do(i, s) {
      s !== null && (i.flags |= 4), i.flags & 16384 && (s = i.tag !== 22 ? ag() : 536870912, i.lanes |= s, vs |= s);
    }
    function Dr(i, s) {
      if (!Me) switch (i.tailMode) {
        case "hidden":
          s = i.tail;
          for (var o = null; s !== null; ) s.alternate !== null && (o = s), s = s.sibling;
          o === null ? i.tail = null : o.sibling = null;
          break;
        case "collapsed":
          o = i.tail;
          for (var u = null; o !== null; ) o.alternate !== null && (u = o), o = o.sibling;
          u === null ? s || i.tail === null ? i.tail = null : i.tail.sibling = null : u.sibling = null;
      }
    }
    function We(i) {
      var s = i.alternate !== null && i.alternate.child === i.child, o = 0, u = 0;
      if (s) for (var d = i.child; d !== null; ) o |= d.lanes | d.childLanes, u |= d.subtreeFlags & 65011712, u |= d.flags & 65011712, d.return = i, d = d.sibling;
      else for (d = i.child; d !== null; ) o |= d.lanes | d.childLanes, u |= d.subtreeFlags, u |= d.flags, d.return = i, d = d.sibling;
      return i.subtreeFlags |= u, i.childLanes = o, s;
    }
    function Tx(i, s, o) {
      var u = s.pendingProps;
      switch (uf(s), s.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return We(s), null;
        case 1:
          return We(s), null;
        case 3:
          return o = s.stateNode, u = null, i !== null && (u = i.memoizedState.cache), s.memoizedState.cache !== u && (s.flags |= 2048), an(at), nt(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (i === null || i.child === null) && (rs(s) ? fn(s) : i === null || i.memoizedState.isDehydrated && (s.flags & 256) === 0 || (s.flags |= 1024, hf())), We(s), null;
        case 26:
          var d = s.type, m = s.memoizedState;
          return i === null ? (fn(s), m !== null ? (We(s), T0(s, m)) : (We(s), ih(s, d, null, u, o))) : m ? m !== i.memoizedState ? (fn(s), We(s), T0(s, m)) : (We(s), s.flags &= -16777217) : (i = i.memoizedProps, i !== u && fn(s), We(s), ih(s, d, i, u, o)), null;
        case 27:
          if (Va(s), o = ve.current, d = s.type, i !== null && s.stateNode != null) i.memoizedProps !== u && fn(s);
          else {
            if (!u) {
              if (s.stateNode === null) throw Error(n(166));
              return We(s), null;
            }
            i = $.current, rs(s) ? ap(s) : (i = Nb(d, u, o), s.stateNode = i, fn(s));
          }
          return We(s), null;
        case 5:
          if (Va(s), d = s.type, i !== null && s.stateNode != null) i.memoizedProps !== u && fn(s);
          else {
            if (!u) {
              if (s.stateNode === null) throw Error(n(166));
              return We(s), null;
            }
            if (m = $.current, rs(s)) ap(s);
            else {
              var y = Ko(ve.current);
              switch (m) {
                case 1:
                  m = y.createElementNS("http://www.w3.org/2000/svg", d);
                  break;
                case 2:
                  m = y.createElementNS("http://www.w3.org/1998/Math/MathML", d);
                  break;
                default:
                  switch (d) {
                    case "svg":
                      m = y.createElementNS("http://www.w3.org/2000/svg", d);
                      break;
                    case "math":
                      m = y.createElementNS("http://www.w3.org/1998/Math/MathML", d);
                      break;
                    case "script":
                      m = y.createElement("div"), m.innerHTML = "<script><\/script>", m = m.removeChild(m.firstChild);
                      break;
                    case "select":
                      m = typeof u.is == "string" ? y.createElement("select", {
                        is: u.is
                      }) : y.createElement("select"), u.multiple ? m.multiple = true : u.size && (m.size = u.size);
                      break;
                    default:
                      m = typeof u.is == "string" ? y.createElement(d, {
                        is: u.is
                      }) : y.createElement(d);
                  }
              }
              m[yt] = s, m[qt] = u;
              e: for (y = s.child; y !== null; ) {
                if (y.tag === 5 || y.tag === 6) m.appendChild(y.stateNode);
                else if (y.tag !== 4 && y.tag !== 27 && y.child !== null) {
                  y.child.return = y, y = y.child;
                  continue;
                }
                if (y === s) break e;
                for (; y.sibling === null; ) {
                  if (y.return === null || y.return === s) break e;
                  y = y.return;
                }
                y.sibling.return = y.return, y = y.sibling;
              }
              s.stateNode = m;
              e: switch (xt(m, d, u), d) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break e;
                case "img":
                  u = true;
                  break e;
                default:
                  u = false;
              }
              u && fn(s);
            }
          }
          return We(s), ih(s, s.type, i === null ? null : i.memoizedProps, s.pendingProps, o), null;
        case 6:
          if (i && s.stateNode != null) i.memoizedProps !== u && fn(s);
          else {
            if (typeof u != "string" && s.stateNode === null) throw Error(n(166));
            if (i = ve.current, rs(s)) {
              if (i = s.stateNode, o = s.memoizedProps, u = null, d = vt, d !== null) switch (d.tag) {
                case 27:
                case 5:
                  u = d.memoizedProps;
              }
              i[yt] = s, i = !!(i.nodeValue === o || u !== null && u.suppressHydrationWarning === true || Ab(i.nodeValue, o)), i || On(s, true);
            } else i = Ko(i).createTextNode(u), i[yt] = s, s.stateNode = i;
          }
          return We(s), null;
        case 31:
          if (o = s.memoizedState, i === null || i.memoizedState !== null) {
            if (u = rs(s), o !== null) {
              if (i === null) {
                if (!u) throw Error(n(318));
                if (i = s.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(n(557));
                i[yt] = s;
              } else vl(), (s.flags & 128) === 0 && (s.memoizedState = null), s.flags |= 4;
              We(s), i = false;
            } else o = hf(), i !== null && i.memoizedState !== null && (i.memoizedState.hydrationErrors = o), i = true;
            if (!i) return s.flags & 256 ? (ni(s), s) : (ni(s), null);
            if ((s.flags & 128) !== 0) throw Error(n(558));
          }
          return We(s), null;
        case 13:
          if (u = s.memoizedState, i === null || i.memoizedState !== null && i.memoizedState.dehydrated !== null) {
            if (d = rs(s), u !== null && u.dehydrated !== null) {
              if (i === null) {
                if (!d) throw Error(n(318));
                if (d = s.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(n(317));
                d[yt] = s;
              } else vl(), (s.flags & 128) === 0 && (s.memoizedState = null), s.flags |= 4;
              We(s), d = false;
            } else d = hf(), i !== null && i.memoizedState !== null && (i.memoizedState.hydrationErrors = d), d = true;
            if (!d) return s.flags & 256 ? (ni(s), s) : (ni(s), null);
          }
          return ni(s), (s.flags & 128) !== 0 ? (s.lanes = o, s) : (o = u !== null, i = i !== null && i.memoizedState !== null, o && (u = s.child, d = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (d = u.alternate.memoizedState.cachePool.pool), m = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (m = u.memoizedState.cachePool.pool), m !== d && (u.flags |= 2048)), o !== i && o && (s.child.flags |= 8192), Do(s, s.updateQueue), We(s), null);
        case 4:
          return nt(), i === null && Ah(s.stateNode.containerInfo), We(s), null;
        case 10:
          return an(s.type), We(s), null;
        case 19:
          if (H(lt), u = s.memoizedState, u === null) return We(s), null;
          if (d = (s.flags & 128) !== 0, m = u.rendering, m === null) if (d) Dr(u, false);
          else {
            if (tt !== 0 || i !== null && (i.flags & 128) !== 0) for (i = s.child; i !== null; ) {
              if (m = po(i), m !== null) {
                for (s.flags |= 128, Dr(u, false), i = m.updateQueue, s.updateQueue = i, Do(s, i), s.subtreeFlags = 0, i = o, o = s.child; o !== null; ) ip(o, i), o = o.sibling;
                return Z(lt, lt.current & 1 | 2), Me && sn(s, u.treeForkCount), s.child;
              }
              i = i.sibling;
            }
            u.tail !== null && Pt() > zo && (s.flags |= 128, d = true, Dr(u, false), s.lanes = 4194304);
          }
          else {
            if (!d) if (i = po(m), i !== null) {
              if (s.flags |= 128, d = true, i = i.updateQueue, s.updateQueue = i, Do(s, i), Dr(u, true), u.tail === null && u.tailMode === "hidden" && !m.alternate && !Me) return We(s), null;
            } else 2 * Pt() - u.renderingStartTime > zo && o !== 536870912 && (s.flags |= 128, d = true, Dr(u, false), s.lanes = 4194304);
            u.isBackwards ? (m.sibling = s.child, s.child = m) : (i = u.last, i !== null ? i.sibling = m : s.child = m, u.last = m);
          }
          return u.tail !== null ? (i = u.tail, u.rendering = i, u.tail = i.sibling, u.renderingStartTime = Pt(), i.sibling = null, o = lt.current, Z(lt, d ? o & 1 | 2 : o & 1), Me && sn(s, u.treeForkCount), i) : (We(s), null);
        case 22:
        case 23:
          return ni(s), Cf(), u = s.memoizedState !== null, i !== null ? i.memoizedState !== null !== u && (s.flags |= 8192) : u && (s.flags |= 8192), u ? (o & 536870912) !== 0 && (s.flags & 128) === 0 && (We(s), s.subtreeFlags & 6 && (s.flags |= 8192)) : We(s), o = s.updateQueue, o !== null && Do(s, o.retryQueue), o = null, i !== null && i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), u = null, s.memoizedState !== null && s.memoizedState.cachePool !== null && (u = s.memoizedState.cachePool.pool), u !== o && (s.flags |= 2048), i !== null && H(xl), null;
        case 24:
          return o = null, i !== null && (o = i.memoizedState.cache), s.memoizedState.cache !== o && (s.flags |= 2048), an(at), We(s), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(n(156, s.tag));
    }
    function Dx(i, s) {
      switch (uf(s), s.tag) {
        case 1:
          return i = s.flags, i & 65536 ? (s.flags = i & -65537 | 128, s) : null;
        case 3:
          return an(at), nt(), i = s.flags, (i & 65536) !== 0 && (i & 128) === 0 ? (s.flags = i & -65537 | 128, s) : null;
        case 26:
        case 27:
        case 5:
          return Va(s), null;
        case 31:
          if (s.memoizedState !== null) {
            if (ni(s), s.alternate === null) throw Error(n(340));
            vl();
          }
          return i = s.flags, i & 65536 ? (s.flags = i & -65537 | 128, s) : null;
        case 13:
          if (ni(s), i = s.memoizedState, i !== null && i.dehydrated !== null) {
            if (s.alternate === null) throw Error(n(340));
            vl();
          }
          return i = s.flags, i & 65536 ? (s.flags = i & -65537 | 128, s) : null;
        case 19:
          return H(lt), null;
        case 4:
          return nt(), null;
        case 10:
          return an(s.type), null;
        case 22:
        case 23:
          return ni(s), Cf(), i !== null && H(xl), i = s.flags, i & 65536 ? (s.flags = i & -65537 | 128, s) : null;
        case 24:
          return an(at), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function D0(i, s) {
      switch (uf(s), s.tag) {
        case 3:
          an(at), nt();
          break;
        case 26:
        case 27:
        case 5:
          Va(s);
          break;
        case 4:
          nt();
          break;
        case 31:
          s.memoizedState !== null && ni(s);
          break;
        case 13:
          ni(s);
          break;
        case 19:
          H(lt);
          break;
        case 10:
          an(s.type);
          break;
        case 22:
        case 23:
          ni(s), Cf(), i !== null && H(xl);
          break;
        case 24:
          an(at);
      }
    }
    function Er(i, s) {
      try {
        var o = s.updateQueue, u = o !== null ? o.lastEffect : null;
        if (u !== null) {
          var d = u.next;
          o = d;
          do {
            if ((o.tag & i) === i) {
              u = void 0;
              var m = o.create, y = o.inst;
              u = m(), y.destroy = u;
            }
            o = o.next;
          } while (o !== d);
        }
      } catch (w) {
        Ue(s, s.return, w);
      }
    }
    function Un(i, s, o) {
      try {
        var u = s.updateQueue, d = u !== null ? u.lastEffect : null;
        if (d !== null) {
          var m = d.next;
          u = m;
          do {
            if ((u.tag & i) === i) {
              var y = u.inst, w = y.destroy;
              if (w !== void 0) {
                y.destroy = void 0, d = s;
                var A = o, O = w;
                try {
                  O();
                } catch (U) {
                  Ue(d, A, U);
                }
              }
            }
            u = u.next;
          } while (u !== m);
        }
      } catch (U) {
        Ue(s, s.return, U);
      }
    }
    function E0(i) {
      var s = i.updateQueue;
      if (s !== null) {
        var o = i.stateNode;
        try {
          Sp(s, o);
        } catch (u) {
          Ue(i, i.return, u);
        }
      }
    }
    function O0(i, s, o) {
      o.props = Ml(i.type, i.memoizedProps), o.state = i.memoizedState;
      try {
        o.componentWillUnmount();
      } catch (u) {
        Ue(i, s, u);
      }
    }
    function Or(i, s) {
      try {
        var o = i.ref;
        if (o !== null) {
          switch (i.tag) {
            case 26:
            case 27:
            case 5:
              var u = i.stateNode;
              break;
            case 30:
              u = i.stateNode;
              break;
            default:
              u = i.stateNode;
          }
          typeof o == "function" ? i.refCleanup = o(u) : o.current = u;
        }
      } catch (d) {
        Ue(i, s, d);
      }
    }
    function Hi(i, s) {
      var o = i.ref, u = i.refCleanup;
      if (o !== null) if (typeof u == "function") try {
        u();
      } catch (d) {
        Ue(i, s, d);
      } finally {
        i.refCleanup = null, i = i.alternate, i != null && (i.refCleanup = null);
      }
      else if (typeof o == "function") try {
        o(null);
      } catch (d) {
        Ue(i, s, d);
      }
      else o.current = null;
    }
    function B0(i) {
      var s = i.type, o = i.memoizedProps, u = i.stateNode;
      try {
        e: switch (s) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            o.autoFocus && u.focus();
            break e;
          case "img":
            o.src ? u.src = o.src : o.srcSet && (u.srcset = o.srcSet);
        }
      } catch (d) {
        Ue(i, i.return, d);
      }
    }
    function nh(i, s, o) {
      try {
        var u = i.stateNode;
        Px(u, i.type, o, s), u[qt] = s;
      } catch (d) {
        Ue(i, i.return, d);
      }
    }
    function R0(i) {
      return i.tag === 5 || i.tag === 3 || i.tag === 26 || i.tag === 27 && Xn(i.type) || i.tag === 4;
    }
    function lh(i) {
      e: for (; ; ) {
        for (; i.sibling === null; ) {
          if (i.return === null || R0(i.return)) return null;
          i = i.return;
        }
        for (i.sibling.return = i.return, i = i.sibling; i.tag !== 5 && i.tag !== 6 && i.tag !== 18; ) {
          if (i.tag === 27 && Xn(i.type) || i.flags & 2 || i.child === null || i.tag === 4) continue e;
          i.child.return = i, i = i.child;
        }
        if (!(i.flags & 2)) return i.stateNode;
      }
    }
    function sh(i, s, o) {
      var u = i.tag;
      if (u === 5 || u === 6) i = i.stateNode, s ? (o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o).insertBefore(i, s) : (s = o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o, s.appendChild(i), o = o._reactRootContainer, o != null || s.onclick !== null || (s.onclick = tn));
      else if (u !== 4 && (u === 27 && Xn(i.type) && (o = i.stateNode, s = null), i = i.child, i !== null)) for (sh(i, s, o), i = i.sibling; i !== null; ) sh(i, s, o), i = i.sibling;
    }
    function Eo(i, s, o) {
      var u = i.tag;
      if (u === 5 || u === 6) i = i.stateNode, s ? o.insertBefore(i, s) : o.appendChild(i);
      else if (u !== 4 && (u === 27 && Xn(i.type) && (o = i.stateNode), i = i.child, i !== null)) for (Eo(i, s, o), i = i.sibling; i !== null; ) Eo(i, s, o), i = i.sibling;
    }
    function z0(i) {
      var s = i.stateNode, o = i.memoizedProps;
      try {
        for (var u = i.type, d = s.attributes; d.length; ) s.removeAttributeNode(d[0]);
        xt(s, u, o), s[yt] = i, s[qt] = o;
      } catch (m) {
        Ue(i, i.return, m);
      }
    }
    var hn = false, ut = false, rh = false, N0 = typeof WeakSet == "function" ? WeakSet : Set, pt = null;
    function Ex(i, s) {
      if (i = i.containerInfo, Mh = Po, i = Wg(i), Iu(i)) {
        if ("selectionStart" in i) var o = {
          start: i.selectionStart,
          end: i.selectionEnd
        };
        else e: {
          o = (o = i.ownerDocument) && o.defaultView || window;
          var u = o.getSelection && o.getSelection();
          if (u && u.rangeCount !== 0) {
            o = u.anchorNode;
            var d = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              o.nodeType, m.nodeType;
            } catch {
              o = null;
              break e;
            }
            var y = 0, w = -1, A = -1, O = 0, U = 0, K = i, B = null;
            t: for (; ; ) {
              for (var z; K !== o || d !== 0 && K.nodeType !== 3 || (w = y + d), K !== m || u !== 0 && K.nodeType !== 3 || (A = y + u), K.nodeType === 3 && (y += K.nodeValue.length), (z = K.firstChild) !== null; ) B = K, K = z;
              for (; ; ) {
                if (K === i) break t;
                if (B === o && ++O === d && (w = y), B === m && ++U === u && (A = y), (z = K.nextSibling) !== null) break;
                K = B, B = K.parentNode;
              }
              K = z;
            }
            o = w === -1 || A === -1 ? null : {
              start: w,
              end: A
            };
          } else o = null;
        }
        o = o || {
          start: 0,
          end: 0
        };
      } else o = null;
      for (Th = {
        focusedElem: i,
        selectionRange: o
      }, Po = false, pt = s; pt !== null; ) if (s = pt, i = s.child, (s.subtreeFlags & 1028) !== 0 && i !== null) i.return = s, pt = i;
      else for (; pt !== null; ) {
        switch (s = pt, m = s.alternate, i = s.flags, s.tag) {
          case 0:
            if ((i & 4) !== 0 && (i = s.updateQueue, i = i !== null ? i.events : null, i !== null)) for (o = 0; o < i.length; o++) d = i[o], d.ref.impl = d.nextImpl;
            break;
          case 11:
          case 15:
            break;
          case 1:
            if ((i & 1024) !== 0 && m !== null) {
              i = void 0, o = s, d = m.memoizedProps, m = m.memoizedState, u = o.stateNode;
              try {
                var ne = Ml(o.type, d);
                i = u.getSnapshotBeforeUpdate(ne, m), u.__reactInternalSnapshotBeforeUpdate = i;
              } catch (ue) {
                Ue(o, o.return, ue);
              }
            }
            break;
          case 3:
            if ((i & 1024) !== 0) {
              if (i = s.stateNode.containerInfo, o = i.nodeType, o === 9) Oh(i);
              else if (o === 1) switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Oh(i);
                  break;
                default:
                  i.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if ((i & 1024) !== 0) throw Error(n(163));
        }
        if (i = s.sibling, i !== null) {
          i.return = s.return, pt = i;
          break;
        }
        pt = s.return;
      }
    }
    function L0(i, s, o) {
      var u = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          mn(i, o), u & 4 && Er(5, o);
          break;
        case 1:
          if (mn(i, o), u & 4) if (i = o.stateNode, s === null) try {
            i.componentDidMount();
          } catch (y) {
            Ue(o, o.return, y);
          }
          else {
            var d = Ml(o.type, s.memoizedProps);
            s = s.memoizedState;
            try {
              i.componentDidUpdate(d, s, i.__reactInternalSnapshotBeforeUpdate);
            } catch (y) {
              Ue(o, o.return, y);
            }
          }
          u & 64 && E0(o), u & 512 && Or(o, o.return);
          break;
        case 3:
          if (mn(i, o), u & 64 && (i = o.updateQueue, i !== null)) {
            if (s = null, o.child !== null) switch (o.child.tag) {
              case 27:
              case 5:
                s = o.child.stateNode;
                break;
              case 1:
                s = o.child.stateNode;
            }
            try {
              Sp(i, s);
            } catch (y) {
              Ue(o, o.return, y);
            }
          }
          break;
        case 27:
          s === null && u & 4 && z0(o);
        case 26:
        case 5:
          mn(i, o), s === null && u & 4 && B0(o), u & 512 && Or(o, o.return);
          break;
        case 12:
          mn(i, o);
          break;
        case 31:
          mn(i, o), u & 4 && V0(i, o);
          break;
        case 13:
          mn(i, o), u & 4 && q0(i, o), u & 64 && (i = o.memoizedState, i !== null && (i = i.dehydrated, i !== null && (o = Vx.bind(null, o), s_(i, o))));
          break;
        case 22:
          if (u = o.memoizedState !== null || hn, !u) {
            s = s !== null && s.memoizedState !== null || ut, d = hn;
            var m = ut;
            hn = u, (ut = s) && !m ? gn(i, o, (o.subtreeFlags & 8772) !== 0) : mn(i, o), hn = d, ut = m;
          }
          break;
        case 30:
          break;
        default:
          mn(i, o);
      }
    }
    function H0(i) {
      var s = i.alternate;
      s !== null && (i.alternate = null, H0(s)), i.child = null, i.deletions = null, i.sibling = null, i.tag === 5 && (s = i.stateNode, s !== null && Nu(s)), i.stateNode = null, i.return = null, i.dependencies = null, i.memoizedProps = null, i.memoizedState = null, i.pendingProps = null, i.stateNode = null, i.updateQueue = null;
    }
    var Fe = null, Yt = false;
    function dn(i, s, o) {
      for (o = o.child; o !== null; ) U0(i, s, o), o = o.sibling;
    }
    function U0(i, s, o) {
      if (It && typeof It.onCommitFiberUnmount == "function") try {
        It.onCommitFiberUnmount(tr, o);
      } catch {
      }
      switch (o.tag) {
        case 26:
          ut || Hi(o, s), dn(i, s, o), o.memoizedState ? o.memoizedState.count-- : o.stateNode && (o = o.stateNode, o.parentNode.removeChild(o));
          break;
        case 27:
          ut || Hi(o, s);
          var u = Fe, d = Yt;
          Xn(o.type) && (Fe = o.stateNode, Yt = false), dn(i, s, o), qr(o.stateNode), Fe = u, Yt = d;
          break;
        case 5:
          ut || Hi(o, s);
        case 6:
          if (u = Fe, d = Yt, Fe = null, dn(i, s, o), Fe = u, Yt = d, Fe !== null) if (Yt) try {
            (Fe.nodeType === 9 ? Fe.body : Fe.nodeName === "HTML" ? Fe.ownerDocument.body : Fe).removeChild(o.stateNode);
          } catch (m) {
            Ue(o, s, m);
          }
          else try {
            Fe.removeChild(o.stateNode);
          } catch (m) {
            Ue(o, s, m);
          }
          break;
        case 18:
          Fe !== null && (Yt ? (i = Fe, Eb(i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, o.stateNode), Ms(i)) : Eb(Fe, o.stateNode));
          break;
        case 4:
          u = Fe, d = Yt, Fe = o.stateNode.containerInfo, Yt = true, dn(i, s, o), Fe = u, Yt = d;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Un(2, o, s), ut || Un(4, o, s), dn(i, s, o);
          break;
        case 1:
          ut || (Hi(o, s), u = o.stateNode, typeof u.componentWillUnmount == "function" && O0(o, s, u)), dn(i, s, o);
          break;
        case 21:
          dn(i, s, o);
          break;
        case 22:
          ut = (u = ut) || o.memoizedState !== null, dn(i, s, o), ut = u;
          break;
        default:
          dn(i, s, o);
      }
    }
    function V0(i, s) {
      if (s.memoizedState === null && (i = s.alternate, i !== null && (i = i.memoizedState, i !== null))) {
        i = i.dehydrated;
        try {
          Ms(i);
        } catch (o) {
          Ue(s, s.return, o);
        }
      }
    }
    function q0(i, s) {
      if (s.memoizedState === null && (i = s.alternate, i !== null && (i = i.memoizedState, i !== null && (i = i.dehydrated, i !== null)))) try {
        Ms(i);
      } catch (o) {
        Ue(s, s.return, o);
      }
    }
    function Ox(i) {
      switch (i.tag) {
        case 31:
        case 13:
        case 19:
          var s = i.stateNode;
          return s === null && (s = i.stateNode = new N0()), s;
        case 22:
          return i = i.stateNode, s = i._retryCache, s === null && (s = i._retryCache = new N0()), s;
        default:
          throw Error(n(435, i.tag));
      }
    }
    function Oo(i, s) {
      var o = Ox(i);
      s.forEach(function(u) {
        if (!o.has(u)) {
          o.add(u);
          var d = qx.bind(null, i, u);
          u.then(d, d);
        }
      });
    }
    function Gt(i, s) {
      var o = s.deletions;
      if (o !== null) for (var u = 0; u < o.length; u++) {
        var d = o[u], m = i, y = s, w = y;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 27:
              if (Xn(w.type)) {
                Fe = w.stateNode, Yt = false;
                break e;
              }
              break;
            case 5:
              Fe = w.stateNode, Yt = false;
              break e;
            case 3:
            case 4:
              Fe = w.stateNode.containerInfo, Yt = true;
              break e;
          }
          w = w.return;
        }
        if (Fe === null) throw Error(n(160));
        U0(m, y, d), Fe = null, Yt = false, m = d.alternate, m !== null && (m.return = null), d.return = null;
      }
      if (s.subtreeFlags & 13886) for (s = s.child; s !== null; ) j0(s, i), s = s.sibling;
    }
    var Di = null;
    function j0(i, s) {
      var o = i.alternate, u = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gt(s, i), Kt(i), u & 4 && (Un(3, i, i.return), Er(3, i), Un(5, i, i.return));
          break;
        case 1:
          Gt(s, i), Kt(i), u & 512 && (ut || o === null || Hi(o, o.return)), u & 64 && hn && (i = i.updateQueue, i !== null && (u = i.callbacks, u !== null && (o = i.shared.hiddenCallbacks, i.shared.hiddenCallbacks = o === null ? u : o.concat(u))));
          break;
        case 26:
          var d = Di;
          if (Gt(s, i), Kt(i), u & 512 && (ut || o === null || Hi(o, o.return)), u & 4) {
            var m = o !== null ? o.memoizedState : null;
            if (u = i.memoizedState, o === null) if (u === null) if (i.stateNode === null) {
              e: {
                u = i.type, o = i.memoizedProps, d = d.ownerDocument || d;
                t: switch (u) {
                  case "title":
                    m = d.getElementsByTagName("title")[0], (!m || m[lr] || m[yt] || m.namespaceURI === "http://www.w3.org/2000/svg" || m.hasAttribute("itemprop")) && (m = d.createElement(u), d.head.insertBefore(m, d.querySelector("head > title"))), xt(m, u, o), m[yt] = i, gt(m), u = m;
                    break e;
                  case "link":
                    var y = jb("link", "href", d).get(u + (o.href || ""));
                    if (y) {
                      for (var w = 0; w < y.length; w++) if (m = y[w], m.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && m.getAttribute("rel") === (o.rel == null ? null : o.rel) && m.getAttribute("title") === (o.title == null ? null : o.title) && m.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
                        y.splice(w, 1);
                        break t;
                      }
                    }
                    m = d.createElement(u), xt(m, u, o), d.head.appendChild(m);
                    break;
                  case "meta":
                    if (y = jb("meta", "content", d).get(u + (o.content || ""))) {
                      for (w = 0; w < y.length; w++) if (m = y[w], m.getAttribute("content") === (o.content == null ? null : "" + o.content) && m.getAttribute("name") === (o.name == null ? null : o.name) && m.getAttribute("property") === (o.property == null ? null : o.property) && m.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && m.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
                        y.splice(w, 1);
                        break t;
                      }
                    }
                    m = d.createElement(u), xt(m, u, o), d.head.appendChild(m);
                    break;
                  default:
                    throw Error(n(468, u));
                }
                m[yt] = i, gt(m), u = m;
              }
              i.stateNode = u;
            } else Yb(d, i.type, i.stateNode);
            else i.stateNode = qb(d, u, i.memoizedProps);
            else m !== u ? (m === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : m.count--, u === null ? Yb(d, i.type, i.stateNode) : qb(d, u, i.memoizedProps)) : u === null && i.stateNode !== null && nh(i, i.memoizedProps, o.memoizedProps);
          }
          break;
        case 27:
          Gt(s, i), Kt(i), u & 512 && (ut || o === null || Hi(o, o.return)), o !== null && u & 4 && nh(i, i.memoizedProps, o.memoizedProps);
          break;
        case 5:
          if (Gt(s, i), Kt(i), u & 512 && (ut || o === null || Hi(o, o.return)), i.flags & 32) {
            d = i.stateNode;
            try {
              Fl(d, "");
            } catch (ne) {
              Ue(i, i.return, ne);
            }
          }
          u & 4 && i.stateNode != null && (d = i.memoizedProps, nh(i, d, o !== null ? o.memoizedProps : d)), u & 1024 && (rh = true);
          break;
        case 6:
          if (Gt(s, i), Kt(i), u & 4) {
            if (i.stateNode === null) throw Error(n(162));
            u = i.memoizedProps, o = i.stateNode;
            try {
              o.nodeValue = u;
            } catch (ne) {
              Ue(i, i.return, ne);
            }
          }
          break;
        case 3:
          if (Wo = null, d = Di, Di = Xo(s.containerInfo), Gt(s, i), Di = d, Kt(i), u & 4 && o !== null && o.memoizedState.isDehydrated) try {
            Ms(s.containerInfo);
          } catch (ne) {
            Ue(i, i.return, ne);
          }
          rh && (rh = false, Y0(i));
          break;
        case 4:
          u = Di, Di = Xo(i.stateNode.containerInfo), Gt(s, i), Kt(i), Di = u;
          break;
        case 12:
          Gt(s, i), Kt(i);
          break;
        case 31:
          Gt(s, i), Kt(i), u & 4 && (u = i.updateQueue, u !== null && (i.updateQueue = null, Oo(i, u)));
          break;
        case 13:
          Gt(s, i), Kt(i), i.child.flags & 8192 && i.memoizedState !== null != (o !== null && o.memoizedState !== null) && (Ro = Pt()), u & 4 && (u = i.updateQueue, u !== null && (i.updateQueue = null, Oo(i, u)));
          break;
        case 22:
          d = i.memoizedState !== null;
          var A = o !== null && o.memoizedState !== null, O = hn, U = ut;
          if (hn = O || d, ut = U || A, Gt(s, i), ut = U, hn = O, Kt(i), u & 8192) e: for (s = i.stateNode, s._visibility = d ? s._visibility & -2 : s._visibility | 1, d && (o === null || A || hn || ut || Tl(i)), o = null, s = i; ; ) {
            if (s.tag === 5 || s.tag === 26) {
              if (o === null) {
                A = o = s;
                try {
                  if (m = A.stateNode, d) y = m.style, typeof y.setProperty == "function" ? y.setProperty("display", "none", "important") : y.display = "none";
                  else {
                    w = A.stateNode;
                    var K = A.memoizedProps.style, B = K != null && K.hasOwnProperty("display") ? K.display : null;
                    w.style.display = B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (ne) {
                  Ue(A, A.return, ne);
                }
              }
            } else if (s.tag === 6) {
              if (o === null) {
                A = s;
                try {
                  A.stateNode.nodeValue = d ? "" : A.memoizedProps;
                } catch (ne) {
                  Ue(A, A.return, ne);
                }
              }
            } else if (s.tag === 18) {
              if (o === null) {
                A = s;
                try {
                  var z = A.stateNode;
                  d ? Ob(z, true) : Ob(A.stateNode, false);
                } catch (ne) {
                  Ue(A, A.return, ne);
                }
              }
            } else if ((s.tag !== 22 && s.tag !== 23 || s.memoizedState === null || s === i) && s.child !== null) {
              s.child.return = s, s = s.child;
              continue;
            }
            if (s === i) break e;
            for (; s.sibling === null; ) {
              if (s.return === null || s.return === i) break e;
              o === s && (o = null), s = s.return;
            }
            o === s && (o = null), s.sibling.return = s.return, s = s.sibling;
          }
          u & 4 && (u = i.updateQueue, u !== null && (o = u.retryQueue, o !== null && (u.retryQueue = null, Oo(i, o))));
          break;
        case 19:
          Gt(s, i), Kt(i), u & 4 && (u = i.updateQueue, u !== null && (i.updateQueue = null, Oo(i, u)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Gt(s, i), Kt(i);
      }
    }
    function Kt(i) {
      var s = i.flags;
      if (s & 2) {
        try {
          for (var o, u = i.return; u !== null; ) {
            if (R0(u)) {
              o = u;
              break;
            }
            u = u.return;
          }
          if (o == null) throw Error(n(160));
          switch (o.tag) {
            case 27:
              var d = o.stateNode, m = lh(i);
              Eo(i, m, d);
              break;
            case 5:
              var y = o.stateNode;
              o.flags & 32 && (Fl(y, ""), o.flags &= -33);
              var w = lh(i);
              Eo(i, w, y);
              break;
            case 3:
            case 4:
              var A = o.stateNode.containerInfo, O = lh(i);
              sh(i, O, A);
              break;
            default:
              throw Error(n(161));
          }
        } catch (U) {
          Ue(i, i.return, U);
        }
        i.flags &= -3;
      }
      s & 4096 && (i.flags &= -4097);
    }
    function Y0(i) {
      if (i.subtreeFlags & 1024) for (i = i.child; i !== null; ) {
        var s = i;
        Y0(s), s.tag === 5 && s.flags & 1024 && s.stateNode.reset(), i = i.sibling;
      }
    }
    function mn(i, s) {
      if (s.subtreeFlags & 8772) for (s = s.child; s !== null; ) L0(i, s.alternate, s), s = s.sibling;
    }
    function Tl(i) {
      for (i = i.child; i !== null; ) {
        var s = i;
        switch (s.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Un(4, s, s.return), Tl(s);
            break;
          case 1:
            Hi(s, s.return);
            var o = s.stateNode;
            typeof o.componentWillUnmount == "function" && O0(s, s.return, o), Tl(s);
            break;
          case 27:
            qr(s.stateNode);
          case 26:
          case 5:
            Hi(s, s.return), Tl(s);
            break;
          case 22:
            s.memoizedState === null && Tl(s);
            break;
          case 30:
            Tl(s);
            break;
          default:
            Tl(s);
        }
        i = i.sibling;
      }
    }
    function gn(i, s, o) {
      for (o = o && (s.subtreeFlags & 8772) !== 0, s = s.child; s !== null; ) {
        var u = s.alternate, d = i, m = s, y = m.flags;
        switch (m.tag) {
          case 0:
          case 11:
          case 15:
            gn(d, m, o), Er(4, m);
            break;
          case 1:
            if (gn(d, m, o), u = m, d = u.stateNode, typeof d.componentDidMount == "function") try {
              d.componentDidMount();
            } catch (O) {
              Ue(u, u.return, O);
            }
            if (u = m, d = u.updateQueue, d !== null) {
              var w = u.stateNode;
              try {
                var A = d.shared.hiddenCallbacks;
                if (A !== null) for (d.shared.hiddenCallbacks = null, d = 0; d < A.length; d++) vp(A[d], w);
              } catch (O) {
                Ue(u, u.return, O);
              }
            }
            o && y & 64 && E0(m), Or(m, m.return);
            break;
          case 27:
            z0(m);
          case 26:
          case 5:
            gn(d, m, o), o && u === null && y & 4 && B0(m), Or(m, m.return);
            break;
          case 12:
            gn(d, m, o);
            break;
          case 31:
            gn(d, m, o), o && y & 4 && V0(d, m);
            break;
          case 13:
            gn(d, m, o), o && y & 4 && q0(d, m);
            break;
          case 22:
            m.memoizedState === null && gn(d, m, o), Or(m, m.return);
            break;
          case 30:
            break;
          default:
            gn(d, m, o);
        }
        s = s.sibling;
      }
    }
    function ah(i, s) {
      var o = null;
      i !== null && i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), i = null, s.memoizedState !== null && s.memoizedState.cachePool !== null && (i = s.memoizedState.cachePool.pool), i !== o && (i != null && i.refCount++, o != null && br(o));
    }
    function oh(i, s) {
      i = null, s.alternate !== null && (i = s.alternate.memoizedState.cache), s = s.memoizedState.cache, s !== i && (s.refCount++, i != null && br(i));
    }
    function Ei(i, s, o, u) {
      if (s.subtreeFlags & 10256) for (s = s.child; s !== null; ) G0(i, s, o, u), s = s.sibling;
    }
    function G0(i, s, o, u) {
      var d = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Ei(i, s, o, u), d & 2048 && Er(9, s);
          break;
        case 1:
          Ei(i, s, o, u);
          break;
        case 3:
          Ei(i, s, o, u), d & 2048 && (i = null, s.alternate !== null && (i = s.alternate.memoizedState.cache), s = s.memoizedState.cache, s !== i && (s.refCount++, i != null && br(i)));
          break;
        case 12:
          if (d & 2048) {
            Ei(i, s, o, u), i = s.stateNode;
            try {
              var m = s.memoizedProps, y = m.id, w = m.onPostCommit;
              typeof w == "function" && w(y, s.alternate === null ? "mount" : "update", i.passiveEffectDuration, -0);
            } catch (A) {
              Ue(s, s.return, A);
            }
          } else Ei(i, s, o, u);
          break;
        case 31:
          Ei(i, s, o, u);
          break;
        case 13:
          Ei(i, s, o, u);
          break;
        case 23:
          break;
        case 22:
          m = s.stateNode, y = s.alternate, s.memoizedState !== null ? m._visibility & 2 ? Ei(i, s, o, u) : Br(i, s) : m._visibility & 2 ? Ei(i, s, o, u) : (m._visibility |= 2, ps(i, s, o, u, (s.subtreeFlags & 10256) !== 0 || false)), d & 2048 && ah(y, s);
          break;
        case 24:
          Ei(i, s, o, u), d & 2048 && oh(s.alternate, s);
          break;
        default:
          Ei(i, s, o, u);
      }
    }
    function ps(i, s, o, u, d) {
      for (d = d && ((s.subtreeFlags & 10256) !== 0 || false), s = s.child; s !== null; ) {
        var m = i, y = s, w = o, A = u, O = y.flags;
        switch (y.tag) {
          case 0:
          case 11:
          case 15:
            ps(m, y, w, A, d), Er(8, y);
            break;
          case 23:
            break;
          case 22:
            var U = y.stateNode;
            y.memoizedState !== null ? U._visibility & 2 ? ps(m, y, w, A, d) : Br(m, y) : (U._visibility |= 2, ps(m, y, w, A, d)), d && O & 2048 && ah(y.alternate, y);
            break;
          case 24:
            ps(m, y, w, A, d), d && O & 2048 && oh(y.alternate, y);
            break;
          default:
            ps(m, y, w, A, d);
        }
        s = s.sibling;
      }
    }
    function Br(i, s) {
      if (s.subtreeFlags & 10256) for (s = s.child; s !== null; ) {
        var o = i, u = s, d = u.flags;
        switch (u.tag) {
          case 22:
            Br(o, u), d & 2048 && ah(u.alternate, u);
            break;
          case 24:
            Br(o, u), d & 2048 && oh(u.alternate, u);
            break;
          default:
            Br(o, u);
        }
        s = s.sibling;
      }
    }
    var Rr = 8192;
    function bs(i, s, o) {
      if (i.subtreeFlags & Rr) for (i = i.child; i !== null; ) K0(i, s, o), i = i.sibling;
    }
    function K0(i, s, o) {
      switch (i.tag) {
        case 26:
          bs(i, s, o), i.flags & Rr && i.memoizedState !== null && b_(o, Di, i.memoizedState, i.memoizedProps);
          break;
        case 5:
          bs(i, s, o);
          break;
        case 3:
        case 4:
          var u = Di;
          Di = Xo(i.stateNode.containerInfo), bs(i, s, o), Di = u;
          break;
        case 22:
          i.memoizedState === null && (u = i.alternate, u !== null && u.memoizedState !== null ? (u = Rr, Rr = 16777216, bs(i, s, o), Rr = u) : bs(i, s, o));
          break;
        default:
          bs(i, s, o);
      }
    }
    function X0(i) {
      var s = i.alternate;
      if (s !== null && (i = s.child, i !== null)) {
        s.child = null;
        do
          s = i.sibling, i.sibling = null, i = s;
        while (i !== null);
      }
    }
    function zr(i) {
      var s = i.deletions;
      if ((i.flags & 16) !== 0) {
        if (s !== null) for (var o = 0; o < s.length; o++) {
          var u = s[o];
          pt = u, W0(u, i);
        }
        X0(i);
      }
      if (i.subtreeFlags & 10256) for (i = i.child; i !== null; ) Q0(i), i = i.sibling;
    }
    function Q0(i) {
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          zr(i), i.flags & 2048 && Un(9, i, i.return);
          break;
        case 3:
          zr(i);
          break;
        case 12:
          zr(i);
          break;
        case 22:
          var s = i.stateNode;
          i.memoizedState !== null && s._visibility & 2 && (i.return === null || i.return.tag !== 13) ? (s._visibility &= -3, Bo(i)) : zr(i);
          break;
        default:
          zr(i);
      }
    }
    function Bo(i) {
      var s = i.deletions;
      if ((i.flags & 16) !== 0) {
        if (s !== null) for (var o = 0; o < s.length; o++) {
          var u = s[o];
          pt = u, W0(u, i);
        }
        X0(i);
      }
      for (i = i.child; i !== null; ) {
        switch (s = i, s.tag) {
          case 0:
          case 11:
          case 15:
            Un(8, s, s.return), Bo(s);
            break;
          case 22:
            o = s.stateNode, o._visibility & 2 && (o._visibility &= -3, Bo(s));
            break;
          default:
            Bo(s);
        }
        i = i.sibling;
      }
    }
    function W0(i, s) {
      for (; pt !== null; ) {
        var o = pt;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Un(8, o, s);
            break;
          case 23:
          case 22:
            if (o.memoizedState !== null && o.memoizedState.cachePool !== null) {
              var u = o.memoizedState.cachePool.pool;
              u != null && u.refCount++;
            }
            break;
          case 24:
            br(o.memoizedState.cache);
        }
        if (u = o.child, u !== null) u.return = o, pt = u;
        else e: for (o = i; pt !== null; ) {
          u = pt;
          var d = u.sibling, m = u.return;
          if (H0(u), u === o) {
            pt = null;
            break e;
          }
          if (d !== null) {
            d.return = m, pt = d;
            break e;
          }
          pt = m;
        }
      }
    }
    var Bx = {
      getCacheForType: function(i) {
        var s = St(at), o = s.data.get(i);
        return o === void 0 && (o = i(), s.data.set(i, o)), o;
      },
      cacheSignal: function() {
        return St(at).controller.signal;
      }
    }, Rx = typeof WeakMap == "function" ? WeakMap : Map, Le = 0, Ge = null, _e = null, Ce = 0, He = 0, li = null, Vn = false, ys = false, ch = false, pn = 0, tt = 0, qn = 0, Dl = 0, uh = 0, si = 0, vs = 0, Nr = null, Xt = null, fh = false, Ro = 0, Z0 = 0, zo = 1 / 0, No = null, jn = null, ht = 0, Yn = null, Ss = null, bn = 0, hh = 0, dh = null, J0 = null, Lr = 0, mh = null;
    function ri() {
      return (Le & 2) !== 0 && Ce !== 0 ? Ce & -Ce : R.T !== null ? Sh() : fg();
    }
    function F0() {
      if (si === 0) if ((Ce & 536870912) === 0 || Me) {
        var i = Ya;
        Ya <<= 1, (Ya & 3932160) === 0 && (Ya = 262144), si = i;
      } else si = 536870912;
      return i = ii.current, i !== null && (i.flags |= 32), si;
    }
    function Qt(i, s, o) {
      (i === Ge && (He === 2 || He === 9) || i.cancelPendingCommit !== null) && (ws(i, 0), Gn(i, Ce, si, false)), nr(i, o), ((Le & 2) === 0 || i !== Ge) && (i === Ge && ((Le & 2) === 0 && (Dl |= o), tt === 4 && Gn(i, Ce, si, false)), Ui(i));
    }
    function P0(i, s, o) {
      if ((Le & 6) !== 0) throw Error(n(327));
      var u = !o && (s & 127) === 0 && (s & i.expiredLanes) === 0 || ir(i, s), d = u ? Lx(i, s) : ph(i, s, true), m = u;
      do {
        if (d === 0) {
          ys && !u && Gn(i, s, 0, false);
          break;
        } else {
          if (o = i.current.alternate, m && !zx(o)) {
            d = ph(i, s, false), m = false;
            continue;
          }
          if (d === 2) {
            if (m = s, i.errorRecoveryDisabledLanes & m) var y = 0;
            else y = i.pendingLanes & -536870913, y = y !== 0 ? y : y & 536870912 ? 536870912 : 0;
            if (y !== 0) {
              s = y;
              e: {
                var w = i;
                d = Nr;
                var A = w.current.memoizedState.isDehydrated;
                if (A && (ws(w, y).flags |= 256), y = ph(w, y, false), y !== 2) {
                  if (ch && !A) {
                    w.errorRecoveryDisabledLanes |= m, Dl |= m, d = 4;
                    break e;
                  }
                  m = Xt, Xt = d, m !== null && (Xt === null ? Xt = m : Xt.push.apply(Xt, m));
                }
                d = y;
              }
              if (m = false, d !== 2) continue;
            }
          }
          if (d === 1) {
            ws(i, 0), Gn(i, s, 0, true);
            break;
          }
          e: {
            switch (u = i, m = d, m) {
              case 0:
              case 1:
                throw Error(n(345));
              case 4:
                if ((s & 4194048) !== s) break;
              case 6:
                Gn(u, s, si, !Vn);
                break e;
              case 2:
                Xt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(n(329));
            }
            if ((s & 62914560) === s && (d = Ro + 300 - Pt(), 10 < d)) {
              if (Gn(u, s, si, !Vn), Ka(u, 0, true) !== 0) break e;
              bn = s, u.timeoutHandle = Tb(I0.bind(null, u, o, Xt, No, fh, s, si, Dl, vs, Vn, m, "Throttled", -0, 0), d);
              break e;
            }
            I0(u, o, Xt, No, fh, s, si, Dl, vs, Vn, m, null, -0, 0);
          }
        }
        break;
      } while (true);
      Ui(i);
    }
    function I0(i, s, o, u, d, m, y, w, A, O, U, K, B, z) {
      if (i.timeoutHandle = -1, K = s.subtreeFlags, K & 8192 || (K & 16785408) === 16785408) {
        K = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: true,
          waitingForViewTransition: false,
          unsuspend: tn
        }, K0(s, m, K);
        var ne = (m & 62914560) === m ? Ro - Pt() : (m & 4194048) === m ? Z0 - Pt() : 0;
        if (ne = y_(K, ne), ne !== null) {
          bn = m, i.cancelPendingCommit = ne(rb.bind(null, i, s, m, o, u, d, y, w, A, U, K, null, B, z)), Gn(i, m, y, !O);
          return;
        }
      }
      rb(i, s, m, o, u, d, y, w, A);
    }
    function zx(i) {
      for (var s = i; ; ) {
        var o = s.tag;
        if ((o === 0 || o === 11 || o === 15) && s.flags & 16384 && (o = s.updateQueue, o !== null && (o = o.stores, o !== null))) for (var u = 0; u < o.length; u++) {
          var d = o[u], m = d.getSnapshot;
          d = d.value;
          try {
            if (!ei(m(), d)) return false;
          } catch {
            return false;
          }
        }
        if (o = s.child, s.subtreeFlags & 16384 && o !== null) o.return = s, s = o;
        else {
          if (s === i) break;
          for (; s.sibling === null; ) {
            if (s.return === null || s.return === i) return true;
            s = s.return;
          }
          s.sibling.return = s.return, s = s.sibling;
        }
      }
      return true;
    }
    function Gn(i, s, o, u) {
      s &= ~uh, s &= ~Dl, i.suspendedLanes |= s, i.pingedLanes &= ~s, u && (i.warmLanes |= s), u = i.expirationTimes;
      for (var d = s; 0 < d; ) {
        var m = 31 - $t(d), y = 1 << m;
        u[m] = -1, d &= ~y;
      }
      o !== 0 && og(i, o, s);
    }
    function Lo() {
      return (Le & 6) === 0 ? (Hr(0), false) : true;
    }
    function gh() {
      if (_e !== null) {
        if (He === 0) var i = _e.return;
        else i = _e, rn = Sl = null, Of(i), fs = null, vr = 0, i = _e;
        for (; i !== null; ) D0(i.alternate, i), i = i.return;
        _e = null;
      }
    }
    function ws(i, s) {
      var o = i.timeoutHandle;
      o !== -1 && (i.timeoutHandle = -1, e_(o)), o = i.cancelPendingCommit, o !== null && (i.cancelPendingCommit = null, o()), bn = 0, gh(), Ge = i, _e = o = ln(i.current, null), Ce = s, He = 0, li = null, Vn = false, ys = ir(i, s), ch = false, vs = si = uh = Dl = qn = tt = 0, Xt = Nr = null, fh = false, (s & 8) !== 0 && (s |= s & 32);
      var u = i.entangledLanes;
      if (u !== 0) for (i = i.entanglements, u &= s; 0 < u; ) {
        var d = 31 - $t(u), m = 1 << d;
        s |= i[d], u &= ~m;
      }
      return pn = s, io(), o;
    }
    function $0(i, s) {
      Se = null, R.H = Mr, s === us || s === uo ? (s = gp(), He = 3) : s === vf ? (s = gp(), He = 4) : He = s === Wf ? 8 : s !== null && typeof s == "object" && typeof s.then == "function" ? 6 : 1, li = s, _e === null && (tt = 1, Co(i, di(s, i.current)));
    }
    function eb() {
      var i = ii.current;
      return i === null ? true : (Ce & 4194048) === Ce ? bi === null : (Ce & 62914560) === Ce || (Ce & 536870912) !== 0 ? i === bi : false;
    }
    function tb() {
      var i = R.H;
      return R.H = Mr, i === null ? Mr : i;
    }
    function ib() {
      var i = R.A;
      return R.A = Bx, i;
    }
    function Ho() {
      tt = 4, Vn || (Ce & 4194048) !== Ce && ii.current !== null || (ys = true), (qn & 134217727) === 0 && (Dl & 134217727) === 0 || Ge === null || Gn(Ge, Ce, si, false);
    }
    function ph(i, s, o) {
      var u = Le;
      Le |= 2;
      var d = tb(), m = ib();
      (Ge !== i || Ce !== s) && (No = null, ws(i, s)), s = false;
      var y = tt;
      e: do
        try {
          if (He !== 0 && _e !== null) {
            var w = _e, A = li;
            switch (He) {
              case 8:
                gh(), y = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                ii.current === null && (s = true);
                var O = He;
                if (He = 0, li = null, xs(i, w, A, O), o && ys) {
                  y = 0;
                  break e;
                }
                break;
              default:
                O = He, He = 0, li = null, xs(i, w, A, O);
            }
          }
          Nx(), y = tt;
          break;
        } catch (U) {
          $0(i, U);
        }
      while (true);
      return s && i.shellSuspendCounter++, rn = Sl = null, Le = u, R.H = d, R.A = m, _e === null && (Ge = null, Ce = 0, io()), y;
    }
    function Nx() {
      for (; _e !== null; ) nb(_e);
    }
    function Lx(i, s) {
      var o = Le;
      Le |= 2;
      var u = tb(), d = ib();
      Ge !== i || Ce !== s ? (No = null, zo = Pt() + 500, ws(i, s)) : ys = ir(i, s);
      e: do
        try {
          if (He !== 0 && _e !== null) {
            s = _e;
            var m = li;
            t: switch (He) {
              case 1:
                He = 0, li = null, xs(i, s, m, 1);
                break;
              case 2:
              case 9:
                if (dp(m)) {
                  He = 0, li = null, lb(s);
                  break;
                }
                s = function() {
                  He !== 2 && He !== 9 || Ge !== i || (He = 7), Ui(i);
                }, m.then(s, s);
                break e;
              case 3:
                He = 7;
                break e;
              case 4:
                He = 5;
                break e;
              case 7:
                dp(m) ? (He = 0, li = null, lb(s)) : (He = 0, li = null, xs(i, s, m, 7));
                break;
              case 5:
                var y = null;
                switch (_e.tag) {
                  case 26:
                    y = _e.memoizedState;
                  case 5:
                  case 27:
                    var w = _e;
                    if (y ? Gb(y) : w.stateNode.complete) {
                      He = 0, li = null;
                      var A = w.sibling;
                      if (A !== null) _e = A;
                      else {
                        var O = w.return;
                        O !== null ? (_e = O, Uo(O)) : _e = null;
                      }
                      break t;
                    }
                }
                He = 0, li = null, xs(i, s, m, 5);
                break;
              case 6:
                He = 0, li = null, xs(i, s, m, 6);
                break;
              case 8:
                gh(), tt = 6;
                break e;
              default:
                throw Error(n(462));
            }
          }
          Hx();
          break;
        } catch (U) {
          $0(i, U);
        }
      while (true);
      return rn = Sl = null, R.H = u, R.A = d, Le = o, _e !== null ? 0 : (Ge = null, Ce = 0, io(), tt);
    }
    function Hx() {
      for (; _e !== null && !rw(); ) nb(_e);
    }
    function nb(i) {
      var s = M0(i.alternate, i, pn);
      i.memoizedProps = i.pendingProps, s === null ? Uo(i) : _e = s;
    }
    function lb(i) {
      var s = i, o = s.alternate;
      switch (s.tag) {
        case 15:
        case 0:
          s = w0(o, s, s.pendingProps, s.type, void 0, Ce);
          break;
        case 11:
          s = w0(o, s, s.pendingProps, s.type.render, s.ref, Ce);
          break;
        case 5:
          Of(s);
        default:
          D0(o, s), s = _e = ip(s, pn), s = M0(o, s, pn);
      }
      i.memoizedProps = i.pendingProps, s === null ? Uo(i) : _e = s;
    }
    function xs(i, s, o, u) {
      rn = Sl = null, Of(s), fs = null, vr = 0;
      var d = s.return;
      try {
        if (Cx(i, d, s, o, Ce)) {
          tt = 1, Co(i, di(o, i.current)), _e = null;
          return;
        }
      } catch (m) {
        if (d !== null) throw _e = d, m;
        tt = 1, Co(i, di(o, i.current)), _e = null;
        return;
      }
      s.flags & 32768 ? (Me || u === 1 ? i = true : ys || (Ce & 536870912) !== 0 ? i = false : (Vn = i = true, (u === 2 || u === 9 || u === 3 || u === 6) && (u = ii.current, u !== null && u.tag === 13 && (u.flags |= 16384))), sb(s, i)) : Uo(s);
    }
    function Uo(i) {
      var s = i;
      do {
        if ((s.flags & 32768) !== 0) {
          sb(s, Vn);
          return;
        }
        i = s.return;
        var o = Tx(s.alternate, s, pn);
        if (o !== null) {
          _e = o;
          return;
        }
        if (s = s.sibling, s !== null) {
          _e = s;
          return;
        }
        _e = s = i;
      } while (s !== null);
      tt === 0 && (tt = 5);
    }
    function sb(i, s) {
      do {
        var o = Dx(i.alternate, i);
        if (o !== null) {
          o.flags &= 32767, _e = o;
          return;
        }
        if (o = i.return, o !== null && (o.flags |= 32768, o.subtreeFlags = 0, o.deletions = null), !s && (i = i.sibling, i !== null)) {
          _e = i;
          return;
        }
        _e = i = o;
      } while (i !== null);
      tt = 6, _e = null;
    }
    function rb(i, s, o, u, d, m, y, w, A) {
      i.cancelPendingCommit = null;
      do
        Vo();
      while (ht !== 0);
      if ((Le & 6) !== 0) throw Error(n(327));
      if (s !== null) {
        if (s === i.current) throw Error(n(177));
        if (m = s.lanes | s.childLanes, m |= lf, pw(i, o, m, y, w, A), i === Ge && (_e = Ge = null, Ce = 0), Ss = s, Yn = i, bn = o, hh = m, dh = d, J0 = u, (s.subtreeFlags & 10256) !== 0 || (s.flags & 10256) !== 0 ? (i.callbackNode = null, i.callbackPriority = 0, jx(qa, function() {
          return fb(), null;
        })) : (i.callbackNode = null, i.callbackPriority = 0), u = (s.flags & 13878) !== 0, (s.subtreeFlags & 13878) !== 0 || u) {
          u = R.T, R.T = null, d = W.p, W.p = 2, y = Le, Le |= 4;
          try {
            Ex(i, s, o);
          } finally {
            Le = y, W.p = d, R.T = u;
          }
        }
        ht = 1, ab(), ob(), cb();
      }
    }
    function ab() {
      if (ht === 1) {
        ht = 0;
        var i = Yn, s = Ss, o = (s.flags & 13878) !== 0;
        if ((s.subtreeFlags & 13878) !== 0 || o) {
          o = R.T, R.T = null;
          var u = W.p;
          W.p = 2;
          var d = Le;
          Le |= 4;
          try {
            j0(s, i);
            var m = Th, y = Wg(i.containerInfo), w = m.focusedElem, A = m.selectionRange;
            if (y !== w && w && w.ownerDocument && Qg(w.ownerDocument.documentElement, w)) {
              if (A !== null && Iu(w)) {
                var O = A.start, U = A.end;
                if (U === void 0 && (U = O), "selectionStart" in w) w.selectionStart = O, w.selectionEnd = Math.min(U, w.value.length);
                else {
                  var K = w.ownerDocument || document, B = K && K.defaultView || window;
                  if (B.getSelection) {
                    var z = B.getSelection(), ne = w.textContent.length, ue = Math.min(A.start, ne), je = A.end === void 0 ? ue : Math.min(A.end, ne);
                    !z.extend && ue > je && (y = je, je = ue, ue = y);
                    var D = Xg(w, ue), M = Xg(w, je);
                    if (D && M && (z.rangeCount !== 1 || z.anchorNode !== D.node || z.anchorOffset !== D.offset || z.focusNode !== M.node || z.focusOffset !== M.offset)) {
                      var E = K.createRange();
                      E.setStart(D.node, D.offset), z.removeAllRanges(), ue > je ? (z.addRange(E), z.extend(M.node, M.offset)) : (E.setEnd(M.node, M.offset), z.addRange(E));
                    }
                  }
                }
              }
              for (K = [], z = w; z = z.parentNode; ) z.nodeType === 1 && K.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
              for (typeof w.focus == "function" && w.focus(), w = 0; w < K.length; w++) {
                var Y = K[w];
                Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
              }
            }
            Po = !!Mh, Th = Mh = null;
          } finally {
            Le = d, W.p = u, R.T = o;
          }
        }
        i.current = s, ht = 2;
      }
    }
    function ob() {
      if (ht === 2) {
        ht = 0;
        var i = Yn, s = Ss, o = (s.flags & 8772) !== 0;
        if ((s.subtreeFlags & 8772) !== 0 || o) {
          o = R.T, R.T = null;
          var u = W.p;
          W.p = 2;
          var d = Le;
          Le |= 4;
          try {
            L0(i, s.alternate, s);
          } finally {
            Le = d, W.p = u, R.T = o;
          }
        }
        ht = 3;
      }
    }
    function cb() {
      if (ht === 4 || ht === 3) {
        ht = 0, aw();
        var i = Yn, s = Ss, o = bn, u = J0;
        (s.subtreeFlags & 10256) !== 0 || (s.flags & 10256) !== 0 ? ht = 5 : (ht = 0, Ss = Yn = null, ub(i, i.pendingLanes));
        var d = i.pendingLanes;
        if (d === 0 && (jn = null), Ru(o), s = s.stateNode, It && typeof It.onCommitFiberRoot == "function") try {
          It.onCommitFiberRoot(tr, s, void 0, (s.current.flags & 128) === 128);
        } catch {
        }
        if (u !== null) {
          s = R.T, d = W.p, W.p = 2, R.T = null;
          try {
            for (var m = i.onRecoverableError, y = 0; y < u.length; y++) {
              var w = u[y];
              m(w.value, {
                componentStack: w.stack
              });
            }
          } finally {
            R.T = s, W.p = d;
          }
        }
        (bn & 3) !== 0 && Vo(), Ui(i), d = i.pendingLanes, (o & 261930) !== 0 && (d & 42) !== 0 ? i === mh ? Lr++ : (Lr = 0, mh = i) : Lr = 0, Hr(0);
      }
    }
    function ub(i, s) {
      (i.pooledCacheLanes &= s) === 0 && (s = i.pooledCache, s != null && (i.pooledCache = null, br(s)));
    }
    function Vo() {
      return ab(), ob(), cb(), fb();
    }
    function fb() {
      if (ht !== 5) return false;
      var i = Yn, s = hh;
      hh = 0;
      var o = Ru(bn), u = R.T, d = W.p;
      try {
        W.p = 32 > o ? 32 : o, R.T = null, o = dh, dh = null;
        var m = Yn, y = bn;
        if (ht = 0, Ss = Yn = null, bn = 0, (Le & 6) !== 0) throw Error(n(331));
        var w = Le;
        if (Le |= 4, Q0(m.current), G0(m, m.current, y, o), Le = w, Hr(0, false), It && typeof It.onPostCommitFiberRoot == "function") try {
          It.onPostCommitFiberRoot(tr, m);
        } catch {
        }
        return true;
      } finally {
        W.p = d, R.T = u, ub(i, s);
      }
    }
    function hb(i, s, o) {
      s = di(o, s), s = Qf(i.stateNode, s, 2), i = Nn(i, s, 2), i !== null && (nr(i, 2), Ui(i));
    }
    function Ue(i, s, o) {
      if (i.tag === 3) hb(i, i, o);
      else for (; s !== null; ) {
        if (s.tag === 3) {
          hb(s, i, o);
          break;
        } else if (s.tag === 1) {
          var u = s.stateNode;
          if (typeof s.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (jn === null || !jn.has(u))) {
            i = di(o, i), o = d0(2), u = Nn(s, o, 2), u !== null && (m0(o, u, s, i), nr(u, 2), Ui(u));
            break;
          }
        }
        s = s.return;
      }
    }
    function bh(i, s, o) {
      var u = i.pingCache;
      if (u === null) {
        u = i.pingCache = new Rx();
        var d = /* @__PURE__ */ new Set();
        u.set(s, d);
      } else d = u.get(s), d === void 0 && (d = /* @__PURE__ */ new Set(), u.set(s, d));
      d.has(o) || (ch = true, d.add(o), i = Ux.bind(null, i, s, o), s.then(i, i));
    }
    function Ux(i, s, o) {
      var u = i.pingCache;
      u !== null && u.delete(s), i.pingedLanes |= i.suspendedLanes & o, i.warmLanes &= ~o, Ge === i && (Ce & o) === o && (tt === 4 || tt === 3 && (Ce & 62914560) === Ce && 300 > Pt() - Ro ? (Le & 2) === 0 && ws(i, 0) : uh |= o, vs === Ce && (vs = 0)), Ui(i);
    }
    function db(i, s) {
      s === 0 && (s = ag()), i = bl(i, s), i !== null && (nr(i, s), Ui(i));
    }
    function Vx(i) {
      var s = i.memoizedState, o = 0;
      s !== null && (o = s.retryLane), db(i, o);
    }
    function qx(i, s) {
      var o = 0;
      switch (i.tag) {
        case 31:
        case 13:
          var u = i.stateNode, d = i.memoizedState;
          d !== null && (o = d.retryLane);
          break;
        case 19:
          u = i.stateNode;
          break;
        case 22:
          u = i.stateNode._retryCache;
          break;
        default:
          throw Error(n(314));
      }
      u !== null && u.delete(s), db(i, o);
    }
    function jx(i, s) {
      return Du(i, s);
    }
    var qo = null, _s = null, yh = false, jo = false, vh = false, Kn = 0;
    function Ui(i) {
      i !== _s && i.next === null && (_s === null ? qo = _s = i : _s = _s.next = i), jo = true, yh || (yh = true, Gx());
    }
    function Hr(i, s) {
      if (!vh && jo) {
        vh = true;
        do
          for (var o = false, u = qo; u !== null; ) {
            if (i !== 0) {
              var d = u.pendingLanes;
              if (d === 0) var m = 0;
              else {
                var y = u.suspendedLanes, w = u.pingedLanes;
                m = (1 << 31 - $t(42 | i) + 1) - 1, m &= d & ~(y & ~w), m = m & 201326741 ? m & 201326741 | 1 : m ? m | 2 : 0;
              }
              m !== 0 && (o = true, bb(u, m));
            } else m = Ce, m = Ka(u, u === Ge ? m : 0, u.cancelPendingCommit !== null || u.timeoutHandle !== -1), (m & 3) === 0 || ir(u, m) || (o = true, bb(u, m));
            u = u.next;
          }
        while (o);
        vh = false;
      }
    }
    function Yx() {
      mb();
    }
    function mb() {
      jo = yh = false;
      var i = 0;
      Kn !== 0 && $x() && (i = Kn);
      for (var s = Pt(), o = null, u = qo; u !== null; ) {
        var d = u.next, m = gb(u, s);
        m === 0 ? (u.next = null, o === null ? qo = d : o.next = d, d === null && (_s = o)) : (o = u, (i !== 0 || (m & 3) !== 0) && (jo = true)), u = d;
      }
      ht !== 0 && ht !== 5 || Hr(i), Kn !== 0 && (Kn = 0);
    }
    function gb(i, s) {
      for (var o = i.suspendedLanes, u = i.pingedLanes, d = i.expirationTimes, m = i.pendingLanes & -62914561; 0 < m; ) {
        var y = 31 - $t(m), w = 1 << y, A = d[y];
        A === -1 ? ((w & o) === 0 || (w & u) !== 0) && (d[y] = gw(w, s)) : A <= s && (i.expiredLanes |= w), m &= ~w;
      }
      if (s = Ge, o = Ce, o = Ka(i, i === s ? o : 0, i.cancelPendingCommit !== null || i.timeoutHandle !== -1), u = i.callbackNode, o === 0 || i === s && (He === 2 || He === 9) || i.cancelPendingCommit !== null) return u !== null && u !== null && Eu(u), i.callbackNode = null, i.callbackPriority = 0;
      if ((o & 3) === 0 || ir(i, o)) {
        if (s = o & -o, s === i.callbackPriority) return s;
        switch (u !== null && Eu(u), Ru(o)) {
          case 2:
          case 8:
            o = sg;
            break;
          case 32:
            o = qa;
            break;
          case 268435456:
            o = rg;
            break;
          default:
            o = qa;
        }
        return u = pb.bind(null, i), o = Du(o, u), i.callbackPriority = s, i.callbackNode = o, s;
      }
      return u !== null && u !== null && Eu(u), i.callbackPriority = 2, i.callbackNode = null, 2;
    }
    function pb(i, s) {
      if (ht !== 0 && ht !== 5) return i.callbackNode = null, i.callbackPriority = 0, null;
      var o = i.callbackNode;
      if (Vo() && i.callbackNode !== o) return null;
      var u = Ce;
      return u = Ka(i, i === Ge ? u : 0, i.cancelPendingCommit !== null || i.timeoutHandle !== -1), u === 0 ? null : (P0(i, u, s), gb(i, Pt()), i.callbackNode != null && i.callbackNode === o ? pb.bind(null, i) : null);
    }
    function bb(i, s) {
      if (Vo()) return null;
      P0(i, s, true);
    }
    function Gx() {
      t_(function() {
        (Le & 6) !== 0 ? Du(lg, Yx) : mb();
      });
    }
    function Sh() {
      if (Kn === 0) {
        var i = os;
        i === 0 && (i = ja, ja <<= 1, (ja & 261888) === 0 && (ja = 256)), Kn = i;
      }
      return Kn;
    }
    function yb(i) {
      return i == null || typeof i == "symbol" || typeof i == "boolean" ? null : typeof i == "function" ? i : Za("" + i);
    }
    function vb(i, s) {
      var o = s.ownerDocument.createElement("input");
      return o.name = s.name, o.value = s.value, i.id && o.setAttribute("form", i.id), s.parentNode.insertBefore(o, s), i = new FormData(i), o.parentNode.removeChild(o), i;
    }
    function Kx(i, s, o, u, d) {
      if (s === "submit" && o && o.stateNode === d) {
        var m = yb((d[qt] || null).action), y = u.submitter;
        y && (s = (s = y[qt] || null) ? yb(s.formAction) : y.getAttribute("formAction"), s !== null && (m = s, y = null));
        var w = new Ia("action", "action", null, u, d);
        i.push({
          event: w,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (u.defaultPrevented) {
                  if (Kn !== 0) {
                    var A = y ? vb(d, y) : new FormData(d);
                    qf(o, {
                      pending: true,
                      data: A,
                      method: d.method,
                      action: m
                    }, null, A);
                  }
                } else typeof m == "function" && (w.preventDefault(), A = y ? vb(d, y) : new FormData(d), qf(o, {
                  pending: true,
                  data: A,
                  method: d.method,
                  action: m
                }, m, A));
              },
              currentTarget: d
            }
          ]
        });
      }
    }
    for (var wh = 0; wh < nf.length; wh++) {
      var xh = nf[wh], Xx = xh.toLowerCase(), Qx = xh[0].toUpperCase() + xh.slice(1);
      Ti(Xx, "on" + Qx);
    }
    Ti(Fg, "onAnimationEnd"), Ti(Pg, "onAnimationIteration"), Ti(Ig, "onAnimationStart"), Ti("dblclick", "onDoubleClick"), Ti("focusin", "onFocus"), Ti("focusout", "onBlur"), Ti(ox, "onTransitionRun"), Ti(cx, "onTransitionStart"), Ti(ux, "onTransitionCancel"), Ti($g, "onTransitionEnd"), Zl("onMouseEnter", [
      "mouseout",
      "mouseover"
    ]), Zl("onMouseLeave", [
      "mouseout",
      "mouseover"
    ]), Zl("onPointerEnter", [
      "pointerout",
      "pointerover"
    ]), Zl("onPointerLeave", [
      "pointerout",
      "pointerover"
    ]), dl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), dl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), dl("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]), dl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), dl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), dl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Ur = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Wx = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ur));
    function Sb(i, s) {
      s = (s & 4) !== 0;
      for (var o = 0; o < i.length; o++) {
        var u = i[o], d = u.event;
        u = u.listeners;
        e: {
          var m = void 0;
          if (s) for (var y = u.length - 1; 0 <= y; y--) {
            var w = u[y], A = w.instance, O = w.currentTarget;
            if (w = w.listener, A !== m && d.isPropagationStopped()) break e;
            m = w, d.currentTarget = O;
            try {
              m(d);
            } catch (U) {
              to(U);
            }
            d.currentTarget = null, m = A;
          }
          else for (y = 0; y < u.length; y++) {
            if (w = u[y], A = w.instance, O = w.currentTarget, w = w.listener, A !== m && d.isPropagationStopped()) break e;
            m = w, d.currentTarget = O;
            try {
              m(d);
            } catch (U) {
              to(U);
            }
            d.currentTarget = null, m = A;
          }
        }
      }
    }
    function Ae(i, s) {
      var o = s[zu];
      o === void 0 && (o = s[zu] = /* @__PURE__ */ new Set());
      var u = i + "__bubble";
      o.has(u) || (wb(s, i, 2, false), o.add(u));
    }
    function _h(i, s, o) {
      var u = 0;
      s && (u |= 4), wb(o, i, u, s);
    }
    var Yo = "_reactListening" + Math.random().toString(36).slice(2);
    function Ah(i) {
      if (!i[Yo]) {
        i[Yo] = true, mg.forEach(function(o) {
          o !== "selectionchange" && (Wx.has(o) || _h(o, false, i), _h(o, true, i));
        });
        var s = i.nodeType === 9 ? i : i.ownerDocument;
        s === null || s[Yo] || (s[Yo] = true, _h("selectionchange", false, s));
      }
    }
    function wb(i, s, o, u) {
      switch (Fb(s)) {
        case 2:
          var d = w_;
          break;
        case 8:
          d = x_;
          break;
        default:
          d = Vh;
      }
      o = d.bind(null, s, o, i), d = void 0, !Gu || s !== "touchstart" && s !== "touchmove" && s !== "wheel" || (d = true), u ? d !== void 0 ? i.addEventListener(s, o, {
        capture: true,
        passive: d
      }) : i.addEventListener(s, o, true) : d !== void 0 ? i.addEventListener(s, o, {
        passive: d
      }) : i.addEventListener(s, o, false);
    }
    function Ch(i, s, o, u, d) {
      var m = u;
      if ((s & 1) === 0 && (s & 2) === 0 && u !== null) e: for (; ; ) {
        if (u === null) return;
        var y = u.tag;
        if (y === 3 || y === 4) {
          var w = u.stateNode.containerInfo;
          if (w === d) break;
          if (y === 4) for (y = u.return; y !== null; ) {
            var A = y.tag;
            if ((A === 3 || A === 4) && y.stateNode.containerInfo === d) return;
            y = y.return;
          }
          for (; w !== null; ) {
            if (y = Xl(w), y === null) return;
            if (A = y.tag, A === 5 || A === 6 || A === 26 || A === 27) {
              u = m = y;
              continue e;
            }
            w = w.parentNode;
          }
        }
        u = u.return;
      }
      kg(function() {
        var O = m, U = ju(o), K = [];
        e: {
          var B = ep.get(i);
          if (B !== void 0) {
            var z = Ia, ne = i;
            switch (i) {
              case "keypress":
                if (Fa(o) === 0) break e;
              case "keydown":
              case "keyup":
                z = qw;
                break;
              case "focusin":
                ne = "focus", z = Wu;
                break;
              case "focusout":
                ne = "blur", z = Wu;
                break;
              case "beforeblur":
              case "afterblur":
                z = Wu;
                break;
              case "click":
                if (o.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                z = Dg;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                z = Tw;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                z = Gw;
                break;
              case Fg:
              case Pg:
              case Ig:
                z = Ow;
                break;
              case $g:
                z = Xw;
                break;
              case "scroll":
              case "scrollend":
                z = kw;
                break;
              case "wheel":
                z = Ww;
                break;
              case "copy":
              case "cut":
              case "paste":
                z = Rw;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                z = Og;
                break;
              case "toggle":
              case "beforetoggle":
                z = Jw;
            }
            var ue = (s & 4) !== 0, je = !ue && (i === "scroll" || i === "scrollend"), D = ue ? B !== null ? B + "Capture" : null : B;
            ue = [];
            for (var M = O, E; M !== null; ) {
              var Y = M;
              if (E = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || E === null || D === null || (Y = rr(M, D), Y != null && ue.push(Vr(M, Y, E))), je) break;
              M = M.return;
            }
            0 < ue.length && (B = new z(B, ne, null, o, U), K.push({
              event: B,
              listeners: ue
            }));
          }
        }
        if ((s & 7) === 0) {
          e: {
            if (B = i === "mouseover" || i === "pointerover", z = i === "mouseout" || i === "pointerout", B && o !== qu && (ne = o.relatedTarget || o.fromElement) && (Xl(ne) || ne[Kl])) break e;
            if ((z || B) && (B = U.window === U ? U : (B = U.ownerDocument) ? B.defaultView || B.parentWindow : window, z ? (ne = o.relatedTarget || o.toElement, z = O, ne = ne ? Xl(ne) : null, ne !== null && (je = a(ne), ue = ne.tag, ne !== je || ue !== 5 && ue !== 27 && ue !== 6) && (ne = null)) : (z = null, ne = O), z !== ne)) {
              if (ue = Dg, Y = "onMouseLeave", D = "onMouseEnter", M = "mouse", (i === "pointerout" || i === "pointerover") && (ue = Og, Y = "onPointerLeave", D = "onPointerEnter", M = "pointer"), je = z == null ? B : sr(z), E = ne == null ? B : sr(ne), B = new ue(Y, M + "leave", z, o, U), B.target = je, B.relatedTarget = E, Y = null, Xl(U) === O && (ue = new ue(D, M + "enter", ne, o, U), ue.target = E, ue.relatedTarget = je, Y = ue), je = Y, z && ne) t: {
                for (ue = Zx, D = z, M = ne, E = 0, Y = D; Y; Y = ue(Y)) E++;
                Y = 0;
                for (var oe = M; oe; oe = ue(oe)) Y++;
                for (; 0 < E - Y; ) D = ue(D), E--;
                for (; 0 < Y - E; ) M = ue(M), Y--;
                for (; E--; ) {
                  if (D === M || M !== null && D === M.alternate) {
                    ue = D;
                    break t;
                  }
                  D = ue(D), M = ue(M);
                }
                ue = null;
              }
              else ue = null;
              z !== null && xb(K, B, z, ue, false), ne !== null && je !== null && xb(K, je, ne, ue, true);
            }
          }
          e: {
            if (B = O ? sr(O) : window, z = B.nodeName && B.nodeName.toLowerCase(), z === "select" || z === "input" && B.type === "file") var ze = Vg;
            else if (Hg(B)) if (qg) ze = sx;
            else {
              ze = nx;
              var se = ix;
            }
            else z = B.nodeName, !z || z.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? O && Vu(O.elementType) && (ze = Vg) : ze = lx;
            if (ze && (ze = ze(i, O))) {
              Ug(K, ze, o, U);
              break e;
            }
            se && se(i, B, O), i === "focusout" && O && B.type === "number" && O.memoizedProps.value != null && Uu(B, "number", B.value);
          }
          switch (se = O ? sr(O) : window, i) {
            case "focusin":
              (Hg(se) || se.contentEditable === "true") && (es = se, $u = O, mr = null);
              break;
            case "focusout":
              mr = $u = es = null;
              break;
            case "mousedown":
              ef = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ef = false, Zg(K, o, U);
              break;
            case "selectionchange":
              if (ax) break;
            case "keydown":
            case "keyup":
              Zg(K, o, U);
          }
          var xe;
          if (Ju) e: {
            switch (i) {
              case "compositionstart":
                var ke = "onCompositionStart";
                break e;
              case "compositionend":
                ke = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ke = "onCompositionUpdate";
                break e;
            }
            ke = void 0;
          }
          else $l ? Ng(i, o) && (ke = "onCompositionEnd") : i === "keydown" && o.keyCode === 229 && (ke = "onCompositionStart");
          ke && (Bg && o.locale !== "ko" && ($l || ke !== "onCompositionStart" ? ke === "onCompositionEnd" && $l && (xe = Mg()) : (Tn = U, Ku = "value" in Tn ? Tn.value : Tn.textContent, $l = true)), se = Go(O, ke), 0 < se.length && (ke = new Eg(ke, i, null, o, U), K.push({
            event: ke,
            listeners: se
          }), xe ? ke.data = xe : (xe = Lg(o), xe !== null && (ke.data = xe)))), (xe = Pw ? Iw(i, o) : $w(i, o)) && (ke = Go(O, "onBeforeInput"), 0 < ke.length && (se = new Eg("onBeforeInput", "beforeinput", null, o, U), K.push({
            event: se,
            listeners: ke
          }), se.data = xe)), Kx(K, i, O, o, U);
        }
        Sb(K, s);
      });
    }
    function Vr(i, s, o) {
      return {
        instance: i,
        listener: s,
        currentTarget: o
      };
    }
    function Go(i, s) {
      for (var o = s + "Capture", u = []; i !== null; ) {
        var d = i, m = d.stateNode;
        if (d = d.tag, d !== 5 && d !== 26 && d !== 27 || m === null || (d = rr(i, o), d != null && u.unshift(Vr(i, d, m)), d = rr(i, s), d != null && u.push(Vr(i, d, m))), i.tag === 3) return u;
        i = i.return;
      }
      return [];
    }
    function Zx(i) {
      if (i === null) return null;
      do
        i = i.return;
      while (i && i.tag !== 5 && i.tag !== 27);
      return i || null;
    }
    function xb(i, s, o, u, d) {
      for (var m = s._reactName, y = []; o !== null && o !== u; ) {
        var w = o, A = w.alternate, O = w.stateNode;
        if (w = w.tag, A !== null && A === u) break;
        w !== 5 && w !== 26 && w !== 27 || O === null || (A = O, d ? (O = rr(o, m), O != null && y.unshift(Vr(o, O, A))) : d || (O = rr(o, m), O != null && y.push(Vr(o, O, A)))), o = o.return;
      }
      y.length !== 0 && i.push({
        event: s,
        listeners: y
      });
    }
    var Jx = /\r\n?/g, Fx = /\u0000|\uFFFD/g;
    function _b(i) {
      return (typeof i == "string" ? i : "" + i).replace(Jx, `
`).replace(Fx, "");
    }
    function Ab(i, s) {
      return s = _b(s), _b(i) === s;
    }
    function qe(i, s, o, u, d, m) {
      switch (o) {
        case "children":
          typeof u == "string" ? s === "body" || s === "textarea" && u === "" || Fl(i, u) : (typeof u == "number" || typeof u == "bigint") && s !== "body" && Fl(i, "" + u);
          break;
        case "className":
          Qa(i, "class", u);
          break;
        case "tabIndex":
          Qa(i, "tabindex", u);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Qa(i, o, u);
          break;
        case "style":
          Ag(i, u, m);
          break;
        case "data":
          if (s !== "object") {
            Qa(i, "data", u);
            break;
          }
        case "src":
        case "href":
          if (u === "" && (s !== "a" || o !== "href")) {
            i.removeAttribute(o);
            break;
          }
          if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
            i.removeAttribute(o);
            break;
          }
          u = Za("" + u), i.setAttribute(o, u);
          break;
        case "action":
        case "formAction":
          if (typeof u == "function") {
            i.setAttribute(o, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof m == "function" && (o === "formAction" ? (s !== "input" && qe(i, s, "name", d.name, d, null), qe(i, s, "formEncType", d.formEncType, d, null), qe(i, s, "formMethod", d.formMethod, d, null), qe(i, s, "formTarget", d.formTarget, d, null)) : (qe(i, s, "encType", d.encType, d, null), qe(i, s, "method", d.method, d, null), qe(i, s, "target", d.target, d, null)));
          if (u == null || typeof u == "symbol" || typeof u == "boolean") {
            i.removeAttribute(o);
            break;
          }
          u = Za("" + u), i.setAttribute(o, u);
          break;
        case "onClick":
          u != null && (i.onclick = tn);
          break;
        case "onScroll":
          u != null && Ae("scroll", i);
          break;
        case "onScrollEnd":
          u != null && Ae("scrollend", i);
          break;
        case "dangerouslySetInnerHTML":
          if (u != null) {
            if (typeof u != "object" || !("__html" in u)) throw Error(n(61));
            if (o = u.__html, o != null) {
              if (d.children != null) throw Error(n(60));
              i.innerHTML = o;
            }
          }
          break;
        case "multiple":
          i.multiple = u && typeof u != "function" && typeof u != "symbol";
          break;
        case "muted":
          i.muted = u && typeof u != "function" && typeof u != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
            i.removeAttribute("xlink:href");
            break;
          }
          o = Za("" + u), i.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", o);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          u != null && typeof u != "function" && typeof u != "symbol" ? i.setAttribute(o, "" + u) : i.removeAttribute(o);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          u && typeof u != "function" && typeof u != "symbol" ? i.setAttribute(o, "") : i.removeAttribute(o);
          break;
        case "capture":
        case "download":
          u === true ? i.setAttribute(o, "") : u !== false && u != null && typeof u != "function" && typeof u != "symbol" ? i.setAttribute(o, u) : i.removeAttribute(o);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? i.setAttribute(o, u) : i.removeAttribute(o);
          break;
        case "rowSpan":
        case "start":
          u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? i.removeAttribute(o) : i.setAttribute(o, u);
          break;
        case "popover":
          Ae("beforetoggle", i), Ae("toggle", i), Xa(i, "popover", u);
          break;
        case "xlinkActuate":
          en(i, "http://www.w3.org/1999/xlink", "xlink:actuate", u);
          break;
        case "xlinkArcrole":
          en(i, "http://www.w3.org/1999/xlink", "xlink:arcrole", u);
          break;
        case "xlinkRole":
          en(i, "http://www.w3.org/1999/xlink", "xlink:role", u);
          break;
        case "xlinkShow":
          en(i, "http://www.w3.org/1999/xlink", "xlink:show", u);
          break;
        case "xlinkTitle":
          en(i, "http://www.w3.org/1999/xlink", "xlink:title", u);
          break;
        case "xlinkType":
          en(i, "http://www.w3.org/1999/xlink", "xlink:type", u);
          break;
        case "xmlBase":
          en(i, "http://www.w3.org/XML/1998/namespace", "xml:base", u);
          break;
        case "xmlLang":
          en(i, "http://www.w3.org/XML/1998/namespace", "xml:lang", u);
          break;
        case "xmlSpace":
          en(i, "http://www.w3.org/XML/1998/namespace", "xml:space", u);
          break;
        case "is":
          Xa(i, "is", u);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (o = Aw.get(o) || o, Xa(i, o, u));
      }
    }
    function kh(i, s, o, u, d, m) {
      switch (o) {
        case "style":
          Ag(i, u, m);
          break;
        case "dangerouslySetInnerHTML":
          if (u != null) {
            if (typeof u != "object" || !("__html" in u)) throw Error(n(61));
            if (o = u.__html, o != null) {
              if (d.children != null) throw Error(n(60));
              i.innerHTML = o;
            }
          }
          break;
        case "children":
          typeof u == "string" ? Fl(i, u) : (typeof u == "number" || typeof u == "bigint") && Fl(i, "" + u);
          break;
        case "onScroll":
          u != null && Ae("scroll", i);
          break;
        case "onScrollEnd":
          u != null && Ae("scrollend", i);
          break;
        case "onClick":
          u != null && (i.onclick = tn);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!gg.hasOwnProperty(o)) e: {
            if (o[0] === "o" && o[1] === "n" && (d = o.endsWith("Capture"), s = o.slice(2, d ? o.length - 7 : void 0), m = i[qt] || null, m = m != null ? m[o] : null, typeof m == "function" && i.removeEventListener(s, m, d), typeof u == "function")) {
              typeof m != "function" && m !== null && (o in i ? i[o] = null : i.hasAttribute(o) && i.removeAttribute(o)), i.addEventListener(s, u, d);
              break e;
            }
            o in i ? i[o] = u : u === true ? i.setAttribute(o, "") : Xa(i, o, u);
          }
      }
    }
    function xt(i, s, o) {
      switch (s) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          Ae("error", i), Ae("load", i);
          var u = false, d = false, m;
          for (m in o) if (o.hasOwnProperty(m)) {
            var y = o[m];
            if (y != null) switch (m) {
              case "src":
                u = true;
                break;
              case "srcSet":
                d = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(n(137, s));
              default:
                qe(i, s, m, y, o, null);
            }
          }
          d && qe(i, s, "srcSet", o.srcSet, o, null), u && qe(i, s, "src", o.src, o, null);
          return;
        case "input":
          Ae("invalid", i);
          var w = m = y = d = null, A = null, O = null;
          for (u in o) if (o.hasOwnProperty(u)) {
            var U = o[u];
            if (U != null) switch (u) {
              case "name":
                d = U;
                break;
              case "type":
                y = U;
                break;
              case "checked":
                A = U;
                break;
              case "defaultChecked":
                O = U;
                break;
              case "value":
                m = U;
                break;
              case "defaultValue":
                w = U;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null) throw Error(n(137, s));
                break;
              default:
                qe(i, s, u, U, o, null);
            }
          }
          Sg(i, m, w, A, O, y, d, false);
          return;
        case "select":
          Ae("invalid", i), u = y = m = null;
          for (d in o) if (o.hasOwnProperty(d) && (w = o[d], w != null)) switch (d) {
            case "value":
              m = w;
              break;
            case "defaultValue":
              y = w;
              break;
            case "multiple":
              u = w;
            default:
              qe(i, s, d, w, o, null);
          }
          s = m, o = y, i.multiple = !!u, s != null ? Jl(i, !!u, s, false) : o != null && Jl(i, !!u, o, true);
          return;
        case "textarea":
          Ae("invalid", i), m = d = u = null;
          for (y in o) if (o.hasOwnProperty(y) && (w = o[y], w != null)) switch (y) {
            case "value":
              u = w;
              break;
            case "defaultValue":
              d = w;
              break;
            case "children":
              m = w;
              break;
            case "dangerouslySetInnerHTML":
              if (w != null) throw Error(n(91));
              break;
            default:
              qe(i, s, y, w, o, null);
          }
          xg(i, u, d, m);
          return;
        case "option":
          for (A in o) if (o.hasOwnProperty(A) && (u = o[A], u != null)) switch (A) {
            case "selected":
              i.selected = u && typeof u != "function" && typeof u != "symbol";
              break;
            default:
              qe(i, s, A, u, o, null);
          }
          return;
        case "dialog":
          Ae("beforetoggle", i), Ae("toggle", i), Ae("cancel", i), Ae("close", i);
          break;
        case "iframe":
        case "object":
          Ae("load", i);
          break;
        case "video":
        case "audio":
          for (u = 0; u < Ur.length; u++) Ae(Ur[u], i);
          break;
        case "image":
          Ae("error", i), Ae("load", i);
          break;
        case "details":
          Ae("toggle", i);
          break;
        case "embed":
        case "source":
        case "link":
          Ae("error", i), Ae("load", i);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (O in o) if (o.hasOwnProperty(O) && (u = o[O], u != null)) switch (O) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(n(137, s));
            default:
              qe(i, s, O, u, o, null);
          }
          return;
        default:
          if (Vu(s)) {
            for (U in o) o.hasOwnProperty(U) && (u = o[U], u !== void 0 && kh(i, s, U, u, o, void 0));
            return;
          }
      }
      for (w in o) o.hasOwnProperty(w) && (u = o[w], u != null && qe(i, s, w, u, o, null));
    }
    function Px(i, s, o, u) {
      switch (s) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var d = null, m = null, y = null, w = null, A = null, O = null, U = null;
          for (z in o) {
            var K = o[z];
            if (o.hasOwnProperty(z) && K != null) switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                A = K;
              default:
                u.hasOwnProperty(z) || qe(i, s, z, null, u, K);
            }
          }
          for (var B in u) {
            var z = u[B];
            if (K = o[B], u.hasOwnProperty(B) && (z != null || K != null)) switch (B) {
              case "type":
                m = z;
                break;
              case "name":
                d = z;
                break;
              case "checked":
                O = z;
                break;
              case "defaultChecked":
                U = z;
                break;
              case "value":
                y = z;
                break;
              case "defaultValue":
                w = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(n(137, s));
                break;
              default:
                z !== K && qe(i, s, B, z, u, K);
            }
          }
          Hu(i, y, w, A, O, U, m, d);
          return;
        case "select":
          z = y = w = B = null;
          for (m in o) if (A = o[m], o.hasOwnProperty(m) && A != null) switch (m) {
            case "value":
              break;
            case "multiple":
              z = A;
            default:
              u.hasOwnProperty(m) || qe(i, s, m, null, u, A);
          }
          for (d in u) if (m = u[d], A = o[d], u.hasOwnProperty(d) && (m != null || A != null)) switch (d) {
            case "value":
              B = m;
              break;
            case "defaultValue":
              w = m;
              break;
            case "multiple":
              y = m;
            default:
              m !== A && qe(i, s, d, m, u, A);
          }
          s = w, o = y, u = z, B != null ? Jl(i, !!o, B, false) : !!u != !!o && (s != null ? Jl(i, !!o, s, true) : Jl(i, !!o, o ? [] : "", false));
          return;
        case "textarea":
          z = B = null;
          for (w in o) if (d = o[w], o.hasOwnProperty(w) && d != null && !u.hasOwnProperty(w)) switch (w) {
            case "value":
              break;
            case "children":
              break;
            default:
              qe(i, s, w, null, u, d);
          }
          for (y in u) if (d = u[y], m = o[y], u.hasOwnProperty(y) && (d != null || m != null)) switch (y) {
            case "value":
              B = d;
              break;
            case "defaultValue":
              z = d;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (d != null) throw Error(n(91));
              break;
            default:
              d !== m && qe(i, s, y, d, u, m);
          }
          wg(i, B, z);
          return;
        case "option":
          for (var ne in o) if (B = o[ne], o.hasOwnProperty(ne) && B != null && !u.hasOwnProperty(ne)) switch (ne) {
            case "selected":
              i.selected = false;
              break;
            default:
              qe(i, s, ne, null, u, B);
          }
          for (A in u) if (B = u[A], z = o[A], u.hasOwnProperty(A) && B !== z && (B != null || z != null)) switch (A) {
            case "selected":
              i.selected = B && typeof B != "function" && typeof B != "symbol";
              break;
            default:
              qe(i, s, A, B, u, z);
          }
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var ue in o) B = o[ue], o.hasOwnProperty(ue) && B != null && !u.hasOwnProperty(ue) && qe(i, s, ue, null, u, B);
          for (O in u) if (B = u[O], z = o[O], u.hasOwnProperty(O) && B !== z && (B != null || z != null)) switch (O) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (B != null) throw Error(n(137, s));
              break;
            default:
              qe(i, s, O, B, u, z);
          }
          return;
        default:
          if (Vu(s)) {
            for (var je in o) B = o[je], o.hasOwnProperty(je) && B !== void 0 && !u.hasOwnProperty(je) && kh(i, s, je, void 0, u, B);
            for (U in u) B = u[U], z = o[U], !u.hasOwnProperty(U) || B === z || B === void 0 && z === void 0 || kh(i, s, U, B, u, z);
            return;
          }
      }
      for (var D in o) B = o[D], o.hasOwnProperty(D) && B != null && !u.hasOwnProperty(D) && qe(i, s, D, null, u, B);
      for (K in u) B = u[K], z = o[K], !u.hasOwnProperty(K) || B === z || B == null && z == null || qe(i, s, K, B, u, z);
    }
    function Cb(i) {
      switch (i) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return true;
        default:
          return false;
      }
    }
    function Ix() {
      if (typeof performance.getEntriesByType == "function") {
        for (var i = 0, s = 0, o = performance.getEntriesByType("resource"), u = 0; u < o.length; u++) {
          var d = o[u], m = d.transferSize, y = d.initiatorType, w = d.duration;
          if (m && w && Cb(y)) {
            for (y = 0, w = d.responseEnd, u += 1; u < o.length; u++) {
              var A = o[u], O = A.startTime;
              if (O > w) break;
              var U = A.transferSize, K = A.initiatorType;
              U && Cb(K) && (A = A.responseEnd, y += U * (A < w ? 1 : (w - O) / (A - O)));
            }
            if (--u, s += 8 * (m + y) / (d.duration / 1e3), i++, 10 < i) break;
          }
        }
        if (0 < i) return s / i / 1e6;
      }
      return navigator.connection && (i = navigator.connection.downlink, typeof i == "number") ? i : 5;
    }
    var Mh = null, Th = null;
    function Ko(i) {
      return i.nodeType === 9 ? i : i.ownerDocument;
    }
    function kb(i) {
      switch (i) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Mb(i, s) {
      if (i === 0) switch (s) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return i === 1 && s === "foreignObject" ? 0 : i;
    }
    function Dh(i, s) {
      return i === "textarea" || i === "noscript" || typeof s.children == "string" || typeof s.children == "number" || typeof s.children == "bigint" || typeof s.dangerouslySetInnerHTML == "object" && s.dangerouslySetInnerHTML !== null && s.dangerouslySetInnerHTML.__html != null;
    }
    var Eh = null;
    function $x() {
      var i = window.event;
      return i && i.type === "popstate" ? i === Eh ? false : (Eh = i, true) : (Eh = null, false);
    }
    var Tb = typeof setTimeout == "function" ? setTimeout : void 0, e_ = typeof clearTimeout == "function" ? clearTimeout : void 0, Db = typeof Promise == "function" ? Promise : void 0, t_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof Db < "u" ? function(i) {
      return Db.resolve(null).then(i).catch(i_);
    } : Tb;
    function i_(i) {
      setTimeout(function() {
        throw i;
      });
    }
    function Xn(i) {
      return i === "head";
    }
    function Eb(i, s) {
      var o = s, u = 0;
      do {
        var d = o.nextSibling;
        if (i.removeChild(o), d && d.nodeType === 8) if (o = d.data, o === "/$" || o === "/&") {
          if (u === 0) {
            i.removeChild(d), Ms(s);
            return;
          }
          u--;
        } else if (o === "$" || o === "$?" || o === "$~" || o === "$!" || o === "&") u++;
        else if (o === "html") qr(i.ownerDocument.documentElement);
        else if (o === "head") {
          o = i.ownerDocument.head, qr(o);
          for (var m = o.firstChild; m; ) {
            var y = m.nextSibling, w = m.nodeName;
            m[lr] || w === "SCRIPT" || w === "STYLE" || w === "LINK" && m.rel.toLowerCase() === "stylesheet" || o.removeChild(m), m = y;
          }
        } else o === "body" && qr(i.ownerDocument.body);
        o = d;
      } while (o);
      Ms(s);
    }
    function Ob(i, s) {
      var o = i;
      i = 0;
      do {
        var u = o.nextSibling;
        if (o.nodeType === 1 ? s ? (o._stashedDisplay = o.style.display, o.style.display = "none") : (o.style.display = o._stashedDisplay || "", o.getAttribute("style") === "" && o.removeAttribute("style")) : o.nodeType === 3 && (s ? (o._stashedText = o.nodeValue, o.nodeValue = "") : o.nodeValue = o._stashedText || ""), u && u.nodeType === 8) if (o = u.data, o === "/$") {
          if (i === 0) break;
          i--;
        } else o !== "$" && o !== "$?" && o !== "$~" && o !== "$!" || i++;
        o = u;
      } while (o);
    }
    function Oh(i) {
      var s = i.firstChild;
      for (s && s.nodeType === 10 && (s = s.nextSibling); s; ) {
        var o = s;
        switch (s = s.nextSibling, o.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Oh(o), Nu(o);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (o.rel.toLowerCase() === "stylesheet") continue;
        }
        i.removeChild(o);
      }
    }
    function n_(i, s, o, u) {
      for (; i.nodeType === 1; ) {
        var d = o;
        if (i.nodeName.toLowerCase() !== s.toLowerCase()) {
          if (!u && (i.nodeName !== "INPUT" || i.type !== "hidden")) break;
        } else if (u) {
          if (!i[lr]) switch (s) {
            case "meta":
              if (!i.hasAttribute("itemprop")) break;
              return i;
            case "link":
              if (m = i.getAttribute("rel"), m === "stylesheet" && i.hasAttribute("data-precedence")) break;
              if (m !== d.rel || i.getAttribute("href") !== (d.href == null || d.href === "" ? null : d.href) || i.getAttribute("crossorigin") !== (d.crossOrigin == null ? null : d.crossOrigin) || i.getAttribute("title") !== (d.title == null ? null : d.title)) break;
              return i;
            case "style":
              if (i.hasAttribute("data-precedence")) break;
              return i;
            case "script":
              if (m = i.getAttribute("src"), (m !== (d.src == null ? null : d.src) || i.getAttribute("type") !== (d.type == null ? null : d.type) || i.getAttribute("crossorigin") !== (d.crossOrigin == null ? null : d.crossOrigin)) && m && i.hasAttribute("async") && !i.hasAttribute("itemprop")) break;
              return i;
            default:
              return i;
          }
        } else if (s === "input" && i.type === "hidden") {
          var m = d.name == null ? null : "" + d.name;
          if (d.type === "hidden" && i.getAttribute("name") === m) return i;
        } else return i;
        if (i = yi(i.nextSibling), i === null) break;
      }
      return null;
    }
    function l_(i, s, o) {
      if (s === "") return null;
      for (; i.nodeType !== 3; ) if ((i.nodeType !== 1 || i.nodeName !== "INPUT" || i.type !== "hidden") && !o || (i = yi(i.nextSibling), i === null)) return null;
      return i;
    }
    function Bb(i, s) {
      for (; i.nodeType !== 8; ) if ((i.nodeType !== 1 || i.nodeName !== "INPUT" || i.type !== "hidden") && !s || (i = yi(i.nextSibling), i === null)) return null;
      return i;
    }
    function Bh(i) {
      return i.data === "$?" || i.data === "$~";
    }
    function Rh(i) {
      return i.data === "$!" || i.data === "$?" && i.ownerDocument.readyState !== "loading";
    }
    function s_(i, s) {
      var o = i.ownerDocument;
      if (i.data === "$~") i._reactRetry = s;
      else if (i.data !== "$?" || o.readyState !== "loading") s();
      else {
        var u = function() {
          s(), o.removeEventListener("DOMContentLoaded", u);
        };
        o.addEventListener("DOMContentLoaded", u), i._reactRetry = u;
      }
    }
    function yi(i) {
      for (; i != null; i = i.nextSibling) {
        var s = i.nodeType;
        if (s === 1 || s === 3) break;
        if (s === 8) {
          if (s = i.data, s === "$" || s === "$!" || s === "$?" || s === "$~" || s === "&" || s === "F!" || s === "F") break;
          if (s === "/$" || s === "/&") return null;
        }
      }
      return i;
    }
    var zh = null;
    function Rb(i) {
      i = i.nextSibling;
      for (var s = 0; i; ) {
        if (i.nodeType === 8) {
          var o = i.data;
          if (o === "/$" || o === "/&") {
            if (s === 0) return yi(i.nextSibling);
            s--;
          } else o !== "$" && o !== "$!" && o !== "$?" && o !== "$~" && o !== "&" || s++;
        }
        i = i.nextSibling;
      }
      return null;
    }
    function zb(i) {
      i = i.previousSibling;
      for (var s = 0; i; ) {
        if (i.nodeType === 8) {
          var o = i.data;
          if (o === "$" || o === "$!" || o === "$?" || o === "$~" || o === "&") {
            if (s === 0) return i;
            s--;
          } else o !== "/$" && o !== "/&" || s++;
        }
        i = i.previousSibling;
      }
      return null;
    }
    function Nb(i, s, o) {
      switch (s = Ko(o), i) {
        case "html":
          if (i = s.documentElement, !i) throw Error(n(452));
          return i;
        case "head":
          if (i = s.head, !i) throw Error(n(453));
          return i;
        case "body":
          if (i = s.body, !i) throw Error(n(454));
          return i;
        default:
          throw Error(n(451));
      }
    }
    function qr(i) {
      for (var s = i.attributes; s.length; ) i.removeAttributeNode(s[0]);
      Nu(i);
    }
    var vi = /* @__PURE__ */ new Map(), Lb = /* @__PURE__ */ new Set();
    function Xo(i) {
      return typeof i.getRootNode == "function" ? i.getRootNode() : i.nodeType === 9 ? i : i.ownerDocument;
    }
    var yn = W.d;
    W.d = {
      f: r_,
      r: a_,
      D: o_,
      C: c_,
      L: u_,
      m: f_,
      X: d_,
      S: h_,
      M: m_
    };
    function r_() {
      var i = yn.f(), s = Lo();
      return i || s;
    }
    function a_(i) {
      var s = Ql(i);
      s !== null && s.tag === 5 && s.type === "form" ? $p(s) : yn.r(i);
    }
    var As = typeof document > "u" ? null : document;
    function Hb(i, s, o) {
      var u = As;
      if (u && typeof s == "string" && s) {
        var d = fi(s);
        d = 'link[rel="' + i + '"][href="' + d + '"]', typeof o == "string" && (d += '[crossorigin="' + o + '"]'), Lb.has(d) || (Lb.add(d), i = {
          rel: i,
          crossOrigin: o,
          href: s
        }, u.querySelector(d) === null && (s = u.createElement("link"), xt(s, "link", i), gt(s), u.head.appendChild(s)));
      }
    }
    function o_(i) {
      yn.D(i), Hb("dns-prefetch", i, null);
    }
    function c_(i, s) {
      yn.C(i, s), Hb("preconnect", i, s);
    }
    function u_(i, s, o) {
      yn.L(i, s, o);
      var u = As;
      if (u && i && s) {
        var d = 'link[rel="preload"][as="' + fi(s) + '"]';
        s === "image" && o && o.imageSrcSet ? (d += '[imagesrcset="' + fi(o.imageSrcSet) + '"]', typeof o.imageSizes == "string" && (d += '[imagesizes="' + fi(o.imageSizes) + '"]')) : d += '[href="' + fi(i) + '"]';
        var m = d;
        switch (s) {
          case "style":
            m = Cs(i);
            break;
          case "script":
            m = ks(i);
        }
        vi.has(m) || (i = b({
          rel: "preload",
          href: s === "image" && o && o.imageSrcSet ? void 0 : i,
          as: s
        }, o), vi.set(m, i), u.querySelector(d) !== null || s === "style" && u.querySelector(jr(m)) || s === "script" && u.querySelector(Yr(m)) || (s = u.createElement("link"), xt(s, "link", i), gt(s), u.head.appendChild(s)));
      }
    }
    function f_(i, s) {
      yn.m(i, s);
      var o = As;
      if (o && i) {
        var u = s && typeof s.as == "string" ? s.as : "script", d = 'link[rel="modulepreload"][as="' + fi(u) + '"][href="' + fi(i) + '"]', m = d;
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            m = ks(i);
        }
        if (!vi.has(m) && (i = b({
          rel: "modulepreload",
          href: i
        }, s), vi.set(m, i), o.querySelector(d) === null)) {
          switch (u) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (o.querySelector(Yr(m))) return;
          }
          u = o.createElement("link"), xt(u, "link", i), gt(u), o.head.appendChild(u);
        }
      }
    }
    function h_(i, s, o) {
      yn.S(i, s, o);
      var u = As;
      if (u && i) {
        var d = Wl(u).hoistableStyles, m = Cs(i);
        s = s || "default";
        var y = d.get(m);
        if (!y) {
          var w = {
            loading: 0,
            preload: null
          };
          if (y = u.querySelector(jr(m))) w.loading = 5;
          else {
            i = b({
              rel: "stylesheet",
              href: i,
              "data-precedence": s
            }, o), (o = vi.get(m)) && Nh(i, o);
            var A = y = u.createElement("link");
            gt(A), xt(A, "link", i), A._p = new Promise(function(O, U) {
              A.onload = O, A.onerror = U;
            }), A.addEventListener("load", function() {
              w.loading |= 1;
            }), A.addEventListener("error", function() {
              w.loading |= 2;
            }), w.loading |= 4, Qo(y, s, u);
          }
          y = {
            type: "stylesheet",
            instance: y,
            count: 1,
            state: w
          }, d.set(m, y);
        }
      }
    }
    function d_(i, s) {
      yn.X(i, s);
      var o = As;
      if (o && i) {
        var u = Wl(o).hoistableScripts, d = ks(i), m = u.get(d);
        m || (m = o.querySelector(Yr(d)), m || (i = b({
          src: i,
          async: true
        }, s), (s = vi.get(d)) && Lh(i, s), m = o.createElement("script"), gt(m), xt(m, "link", i), o.head.appendChild(m)), m = {
          type: "script",
          instance: m,
          count: 1,
          state: null
        }, u.set(d, m));
      }
    }
    function m_(i, s) {
      yn.M(i, s);
      var o = As;
      if (o && i) {
        var u = Wl(o).hoistableScripts, d = ks(i), m = u.get(d);
        m || (m = o.querySelector(Yr(d)), m || (i = b({
          src: i,
          async: true,
          type: "module"
        }, s), (s = vi.get(d)) && Lh(i, s), m = o.createElement("script"), gt(m), xt(m, "link", i), o.head.appendChild(m)), m = {
          type: "script",
          instance: m,
          count: 1,
          state: null
        }, u.set(d, m));
      }
    }
    function Ub(i, s, o, u) {
      var d = (d = ve.current) ? Xo(d) : null;
      if (!d) throw Error(n(446));
      switch (i) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof o.precedence == "string" && typeof o.href == "string" ? (s = Cs(o.href), o = Wl(d).hoistableStyles, u = o.get(s), u || (u = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, o.set(s, u)), u) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        case "link":
          if (o.rel === "stylesheet" && typeof o.href == "string" && typeof o.precedence == "string") {
            i = Cs(o.href);
            var m = Wl(d).hoistableStyles, y = m.get(i);
            if (y || (d = d.ownerDocument || d, y = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: {
                loading: 0,
                preload: null
              }
            }, m.set(i, y), (m = d.querySelector(jr(i))) && !m._p && (y.instance = m, y.state.loading = 5), vi.has(i) || (o = {
              rel: "preload",
              as: "style",
              href: o.href,
              crossOrigin: o.crossOrigin,
              integrity: o.integrity,
              media: o.media,
              hrefLang: o.hrefLang,
              referrerPolicy: o.referrerPolicy
            }, vi.set(i, o), m || g_(d, i, o, y.state))), s && u === null) throw Error(n(528, ""));
            return y;
          }
          if (s && u !== null) throw Error(n(529, ""));
          return null;
        case "script":
          return s = o.async, o = o.src, typeof o == "string" && s && typeof s != "function" && typeof s != "symbol" ? (s = ks(o), o = Wl(d).hoistableScripts, u = o.get(s), u || (u = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, o.set(s, u)), u) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        default:
          throw Error(n(444, i));
      }
    }
    function Cs(i) {
      return 'href="' + fi(i) + '"';
    }
    function jr(i) {
      return 'link[rel="stylesheet"][' + i + "]";
    }
    function Vb(i) {
      return b({}, i, {
        "data-precedence": i.precedence,
        precedence: null
      });
    }
    function g_(i, s, o, u) {
      i.querySelector('link[rel="preload"][as="style"][' + s + "]") ? u.loading = 1 : (s = i.createElement("link"), u.preload = s, s.addEventListener("load", function() {
        return u.loading |= 1;
      }), s.addEventListener("error", function() {
        return u.loading |= 2;
      }), xt(s, "link", o), gt(s), i.head.appendChild(s));
    }
    function ks(i) {
      return '[src="' + fi(i) + '"]';
    }
    function Yr(i) {
      return "script[async]" + i;
    }
    function qb(i, s, o) {
      if (s.count++, s.instance === null) switch (s.type) {
        case "style":
          var u = i.querySelector('style[data-href~="' + fi(o.href) + '"]');
          if (u) return s.instance = u, gt(u), u;
          var d = b({}, o, {
            "data-href": o.href,
            "data-precedence": o.precedence,
            href: null,
            precedence: null
          });
          return u = (i.ownerDocument || i).createElement("style"), gt(u), xt(u, "style", d), Qo(u, o.precedence, i), s.instance = u;
        case "stylesheet":
          d = Cs(o.href);
          var m = i.querySelector(jr(d));
          if (m) return s.state.loading |= 4, s.instance = m, gt(m), m;
          u = Vb(o), (d = vi.get(d)) && Nh(u, d), m = (i.ownerDocument || i).createElement("link"), gt(m);
          var y = m;
          return y._p = new Promise(function(w, A) {
            y.onload = w, y.onerror = A;
          }), xt(m, "link", u), s.state.loading |= 4, Qo(m, o.precedence, i), s.instance = m;
        case "script":
          return m = ks(o.src), (d = i.querySelector(Yr(m))) ? (s.instance = d, gt(d), d) : (u = o, (d = vi.get(m)) && (u = b({}, o), Lh(u, d)), i = i.ownerDocument || i, d = i.createElement("script"), gt(d), xt(d, "link", u), i.head.appendChild(d), s.instance = d);
        case "void":
          return null;
        default:
          throw Error(n(443, s.type));
      }
      else s.type === "stylesheet" && (s.state.loading & 4) === 0 && (u = s.instance, s.state.loading |= 4, Qo(u, o.precedence, i));
      return s.instance;
    }
    function Qo(i, s, o) {
      for (var u = o.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), d = u.length ? u[u.length - 1] : null, m = d, y = 0; y < u.length; y++) {
        var w = u[y];
        if (w.dataset.precedence === s) m = w;
        else if (m !== d) break;
      }
      m ? m.parentNode.insertBefore(i, m.nextSibling) : (s = o.nodeType === 9 ? o.head : o, s.insertBefore(i, s.firstChild));
    }
    function Nh(i, s) {
      i.crossOrigin == null && (i.crossOrigin = s.crossOrigin), i.referrerPolicy == null && (i.referrerPolicy = s.referrerPolicy), i.title == null && (i.title = s.title);
    }
    function Lh(i, s) {
      i.crossOrigin == null && (i.crossOrigin = s.crossOrigin), i.referrerPolicy == null && (i.referrerPolicy = s.referrerPolicy), i.integrity == null && (i.integrity = s.integrity);
    }
    var Wo = null;
    function jb(i, s, o) {
      if (Wo === null) {
        var u = /* @__PURE__ */ new Map(), d = Wo = /* @__PURE__ */ new Map();
        d.set(o, u);
      } else d = Wo, u = d.get(o), u || (u = /* @__PURE__ */ new Map(), d.set(o, u));
      if (u.has(i)) return u;
      for (u.set(i, null), o = o.getElementsByTagName(i), d = 0; d < o.length; d++) {
        var m = o[d];
        if (!(m[lr] || m[yt] || i === "link" && m.getAttribute("rel") === "stylesheet") && m.namespaceURI !== "http://www.w3.org/2000/svg") {
          var y = m.getAttribute(s) || "";
          y = i + y;
          var w = u.get(y);
          w ? w.push(m) : u.set(y, [
            m
          ]);
        }
      }
      return u;
    }
    function Yb(i, s, o) {
      i = i.ownerDocument || i, i.head.insertBefore(o, s === "title" ? i.querySelector("head > title") : null);
    }
    function p_(i, s, o) {
      if (o === 1 || s.itemProp != null) return false;
      switch (i) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof s.precedence != "string" || typeof s.href != "string" || s.href === "") break;
          return true;
        case "link":
          if (typeof s.rel != "string" || typeof s.href != "string" || s.href === "" || s.onLoad || s.onError) break;
          switch (s.rel) {
            case "stylesheet":
              return i = s.disabled, typeof s.precedence == "string" && i == null;
            default:
              return true;
          }
        case "script":
          if (s.async && typeof s.async != "function" && typeof s.async != "symbol" && !s.onLoad && !s.onError && s.src && typeof s.src == "string") return true;
      }
      return false;
    }
    function Gb(i) {
      return !(i.type === "stylesheet" && (i.state.loading & 3) === 0);
    }
    function b_(i, s, o, u) {
      if (o.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== false) && (o.state.loading & 4) === 0) {
        if (o.instance === null) {
          var d = Cs(u.href), m = s.querySelector(jr(d));
          if (m) {
            s = m._p, s !== null && typeof s == "object" && typeof s.then == "function" && (i.count++, i = Zo.bind(i), s.then(i, i)), o.state.loading |= 4, o.instance = m, gt(m);
            return;
          }
          m = s.ownerDocument || s, u = Vb(u), (d = vi.get(d)) && Nh(u, d), m = m.createElement("link"), gt(m);
          var y = m;
          y._p = new Promise(function(w, A) {
            y.onload = w, y.onerror = A;
          }), xt(m, "link", u), o.instance = m;
        }
        i.stylesheets === null && (i.stylesheets = /* @__PURE__ */ new Map()), i.stylesheets.set(o, s), (s = o.state.preload) && (o.state.loading & 3) === 0 && (i.count++, o = Zo.bind(i), s.addEventListener("load", o), s.addEventListener("error", o));
      }
    }
    var Hh = 0;
    function y_(i, s) {
      return i.stylesheets && i.count === 0 && Fo(i, i.stylesheets), 0 < i.count || 0 < i.imgCount ? function(o) {
        var u = setTimeout(function() {
          if (i.stylesheets && Fo(i, i.stylesheets), i.unsuspend) {
            var m = i.unsuspend;
            i.unsuspend = null, m();
          }
        }, 6e4 + s);
        0 < i.imgBytes && Hh === 0 && (Hh = 62500 * Ix());
        var d = setTimeout(function() {
          if (i.waitingForImages = false, i.count === 0 && (i.stylesheets && Fo(i, i.stylesheets), i.unsuspend)) {
            var m = i.unsuspend;
            i.unsuspend = null, m();
          }
        }, (i.imgBytes > Hh ? 50 : 800) + s);
        return i.unsuspend = o, function() {
          i.unsuspend = null, clearTimeout(u), clearTimeout(d);
        };
      } : null;
    }
    function Zo() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) Fo(this, this.stylesheets);
        else if (this.unsuspend) {
          var i = this.unsuspend;
          this.unsuspend = null, i();
        }
      }
    }
    var Jo = null;
    function Fo(i, s) {
      i.stylesheets = null, i.unsuspend !== null && (i.count++, Jo = /* @__PURE__ */ new Map(), s.forEach(v_, i), Jo = null, Zo.call(i));
    }
    function v_(i, s) {
      if (!(s.state.loading & 4)) {
        var o = Jo.get(i);
        if (o) var u = o.get(null);
        else {
          o = /* @__PURE__ */ new Map(), Jo.set(i, o);
          for (var d = i.querySelectorAll("link[data-precedence],style[data-precedence]"), m = 0; m < d.length; m++) {
            var y = d[m];
            (y.nodeName === "LINK" || y.getAttribute("media") !== "not all") && (o.set(y.dataset.precedence, y), u = y);
          }
          u && o.set(null, u);
        }
        d = s.instance, y = d.getAttribute("data-precedence"), m = o.get(y) || u, m === u && o.set(null, d), o.set(y, d), this.count++, u = Zo.bind(this), d.addEventListener("load", u), d.addEventListener("error", u), m ? m.parentNode.insertBefore(d, m.nextSibling) : (i = i.nodeType === 9 ? i.head : i, i.insertBefore(d, i.firstChild)), s.state.loading |= 4;
      }
    }
    var Gr = {
      $$typeof: L,
      Provider: null,
      Consumer: null,
      _currentValue: ie,
      _currentValue2: ie,
      _threadCount: 0
    };
    function S_(i, s, o, u, d, m, y, w, A) {
      this.tag = 1, this.containerInfo = i, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ou(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ou(0), this.hiddenUpdates = Ou(null), this.identifierPrefix = u, this.onUncaughtError = d, this.onCaughtError = m, this.onRecoverableError = y, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = A, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function Kb(i, s, o, u, d, m, y, w, A, O, U, K) {
      return i = new S_(i, s, o, y, A, O, U, K, w), s = 1, m === true && (s |= 24), m = ti(3, null, null, s), i.current = m, m.stateNode = i, s = pf(), s.refCount++, i.pooledCache = s, s.refCount++, m.memoizedState = {
        element: u,
        isDehydrated: o,
        cache: s
      }, Sf(m), i;
    }
    function Xb(i) {
      return i ? (i = ns, i) : ns;
    }
    function Qb(i, s, o, u, d, m) {
      d = Xb(d), u.context === null ? u.context = d : u.pendingContext = d, u = zn(s), u.payload = {
        element: o
      }, m = m === void 0 ? null : m, m !== null && (u.callback = m), o = Nn(i, u, s), o !== null && (Qt(o, i, s), wr(o, i, s));
    }
    function Wb(i, s) {
      if (i = i.memoizedState, i !== null && i.dehydrated !== null) {
        var o = i.retryLane;
        i.retryLane = o !== 0 && o < s ? o : s;
      }
    }
    function Uh(i, s) {
      Wb(i, s), (i = i.alternate) && Wb(i, s);
    }
    function Zb(i) {
      if (i.tag === 13 || i.tag === 31) {
        var s = bl(i, 67108864);
        s !== null && Qt(s, i, 67108864), Uh(i, 67108864);
      }
    }
    function Jb(i) {
      if (i.tag === 13 || i.tag === 31) {
        var s = ri();
        s = Bu(s);
        var o = bl(i, s);
        o !== null && Qt(o, i, s), Uh(i, s);
      }
    }
    var Po = true;
    function w_(i, s, o, u) {
      var d = R.T;
      R.T = null;
      var m = W.p;
      try {
        W.p = 2, Vh(i, s, o, u);
      } finally {
        W.p = m, R.T = d;
      }
    }
    function x_(i, s, o, u) {
      var d = R.T;
      R.T = null;
      var m = W.p;
      try {
        W.p = 8, Vh(i, s, o, u);
      } finally {
        W.p = m, R.T = d;
      }
    }
    function Vh(i, s, o, u) {
      if (Po) {
        var d = qh(u);
        if (d === null) Ch(i, s, u, Io, o), Pb(i, u);
        else if (A_(d, i, s, o, u)) u.stopPropagation();
        else if (Pb(i, u), s & 4 && -1 < __.indexOf(i)) {
          for (; d !== null; ) {
            var m = Ql(d);
            if (m !== null) switch (m.tag) {
              case 3:
                if (m = m.stateNode, m.current.memoizedState.isDehydrated) {
                  var y = hl(m.pendingLanes);
                  if (y !== 0) {
                    var w = m;
                    for (w.pendingLanes |= 2, w.entangledLanes |= 2; y; ) {
                      var A = 1 << 31 - $t(y);
                      w.entanglements[1] |= A, y &= ~A;
                    }
                    Ui(m), (Le & 6) === 0 && (zo = Pt() + 500, Hr(0));
                  }
                }
                break;
              case 31:
              case 13:
                w = bl(m, 2), w !== null && Qt(w, m, 2), Lo(), Uh(m, 2);
            }
            if (m = qh(u), m === null && Ch(i, s, u, Io, o), m === d) break;
            d = m;
          }
          d !== null && u.stopPropagation();
        } else Ch(i, s, u, null, o);
      }
    }
    function qh(i) {
      return i = ju(i), jh(i);
    }
    var Io = null;
    function jh(i) {
      if (Io = null, i = Xl(i), i !== null) {
        var s = a(i);
        if (s === null) i = null;
        else {
          var o = s.tag;
          if (o === 13) {
            if (i = c(s), i !== null) return i;
            i = null;
          } else if (o === 31) {
            if (i = f(s), i !== null) return i;
            i = null;
          } else if (o === 3) {
            if (s.stateNode.current.memoizedState.isDehydrated) return s.tag === 3 ? s.stateNode.containerInfo : null;
            i = null;
          } else s !== i && (i = null);
        }
      }
      return Io = i, null;
    }
    function Fb(i) {
      switch (i) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (ow()) {
            case lg:
              return 2;
            case sg:
              return 8;
            case qa:
            case cw:
              return 32;
            case rg:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Yh = false, Qn = null, Wn = null, Zn = null, Kr = /* @__PURE__ */ new Map(), Xr = /* @__PURE__ */ new Map(), Jn = [], __ = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Pb(i, s) {
      switch (i) {
        case "focusin":
        case "focusout":
          Qn = null;
          break;
        case "dragenter":
        case "dragleave":
          Wn = null;
          break;
        case "mouseover":
        case "mouseout":
          Zn = null;
          break;
        case "pointerover":
        case "pointerout":
          Kr.delete(s.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Xr.delete(s.pointerId);
      }
    }
    function Qr(i, s, o, u, d, m) {
      return i === null || i.nativeEvent !== m ? (i = {
        blockedOn: s,
        domEventName: o,
        eventSystemFlags: u,
        nativeEvent: m,
        targetContainers: [
          d
        ]
      }, s !== null && (s = Ql(s), s !== null && Zb(s)), i) : (i.eventSystemFlags |= u, s = i.targetContainers, d !== null && s.indexOf(d) === -1 && s.push(d), i);
    }
    function A_(i, s, o, u, d) {
      switch (s) {
        case "focusin":
          return Qn = Qr(Qn, i, s, o, u, d), true;
        case "dragenter":
          return Wn = Qr(Wn, i, s, o, u, d), true;
        case "mouseover":
          return Zn = Qr(Zn, i, s, o, u, d), true;
        case "pointerover":
          var m = d.pointerId;
          return Kr.set(m, Qr(Kr.get(m) || null, i, s, o, u, d)), true;
        case "gotpointercapture":
          return m = d.pointerId, Xr.set(m, Qr(Xr.get(m) || null, i, s, o, u, d)), true;
      }
      return false;
    }
    function Ib(i) {
      var s = Xl(i.target);
      if (s !== null) {
        var o = a(s);
        if (o !== null) {
          if (s = o.tag, s === 13) {
            if (s = c(o), s !== null) {
              i.blockedOn = s, hg(i.priority, function() {
                Jb(o);
              });
              return;
            }
          } else if (s === 31) {
            if (s = f(o), s !== null) {
              i.blockedOn = s, hg(i.priority, function() {
                Jb(o);
              });
              return;
            }
          } else if (s === 3 && o.stateNode.current.memoizedState.isDehydrated) {
            i.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
            return;
          }
        }
      }
      i.blockedOn = null;
    }
    function $o(i) {
      if (i.blockedOn !== null) return false;
      for (var s = i.targetContainers; 0 < s.length; ) {
        var o = qh(i.nativeEvent);
        if (o === null) {
          o = i.nativeEvent;
          var u = new o.constructor(o.type, o);
          qu = u, o.target.dispatchEvent(u), qu = null;
        } else return s = Ql(o), s !== null && Zb(s), i.blockedOn = o, false;
        s.shift();
      }
      return true;
    }
    function $b(i, s, o) {
      $o(i) && o.delete(s);
    }
    function C_() {
      Yh = false, Qn !== null && $o(Qn) && (Qn = null), Wn !== null && $o(Wn) && (Wn = null), Zn !== null && $o(Zn) && (Zn = null), Kr.forEach($b), Xr.forEach($b);
    }
    function ec(i, s) {
      i.blockedOn === s && (i.blockedOn = null, Yh || (Yh = true, l.unstable_scheduleCallback(l.unstable_NormalPriority, C_)));
    }
    var tc = null;
    function ey(i) {
      tc !== i && (tc = i, l.unstable_scheduleCallback(l.unstable_NormalPriority, function() {
        tc === i && (tc = null);
        for (var s = 0; s < i.length; s += 3) {
          var o = i[s], u = i[s + 1], d = i[s + 2];
          if (typeof u != "function") {
            if (jh(u || o) === null) continue;
            break;
          }
          var m = Ql(o);
          m !== null && (i.splice(s, 3), s -= 3, qf(m, {
            pending: true,
            data: d,
            method: o.method,
            action: u
          }, u, d));
        }
      }));
    }
    function Ms(i) {
      function s(A) {
        return ec(A, i);
      }
      Qn !== null && ec(Qn, i), Wn !== null && ec(Wn, i), Zn !== null && ec(Zn, i), Kr.forEach(s), Xr.forEach(s);
      for (var o = 0; o < Jn.length; o++) {
        var u = Jn[o];
        u.blockedOn === i && (u.blockedOn = null);
      }
      for (; 0 < Jn.length && (o = Jn[0], o.blockedOn === null); ) Ib(o), o.blockedOn === null && Jn.shift();
      if (o = (i.ownerDocument || i).$$reactFormReplay, o != null) for (u = 0; u < o.length; u += 3) {
        var d = o[u], m = o[u + 1], y = d[qt] || null;
        if (typeof m == "function") y || ey(o);
        else if (y) {
          var w = null;
          if (m && m.hasAttribute("formAction")) {
            if (d = m, y = m[qt] || null) w = y.formAction;
            else if (jh(d) !== null) continue;
          } else w = y.action;
          typeof w == "function" ? o[u + 1] = w : (o.splice(u, 3), u -= 3), ey(o);
        }
      }
    }
    function ty() {
      function i(m) {
        m.canIntercept && m.info === "react-transition" && m.intercept({
          handler: function() {
            return new Promise(function(y) {
              return d = y;
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
      }
      function s() {
        d !== null && (d(), d = null), u || setTimeout(o, 20);
      }
      function o() {
        if (!u && !navigation.transition) {
          var m = navigation.currentEntry;
          m && m.url != null && navigation.navigate(m.url, {
            state: m.getState(),
            info: "react-transition",
            history: "replace"
          });
        }
      }
      if (typeof navigation == "object") {
        var u = false, d = null;
        return navigation.addEventListener("navigate", i), navigation.addEventListener("navigatesuccess", s), navigation.addEventListener("navigateerror", s), setTimeout(o, 100), function() {
          u = true, navigation.removeEventListener("navigate", i), navigation.removeEventListener("navigatesuccess", s), navigation.removeEventListener("navigateerror", s), d !== null && (d(), d = null);
        };
      }
    }
    function Gh(i) {
      this._internalRoot = i;
    }
    ic.prototype.render = Gh.prototype.render = function(i) {
      var s = this._internalRoot;
      if (s === null) throw Error(n(409));
      var o = s.current, u = ri();
      Qb(o, u, i, s, null, null);
    }, ic.prototype.unmount = Gh.prototype.unmount = function() {
      var i = this._internalRoot;
      if (i !== null) {
        this._internalRoot = null;
        var s = i.containerInfo;
        Qb(i.current, 2, null, i, null, null), Lo(), s[Kl] = null;
      }
    };
    function ic(i) {
      this._internalRoot = i;
    }
    ic.prototype.unstable_scheduleHydration = function(i) {
      if (i) {
        var s = fg();
        i = {
          blockedOn: null,
          target: i,
          priority: s
        };
        for (var o = 0; o < Jn.length && s !== 0 && s < Jn[o].priority; o++) ;
        Jn.splice(o, 0, i), o === 0 && Ib(i);
      }
    };
    var iy = e.version;
    if (iy !== "19.2.1") throw Error(n(527, iy, "19.2.1"));
    W.findDOMNode = function(i) {
      var s = i._reactInternals;
      if (s === void 0) throw typeof i.render == "function" ? Error(n(188)) : (i = Object.keys(i).join(","), Error(n(268, i)));
      return i = g(s), i = i !== null ? p(i) : null, i = i === null ? null : i.stateNode, i;
    };
    var k_ = {
      bundleType: 0,
      version: "19.2.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: R,
      reconcilerVersion: "19.2.1"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var nc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!nc.isDisabled && nc.supportsFiber) try {
        tr = nc.inject(k_), It = nc;
      } catch {
      }
    }
    return Zr.createRoot = function(i, s) {
      if (!r(i)) throw Error(n(299));
      var o = false, u = "", d = c0, m = u0, y = f0;
      return s != null && (s.unstable_strictMode === true && (o = true), s.identifierPrefix !== void 0 && (u = s.identifierPrefix), s.onUncaughtError !== void 0 && (d = s.onUncaughtError), s.onCaughtError !== void 0 && (m = s.onCaughtError), s.onRecoverableError !== void 0 && (y = s.onRecoverableError)), s = Kb(i, 1, false, null, null, o, u, null, d, m, y, ty), i[Kl] = s.current, Ah(i), new Gh(s);
    }, Zr.hydrateRoot = function(i, s, o) {
      if (!r(i)) throw Error(n(299));
      var u = false, d = "", m = c0, y = u0, w = f0, A = null;
      return o != null && (o.unstable_strictMode === true && (u = true), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onUncaughtError !== void 0 && (m = o.onUncaughtError), o.onCaughtError !== void 0 && (y = o.onCaughtError), o.onRecoverableError !== void 0 && (w = o.onRecoverableError), o.formState !== void 0 && (A = o.formState)), s = Kb(i, 1, true, s, o ?? null, u, d, A, m, y, w, ty), s.context = Xb(null), o = s.current, u = ri(), u = Bu(u), d = zn(u), d.callback = null, Nn(o, d, u), o = u, s.current.lanes = o, nr(s, o), Ui(s), i[Kl] = s.current, Ah(i), new ic(s);
    }, Zr.version = "19.2.1", Zr;
  }
  var hy;
  function L_() {
    if (hy) return Qh.exports;
    hy = 1;
    function l() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (e) {
        console.error(e);
      }
    }
    return l(), Qh.exports = N_(), Qh.exports;
  }
  var H_ = L_();
  const U_ = "/bithoven/ide/assets/bithoven_bg-BM2Ia1tD.wasm", V_ = async (l = {}, e) => {
    let t;
    if (e.startsWith("data:")) {
      const n = e.replace(/^data:.*?base64,/, "");
      let r;
      if (typeof Buffer == "function" && typeof Buffer.from == "function") r = Buffer.from(n, "base64");
      else if (typeof atob == "function") {
        const a = atob(n);
        r = new Uint8Array(a.length);
        for (let c = 0; c < a.length; c++) r[c] = a.charCodeAt(c);
      } else throw new Error("Cannot decode base64-encoded data URL");
      t = await WebAssembly.instantiate(r, l);
    } else {
      const n = await fetch(e), r = n.headers.get("Content-Type") || "";
      if ("instantiateStreaming" in WebAssembly && r.startsWith("application/wasm")) t = await WebAssembly.instantiateStreaming(n, l);
      else {
        const a = await n.arrayBuffer();
        t = await WebAssembly.instantiate(a, l);
      }
    }
    return t.instance.exports;
  };
  class qs {
    static __wrap(e) {
      const t = Object.create(qs.prototype);
      return t.__wbg_ptr = e, Fh.register(t, t.__wbg_ptr, t), t;
    }
    __destroy_into_raw() {
      const e = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Fh.unregister(this), e;
    }
    free() {
      const e = this.__destroy_into_raw();
      Te.__wbg_bithovenoutput_free(e, 0);
    }
    get asm() {
      let e, t;
      try {
        const n = Te.bithovenoutput_asm(this.__wbg_ptr);
        return e = n[0], t = n[1], js(n[0], n[1]);
      } finally {
        Te.__wbindgen_free(e, t, 1);
      }
    }
    get bytes() {
      const e = Te.bithovenoutput_bytes(this.__wbg_ptr);
      var t = av(e[0], e[1]).slice();
      return Te.__wbindgen_free(e[0], e[1] * 1, 1), t;
    }
    static from_object(e) {
      const t = Te.bithovenoutput_from_object(e);
      return qs.__wrap(t);
    }
    get hex() {
      let e, t;
      try {
        const n = Te.bithovenoutput_hex(this.__wbg_ptr);
        return e = n[0], t = n[1], js(n[0], n[1]);
      } finally {
        Te.__wbindgen_free(e, t, 1);
      }
    }
    constructor(e, t, n) {
      const r = Ys(e, Te.__wbindgen_malloc, Te.__wbindgen_realloc), a = Ji, c = Ys(t, Te.__wbindgen_malloc, Te.__wbindgen_realloc), f = Ji, h = TA(n, Te.__wbindgen_malloc), g = Ji, p = Te.bithovenoutput_new(r, a, c, f, h, g);
      return this.__wbg_ptr = p, Fh.register(this, this.__wbg_ptr, this), this;
    }
    to_object() {
      return Te.bithovenoutput_to_object(this.__wbg_ptr);
    }
  }
  Symbol.dispose && (qs.prototype[Symbol.dispose] = qs.prototype.free);
  function q_(l) {
    const e = Ys(l, Te.__wbindgen_malloc, Te.__wbindgen_realloc), t = Ji, n = Te.compile_program(e, t);
    if (n[2]) throw DA(n[1]);
    return qs.__wrap(n[0]);
  }
  function j_(l, e) {
    return Error(js(l, e));
  }
  function Y_(l) {
    return Number(l);
  }
  function G_(l, e) {
    const t = String(e), n = Ys(t, Te.__wbindgen_malloc, Te.__wbindgen_realloc), r = Ji;
    ll().setInt32(l + 4, r, true), ll().setInt32(l + 0, n, true);
  }
  function K_(l) {
    const e = l, t = typeof e == "boolean" ? e : void 0;
    return Yc(t) ? 16777215 : t ? 1 : 0;
  }
  function X_(l, e) {
    const t = kd(e), n = Ys(t, Te.__wbindgen_malloc, Te.__wbindgen_realloc), r = Ji;
    ll().setInt32(l + 4, r, true), ll().setInt32(l + 0, n, true);
  }
  function Q_(l, e) {
    return l in e;
  }
  function W_(l) {
    return typeof l == "function";
  }
  function Z_(l) {
    const e = l;
    return typeof e == "object" && e !== null;
  }
  function J_(l) {
    return l === void 0;
  }
  function F_(l, e) {
    return l == e;
  }
  function P_(l, e) {
    const t = e, n = typeof t == "number" ? t : void 0;
    ll().setFloat64(l + 8, Yc(n) ? 0 : n, true), ll().setInt32(l + 0, !Yc(n), true);
  }
  function I_(l, e) {
    const t = e, n = typeof t == "string" ? t : void 0;
    var r = Yc(n) ? 0 : Ys(n, Te.__wbindgen_malloc, Te.__wbindgen_realloc), a = Ji;
    ll().setInt32(l + 4, a, true), ll().setInt32(l + 0, r, true);
  }
  function $_(l, e) {
    throw new Error(js(l, e));
  }
  function eA() {
    return fu(function(l, e) {
      return l.call(e);
    }, arguments);
  }
  function tA(l) {
    return l.done;
  }
  function iA() {
    return fu(function(l, e) {
      return Reflect.get(l, e);
    }, arguments);
  }
  function nA(l, e) {
    return l[e >>> 0];
  }
  function lA(l, e) {
    return l[e];
  }
  function sA(l) {
    let e;
    try {
      e = l instanceof ArrayBuffer;
    } catch {
      e = false;
    }
    return e;
  }
  function rA(l) {
    let e;
    try {
      e = l instanceof Uint8Array;
    } catch {
      e = false;
    }
    return e;
  }
  function aA(l) {
    return Array.isArray(l);
  }
  function oA(l) {
    return Number.isSafeInteger(l);
  }
  function cA() {
    return Symbol.iterator;
  }
  function uA(l) {
    return l.length;
  }
  function fA(l) {
    return l.length;
  }
  function hA(l) {
    return new Uint8Array(l);
  }
  function dA(l, e) {
    return new Error(js(l, e));
  }
  function mA() {
    return new Object();
  }
  function gA() {
    return new Array();
  }
  function pA(l) {
    return l.next;
  }
  function bA() {
    return fu(function(l) {
      return l.next();
    }, arguments);
  }
  function yA(l, e, t) {
    Uint8Array.prototype.set.call(av(l, e), t);
  }
  function vA(l, e, t) {
    l[e >>> 0] = t;
  }
  function SA(l, e, t) {
    l[e] = t;
  }
  function wA() {
    return fu(function(l, e, t) {
      return Reflect.set(l, e, t);
    }, arguments);
  }
  function xA(l) {
    return l.value;
  }
  function _A(l) {
    return l;
  }
  function AA(l, e) {
    return js(l, e);
  }
  function CA(l) {
    return BigInt.asUintN(64, l);
  }
  function kA() {
    const l = Te.__wbindgen_externrefs, e = l.grow(4);
    l.set(0, void 0), l.set(e + 0, void 0), l.set(e + 1, null), l.set(e + 2, true), l.set(e + 3, false);
  }
  const Fh = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((l) => Te.__wbg_bithovenoutput_free(l, 1));
  function MA(l) {
    const e = Te.__externref_table_alloc();
    return Te.__wbindgen_externrefs.set(e, l), e;
  }
  function kd(l) {
    const e = typeof l;
    if (e == "number" || e == "boolean" || l == null) return `${l}`;
    if (e == "string") return `"${l}"`;
    if (e == "symbol") {
      const r = l.description;
      return r == null ? "Symbol" : `Symbol(${r})`;
    }
    if (e == "function") {
      const r = l.name;
      return typeof r == "string" && r.length > 0 ? `Function(${r})` : "Function";
    }
    if (Array.isArray(l)) {
      const r = l.length;
      let a = "[";
      r > 0 && (a += kd(l[0]));
      for (let c = 1; c < r; c++) a += ", " + kd(l[c]);
      return a += "]", a;
    }
    const t = /\[object ([^\]]+)\]/.exec(toString.call(l));
    let n;
    if (t && t.length > 1) n = t[1];
    else return toString.call(l);
    if (n == "Object") try {
      return "Object(" + JSON.stringify(l) + ")";
    } catch {
      return "Object";
    }
    return l instanceof Error ? `${l.name}: ${l.message}
${l.stack}` : n;
  }
  function av(l, e) {
    return l = l >>> 0, zs().subarray(l / 1, l / 1 + e);
  }
  let Ts = null;
  function ll() {
    return (Ts === null || Ts.buffer.detached === true || Ts.buffer.detached === void 0 && Ts.buffer !== Te.memory.buffer) && (Ts = new DataView(Te.memory.buffer)), Ts;
  }
  function js(l, e) {
    return OA(l >>> 0, e);
  }
  let lc = null;
  function zs() {
    return (lc === null || lc.byteLength === 0) && (lc = new Uint8Array(Te.memory.buffer)), lc;
  }
  function fu(l, e) {
    try {
      return l.apply(this, e);
    } catch (t) {
      const n = MA(t);
      Te.__wbindgen_exn_store(n);
    }
  }
  function Yc(l) {
    return l == null;
  }
  function TA(l, e) {
    const t = e(l.length * 1, 1) >>> 0;
    return zs().set(l, t / 1), Ji = l.length, t;
  }
  function Ys(l, e, t) {
    if (t === void 0) {
      const f = sa.encode(l), h = e(f.length, 1) >>> 0;
      return zs().subarray(h, h + f.length).set(f), Ji = f.length, h;
    }
    let n = l.length, r = e(n, 1) >>> 0;
    const a = zs();
    let c = 0;
    for (; c < n; c++) {
      const f = l.charCodeAt(c);
      if (f > 127) break;
      a[r + c] = f;
    }
    if (c !== n) {
      c !== 0 && (l = l.slice(c)), r = t(r, n, n = c + l.length * 3, 1) >>> 0;
      const f = zs().subarray(r + c, r + n), h = sa.encodeInto(l, f);
      c += h.written, r = t(r, n, c, 1) >>> 0;
    }
    return Ji = c, r;
  }
  function DA(l) {
    const e = Te.__wbindgen_externrefs.get(l);
    return Te.__externref_table_dealloc(l), e;
  }
  let Oc = new TextDecoder("utf-8", {
    ignoreBOM: true,
    fatal: true
  });
  Oc.decode();
  const EA = 2146435072;
  let Ph = 0;
  function OA(l, e) {
    return Ph += e, Ph >= EA && (Oc = new TextDecoder("utf-8", {
      ignoreBOM: true,
      fatal: true
    }), Oc.decode(), Ph = e), Oc.decode(zs().subarray(l, l + e));
  }
  const sa = new TextEncoder();
  "encodeInto" in sa || (sa.encodeInto = function(l, e) {
    const t = sa.encode(l);
    return e.set(t), {
      read: l.length,
      written: t.length
    };
  });
  let Ji = 0, Te;
  function BA(l) {
    Te = l;
  }
  URL = globalThis.URL;
  const $e = await V_({
    "./bithoven_bg.js": {
      __wbg_length_4e1adc0d42e23620: fA,
      __wbg_get_unchecked_363572bdd397d473: nA,
      __wbg_next_f31ecb8646d2c605: bA,
      __wbg_done_cffed884d87aa22e: tA,
      __wbg_value_c227f843d21da141: xA,
      __wbg_set_13d25b81ab403f5e: vA,
      __wbg_get_with_ref_key_6412cf3094599694: lA,
      __wbg_set_6be42768c690e380: SA,
      __wbg_String_8564e559799eccda: G_,
      __wbg_iterator_22ddeb808cf55a6f: cA,
      __wbg_get_6cf5a4d4d8ad3c5a: iA,
      __wbg_call_269c5566fbede3eb: eA,
      __wbg_next_95053e306b1c3aed: pA,
      __wbg_new_bebc3f4757acf305: mA,
      __wbg_new_ffa92086ea89f79c: gA,
      __wbg_isArray_5674713bb7b79043: aA,
      __wbg_new_a32a1ab6c6655abe: dA,
      __wbg_isSafeInteger_8f51c743827d1ec5: oA,
      __wbg_length_31bdaf014f5fbde2: uA,
      __wbg_prototypesetcall_ae9f5e7459250748: yA,
      __wbg_new_1da3429bc3c4541c: hA,
      __wbg_instanceof_ArrayBuffer_d4ff01f8247925ae: sA,
      __wbg_instanceof_Uint8Array_598adc0fef426aa8: rA,
      __wbg_set_a377297433dfea63: wA,
      __wbg___wbindgen_number_get_1dc732b810cb937c: P_,
      __wbg___wbindgen_in_50072d4d6e45c193: Q_,
      __wbg___wbindgen_throw_5d9e815e6fdf150f: $_,
      __wbg_Number_c54e7112a3fa7e3e: Y_,
      __wbg_Error_67e7344beaa85059: j_,
      __wbg___wbindgen_is_object_edb6b15aa3afe12e: Z_,
      __wbg___wbindgen_string_get_92ab86bb19cbc12f: I_,
      __wbg___wbindgen_boolean_get_7a12af2b3f899c5a: K_,
      __wbg___wbindgen_is_function_fcda5e3902d732fe: W_,
      __wbg___wbindgen_is_undefined_8c687d0b90d5b524: J_,
      __wbg___wbindgen_jsval_loose_eq_3c30021c243b64cd: F_,
      __wbg___wbindgen_debug_string_0e68cf47c9cbd9b0: X_,
      __wbindgen_init_externref_table: kA,
      __wbindgen_generic_0000000000000001: _A,
      __wbindgen_generic_0000000000000002: AA,
      __wbindgen_generic_0000000000000003: CA
    }
  }, U_), RA = $e.memory, zA = $e.__wbg_bithovenoutput_free, NA = $e.bithovenoutput_asm, LA = $e.bithovenoutput_bytes, HA = $e.bithovenoutput_from_object, UA = $e.bithovenoutput_hex, VA = $e.bithovenoutput_new, qA = $e.bithovenoutput_to_object, jA = $e.compile_program, YA = $e.rustsecp256k1_v0_10_0_default_error_callback_fn, GA = $e.rustsecp256k1_v0_10_0_default_illegal_callback_fn, KA = $e.rustsecp256k1_v0_10_0_context_destroy, XA = $e.rustsecp256k1_v0_10_0_context_create, QA = $e.__abort_handler, WA = $e.__instance_terminated, ZA = $e.__wbindgen_malloc, JA = $e.__wbindgen_realloc, FA = $e.__wbindgen_exn_store, PA = $e.__externref_table_alloc, IA = $e.__wbindgen_externrefs, $A = $e.__wbindgen_free, eC = $e.__externref_table_dealloc, ov = $e.__wbindgen_start, tC = Object.freeze(Object.defineProperty({
    __proto__: null,
    __abort_handler: QA,
    __externref_table_alloc: PA,
    __externref_table_dealloc: eC,
    __instance_terminated: WA,
    __wbg_bithovenoutput_free: zA,
    __wbindgen_exn_store: FA,
    __wbindgen_externrefs: IA,
    __wbindgen_free: $A,
    __wbindgen_malloc: ZA,
    __wbindgen_realloc: JA,
    __wbindgen_start: ov,
    bithovenoutput_asm: NA,
    bithovenoutput_bytes: LA,
    bithovenoutput_from_object: HA,
    bithovenoutput_hex: UA,
    bithovenoutput_new: VA,
    bithovenoutput_to_object: qA,
    compile_program: jA,
    memory: RA,
    rustsecp256k1_v0_10_0_context_create: XA,
    rustsecp256k1_v0_10_0_context_destroy: KA,
    rustsecp256k1_v0_10_0_default_error_callback_fn: YA,
    rustsecp256k1_v0_10_0_default_illegal_callback_fn: GA
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  BA(tC);
  ov();
  function Md() {
    return Md = Object.assign ? Object.assign.bind() : function(l) {
      for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e];
        for (var n in t) ({}).hasOwnProperty.call(t, n) && (l[n] = t[n]);
      }
      return l;
    }, Md.apply(null, arguments);
  }
  function iC(l, e) {
    if (l == null) return {};
    var t = {};
    for (var n in l) if ({}.hasOwnProperty.call(l, n)) {
      if (e.indexOf(n) !== -1) continue;
      t[n] = l[n];
    }
    return t;
  }
  let Td = [], cv = [];
  (() => {
    let l = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((e) => e ? parseInt(e, 36) : 1);
    for (let e = 0, t = 0; e < l.length; e++) (e % 2 ? cv : Td).push(t = t + l[e]);
  })();
  function nC(l) {
    if (l < 768) return false;
    for (let e = 0, t = Td.length; ; ) {
      let n = e + t >> 1;
      if (l < Td[n]) t = n;
      else if (l >= cv[n]) e = n + 1;
      else return true;
      if (e == t) return false;
    }
  }
  function dy(l) {
    return l >= 127462 && l <= 127487;
  }
  const my = 8205;
  function lC(l, e, t = true, n = true) {
    return (t ? uv : sC)(l, e, n);
  }
  function uv(l, e, t) {
    if (e == l.length) return e;
    e && fv(l.charCodeAt(e)) && hv(l.charCodeAt(e - 1)) && e--;
    let n = Ih(l, e);
    for (e += gy(n); e < l.length; ) {
      let r = Ih(l, e);
      if (n == my || r == my || t && nC(r)) e += gy(r), n = r;
      else if (dy(r)) {
        let a = 0, c = e - 2;
        for (; c >= 0 && dy(Ih(l, c)); ) a++, c -= 2;
        if (a % 2 == 0) break;
        e += 2;
      } else break;
    }
    return e;
  }
  function sC(l, e, t) {
    for (; e > 0; ) {
      let n = uv(l, e - 2, t);
      if (n < e) return n;
      e--;
    }
    return 0;
  }
  function Ih(l, e) {
    let t = l.charCodeAt(e);
    if (!hv(t) || e + 1 == l.length) return t;
    let n = l.charCodeAt(e + 1);
    return fv(n) ? (t - 55296 << 10) + (n - 56320) + 65536 : t;
  }
  function fv(l) {
    return l >= 56320 && l < 57344;
  }
  function hv(l) {
    return l >= 55296 && l < 56320;
  }
  function gy(l) {
    return l < 65536 ? 1 : 2;
  }
  class Re {
    lineAt(e) {
      if (e < 0 || e > this.length) throw new RangeError(`Invalid position ${e} in document of length ${this.length}`);
      return this.lineInner(e, false, 1, 0);
    }
    line(e) {
      if (e < 1 || e > this.lines) throw new RangeError(`Invalid line number ${e} in ${this.lines}-line document`);
      return this.lineInner(e, true, 1, 0);
    }
    replace(e, t, n) {
      [e, t] = Gs(this, e, t);
      let r = [];
      return this.decompose(0, e, r, 2), n.length && n.decompose(0, n.length, r, 3), this.decompose(t, this.length, r, 1), Gi.from(r, this.length - (t - e) + n.length);
    }
    append(e) {
      return this.replace(this.length, this.length, e);
    }
    slice(e, t = this.length) {
      [e, t] = Gs(this, e, t);
      let n = [];
      return this.decompose(e, t, n, 0), Gi.from(n, t - e);
    }
    eq(e) {
      if (e == this) return true;
      if (e.length != this.length || e.lines != this.lines) return false;
      let t = this.scanIdentical(e, 1), n = this.length - this.scanIdentical(e, -1), r = new ra(this), a = new ra(e);
      for (let c = t, f = t; ; ) {
        if (r.next(c), a.next(c), c = 0, r.lineBreak != a.lineBreak || r.done != a.done || r.value != a.value) return false;
        if (f += r.value.length, r.done || f >= n) return true;
      }
    }
    iter(e = 1) {
      return new ra(this, e);
    }
    iterRange(e, t = this.length) {
      return new dv(this, e, t);
    }
    iterLines(e, t) {
      let n;
      if (e == null) n = this.iter();
      else {
        t == null && (t = this.lines + 1);
        let r = this.line(e).from;
        n = this.iterRange(r, Math.max(r, t == this.lines + 1 ? this.length : t <= 1 ? 0 : this.line(t - 1).to));
      }
      return new mv(n);
    }
    toString() {
      return this.sliceString(0);
    }
    toJSON() {
      let e = [];
      return this.flatten(e), e;
    }
    constructor() {
    }
    static of(e) {
      if (e.length == 0) throw new RangeError("A document must have at least one line");
      return e.length == 1 && !e[0] ? Re.empty : e.length <= 32 ? new rt(e) : Gi.from(rt.split(e, []));
    }
  }
  class rt extends Re {
    constructor(e, t = rC(e)) {
      super(), this.text = e, this.length = t;
    }
    get lines() {
      return this.text.length;
    }
    get children() {
      return null;
    }
    lineInner(e, t, n, r) {
      for (let a = 0; ; a++) {
        let c = this.text[a], f = r + c.length;
        if ((t ? n : f) >= e) return new aC(r, f, n, c);
        r = f + 1, n++;
      }
    }
    decompose(e, t, n, r) {
      let a = e <= 0 && t >= this.length ? this : new rt(py(this.text, e, t), Math.min(t, this.length) - Math.max(0, e));
      if (r & 1) {
        let c = n.pop(), f = Bc(a.text, c.text.slice(), 0, a.length);
        if (f.length <= 32) n.push(new rt(f, c.length + a.length));
        else {
          let h = f.length >> 1;
          n.push(new rt(f.slice(0, h)), new rt(f.slice(h)));
        }
      } else n.push(a);
    }
    replace(e, t, n) {
      if (!(n instanceof rt)) return super.replace(e, t, n);
      [e, t] = Gs(this, e, t);
      let r = Bc(this.text, Bc(n.text, py(this.text, 0, e)), t), a = this.length + n.length - (t - e);
      return r.length <= 32 ? new rt(r, a) : Gi.from(rt.split(r, []), a);
    }
    sliceString(e, t = this.length, n = `
`) {
      [e, t] = Gs(this, e, t);
      let r = "";
      for (let a = 0, c = 0; a <= t && c < this.text.length; c++) {
        let f = this.text[c], h = a + f.length;
        a > e && c && (r += n), e < h && t > a && (r += f.slice(Math.max(0, e - a), t - a)), a = h + 1;
      }
      return r;
    }
    flatten(e) {
      for (let t of this.text) e.push(t);
    }
    scanIdentical() {
      return 0;
    }
    static split(e, t) {
      let n = [], r = -1;
      for (let a of e) n.push(a), r += a.length + 1, n.length == 32 && (t.push(new rt(n, r)), n = [], r = -1);
      return r > -1 && t.push(new rt(n, r)), t;
    }
  }
  class Gi extends Re {
    constructor(e, t) {
      super(), this.children = e, this.length = t, this.lines = 0;
      for (let n of e) this.lines += n.lines;
    }
    lineInner(e, t, n, r) {
      for (let a = 0; ; a++) {
        let c = this.children[a], f = r + c.length, h = n + c.lines - 1;
        if ((t ? h : f) >= e) return c.lineInner(e, t, n, r);
        r = f + 1, n = h + 1;
      }
    }
    decompose(e, t, n, r) {
      for (let a = 0, c = 0; c <= t && a < this.children.length; a++) {
        let f = this.children[a], h = c + f.length;
        if (e <= h && t >= c) {
          let g = r & ((c <= e ? 1 : 0) | (h >= t ? 2 : 0));
          c >= e && h <= t && !g ? n.push(f) : f.decompose(e - c, t - c, n, g);
        }
        c = h + 1;
      }
    }
    replace(e, t, n) {
      if ([e, t] = Gs(this, e, t), n.lines < this.lines) for (let r = 0, a = 0; r < this.children.length; r++) {
        let c = this.children[r], f = a + c.length;
        if (e >= a && t <= f) {
          let h = c.replace(e - a, t - a, n), g = this.lines - c.lines + h.lines;
          if (h.lines < g >> 4 && h.lines > g >> 6) {
            let p = this.children.slice();
            return p[r] = h, new Gi(p, this.length - (t - e) + n.length);
          }
          return super.replace(a, f, h);
        }
        a = f + 1;
      }
      return super.replace(e, t, n);
    }
    sliceString(e, t = this.length, n = `
`) {
      [e, t] = Gs(this, e, t);
      let r = "";
      for (let a = 0, c = 0; a < this.children.length && c <= t; a++) {
        let f = this.children[a], h = c + f.length;
        c > e && a && (r += n), e < h && t > c && (r += f.sliceString(e - c, t - c, n)), c = h + 1;
      }
      return r;
    }
    flatten(e) {
      for (let t of this.children) t.flatten(e);
    }
    scanIdentical(e, t) {
      if (!(e instanceof Gi)) return 0;
      let n = 0, [r, a, c, f] = t > 0 ? [
        0,
        0,
        this.children.length,
        e.children.length
      ] : [
        this.children.length - 1,
        e.children.length - 1,
        -1,
        -1
      ];
      for (; ; r += t, a += t) {
        if (r == c || a == f) return n;
        let h = this.children[r], g = e.children[a];
        if (h != g) return n + h.scanIdentical(g, t);
        n += h.length + 1;
      }
    }
    static from(e, t = e.reduce((n, r) => n + r.length + 1, -1)) {
      let n = 0;
      for (let S of e) n += S.lines;
      if (n < 32) {
        let S = [];
        for (let x of e) x.flatten(S);
        return new rt(S, t);
      }
      let r = Math.max(32, n >> 5), a = r << 1, c = r >> 1, f = [], h = 0, g = -1, p = [];
      function b(S) {
        let x;
        if (S.lines > a && S instanceof Gi) for (let _ of S.children) b(_);
        else S.lines > c && (h > c || !h) ? (v(), f.push(S)) : S instanceof rt && h && (x = p[p.length - 1]) instanceof rt && S.lines + x.lines <= 32 ? (h += S.lines, g += S.length + 1, p[p.length - 1] = new rt(x.text.concat(S.text), x.length + 1 + S.length)) : (h + S.lines > r && v(), h += S.lines, g += S.length + 1, p.push(S));
      }
      function v() {
        h != 0 && (f.push(p.length == 1 ? p[0] : Gi.from(p, g)), g = -1, h = p.length = 0);
      }
      for (let S of e) b(S);
      return v(), f.length == 1 ? f[0] : new Gi(f, t);
    }
  }
  Re.empty = new rt([
    ""
  ], 0);
  function rC(l) {
    let e = -1;
    for (let t of l) e += t.length + 1;
    return e;
  }
  function Bc(l, e, t = 0, n = 1e9) {
    for (let r = 0, a = 0, c = true; a < l.length && r <= n; a++) {
      let f = l[a], h = r + f.length;
      h >= t && (h > n && (f = f.slice(0, n - r)), r < t && (f = f.slice(t - r)), c ? (e[e.length - 1] += f, c = false) : e.push(f)), r = h + 1;
    }
    return e;
  }
  function py(l, e, t) {
    return Bc(l, [
      ""
    ], e, t);
  }
  class ra {
    constructor(e, t = 1) {
      this.dir = t, this.done = false, this.lineBreak = false, this.value = "", this.nodes = [
        e
      ], this.offsets = [
        t > 0 ? 1 : (e instanceof rt ? e.text.length : e.children.length) << 1
      ];
    }
    nextInner(e, t) {
      for (this.done = this.lineBreak = false; ; ) {
        let n = this.nodes.length - 1, r = this.nodes[n], a = this.offsets[n], c = a >> 1, f = r instanceof rt ? r.text.length : r.children.length;
        if (c == (t > 0 ? f : 0)) {
          if (n == 0) return this.done = true, this.value = "", this;
          t > 0 && this.offsets[n - 1]++, this.nodes.pop(), this.offsets.pop();
        } else if ((a & 1) == (t > 0 ? 0 : 1)) {
          if (this.offsets[n] += t, e == 0) return this.lineBreak = true, this.value = `
`, this;
          e--;
        } else if (r instanceof rt) {
          let h = r.text[c + (t < 0 ? -1 : 0)];
          if (this.offsets[n] += t, h.length > Math.max(0, e)) return this.value = e == 0 ? h : t > 0 ? h.slice(e) : h.slice(0, h.length - e), this;
          e -= h.length;
        } else {
          let h = r.children[c + (t < 0 ? -1 : 0)];
          e > h.length ? (e -= h.length, this.offsets[n] += t) : (t < 0 && this.offsets[n]--, this.nodes.push(h), this.offsets.push(t > 0 ? 1 : (h instanceof rt ? h.text.length : h.children.length) << 1));
        }
      }
    }
    next(e = 0) {
      return e < 0 && (this.nextInner(-e, -this.dir), e = this.value.length), this.nextInner(e, this.dir);
    }
  }
  class dv {
    constructor(e, t, n) {
      this.value = "", this.done = false, this.cursor = new ra(e, t > n ? -1 : 1), this.pos = t > n ? e.length : 0, this.from = Math.min(t, n), this.to = Math.max(t, n);
    }
    nextInner(e, t) {
      if (t < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = true, this;
      e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos);
      let n = t < 0 ? this.pos - this.from : this.to - this.pos;
      e > n && (e = n), n -= e;
      let { value: r } = this.cursor.next(e);
      return this.pos += (r.length + e) * t, this.value = r.length <= n ? r : t < 0 ? r.slice(r.length - n) : r.slice(0, n), this.done = !this.value, this;
    }
    next(e = 0) {
      return e < 0 ? e = Math.max(e, this.from - this.pos) : e > 0 && (e = Math.min(e, this.to - this.pos)), this.nextInner(e, this.cursor.dir);
    }
    get lineBreak() {
      return this.cursor.lineBreak && this.value != "";
    }
  }
  class mv {
    constructor(e) {
      this.inner = e, this.afterBreak = true, this.value = "", this.done = false;
    }
    next(e = 0) {
      let { done: t, lineBreak: n, value: r } = this.inner.next(e);
      return t && this.afterBreak ? (this.value = "", this.afterBreak = false) : t ? (this.done = true, this.value = "") : n ? this.afterBreak ? this.value = "" : (this.afterBreak = true, this.next()) : (this.value = r, this.afterBreak = false), this;
    }
    get lineBreak() {
      return false;
    }
  }
  typeof Symbol < "u" && (Re.prototype[Symbol.iterator] = function() {
    return this.iter();
  }, ra.prototype[Symbol.iterator] = dv.prototype[Symbol.iterator] = mv.prototype[Symbol.iterator] = function() {
    return this;
  });
  class aC {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.number = n, this.text = r;
    }
    get length() {
      return this.to - this.from;
    }
  }
  function Gs(l, e, t) {
    return e = Math.max(0, Math.min(l.length, e)), [
      e,
      Math.max(e, Math.min(l.length, t))
    ];
  }
  function kt(l, e, t = true, n = true) {
    return lC(l, e, t, n);
  }
  function oC(l) {
    return l >= 56320 && l < 57344;
  }
  function cC(l) {
    return l >= 55296 && l < 56320;
  }
  function Wt(l, e) {
    let t = l.charCodeAt(e);
    if (!cC(t) || e + 1 == l.length) return t;
    let n = l.charCodeAt(e + 1);
    return oC(n) ? (t - 55296 << 10) + (n - 56320) + 65536 : t;
  }
  function Cm(l) {
    return l <= 65535 ? String.fromCharCode(l) : (l -= 65536, String.fromCharCode((l >> 10) + 55296, (l & 1023) + 56320));
  }
  function Ki(l) {
    return l < 65536 ? 1 : 2;
  }
  const Dd = /\r\n?|\n/;
  var Ht = (function(l) {
    return l[l.Simple = 0] = "Simple", l[l.TrackDel = 1] = "TrackDel", l[l.TrackBefore = 2] = "TrackBefore", l[l.TrackAfter = 3] = "TrackAfter", l;
  })(Ht || (Ht = {}));
  class Fi {
    constructor(e) {
      this.sections = e;
    }
    get length() {
      let e = 0;
      for (let t = 0; t < this.sections.length; t += 2) e += this.sections[t];
      return e;
    }
    get newLength() {
      let e = 0;
      for (let t = 0; t < this.sections.length; t += 2) {
        let n = this.sections[t + 1];
        e += n < 0 ? this.sections[t] : n;
      }
      return e;
    }
    get empty() {
      return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0;
    }
    iterGaps(e) {
      for (let t = 0, n = 0, r = 0; t < this.sections.length; ) {
        let a = this.sections[t++], c = this.sections[t++];
        c < 0 ? (e(n, r, a), r += a) : r += c, n += a;
      }
    }
    iterChangedRanges(e, t = false) {
      Ed(this, e, t);
    }
    get invertedDesc() {
      let e = [];
      for (let t = 0; t < this.sections.length; ) {
        let n = this.sections[t++], r = this.sections[t++];
        r < 0 ? e.push(n, r) : e.push(r, n);
      }
      return new Fi(e);
    }
    composeDesc(e) {
      return this.empty ? e : e.empty ? this : gv(this, e);
    }
    mapDesc(e, t = false) {
      return e.empty ? this : Od(this, e, t);
    }
    mapPos(e, t = -1, n = Ht.Simple) {
      let r = 0, a = 0;
      for (let c = 0; c < this.sections.length; ) {
        let f = this.sections[c++], h = this.sections[c++], g = r + f;
        if (h < 0) {
          if (g > e) return a + (e - r);
          a += f;
        } else {
          if (n != Ht.Simple && g >= e && (n == Ht.TrackDel && r < e && g > e || n == Ht.TrackBefore && r < e || n == Ht.TrackAfter && g > e)) return null;
          if (g > e || g == e && t < 0 && !f) return e == r || t < 0 ? a : a + h;
          a += h;
        }
        r = g;
      }
      if (e > r) throw new RangeError(`Position ${e} is out of range for changeset of length ${r}`);
      return a;
    }
    touchesRange(e, t = e) {
      for (let n = 0, r = 0; n < this.sections.length && r <= t; ) {
        let a = this.sections[n++], c = this.sections[n++], f = r + a;
        if (c >= 0 && r <= t && f >= e) return r < e && f > t ? "cover" : true;
        r = f;
      }
      return false;
    }
    toString() {
      let e = "";
      for (let t = 0; t < this.sections.length; ) {
        let n = this.sections[t++], r = this.sections[t++];
        e += (e ? " " : "") + n + (r >= 0 ? ":" + r : "");
      }
      return e;
    }
    toJSON() {
      return this.sections;
    }
    static fromJSON(e) {
      if (!Array.isArray(e) || e.length % 2 || e.some((t) => typeof t != "number")) throw new RangeError("Invalid JSON representation of ChangeDesc");
      return new Fi(e);
    }
    static create(e) {
      return new Fi(e);
    }
  }
  class dt extends Fi {
    constructor(e, t) {
      super(e), this.inserted = t;
    }
    apply(e) {
      if (this.length != e.length) throw new RangeError("Applying change set to a document with the wrong length");
      return Ed(this, (t, n, r, a, c) => e = e.replace(r, r + (n - t), c), false), e;
    }
    mapDesc(e, t = false) {
      return Od(this, e, t, true);
    }
    invert(e) {
      let t = this.sections.slice(), n = [];
      for (let r = 0, a = 0; r < t.length; r += 2) {
        let c = t[r], f = t[r + 1];
        if (f >= 0) {
          t[r] = f, t[r + 1] = c;
          let h = r >> 1;
          for (; n.length < h; ) n.push(Re.empty);
          n.push(c ? e.slice(a, a + c) : Re.empty);
        }
        a += c;
      }
      return new dt(t, n);
    }
    compose(e) {
      return this.empty ? e : e.empty ? this : gv(this, e, true);
    }
    map(e, t = false) {
      return e.empty ? this : Od(this, e, t, true);
    }
    iterChanges(e, t = false) {
      Ed(this, e, t);
    }
    get desc() {
      return Fi.create(this.sections);
    }
    filter(e) {
      let t = [], n = [], r = [], a = new ma(this);
      e: for (let c = 0, f = 0; ; ) {
        let h = c == e.length ? 1e9 : e[c++];
        for (; f < h || f == h && a.len == 0; ) {
          if (a.done) break e;
          let p = Math.min(a.len, h - f);
          Dt(r, p, -1);
          let b = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
          Dt(t, p, b), b > 0 && el(n, t, a.text), a.forward(p), f += p;
        }
        let g = e[c++];
        for (; f < g; ) {
          if (a.done) break e;
          let p = Math.min(a.len, g - f);
          Dt(t, p, -1), Dt(r, p, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(p), f += p;
        }
      }
      return {
        changes: new dt(t, n),
        filtered: Fi.create(r)
      };
    }
    toJSON() {
      let e = [];
      for (let t = 0; t < this.sections.length; t += 2) {
        let n = this.sections[t], r = this.sections[t + 1];
        r < 0 ? e.push(n) : r == 0 ? e.push([
          n
        ]) : e.push([
          n
        ].concat(this.inserted[t >> 1].toJSON()));
      }
      return e;
    }
    static of(e, t, n) {
      let r = [], a = [], c = 0, f = null;
      function h(p = false) {
        if (!p && !r.length) return;
        c < t && Dt(r, t - c, -1);
        let b = new dt(r, a);
        f = f ? f.compose(b.map(f)) : b, r = [], a = [], c = 0;
      }
      function g(p) {
        if (Array.isArray(p)) for (let b of p) g(b);
        else if (p instanceof dt) {
          if (p.length != t) throw new RangeError(`Mismatched change set length (got ${p.length}, expected ${t})`);
          h(), f = f ? f.compose(p.map(f)) : p;
        } else {
          let { from: b, to: v = b, insert: S } = p;
          if (b > v || b < 0 || v > t) throw new RangeError(`Invalid change range ${b} to ${v} (in doc of length ${t})`);
          let x = S ? typeof S == "string" ? Re.of(S.split(n || Dd)) : S : Re.empty, _ = x.length;
          if (b == v && _ == 0) return;
          b < c && h(), b > c && Dt(r, b - c, -1), Dt(r, v - b, _), el(a, r, x), c = v;
        }
      }
      return g(e), h(!f), f;
    }
    static empty(e) {
      return new dt(e ? [
        e,
        -1
      ] : [], []);
    }
    static fromJSON(e) {
      if (!Array.isArray(e)) throw new RangeError("Invalid JSON representation of ChangeSet");
      let t = [], n = [];
      for (let r = 0; r < e.length; r++) {
        let a = e[r];
        if (typeof a == "number") t.push(a, -1);
        else {
          if (!Array.isArray(a) || typeof a[0] != "number" || a.some((c, f) => f && typeof c != "string")) throw new RangeError("Invalid JSON representation of ChangeSet");
          if (a.length == 1) t.push(a[0], 0);
          else {
            for (; n.length < r; ) n.push(Re.empty);
            n[r] = Re.of(a.slice(1)), t.push(a[0], n[r].length);
          }
        }
      }
      return new dt(t, n);
    }
    static createSet(e, t) {
      return new dt(e, t);
    }
  }
  function Dt(l, e, t, n = false) {
    if (e == 0 && t <= 0) return;
    let r = l.length - 2;
    r >= 0 && t <= 0 && t == l[r + 1] ? l[r] += e : r >= 0 && e == 0 && l[r] == 0 ? l[r + 1] += t : n ? (l[r] += e, l[r + 1] += t) : l.push(e, t);
  }
  function el(l, e, t) {
    if (t.length == 0) return;
    let n = e.length - 2 >> 1;
    if (n < l.length) l[l.length - 1] = l[l.length - 1].append(t);
    else {
      for (; l.length < n; ) l.push(Re.empty);
      l.push(t);
    }
  }
  function Ed(l, e, t) {
    let n = l.inserted;
    for (let r = 0, a = 0, c = 0; c < l.sections.length; ) {
      let f = l.sections[c++], h = l.sections[c++];
      if (h < 0) r += f, a += f;
      else {
        let g = r, p = a, b = Re.empty;
        for (; g += f, p += h, h && n && (b = b.append(n[c - 2 >> 1])), !(t || c == l.sections.length || l.sections[c + 1] < 0); ) f = l.sections[c++], h = l.sections[c++];
        e(r, g, a, p, b), r = g, a = p;
      }
    }
  }
  function Od(l, e, t, n = false) {
    let r = [], a = n ? [] : null, c = new ma(l), f = new ma(e);
    for (let h = -1; ; ) {
      if (c.done && f.len || f.done && c.len) throw new Error("Mismatched change set lengths");
      if (c.ins == -1 && f.ins == -1) {
        let g = Math.min(c.len, f.len);
        Dt(r, g, -1), c.forward(g), f.forward(g);
      } else if (f.ins >= 0 && (c.ins < 0 || h == c.i || c.off == 0 && (f.len < c.len || f.len == c.len && !t))) {
        let g = f.len;
        for (Dt(r, f.ins, -1); g; ) {
          let p = Math.min(c.len, g);
          c.ins >= 0 && h < c.i && c.len <= p && (Dt(r, 0, c.ins), a && el(a, r, c.text), h = c.i), c.forward(p), g -= p;
        }
        f.next();
      } else if (c.ins >= 0) {
        let g = 0, p = c.len;
        for (; p; ) if (f.ins == -1) {
          let b = Math.min(p, f.len);
          g += b, p -= b, f.forward(b);
        } else if (f.ins == 0 && f.len < p) p -= f.len, f.next();
        else break;
        Dt(r, g, h < c.i ? c.ins : 0), a && h < c.i && el(a, r, c.text), h = c.i, c.forward(c.len - p);
      } else {
        if (c.done && f.done) return a ? dt.createSet(r, a) : Fi.create(r);
        throw new Error("Mismatched change set lengths");
      }
    }
  }
  function gv(l, e, t = false) {
    let n = [], r = t ? [] : null, a = new ma(l), c = new ma(e);
    for (let f = false; ; ) {
      if (a.done && c.done) return r ? dt.createSet(n, r) : Fi.create(n);
      if (a.ins == 0) Dt(n, a.len, 0, f), a.next();
      else if (c.len == 0 && !c.done) Dt(n, 0, c.ins, f), r && el(r, n, c.text), c.next();
      else {
        if (a.done || c.done) throw new Error("Mismatched change set lengths");
        {
          let h = Math.min(a.len2, c.len), g = n.length;
          if (a.ins == -1) {
            let p = c.ins == -1 ? -1 : c.off ? 0 : c.ins;
            Dt(n, h, p, f), r && p && el(r, n, c.text);
          } else c.ins == -1 ? (Dt(n, a.off ? 0 : a.len, h, f), r && el(r, n, a.textBit(h))) : (Dt(n, a.off ? 0 : a.len, c.off ? 0 : c.ins, f), r && !c.off && el(r, n, c.text));
          f = (a.ins > h || c.ins >= 0 && c.len > h) && (f || n.length > g), a.forward2(h), c.forward(h);
        }
      }
    }
  }
  class ma {
    constructor(e) {
      this.set = e, this.i = 0, this.next();
    }
    next() {
      let { sections: e } = this.set;
      this.i < e.length ? (this.len = e[this.i++], this.ins = e[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0;
    }
    get done() {
      return this.ins == -2;
    }
    get len2() {
      return this.ins < 0 ? this.len : this.ins;
    }
    get text() {
      let { inserted: e } = this.set, t = this.i - 2 >> 1;
      return t >= e.length ? Re.empty : e[t];
    }
    textBit(e) {
      let { inserted: t } = this.set, n = this.i - 2 >> 1;
      return n >= t.length && !e ? Re.empty : t[n].slice(this.off, e == null ? void 0 : this.off + e);
    }
    forward(e) {
      e == this.len ? this.next() : (this.len -= e, this.off += e);
    }
    forward2(e) {
      this.ins == -1 ? this.forward(e) : e == this.ins ? this.next() : (this.ins -= e, this.off += e);
    }
  }
  class zl {
    constructor(e, t, n) {
      this.from = e, this.to = t, this.flags = n;
    }
    get anchor() {
      return this.flags & 32 ? this.to : this.from;
    }
    get head() {
      return this.flags & 32 ? this.from : this.to;
    }
    get empty() {
      return this.from == this.to;
    }
    get assoc() {
      return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0;
    }
    get bidiLevel() {
      let e = this.flags & 7;
      return e == 7 ? null : e;
    }
    get goalColumn() {
      let e = this.flags >> 6;
      return e == 16777215 ? void 0 : e;
    }
    map(e, t = -1) {
      let n, r;
      return this.empty ? n = r = e.mapPos(this.from, t) : (n = e.mapPos(this.from, 1), r = e.mapPos(this.to, -1)), n == this.from && r == this.to ? this : new zl(n, r, this.flags);
    }
    extend(e, t = e) {
      if (e <= this.anchor && t >= this.anchor) return X.range(e, t);
      let n = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t;
      return X.range(this.anchor, n);
    }
    eq(e, t = false) {
      return this.anchor == e.anchor && this.head == e.head && (!t || !this.empty || this.assoc == e.assoc);
    }
    toJSON() {
      return {
        anchor: this.anchor,
        head: this.head
      };
    }
    static fromJSON(e) {
      if (!e || typeof e.anchor != "number" || typeof e.head != "number") throw new RangeError("Invalid JSON representation for SelectionRange");
      return X.range(e.anchor, e.head);
    }
    static create(e, t, n) {
      return new zl(e, t, n);
    }
  }
  class X {
    constructor(e, t) {
      this.ranges = e, this.mainIndex = t;
    }
    map(e, t = -1) {
      return e.empty ? this : X.create(this.ranges.map((n) => n.map(e, t)), this.mainIndex);
    }
    eq(e, t = false) {
      if (this.ranges.length != e.ranges.length || this.mainIndex != e.mainIndex) return false;
      for (let n = 0; n < this.ranges.length; n++) if (!this.ranges[n].eq(e.ranges[n], t)) return false;
      return true;
    }
    get main() {
      return this.ranges[this.mainIndex];
    }
    asSingle() {
      return this.ranges.length == 1 ? this : new X([
        this.main
      ], 0);
    }
    addRange(e, t = true) {
      return X.create([
        e
      ].concat(this.ranges), t ? 0 : this.mainIndex + 1);
    }
    replaceRange(e, t = this.mainIndex) {
      let n = this.ranges.slice();
      return n[t] = e, X.create(n, this.mainIndex);
    }
    toJSON() {
      return {
        ranges: this.ranges.map((e) => e.toJSON()),
        main: this.mainIndex
      };
    }
    static fromJSON(e) {
      if (!e || !Array.isArray(e.ranges) || typeof e.main != "number" || e.main >= e.ranges.length) throw new RangeError("Invalid JSON representation for EditorSelection");
      return new X(e.ranges.map((t) => zl.fromJSON(t)), e.main);
    }
    static single(e, t = e) {
      return new X([
        X.range(e, t)
      ], 0);
    }
    static create(e, t = 0) {
      if (e.length == 0) throw new RangeError("A selection needs at least one range");
      for (let n = 0, r = 0; r < e.length; r++) {
        let a = e[r];
        if (a.empty ? a.from <= n : a.from < n) return X.normalized(e.slice(), t);
        n = a.to;
      }
      return new X(e, t);
    }
    static cursor(e, t = 0, n, r) {
      return zl.create(e, e, (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)) | (r ?? 16777215) << 6);
    }
    static range(e, t, n, r) {
      let a = (n ?? 16777215) << 6 | (r == null ? 7 : Math.min(6, r));
      return t < e ? zl.create(t, e, 48 | a) : zl.create(e, t, (t > e ? 8 : 0) | a);
    }
    static normalized(e, t = 0) {
      let n = e[t];
      e.sort((r, a) => r.from - a.from), t = e.indexOf(n);
      for (let r = 1; r < e.length; r++) {
        let a = e[r], c = e[r - 1];
        if (a.empty ? a.from <= c.to : a.from < c.to) {
          let f = c.from, h = Math.max(a.to, c.to);
          r <= t && t--, e.splice(--r, 2, a.anchor > a.head ? X.range(h, f) : X.range(f, h));
        }
      }
      return new X(e, t);
    }
  }
  function pv(l, e) {
    for (let t of l.ranges) if (t.to > e) throw new RangeError("Selection points outside of document");
  }
  let km = 0;
  class te {
    constructor(e, t, n, r, a) {
      this.combine = e, this.compareInput = t, this.compare = n, this.isStatic = r, this.id = km++, this.default = e([]), this.extensions = typeof a == "function" ? a(this) : a;
    }
    get reader() {
      return this;
    }
    static define(e = {}) {
      return new te(e.combine || ((t) => t), e.compareInput || ((t, n) => t === n), e.compare || (e.combine ? (t, n) => t === n : Mm), !!e.static, e.enables);
    }
    of(e) {
      return new Rc([], this, 0, e);
    }
    compute(e, t) {
      if (this.isStatic) throw new Error("Can't compute a static facet");
      return new Rc(e, this, 1, t);
    }
    computeN(e, t) {
      if (this.isStatic) throw new Error("Can't compute a static facet");
      return new Rc(e, this, 2, t);
    }
    from(e, t) {
      return t || (t = (n) => n), this.compute([
        e
      ], (n) => t(n.field(e)));
    }
  }
  function Mm(l, e) {
    return l == e || l.length == e.length && l.every((t, n) => t === e[n]);
  }
  class Rc {
    constructor(e, t, n, r) {
      this.dependencies = e, this.facet = t, this.type = n, this.value = r, this.id = km++;
    }
    dynamicSlot(e) {
      var t;
      let n = this.value, r = this.facet.compareInput, a = this.id, c = e[a] >> 1, f = this.type == 2, h = false, g = false, p = [];
      for (let b of this.dependencies) b == "doc" ? h = true : b == "selection" ? g = true : (((t = e[b.id]) !== null && t !== void 0 ? t : 1) & 1) == 0 && p.push(e[b.id]);
      return {
        create(b) {
          return b.values[c] = n(b), 1;
        },
        update(b, v) {
          if (h && v.docChanged || g && (v.docChanged || v.selection) || Bd(b, p)) {
            let S = n(b);
            if (f ? !by(S, b.values[c], r) : !r(S, b.values[c])) return b.values[c] = S, 1;
          }
          return 0;
        },
        reconfigure: (b, v) => {
          let S, x = v.config.address[a];
          if (x != null) {
            let _ = Kc(v, x);
            if (this.dependencies.every((k) => k instanceof te ? v.facet(k) === b.facet(k) : k instanceof Mt ? v.field(k, false) == b.field(k, false) : true) || (f ? by(S = n(b), _, r) : r(S = n(b), _))) return b.values[c] = _, 0;
          } else S = n(b);
          return b.values[c] = S, 1;
        }
      };
    }
  }
  function by(l, e, t) {
    if (l.length != e.length) return false;
    for (let n = 0; n < l.length; n++) if (!t(l[n], e[n])) return false;
    return true;
  }
  function Bd(l, e) {
    let t = false;
    for (let n of e) aa(l, n) & 1 && (t = true);
    return t;
  }
  function uC(l, e, t) {
    let n = t.map((h) => l[h.id]), r = t.map((h) => h.type), a = n.filter((h) => !(h & 1)), c = l[e.id] >> 1;
    function f(h) {
      let g = [];
      for (let p = 0; p < n.length; p++) {
        let b = Kc(h, n[p]);
        if (r[p] == 2) for (let v of b) g.push(v);
        else g.push(b);
      }
      return e.combine(g);
    }
    return {
      create(h) {
        for (let g of n) aa(h, g);
        return h.values[c] = f(h), 1;
      },
      update(h, g) {
        if (!Bd(h, a)) return 0;
        let p = f(h);
        return e.compare(p, h.values[c]) ? 0 : (h.values[c] = p, 1);
      },
      reconfigure(h, g) {
        let p = Bd(h, n), b = g.config.facets[e.id], v = g.facet(e);
        if (b && !p && Mm(t, b)) return h.values[c] = v, 0;
        let S = f(h);
        return e.compare(S, v) ? (h.values[c] = v, 0) : (h.values[c] = S, 1);
      }
    };
  }
  const sc = te.define({
    static: true
  });
  class Mt {
    constructor(e, t, n, r, a) {
      this.id = e, this.createF = t, this.updateF = n, this.compareF = r, this.spec = a, this.provides = void 0;
    }
    static define(e) {
      let t = new Mt(km++, e.create, e.update, e.compare || ((n, r) => n === r), e);
      return e.provide && (t.provides = e.provide(t)), t;
    }
    create(e) {
      let t = e.facet(sc).find((n) => n.field == this);
      return ((t == null ? void 0 : t.create) || this.createF)(e);
    }
    slot(e) {
      let t = e[this.id] >> 1;
      return {
        create: (n) => (n.values[t] = this.create(n), 1),
        update: (n, r) => {
          let a = n.values[t], c = this.updateF(a, r);
          return this.compareF(a, c) ? 0 : (n.values[t] = c, 1);
        },
        reconfigure: (n, r) => {
          let a = n.facet(sc), c = r.facet(sc), f;
          return (f = a.find((h) => h.field == this)) && f != c.find((h) => h.field == this) ? (n.values[t] = f.create(n), 1) : r.config.address[this.id] != null ? (n.values[t] = r.field(this), 0) : (n.values[t] = this.create(n), 1);
        }
      };
    }
    init(e) {
      return [
        this,
        sc.of({
          field: this,
          create: e
        })
      ];
    }
    get extension() {
      return this;
    }
  }
  const Bl = {
    lowest: 4,
    low: 3,
    default: 2,
    high: 1,
    highest: 0
  };
  function Jr(l) {
    return (e) => new bv(e, l);
  }
  const Gl = {
    highest: Jr(Bl.highest),
    high: Jr(Bl.high),
    default: Jr(Bl.default),
    low: Jr(Bl.low),
    lowest: Jr(Bl.lowest)
  };
  class bv {
    constructor(e, t) {
      this.inner = e, this.prec = t;
    }
  }
  class hu {
    of(e) {
      return new Rd(this, e);
    }
    reconfigure(e) {
      return hu.reconfigure.of({
        compartment: this,
        extension: e
      });
    }
    get(e) {
      return e.config.compartments.get(this);
    }
  }
  class Rd {
    constructor(e, t) {
      this.compartment = e, this.inner = t;
    }
  }
  class Gc {
    constructor(e, t, n, r, a, c) {
      for (this.base = e, this.compartments = t, this.dynamicSlots = n, this.address = r, this.staticValues = a, this.facets = c, this.statusTemplate = []; this.statusTemplate.length < n.length; ) this.statusTemplate.push(0);
    }
    staticFacet(e) {
      let t = this.address[e.id];
      return t == null ? e.default : this.staticValues[t >> 1];
    }
    static resolve(e, t, n) {
      let r = [], a = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ new Map();
      for (let v of fC(e, t, c)) v instanceof Mt ? r.push(v) : (a[v.facet.id] || (a[v.facet.id] = [])).push(v);
      let f = /* @__PURE__ */ Object.create(null), h = [], g = [];
      for (let v of r) f[v.id] = g.length << 1, g.push((S) => v.slot(S));
      let p = n == null ? void 0 : n.config.facets;
      for (let v in a) {
        let S = a[v], x = S[0].facet, _ = p && p[v] || [];
        if (S.every((k) => k.type == 0)) if (f[x.id] = h.length << 1 | 1, Mm(_, S)) h.push(n.facet(x));
        else {
          let k = x.combine(S.map((T) => T.value));
          h.push(n && x.compare(k, n.facet(x)) ? n.facet(x) : k);
        }
        else {
          for (let k of S) k.type == 0 ? (f[k.id] = h.length << 1 | 1, h.push(k.value)) : (f[k.id] = g.length << 1, g.push((T) => k.dynamicSlot(T)));
          f[x.id] = g.length << 1, g.push((k) => uC(k, x, S));
        }
      }
      let b = g.map((v) => v(f));
      return new Gc(e, c, b, f, h, a);
    }
  }
  function fC(l, e, t) {
    let n = [
      [],
      [],
      [],
      [],
      []
    ], r = /* @__PURE__ */ new Map();
    function a(c, f) {
      let h = r.get(c);
      if (h != null) {
        if (h <= f) return;
        let g = n[h].indexOf(c);
        g > -1 && n[h].splice(g, 1), c instanceof Rd && t.delete(c.compartment);
      }
      if (r.set(c, f), Array.isArray(c)) for (let g of c) a(g, f);
      else if (c instanceof Rd) {
        if (t.has(c.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
        let g = e.get(c.compartment) || c.inner;
        t.set(c.compartment, g), a(g, f);
      } else if (c instanceof bv) a(c.inner, c.prec);
      else if (c instanceof Mt) n[f].push(c), c.provides && a(c.provides, f);
      else if (c instanceof Rc) n[f].push(c), c.facet.extensions && a(c.facet.extensions, Bl.default);
      else {
        let g = c.extension;
        if (!g) throw new Error(`Unrecognized extension value in extension set (${c}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
        a(g, f);
      }
    }
    return a(l, Bl.default), n.reduce((c, f) => c.concat(f));
  }
  function aa(l, e) {
    if (e & 1) return 2;
    let t = e >> 1, n = l.status[t];
    if (n == 4) throw new Error("Cyclic dependency between fields and/or facets");
    if (n & 2) return n;
    l.status[t] = 4;
    let r = l.computeSlot(l, l.config.dynamicSlots[t]);
    return l.status[t] = 2 | r;
  }
  function Kc(l, e) {
    return e & 1 ? l.config.staticValues[e >> 1] : l.values[e >> 1];
  }
  const yv = te.define(), zd = te.define({
    combine: (l) => l.some((e) => e),
    static: true
  }), vv = te.define({
    combine: (l) => l.length ? l[0] : void 0,
    static: true
  }), Sv = te.define(), wv = te.define(), xv = te.define(), _v = te.define({
    combine: (l) => l.length ? l[0] : false
  });
  class Ii {
    constructor(e, t) {
      this.type = e, this.value = t;
    }
    static define() {
      return new hC();
    }
  }
  class hC {
    of(e) {
      return new Ii(this, e);
    }
  }
  class dC {
    constructor(e) {
      this.map = e;
    }
    of(e) {
      return new we(this, e);
    }
  }
  class we {
    constructor(e, t) {
      this.type = e, this.value = t;
    }
    map(e) {
      let t = this.type.map(this.value, e);
      return t === void 0 ? void 0 : t == this.value ? this : new we(this.type, t);
    }
    is(e) {
      return this.type == e;
    }
    static define(e = {}) {
      return new dC(e.map || ((t) => t));
    }
    static mapEffects(e, t) {
      if (!e.length) return e;
      let n = [];
      for (let r of e) {
        let a = r.map(t);
        a && n.push(a);
      }
      return n;
    }
  }
  we.reconfigure = we.define();
  we.appendConfig = we.define();
  class mt {
    constructor(e, t, n, r, a, c) {
      this.startState = e, this.changes = t, this.selection = n, this.effects = r, this.annotations = a, this.scrollIntoView = c, this._doc = null, this._state = null, n && pv(n, t.newLength), a.some((f) => f.type == mt.time) || (this.annotations = a.concat(mt.time.of(Date.now())));
    }
    static create(e, t, n, r, a, c) {
      return new mt(e, t, n, r, a, c);
    }
    get newDoc() {
      return this._doc || (this._doc = this.changes.apply(this.startState.doc));
    }
    get newSelection() {
      return this.selection || this.startState.selection.map(this.changes);
    }
    get state() {
      return this._state || this.startState.applyTransaction(this), this._state;
    }
    annotation(e) {
      for (let t of this.annotations) if (t.type == e) return t.value;
    }
    get docChanged() {
      return !this.changes.empty;
    }
    get reconfigured() {
      return this.startState.config != this.state.config;
    }
    isUserEvent(e) {
      let t = this.annotation(mt.userEvent);
      return !!(t && (t == e || t.length > e.length && t.slice(0, e.length) == e && t[e.length] == "."));
    }
  }
  mt.time = Ii.define();
  mt.userEvent = Ii.define();
  mt.addToHistory = Ii.define();
  mt.remote = Ii.define();
  function mC(l, e) {
    let t = [];
    for (let n = 0, r = 0; ; ) {
      let a, c;
      if (n < l.length && (r == e.length || e[r] >= l[n])) a = l[n++], c = l[n++];
      else if (r < e.length) a = e[r++], c = e[r++];
      else return t;
      !t.length || t[t.length - 1] < a ? t.push(a, c) : t[t.length - 1] < c && (t[t.length - 1] = c);
    }
  }
  function Av(l, e, t) {
    var n;
    let r, a, c;
    return t ? (r = e.changes, a = dt.empty(e.changes.length), c = l.changes.compose(e.changes)) : (r = e.changes.map(l.changes), a = l.changes.mapDesc(e.changes, true), c = l.changes.compose(r)), {
      changes: c,
      selection: e.selection ? e.selection.map(a) : (n = l.selection) === null || n === void 0 ? void 0 : n.map(r),
      effects: we.mapEffects(l.effects, r).concat(we.mapEffects(e.effects, a)),
      annotations: l.annotations.length ? l.annotations.concat(e.annotations) : e.annotations,
      scrollIntoView: l.scrollIntoView || e.scrollIntoView
    };
  }
  function Nd(l, e, t) {
    let n = e.selection, r = Ns(e.annotations);
    return e.userEvent && (r = r.concat(mt.userEvent.of(e.userEvent))), {
      changes: e.changes instanceof dt ? e.changes : dt.of(e.changes || [], t, l.facet(vv)),
      selection: n && (n instanceof X ? n : X.single(n.anchor, n.head)),
      effects: Ns(e.effects),
      annotations: r,
      scrollIntoView: !!e.scrollIntoView
    };
  }
  function Cv(l, e, t) {
    let n = Nd(l, e.length ? e[0] : {}, l.doc.length);
    e.length && e[0].filter === false && (t = false);
    for (let a = 1; a < e.length; a++) {
      e[a].filter === false && (t = false);
      let c = !!e[a].sequential;
      n = Av(n, Nd(l, e[a], c ? n.changes.newLength : l.doc.length), c);
    }
    let r = mt.create(l, n.changes, n.selection, n.effects, n.annotations, n.scrollIntoView);
    return pC(t ? gC(r) : r);
  }
  function gC(l) {
    let e = l.startState, t = true;
    for (let r of e.facet(Sv)) {
      let a = r(l);
      if (a === false) {
        t = false;
        break;
      }
      Array.isArray(a) && (t = t === true ? a : mC(t, a));
    }
    if (t !== true) {
      let r, a;
      if (t === false) a = l.changes.invertedDesc, r = dt.empty(e.doc.length);
      else {
        let c = l.changes.filter(t);
        r = c.changes, a = c.filtered.mapDesc(c.changes).invertedDesc;
      }
      l = mt.create(e, r, l.selection && l.selection.map(a), we.mapEffects(l.effects, a), l.annotations, l.scrollIntoView);
    }
    let n = e.facet(wv);
    for (let r = n.length - 1; r >= 0; r--) {
      let a = n[r](l);
      a instanceof mt ? l = a : Array.isArray(a) && a.length == 1 && a[0] instanceof mt ? l = a[0] : l = Cv(e, Ns(a), false);
    }
    return l;
  }
  function pC(l) {
    let e = l.startState, t = e.facet(xv), n = l;
    for (let r = t.length - 1; r >= 0; r--) {
      let a = t[r](l);
      a && Object.keys(a).length && (n = Av(n, Nd(e, a, l.changes.newLength), true));
    }
    return n == l ? l : mt.create(e, l.changes, l.selection, n.effects, n.annotations, n.scrollIntoView);
  }
  const bC = [];
  function Ns(l) {
    return l == null ? bC : Array.isArray(l) ? l : [
      l
    ];
  }
  var Ie = (function(l) {
    return l[l.Word = 0] = "Word", l[l.Space = 1] = "Space", l[l.Other = 2] = "Other", l;
  })(Ie || (Ie = {}));
  const yC = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
  let Ld;
  try {
    Ld = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u");
  } catch {
  }
  function vC(l) {
    if (Ld) return Ld.test(l);
    for (let e = 0; e < l.length; e++) {
      let t = l[e];
      if (/\w/.test(t) || t > "\x80" && (t.toUpperCase() != t.toLowerCase() || yC.test(t))) return true;
    }
    return false;
  }
  function SC(l) {
    return (e) => {
      if (!/\S/.test(e)) return Ie.Space;
      if (vC(e)) return Ie.Word;
      for (let t = 0; t < l.length; t++) if (e.indexOf(l[t]) > -1) return Ie.Word;
      return Ie.Other;
    };
  }
  class De {
    constructor(e, t, n, r, a, c) {
      this.config = e, this.doc = t, this.selection = n, this.values = r, this.status = e.statusTemplate.slice(), this.computeSlot = a, c && (c._state = this);
      for (let f = 0; f < this.config.dynamicSlots.length; f++) aa(this, f << 1);
      this.computeSlot = null;
    }
    field(e, t = true) {
      let n = this.config.address[e.id];
      if (n == null) {
        if (t) throw new RangeError("Field is not present in this state");
        return;
      }
      return aa(this, n), Kc(this, n);
    }
    update(...e) {
      return Cv(this, e, true);
    }
    applyTransaction(e) {
      let t = this.config, { base: n, compartments: r } = t;
      for (let f of e.effects) f.is(hu.reconfigure) ? (t && (r = /* @__PURE__ */ new Map(), t.compartments.forEach((h, g) => r.set(g, h)), t = null), r.set(f.value.compartment, f.value.extension)) : f.is(we.reconfigure) ? (t = null, n = f.value) : f.is(we.appendConfig) && (t = null, n = Ns(n).concat(f.value));
      let a;
      t ? a = e.startState.values.slice() : (t = Gc.resolve(n, r, this), a = new De(t, this.doc, this.selection, t.dynamicSlots.map(() => null), (h, g) => g.reconfigure(h, this), null).values);
      let c = e.startState.facet(zd) ? e.newSelection : e.newSelection.asSingle();
      new De(t, e.newDoc, c, a, (f, h) => h.update(f, e), e);
    }
    replaceSelection(e) {
      return typeof e == "string" && (e = this.toText(e)), this.changeByRange((t) => ({
        changes: {
          from: t.from,
          to: t.to,
          insert: e
        },
        range: X.cursor(t.from + e.length)
      }));
    }
    changeByRange(e) {
      let t = this.selection, n = e(t.ranges[0]), r = this.changes(n.changes), a = [
        n.range
      ], c = Ns(n.effects);
      for (let f = 1; f < t.ranges.length; f++) {
        let h = e(t.ranges[f]), g = this.changes(h.changes), p = g.map(r);
        for (let v = 0; v < f; v++) a[v] = a[v].map(p);
        let b = r.mapDesc(g, true);
        a.push(h.range.map(b)), r = r.compose(p), c = we.mapEffects(c, p).concat(we.mapEffects(Ns(h.effects), b));
      }
      return {
        changes: r,
        selection: X.create(a, t.mainIndex),
        effects: c
      };
    }
    changes(e = []) {
      return e instanceof dt ? e : dt.of(e, this.doc.length, this.facet(De.lineSeparator));
    }
    toText(e) {
      return Re.of(e.split(this.facet(De.lineSeparator) || Dd));
    }
    sliceDoc(e = 0, t = this.doc.length) {
      return this.doc.sliceString(e, t, this.lineBreak);
    }
    facet(e) {
      let t = this.config.address[e.id];
      return t == null ? e.default : (aa(this, t), Kc(this, t));
    }
    toJSON(e) {
      let t = {
        doc: this.sliceDoc(),
        selection: this.selection.toJSON()
      };
      if (e) for (let n in e) {
        let r = e[n];
        r instanceof Mt && this.config.address[r.id] != null && (t[n] = r.spec.toJSON(this.field(e[n]), this));
      }
      return t;
    }
    static fromJSON(e, t = {}, n) {
      if (!e || typeof e.doc != "string") throw new RangeError("Invalid JSON representation for EditorState");
      let r = [];
      if (n) {
        for (let a in n) if (Object.prototype.hasOwnProperty.call(e, a)) {
          let c = n[a], f = e[a];
          r.push(c.init((h) => c.spec.fromJSON(f, h)));
        }
      }
      return De.create({
        doc: e.doc,
        selection: X.fromJSON(e.selection),
        extensions: t.extensions ? r.concat([
          t.extensions
        ]) : r
      });
    }
    static create(e = {}) {
      let t = Gc.resolve(e.extensions || [], /* @__PURE__ */ new Map()), n = e.doc instanceof Re ? e.doc : Re.of((e.doc || "").split(t.staticFacet(De.lineSeparator) || Dd)), r = e.selection ? e.selection instanceof X ? e.selection : X.single(e.selection.anchor, e.selection.head) : X.single(0);
      return pv(r, n.length), t.staticFacet(zd) || (r = r.asSingle()), new De(t, n, r, t.dynamicSlots.map(() => null), (a, c) => c.create(a), null);
    }
    get tabSize() {
      return this.facet(De.tabSize);
    }
    get lineBreak() {
      return this.facet(De.lineSeparator) || `
`;
    }
    get readOnly() {
      return this.facet(_v);
    }
    phrase(e, ...t) {
      for (let n of this.facet(De.phrases)) if (Object.prototype.hasOwnProperty.call(n, e)) {
        e = n[e];
        break;
      }
      return t.length && (e = e.replace(/\$(\$|\d*)/g, (n, r) => {
        if (r == "$") return "$";
        let a = +(r || 1);
        return !a || a > t.length ? n : t[a - 1];
      })), e;
    }
    languageDataAt(e, t, n = -1) {
      let r = [];
      for (let a of this.facet(yv)) for (let c of a(this, t, n)) Object.prototype.hasOwnProperty.call(c, e) && r.push(c[e]);
      return r;
    }
    charCategorizer(e) {
      return SC(this.languageDataAt("wordChars", e).join(""));
    }
    wordAt(e) {
      let { text: t, from: n, length: r } = this.doc.lineAt(e), a = this.charCategorizer(e), c = e - n, f = e - n;
      for (; c > 0; ) {
        let h = kt(t, c, false);
        if (a(t.slice(h, c)) != Ie.Word) break;
        c = h;
      }
      for (; f < r; ) {
        let h = kt(t, f);
        if (a(t.slice(f, h)) != Ie.Word) break;
        f = h;
      }
      return c == f ? null : X.range(c + n, f + n);
    }
  }
  De.allowMultipleSelections = zd;
  De.tabSize = te.define({
    combine: (l) => l.length ? l[0] : 4
  });
  De.lineSeparator = vv;
  De.readOnly = _v;
  De.phrases = te.define({
    compare(l, e) {
      let t = Object.keys(l), n = Object.keys(e);
      return t.length == n.length && t.every((r) => l[r] == e[r]);
    }
  });
  De.languageData = yv;
  De.changeFilter = Sv;
  De.transactionFilter = wv;
  De.transactionExtender = xv;
  hu.reconfigure = we.define();
  function $i(l, e, t = {}) {
    let n = {};
    for (let r of l) for (let a of Object.keys(r)) {
      let c = r[a], f = n[a];
      if (f === void 0) n[a] = c;
      else if (!(f === c || c === void 0)) if (Object.hasOwnProperty.call(t, a)) n[a] = t[a](f, c);
      else throw new Error("Config merge conflict for field " + a);
    }
    for (let r in e) n[r] === void 0 && (n[r] = e[r]);
    return n;
  }
  class Ul {
    eq(e) {
      return this == e;
    }
    range(e, t = e) {
      return Hd.create(e, t, this);
    }
  }
  Ul.prototype.startSide = Ul.prototype.endSide = 0;
  Ul.prototype.point = false;
  Ul.prototype.mapMode = Ht.TrackDel;
  let Hd = class kv {
    constructor(e, t, n) {
      this.from = e, this.to = t, this.value = n;
    }
    static create(e, t, n) {
      return new kv(e, t, n);
    }
  };
  function Ud(l, e) {
    return l.from - e.from || l.value.startSide - e.value.startSide;
  }
  class Tm {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.value = n, this.maxPoint = r;
    }
    get length() {
      return this.to[this.to.length - 1];
    }
    findIndex(e, t, n, r = 0) {
      let a = n ? this.to : this.from;
      for (let c = r, f = a.length; ; ) {
        if (c == f) return c;
        let h = c + f >> 1, g = a[h] - e || (n ? this.value[h].endSide : this.value[h].startSide) - t;
        if (h == c) return g >= 0 ? c : f;
        g >= 0 ? f = h : c = h + 1;
      }
    }
    between(e, t, n, r) {
      for (let a = this.findIndex(t, -1e9, true), c = this.findIndex(n, 1e9, false, a); a < c; a++) if (r(this.from[a] + e, this.to[a] + e, this.value[a]) === false) return false;
    }
    map(e, t) {
      let n = [], r = [], a = [], c = -1, f = -1;
      for (let h = 0; h < this.value.length; h++) {
        let g = this.value[h], p = this.from[h] + e, b = this.to[h] + e, v, S;
        if (p == b) {
          let x = t.mapPos(p, g.startSide, g.mapMode);
          if (x == null || (v = S = x, g.startSide != g.endSide && (S = t.mapPos(p, g.endSide), S < v))) continue;
        } else if (v = t.mapPos(p, g.startSide), S = t.mapPos(b, g.endSide), v > S || v == S && g.startSide > 0 && g.endSide <= 0) continue;
        (S - v || g.endSide - g.startSide) < 0 || (c < 0 && (c = v), g.point && (f = Math.max(f, S - v)), n.push(g), r.push(v - c), a.push(S - c));
      }
      return {
        mapped: n.length ? new Tm(r, a, n, f) : null,
        pos: c
      };
    }
  }
  class Be {
    constructor(e, t, n, r) {
      this.chunkPos = e, this.chunk = t, this.nextLayer = n, this.maxPoint = r;
    }
    static create(e, t, n, r) {
      return new Be(e, t, n, r);
    }
    get length() {
      let e = this.chunk.length - 1;
      return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length);
    }
    get size() {
      if (this.isEmpty) return 0;
      let e = this.nextLayer.size;
      for (let t of this.chunk) e += t.value.length;
      return e;
    }
    chunkEnd(e) {
      return this.chunkPos[e] + this.chunk[e].length;
    }
    update(e) {
      let { add: t = [], sort: n = false, filterFrom: r = 0, filterTo: a = this.length } = e, c = e.filter;
      if (t.length == 0 && !c) return this;
      if (n && (t = t.slice().sort(Ud)), this.isEmpty) return t.length ? Be.of(t) : this;
      let f = new Mv(this, null, -1).goto(0), h = 0, g = [], p = new xn();
      for (; f.value || h < t.length; ) if (h < t.length && (f.from - t[h].from || f.startSide - t[h].value.startSide) >= 0) {
        let b = t[h++];
        p.addInner(b.from, b.to, b.value) || g.push(b);
      } else f.rangeIndex == 1 && f.chunkIndex < this.chunk.length && (h == t.length || this.chunkEnd(f.chunkIndex) < t[h].from) && (!c || r > this.chunkEnd(f.chunkIndex) || a < this.chunkPos[f.chunkIndex]) && p.addChunk(this.chunkPos[f.chunkIndex], this.chunk[f.chunkIndex]) ? f.nextChunk() : ((!c || r > f.to || a < f.from || c(f.from, f.to, f.value)) && (p.addInner(f.from, f.to, f.value) || g.push(Hd.create(f.from, f.to, f.value))), f.next());
      return p.finishInner(this.nextLayer.isEmpty && !g.length ? Be.empty : this.nextLayer.update({
        add: g,
        filter: c,
        filterFrom: r,
        filterTo: a
      }));
    }
    map(e) {
      if (e.empty || this.isEmpty) return this;
      let t = [], n = [], r = -1;
      for (let c = 0; c < this.chunk.length; c++) {
        let f = this.chunkPos[c], h = this.chunk[c], g = e.touchesRange(f, f + h.length);
        if (g === false) r = Math.max(r, h.maxPoint), t.push(h), n.push(e.mapPos(f));
        else if (g === true) {
          let { mapped: p, pos: b } = h.map(f, e);
          p && (r = Math.max(r, p.maxPoint), t.push(p), n.push(b));
        }
      }
      let a = this.nextLayer.map(e);
      return t.length == 0 ? a : new Be(n, t, a || Be.empty, r);
    }
    between(e, t, n) {
      if (!this.isEmpty) {
        for (let r = 0; r < this.chunk.length; r++) {
          let a = this.chunkPos[r], c = this.chunk[r];
          if (t >= a && e <= a + c.length && c.between(a, e - a, t - a, n) === false) return;
        }
        this.nextLayer.between(e, t, n);
      }
    }
    iter(e = 0) {
      return ga.from([
        this
      ]).goto(e);
    }
    get isEmpty() {
      return this.nextLayer == this;
    }
    static iter(e, t = 0) {
      return ga.from(e).goto(t);
    }
    static compare(e, t, n, r, a = -1) {
      let c = e.filter((b) => b.maxPoint > 0 || !b.isEmpty && b.maxPoint >= a), f = t.filter((b) => b.maxPoint > 0 || !b.isEmpty && b.maxPoint >= a), h = yy(c, f, n), g = new Fr(c, h, a), p = new Fr(f, h, a);
      n.iterGaps((b, v, S) => vy(g, b, p, v, S, r)), n.empty && n.length == 0 && vy(g, 0, p, 0, 0, r);
    }
    static eq(e, t, n = 0, r) {
      r == null && (r = 999999999);
      let a = e.filter((p) => !p.isEmpty && t.indexOf(p) < 0), c = t.filter((p) => !p.isEmpty && e.indexOf(p) < 0);
      if (a.length != c.length) return false;
      if (!a.length) return true;
      let f = yy(a, c), h = new Fr(a, f, 0).goto(n), g = new Fr(c, f, 0).goto(n);
      for (; ; ) {
        if (h.to != g.to || !Vd(h.active, g.active) || h.point && (!g.point || !h.point.eq(g.point))) return false;
        if (h.to > r) return true;
        h.next(), g.next();
      }
    }
    static spans(e, t, n, r, a = -1) {
      let c = new Fr(e, null, a).goto(t), f = t, h = c.openStart;
      for (; ; ) {
        let g = Math.min(c.to, n);
        if (c.point) {
          let p = c.activeForPoint(c.to), b = c.pointFrom < t ? p.length + 1 : c.point.startSide < 0 ? p.length : Math.min(p.length, h);
          r.point(f, g, c.point, p, b, c.pointRank), h = Math.min(c.openEnd(g), p.length);
        } else g > f && (r.span(f, g, c.active, h), h = c.openEnd(g));
        if (c.to > n) return h + (c.point && c.to > n ? 1 : 0);
        f = c.to, c.next();
      }
    }
    static of(e, t = false) {
      let n = new xn();
      for (let r of e instanceof Hd ? [
        e
      ] : t ? wC(e) : e) n.add(r.from, r.to, r.value);
      return n.finish();
    }
    static join(e) {
      if (!e.length) return Be.empty;
      let t = e[e.length - 1];
      for (let n = e.length - 2; n >= 0; n--) for (let r = e[n]; r != Be.empty; r = r.nextLayer) t = new Be(r.chunkPos, r.chunk, t, Math.max(r.maxPoint, t.maxPoint));
      return t;
    }
  }
  Be.empty = new Be([], [], null, -1);
  function wC(l) {
    if (l.length > 1) for (let e = l[0], t = 1; t < l.length; t++) {
      let n = l[t];
      if (Ud(e, n) > 0) return l.slice().sort(Ud);
      e = n;
    }
    return l;
  }
  Be.empty.nextLayer = Be.empty;
  class xn {
    finishChunk(e) {
      this.chunks.push(new Tm(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, e && (this.from = [], this.to = [], this.value = []);
    }
    constructor() {
      this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null;
    }
    add(e, t, n) {
      this.addInner(e, t, n) || (this.nextLayer || (this.nextLayer = new xn())).add(e, t, n);
    }
    addInner(e, t, n) {
      let r = e - this.lastTo || n.startSide - this.last.endSide;
      if (r <= 0 && (e - this.lastFrom || n.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
      return r < 0 ? false : (this.from.length == 250 && this.finishChunk(true), this.chunkStart < 0 && (this.chunkStart = e), this.from.push(e - this.chunkStart), this.to.push(t - this.chunkStart), this.last = n, this.lastFrom = e, this.lastTo = t, this.value.push(n), n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)), true);
    }
    addChunk(e, t) {
      if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0) return false;
      this.from.length && this.finishChunk(true), this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint), this.chunks.push(t), this.chunkPos.push(e);
      let n = t.value.length - 1;
      return this.last = t.value[n], this.lastFrom = t.from[n] + e, this.lastTo = t.to[n] + e, true;
    }
    finish() {
      return this.finishInner(Be.empty);
    }
    finishInner(e) {
      if (this.from.length && this.finishChunk(false), this.chunks.length == 0) return e;
      let t = Be.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(e) : e, this.setMaxPoint);
      return this.from = null, t;
    }
  }
  function yy(l, e, t) {
    let n = /* @__PURE__ */ new Map();
    for (let a of l) for (let c = 0; c < a.chunk.length; c++) a.chunk[c].maxPoint <= 0 && n.set(a.chunk[c], a.chunkPos[c]);
    let r = /* @__PURE__ */ new Set();
    for (let a of e) for (let c = 0; c < a.chunk.length; c++) {
      let f = n.get(a.chunk[c]);
      f != null && (t ? t.mapPos(f) : f) == a.chunkPos[c] && !(t == null ? void 0 : t.touchesRange(f, f + a.chunk[c].length)) && r.add(a.chunk[c]);
    }
    return r;
  }
  class Mv {
    constructor(e, t, n, r = 0) {
      this.layer = e, this.skip = t, this.minPoint = n, this.rank = r;
    }
    get startSide() {
      return this.value ? this.value.startSide : 0;
    }
    get endSide() {
      return this.value ? this.value.endSide : 0;
    }
    goto(e, t = -1e9) {
      return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(e, t, false), this;
    }
    gotoInner(e, t, n) {
      for (; this.chunkIndex < this.layer.chunk.length; ) {
        let r = this.layer.chunk[this.chunkIndex];
        if (!(this.skip && this.skip.has(r) || this.layer.chunkEnd(this.chunkIndex) < e || r.maxPoint < this.minPoint)) break;
        this.chunkIndex++, n = false;
      }
      if (this.chunkIndex < this.layer.chunk.length) {
        let r = this.layer.chunk[this.chunkIndex].findIndex(e - this.layer.chunkPos[this.chunkIndex], t, true);
        (!n || this.rangeIndex < r) && this.setRangeIndex(r);
      }
      this.next();
    }
    forward(e, t) {
      (this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, true);
    }
    next() {
      for (; ; ) if (this.chunkIndex == this.layer.chunk.length) {
        this.from = this.to = 1e9, this.value = null;
        break;
      } else {
        let e = this.layer.chunkPos[this.chunkIndex], t = this.layer.chunk[this.chunkIndex], n = e + t.from[this.rangeIndex];
        if (this.from = n, this.to = e + t.to[this.rangeIndex], this.value = t.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break;
      }
    }
    setRangeIndex(e) {
      if (e == this.layer.chunk[this.chunkIndex].value.length) {
        if (this.chunkIndex++, this.skip) for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]); ) this.chunkIndex++;
        this.rangeIndex = 0;
      } else this.rangeIndex = e;
    }
    nextChunk() {
      this.chunkIndex++, this.rangeIndex = 0, this.next();
    }
    compare(e) {
      return this.from - e.from || this.startSide - e.startSide || this.rank - e.rank || this.to - e.to || this.endSide - e.endSide;
    }
  }
  class ga {
    constructor(e) {
      this.heap = e;
    }
    static from(e, t = null, n = -1) {
      let r = [];
      for (let a = 0; a < e.length; a++) for (let c = e[a]; !c.isEmpty; c = c.nextLayer) c.maxPoint >= n && r.push(new Mv(c, t, n, a));
      return r.length == 1 ? r[0] : new ga(r);
    }
    get startSide() {
      return this.value ? this.value.startSide : 0;
    }
    goto(e, t = -1e9) {
      for (let n of this.heap) n.goto(e, t);
      for (let n = this.heap.length >> 1; n >= 0; n--) $h(this.heap, n);
      return this.next(), this;
    }
    forward(e, t) {
      for (let n of this.heap) n.forward(e, t);
      for (let n = this.heap.length >> 1; n >= 0; n--) $h(this.heap, n);
      (this.to - e || this.value.endSide - t) < 0 && this.next();
    }
    next() {
      if (this.heap.length == 0) this.from = this.to = 1e9, this.value = null, this.rank = -1;
      else {
        let e = this.heap[0];
        this.from = e.from, this.to = e.to, this.value = e.value, this.rank = e.rank, e.value && e.next(), $h(this.heap, 0);
      }
    }
  }
  function $h(l, e) {
    for (let t = l[e]; ; ) {
      let n = (e << 1) + 1;
      if (n >= l.length) break;
      let r = l[n];
      if (n + 1 < l.length && r.compare(l[n + 1]) >= 0 && (r = l[n + 1], n++), t.compare(r) < 0) break;
      l[n] = t, l[e] = r, e = n;
    }
  }
  class Fr {
    constructor(e, t, n) {
      this.minPoint = n, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = ga.from(e, t, n);
    }
    goto(e, t = -1e9) {
      return this.cursor.goto(e, t), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = e, this.endSide = t, this.openStart = -1, this.next(), this;
    }
    forward(e, t) {
      for (; this.minActive > -1 && (this.activeTo[this.minActive] - e || this.active[this.minActive].endSide - t) < 0; ) this.removeActive(this.minActive);
      this.cursor.forward(e, t);
    }
    removeActive(e) {
      rc(this.active, e), rc(this.activeTo, e), rc(this.activeRank, e), this.minActive = Sy(this.active, this.activeTo);
    }
    addActive(e) {
      let t = 0, { value: n, to: r, rank: a } = this.cursor;
      for (; t < this.activeRank.length && (a - this.activeRank[t] || r - this.activeTo[t]) > 0; ) t++;
      ac(this.active, t, n), ac(this.activeTo, t, r), ac(this.activeRank, t, a), e && ac(e, t, this.cursor.from), this.minActive = Sy(this.active, this.activeTo);
    }
    next() {
      let e = this.to, t = this.point;
      this.point = null;
      let n = this.openStart < 0 ? [] : null;
      for (; ; ) {
        let r = this.minActive;
        if (r > -1 && (this.activeTo[r] - this.cursor.from || this.active[r].endSide - this.cursor.startSide) < 0) {
          if (this.activeTo[r] > e) {
            this.to = this.activeTo[r], this.endSide = this.active[r].endSide;
            break;
          }
          this.removeActive(r), n && rc(n, r);
        } else if (this.cursor.value) if (this.cursor.from > e) {
          this.to = this.cursor.from, this.endSide = this.cursor.startSide;
          break;
        } else {
          let a = this.cursor.value;
          if (!a.point) this.addActive(n), this.cursor.next();
          else if (t && this.cursor.to == this.to && this.cursor.from < this.cursor.to) this.cursor.next();
          else {
            this.point = a, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = a.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
            break;
          }
        }
        else {
          this.to = this.endSide = 1e9;
          break;
        }
      }
      if (n) {
        this.openStart = 0;
        for (let r = n.length - 1; r >= 0 && n[r] < e; r--) this.openStart++;
      }
    }
    activeForPoint(e) {
      if (!this.active.length) return this.active;
      let t = [];
      for (let n = this.active.length - 1; n >= 0 && !(this.activeRank[n] < this.pointRank); n--) (this.activeTo[n] > e || this.activeTo[n] == e && this.active[n].endSide >= this.point.endSide) && t.push(this.active[n]);
      return t.reverse();
    }
    openEnd(e) {
      let t = 0;
      for (let n = this.activeTo.length - 1; n >= 0 && this.activeTo[n] > e; n--) t++;
      return t;
    }
  }
  function vy(l, e, t, n, r, a) {
    l.goto(e), t.goto(n);
    let c = n + r, f = n, h = n - e;
    for (; ; ) {
      let g = l.to + h - t.to, p = g || l.endSide - t.endSide, b = p < 0 ? l.to + h : t.to, v = Math.min(b, c);
      if (l.point || t.point ? l.point && t.point && (l.point == t.point || l.point.eq(t.point)) && Vd(l.activeForPoint(l.to), t.activeForPoint(t.to)) || a.comparePoint(f, v, l.point, t.point) : v > f && !Vd(l.active, t.active) && a.compareRange(f, v, l.active, t.active), b > c) break;
      (g || l.openEnd != t.openEnd) && a.boundChange && a.boundChange(b), f = b, p <= 0 && l.next(), p >= 0 && t.next();
    }
  }
  function Vd(l, e) {
    if (l.length != e.length) return false;
    for (let t = 0; t < l.length; t++) if (l[t] != e[t] && !l[t].eq(e[t])) return false;
    return true;
  }
  function rc(l, e) {
    for (let t = e, n = l.length - 1; t < n; t++) l[t] = l[t + 1];
    l.pop();
  }
  function ac(l, e, t) {
    for (let n = l.length - 1; n >= e; n--) l[n + 1] = l[n];
    l[e] = t;
  }
  function Sy(l, e) {
    let t = -1, n = 1e9;
    for (let r = 0; r < e.length; r++) (e[r] - n || l[r].endSide - l[t].endSide) < 0 && (t = r, n = e[r]);
    return t;
  }
  function Ps(l, e, t = l.length) {
    let n = 0;
    for (let r = 0; r < t && r < l.length; ) l.charCodeAt(r) == 9 ? (n += e - n % e, r++) : (n++, r = kt(l, r));
    return n;
  }
  function qd(l, e, t, n) {
    for (let r = 0, a = 0; ; ) {
      if (a >= e) return r;
      if (r == l.length) break;
      a += l.charCodeAt(r) == 9 ? t - a % t : 1, r = kt(l, r);
    }
    return n === true ? -1 : l.length;
  }
  const jd = "\u037C", wy = typeof Symbol > "u" ? "__" + jd : Symbol.for(jd), Yd = typeof Symbol > "u" ? "__styleSet" + Math.floor(Math.random() * 1e8) : Symbol("styleSet"), xy = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {};
  class sl {
    constructor(e, t) {
      this.rules = [];
      let { finish: n } = t || {};
      function r(c) {
        return /^@/.test(c) ? [
          c
        ] : c.split(/,\s*/);
      }
      function a(c, f, h, g) {
        let p = [], b = /^@(\w+)\b/.exec(c[0]), v = b && b[1] == "keyframes";
        if (b && f == null) return h.push(c[0] + ";");
        for (let S in f) {
          let x = f[S];
          if (/&/.test(S)) a(S.split(/,\s*/).map((_) => c.map((k) => _.replace(/&/, k))).reduce((_, k) => _.concat(k)), x, h);
          else if (x && typeof x == "object") {
            if (!b) throw new RangeError("The value of a property (" + S + ") should be a primitive value.");
            a(r(S), x, p, v);
          } else x != null && p.push(S.replace(/_.*/, "").replace(/[A-Z]/g, (_) => "-" + _.toLowerCase()) + ": " + x + ";");
        }
        (p.length || v) && h.push((n && !b && !g ? c.map(n) : c).join(", ") + " {" + p.join(" ") + "}");
      }
      for (let c in e) a(r(c), e[c], this.rules);
    }
    getRules() {
      return this.rules.join(`
`);
    }
    static newName() {
      let e = xy[wy] || 1;
      return xy[wy] = e + 1, jd + e.toString(36);
    }
    static mount(e, t, n) {
      let r = e[Yd], a = n && n.nonce;
      r ? a && r.setNonce(a) : r = new xC(e, a), r.mount(Array.isArray(t) ? t : [
        t
      ], e);
    }
  }
  let _y = /* @__PURE__ */ new Map();
  class xC {
    constructor(e, t) {
      let n = e.ownerDocument || e, r = n.defaultView;
      if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
        let a = _y.get(n);
        if (a) return e[Yd] = a;
        this.sheet = new r.CSSStyleSheet(), _y.set(n, this);
      } else this.styleTag = n.createElement("style"), t && this.styleTag.setAttribute("nonce", t);
      this.modules = [], e[Yd] = this;
    }
    mount(e, t) {
      let n = this.sheet, r = 0, a = 0;
      for (let c = 0; c < e.length; c++) {
        let f = e[c], h = this.modules.indexOf(f);
        if (h < a && h > -1 && (this.modules.splice(h, 1), a--, h = -1), h == -1) {
          if (this.modules.splice(a++, 0, f), n) for (let g = 0; g < f.rules.length; g++) n.insertRule(f.rules[g], r++);
        } else {
          for (; a < h; ) r += this.modules[a++].rules.length;
          r += f.rules.length, a++;
        }
      }
      if (n) t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [
        this.sheet,
        ...t.adoptedStyleSheets
      ]);
      else {
        let c = "";
        for (let h = 0; h < this.modules.length; h++) c += this.modules[h].getRules() + `
`;
        this.styleTag.textContent = c;
        let f = t.head || t;
        this.styleTag.parentNode != f && f.insertBefore(this.styleTag, f.firstChild);
      }
    }
    setNonce(e) {
      this.styleTag && this.styleTag.getAttribute("nonce") != e && this.styleTag.setAttribute("nonce", e);
    }
  }
  var rl = {
    8: "Backspace",
    9: "Tab",
    10: "Enter",
    12: "NumLock",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    44: "PrintScreen",
    45: "Insert",
    46: "Delete",
    59: ";",
    61: "=",
    91: "Meta",
    92: "Meta",
    106: "*",
    107: "+",
    108: ",",
    109: "-",
    110: ".",
    111: "/",
    144: "NumLock",
    145: "ScrollLock",
    160: "Shift",
    161: "Shift",
    162: "Control",
    163: "Control",
    164: "Alt",
    165: "Alt",
    173: "-",
    186: ";",
    187: "=",
    188: ",",
    189: "-",
    190: ".",
    191: "/",
    192: "`",
    219: "[",
    220: "\\",
    221: "]",
    222: "'"
  }, pa = {
    48: ")",
    49: "!",
    50: "@",
    51: "#",
    52: "$",
    53: "%",
    54: "^",
    55: "&",
    56: "*",
    57: "(",
    59: ":",
    61: "+",
    173: "_",
    186: ":",
    187: "+",
    188: "<",
    189: "_",
    190: ">",
    191: "?",
    192: "~",
    219: "{",
    220: "|",
    221: "}",
    222: '"'
  }, _C = typeof navigator < "u" && /Mac/.test(navigator.platform), AC = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
  for (var At = 0; At < 10; At++) rl[48 + At] = rl[96 + At] = String(At);
  for (var At = 1; At <= 24; At++) rl[At + 111] = "F" + At;
  for (var At = 65; At <= 90; At++) rl[At] = String.fromCharCode(At + 32), pa[At] = String.fromCharCode(At);
  for (var ed in rl) pa.hasOwnProperty(ed) || (pa[ed] = rl[ed]);
  function CC(l) {
    var e = _C && l.metaKey && l.shiftKey && !l.ctrlKey && !l.altKey || AC && l.shiftKey && l.key && l.key.length == 1 || l.key == "Unidentified", t = !e && l.key || (l.shiftKey ? pa : rl)[l.keyCode] || l.key || "Unidentified";
    return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
  }
  function Ke() {
    var l = arguments[0];
    typeof l == "string" && (l = document.createElement(l));
    var e = 1, t = arguments[1];
    if (t && typeof t == "object" && t.nodeType == null && !Array.isArray(t)) {
      for (var n in t) if (Object.prototype.hasOwnProperty.call(t, n)) {
        var r = t[n];
        typeof r == "string" ? l.setAttribute(n, r) : r != null && (l[n] = r);
      }
      e++;
    }
    for (; e < arguments.length; e++) Tv(l, arguments[e]);
    return l;
  }
  function Tv(l, e) {
    if (typeof e == "string") l.appendChild(document.createTextNode(e));
    else if (e != null) if (e.nodeType != null) l.appendChild(e);
    else if (Array.isArray(e)) for (var t = 0; t < e.length; t++) Tv(l, e[t]);
    else throw new RangeError("Unsupported child node: " + e);
  }
  let Lt = typeof navigator < "u" ? navigator : {
    userAgent: "",
    vendor: "",
    platform: ""
  }, Gd = typeof document < "u" ? document : {
    documentElement: {
      style: {}
    }
  };
  const Kd = /Edge\/(\d+)/.exec(Lt.userAgent), Dv = /MSIE \d/.test(Lt.userAgent), Xd = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Lt.userAgent), du = !!(Dv || Xd || Kd), Ay = !du && /gecko\/(\d+)/i.test(Lt.userAgent), td = !du && /Chrome\/(\d+)/.exec(Lt.userAgent), kC = "webkitFontSmoothing" in Gd.documentElement.style, Qd = !du && /Apple Computer/.test(Lt.vendor), Cy = Qd && (/Mobile\/\w+/.test(Lt.userAgent) || Lt.maxTouchPoints > 2);
  var F = {
    mac: Cy || /Mac/.test(Lt.platform),
    windows: /Win/.test(Lt.platform),
    linux: /Linux|X11/.test(Lt.platform),
    ie: du,
    ie_version: Dv ? Gd.documentMode || 6 : Xd ? +Xd[1] : Kd ? +Kd[1] : 0,
    gecko: Ay,
    gecko_version: Ay ? +(/Firefox\/(\d+)/.exec(Lt.userAgent) || [
      0,
      0
    ])[1] : 0,
    chrome: !!td,
    chrome_version: td ? +td[1] : 0,
    ios: Cy,
    android: /Android\b/.test(Lt.userAgent),
    webkit_version: kC ? +(/\bAppleWebKit\/(\d+)/.exec(Lt.userAgent) || [
      0,
      0
    ])[1] : 0,
    safari: Qd,
    safari_version: Qd ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Lt.userAgent) || [
      0,
      0
    ])[1] : 0,
    tabSize: Gd.documentElement.style.tabSize != null ? "tab-size" : "-moz-tab-size"
  };
  function ba(l) {
    let e;
    return l.nodeType == 11 ? e = l.getSelection ? l : l.ownerDocument : e = l, e.getSelection();
  }
  function Wd(l, e) {
    return e ? l == e || l.contains(e.nodeType != 1 ? e.parentNode : e) : false;
  }
  function zc(l, e) {
    if (!e.anchorNode) return false;
    try {
      return Wd(l, e.anchorNode);
    } catch {
      return false;
    }
  }
  function Ks(l) {
    return l.nodeType == 3 ? ql(l, 0, l.nodeValue.length).getClientRects() : l.nodeType == 1 ? l.getClientRects() : [];
  }
  function oa(l, e, t, n) {
    return t ? ky(l, e, t, n, -1) || ky(l, e, t, n, 1) : false;
  }
  function Vl(l) {
    for (var e = 0; ; e++) if (l = l.previousSibling, !l) return e;
  }
  function Xc(l) {
    return l.nodeType == 1 && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(l.nodeName);
  }
  function ky(l, e, t, n, r) {
    for (; ; ) {
      if (l == t && e == n) return true;
      if (e == (r < 0 ? 0 : Pi(l))) {
        if (l.nodeName == "DIV") return false;
        let a = l.parentNode;
        if (!a || a.nodeType != 1) return false;
        e = Vl(l) + (r < 0 ? 0 : 1), l = a;
      } else if (l.nodeType == 1) {
        if (l = l.childNodes[e + (r < 0 ? -1 : 0)], l.nodeType == 1 && l.contentEditable == "false") return false;
        e = r < 0 ? Pi(l) : 0;
      } else return false;
    }
  }
  function Pi(l) {
    return l.nodeType == 3 ? l.nodeValue.length : l.childNodes.length;
  }
  function Ea(l, e) {
    let t = e ? l.left : l.right;
    return {
      left: t,
      right: t,
      top: l.top,
      bottom: l.bottom
    };
  }
  function MC(l) {
    let e = l.visualViewport;
    return e ? {
      left: 0,
      right: e.width,
      top: 0,
      bottom: e.height
    } : {
      left: 0,
      right: l.innerWidth,
      top: 0,
      bottom: l.innerHeight
    };
  }
  function Ev(l, e) {
    let t = e.width / l.offsetWidth, n = e.height / l.offsetHeight;
    return (t > 0.995 && t < 1.005 || !isFinite(t) || Math.abs(e.width - l.offsetWidth) < 1) && (t = 1), (n > 0.995 && n < 1.005 || !isFinite(n) || Math.abs(e.height - l.offsetHeight) < 1) && (n = 1), {
      scaleX: t,
      scaleY: n
    };
  }
  function TC(l, e, t, n, r, a, c, f) {
    let h = l.ownerDocument, g = h.defaultView || window;
    for (let p = l, b = false; p && !b; ) if (p.nodeType == 1) {
      let v, S = p == h.body, x = 1, _ = 1;
      if (S) v = MC(g);
      else {
        if (/^(fixed|sticky)$/.test(getComputedStyle(p).position) && (b = true), p.scrollHeight <= p.clientHeight && p.scrollWidth <= p.clientWidth) {
          p = p.assignedSlot || p.parentNode;
          continue;
        }
        let j = p.getBoundingClientRect();
        ({ scaleX: x, scaleY: _ } = Ev(p, j)), v = {
          left: j.left,
          right: j.left + p.clientWidth * x,
          top: j.top,
          bottom: j.top + p.clientHeight * _
        };
      }
      let k = 0, T = 0;
      if (r == "nearest") e.top < v.top ? (T = e.top - (v.top + c), t > 0 && e.bottom > v.bottom + T && (T = e.bottom - v.bottom + c)) : e.bottom > v.bottom && (T = e.bottom - v.bottom + c, t < 0 && e.top - T < v.top && (T = e.top - (v.top + c)));
      else {
        let j = e.bottom - e.top, L = v.bottom - v.top;
        T = (r == "center" && j <= L ? e.top + j / 2 - L / 2 : r == "start" || r == "center" && t < 0 ? e.top - c : e.bottom - L + c) - v.top;
      }
      if (n == "nearest" ? e.left < v.left ? (k = e.left - (v.left + a), t > 0 && e.right > v.right + k && (k = e.right - v.right + a)) : e.right > v.right && (k = e.right - v.right + a, t < 0 && e.left < v.left + k && (k = e.left - (v.left + a))) : k = (n == "center" ? e.left + (e.right - e.left) / 2 - (v.right - v.left) / 2 : n == "start" == f ? e.left - a : e.right - (v.right - v.left) + a) - v.left, k || T) if (S) g.scrollBy(k, T);
      else {
        let j = 0, L = 0;
        if (T) {
          let Q = p.scrollTop;
          p.scrollTop += T / _, L = (p.scrollTop - Q) * _;
        }
        if (k) {
          let Q = p.scrollLeft;
          p.scrollLeft += k / x, j = (p.scrollLeft - Q) * x;
        }
        e = {
          left: e.left - j,
          top: e.top - L,
          right: e.right - j,
          bottom: e.bottom - L
        }, j && Math.abs(j - k) < 1 && (n = "nearest"), L && Math.abs(L - T) < 1 && (r = "nearest");
      }
      if (S) break;
      (e.top < v.top || e.bottom > v.bottom || e.left < v.left || e.right > v.right) && (e = {
        left: Math.max(e.left, v.left),
        right: Math.min(e.right, v.right),
        top: Math.max(e.top, v.top),
        bottom: Math.min(e.bottom, v.bottom)
      }), p = p.assignedSlot || p.parentNode;
    } else if (p.nodeType == 11) p = p.host;
    else break;
  }
  function DC(l) {
    let e = l.ownerDocument, t, n;
    for (let r = l.parentNode; r && !(r == e.body || t && n); ) if (r.nodeType == 1) !n && r.scrollHeight > r.clientHeight && (n = r), !t && r.scrollWidth > r.clientWidth && (t = r), r = r.assignedSlot || r.parentNode;
    else if (r.nodeType == 11) r = r.host;
    else break;
    return {
      x: t,
      y: n
    };
  }
  class EC {
    constructor() {
      this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
    }
    eq(e) {
      return this.anchorNode == e.anchorNode && this.anchorOffset == e.anchorOffset && this.focusNode == e.focusNode && this.focusOffset == e.focusOffset;
    }
    setRange(e) {
      let { anchorNode: t, focusNode: n } = e;
      this.set(t, Math.min(e.anchorOffset, t ? Pi(t) : 0), n, Math.min(e.focusOffset, n ? Pi(n) : 0));
    }
    set(e, t, n, r) {
      this.anchorNode = e, this.anchorOffset = t, this.focusNode = n, this.focusOffset = r;
    }
  }
  let Ol = null;
  F.safari && F.safari_version >= 26 && (Ol = false);
  function Ov(l) {
    if (l.setActive) return l.setActive();
    if (Ol) return l.focus(Ol);
    let e = [];
    for (let t = l; t && (e.push(t, t.scrollTop, t.scrollLeft), t != t.ownerDocument); t = t.parentNode) ;
    if (l.focus(Ol == null ? {
      get preventScroll() {
        return Ol = {
          preventScroll: true
        }, true;
      }
    } : void 0), !Ol) {
      Ol = false;
      for (let t = 0; t < e.length; ) {
        let n = e[t++], r = e[t++], a = e[t++];
        n.scrollTop != r && (n.scrollTop = r), n.scrollLeft != a && (n.scrollLeft = a);
      }
    }
  }
  let My;
  function ql(l, e, t = e) {
    let n = My || (My = document.createRange());
    return n.setEnd(l, t), n.setStart(l, e), n;
  }
  function Ls(l, e, t, n) {
    let r = {
      key: e,
      code: e,
      keyCode: t,
      which: t,
      cancelable: true
    };
    n && ({ altKey: r.altKey, ctrlKey: r.ctrlKey, shiftKey: r.shiftKey, metaKey: r.metaKey } = n);
    let a = new KeyboardEvent("keydown", r);
    a.synthetic = true, l.dispatchEvent(a);
    let c = new KeyboardEvent("keyup", r);
    return c.synthetic = true, l.dispatchEvent(c), a.defaultPrevented || c.defaultPrevented;
  }
  function OC(l) {
    for (; l; ) {
      if (l && (l.nodeType == 9 || l.nodeType == 11 && l.host)) return l;
      l = l.assignedSlot || l.parentNode;
    }
    return null;
  }
  function Bv(l) {
    for (; l.attributes.length; ) l.removeAttributeNode(l.attributes[0]);
  }
  function BC(l, e) {
    let t = e.focusNode, n = e.focusOffset;
    if (!t || e.anchorNode != t || e.anchorOffset != n) return false;
    for (n = Math.min(n, Pi(t)); ; ) if (n) {
      if (t.nodeType != 1) return false;
      let r = t.childNodes[n - 1];
      r.contentEditable == "false" ? n-- : (t = r, n = Pi(t));
    } else {
      if (t == l) return true;
      n = Vl(t), t = t.parentNode;
    }
  }
  function Rv(l) {
    return l.scrollTop > Math.max(1, l.scrollHeight - l.clientHeight - 4);
  }
  function zv(l, e) {
    for (let t = l, n = e; ; ) {
      if (t.nodeType == 3 && n > 0) return {
        node: t,
        offset: n
      };
      if (t.nodeType == 1 && n > 0) {
        if (t.contentEditable == "false") return null;
        t = t.childNodes[n - 1], n = Pi(t);
      } else if (t.parentNode && !Xc(t)) n = Vl(t), t = t.parentNode;
      else return null;
    }
  }
  function Nv(l, e) {
    for (let t = l, n = e; ; ) {
      if (t.nodeType == 3 && n < t.nodeValue.length) return {
        node: t,
        offset: n
      };
      if (t.nodeType == 1 && n < t.childNodes.length) {
        if (t.contentEditable == "false") return null;
        t = t.childNodes[n], n = 0;
      } else if (t.parentNode && !Xc(t)) n = Vl(t) + 1, t = t.parentNode;
      else return null;
    }
  }
  class Et {
    constructor(e, t, n = true) {
      this.node = e, this.offset = t, this.precise = n;
    }
    static before(e, t) {
      return new Et(e.parentNode, Vl(e), t);
    }
    static after(e, t) {
      return new Et(e.parentNode, Vl(e) + 1, t);
    }
  }
  const Dm = [];
  class Ye {
    constructor() {
      this.parent = null, this.dom = null, this.flags = 2;
    }
    get overrideDOMText() {
      return null;
    }
    get posAtStart() {
      return this.parent ? this.parent.posBefore(this) : 0;
    }
    get posAtEnd() {
      return this.posAtStart + this.length;
    }
    posBefore(e) {
      let t = this.posAtStart;
      for (let n of this.children) {
        if (n == e) return t;
        t += n.length + n.breakAfter;
      }
      throw new RangeError("Invalid child in posBefore");
    }
    posAfter(e) {
      return this.posBefore(e) + e.length;
    }
    sync(e, t) {
      if (this.flags & 2) {
        let n = this.dom, r = null, a;
        for (let c of this.children) {
          if (c.flags & 7) {
            if (!c.dom && (a = r ? r.nextSibling : n.firstChild)) {
              let f = Ye.get(a);
              (!f || !f.parent && f.canReuseDOM(c)) && c.reuseDOM(a);
            }
            c.sync(e, t), c.flags &= -8;
          }
          if (a = r ? r.nextSibling : n.firstChild, t && !t.written && t.node == n && a != c.dom && (t.written = true), c.dom.parentNode == n) for (; a && a != c.dom; ) a = Ty(a);
          else n.insertBefore(c.dom, a);
          r = c.dom;
        }
        for (a = r ? r.nextSibling : n.firstChild, a && t && t.node == n && (t.written = true); a; ) a = Ty(a);
      } else if (this.flags & 1) for (let n of this.children) n.flags & 7 && (n.sync(e, t), n.flags &= -8);
    }
    reuseDOM(e) {
    }
    localPosFromDOM(e, t) {
      let n;
      if (e == this.dom) n = this.dom.childNodes[t];
      else {
        let r = Pi(e) == 0 ? 0 : t == 0 ? -1 : 1;
        for (; ; ) {
          let a = e.parentNode;
          if (a == this.dom) break;
          r == 0 && a.firstChild != a.lastChild && (e == a.firstChild ? r = -1 : r = 1), e = a;
        }
        r < 0 ? n = e : n = e.nextSibling;
      }
      if (n == this.dom.firstChild) return 0;
      for (; n && !Ye.get(n); ) n = n.nextSibling;
      if (!n) return this.length;
      for (let r = 0, a = 0; ; r++) {
        let c = this.children[r];
        if (c.dom == n) return a;
        a += c.length + c.breakAfter;
      }
    }
    domBoundsAround(e, t, n = 0) {
      let r = -1, a = -1, c = -1, f = -1;
      for (let h = 0, g = n, p = n; h < this.children.length; h++) {
        let b = this.children[h], v = g + b.length;
        if (g < e && v > t) return b.domBoundsAround(e, t, g);
        if (v >= e && r == -1 && (r = h, a = g), g > t && b.dom.parentNode == this.dom) {
          c = h, f = p;
          break;
        }
        p = v, g = v + b.breakAfter;
      }
      return {
        from: a,
        to: f < 0 ? n + this.length : f,
        startDOM: (r ? this.children[r - 1].dom.nextSibling : null) || this.dom.firstChild,
        endDOM: c < this.children.length && c >= 0 ? this.children[c].dom : null
      };
    }
    markDirty(e = false) {
      this.flags |= 2, this.markParentsDirty(e);
    }
    markParentsDirty(e) {
      for (let t = this.parent; t; t = t.parent) {
        if (e && (t.flags |= 2), t.flags & 1) return;
        t.flags |= 1, e = false;
      }
    }
    setParent(e) {
      this.parent != e && (this.parent = e, this.flags & 7 && this.markParentsDirty(true));
    }
    setDOM(e) {
      this.dom != e && (this.dom && (this.dom.cmView = null), this.dom = e, e.cmView = this);
    }
    get rootView() {
      for (let e = this; ; ) {
        let t = e.parent;
        if (!t) return e;
        e = t;
      }
    }
    replaceChildren(e, t, n = Dm) {
      this.markDirty();
      for (let r = e; r < t; r++) {
        let a = this.children[r];
        a.parent == this && n.indexOf(a) < 0 && a.destroy();
      }
      n.length < 250 ? this.children.splice(e, t - e, ...n) : this.children = [].concat(this.children.slice(0, e), n, this.children.slice(t));
      for (let r = 0; r < n.length; r++) n[r].setParent(this);
    }
    ignoreMutation(e) {
      return false;
    }
    ignoreEvent(e) {
      return false;
    }
    childCursor(e = this.length) {
      return new Lv(this.children, e, this.children.length);
    }
    childPos(e, t = 1) {
      return this.childCursor().findPos(e, t);
    }
    toString() {
      let e = this.constructor.name.replace("View", "");
      return e + (this.children.length ? "(" + this.children.join() + ")" : this.length ? "[" + (e == "Text" ? this.text : this.length) + "]" : "") + (this.breakAfter ? "#" : "");
    }
    static get(e) {
      return e.cmView;
    }
    get isEditable() {
      return true;
    }
    get isWidget() {
      return false;
    }
    get isHidden() {
      return false;
    }
    merge(e, t, n, r, a, c) {
      return false;
    }
    become(e) {
      return false;
    }
    canReuseDOM(e) {
      return e.constructor == this.constructor && !((this.flags | e.flags) & 8);
    }
    getSide() {
      return 0;
    }
    destroy() {
      for (let e of this.children) e.parent == this && e.destroy();
      this.parent = null;
    }
  }
  Ye.prototype.breakAfter = 0;
  function Ty(l) {
    let e = l.nextSibling;
    return l.parentNode.removeChild(l), e;
  }
  class Lv {
    constructor(e, t, n) {
      this.children = e, this.pos = t, this.i = n, this.off = 0;
    }
    findPos(e, t = 1) {
      for (; ; ) {
        if (e > this.pos || e == this.pos && (t > 0 || this.i == 0 || this.children[this.i - 1].breakAfter)) return this.off = e - this.pos, this;
        let n = this.children[--this.i];
        this.pos -= n.length + n.breakAfter;
      }
    }
  }
  function Hv(l, e, t, n, r, a, c, f, h) {
    let { children: g } = l, p = g.length ? g[e] : null, b = a.length ? a[a.length - 1] : null, v = b ? b.breakAfter : c;
    if (!(e == n && p && !c && !v && a.length < 2 && p.merge(t, r, a.length ? b : null, t == 0, f, h))) {
      if (n < g.length) {
        let S = g[n];
        S && (r < S.length || S.breakAfter && (b == null ? void 0 : b.breakAfter)) ? (e == n && (S = S.split(r), r = 0), !v && b && S.merge(0, r, b, true, 0, h) ? a[a.length - 1] = S : ((r || S.children.length && !S.children[0].length) && S.merge(0, r, null, false, 0, h), a.push(S))) : (S == null ? void 0 : S.breakAfter) && (b ? b.breakAfter = 1 : c = 1), n++;
      }
      for (p && (p.breakAfter = c, t > 0 && (!c && a.length && p.merge(t, p.length, a[0], false, f, 0) ? p.breakAfter = a.shift().breakAfter : (t < p.length || p.children.length && p.children[p.children.length - 1].length == 0) && p.merge(t, p.length, null, false, f, 0), e++)); e < n && a.length; ) if (g[n - 1].become(a[a.length - 1])) n--, a.pop(), h = a.length ? 0 : f;
      else if (g[e].become(a[0])) e++, a.shift(), f = a.length ? 0 : h;
      else break;
      !a.length && e && n < g.length && !g[e - 1].breakAfter && g[n].merge(0, 0, g[e - 1], false, f, h) && e--, (e < n || a.length) && l.replaceChildren(e, n, a);
    }
  }
  function Uv(l, e, t, n, r, a) {
    let c = l.childCursor(), { i: f, off: h } = c.findPos(t, 1), { i: g, off: p } = c.findPos(e, -1), b = e - t;
    for (let v of n) b += v.length;
    l.length += b, Hv(l, g, p, f, h, n, 0, r, a);
  }
  const RC = 256;
  class Oi extends Ye {
    constructor(e) {
      super(), this.text = e;
    }
    get length() {
      return this.text.length;
    }
    createDOM(e) {
      this.setDOM(e || document.createTextNode(this.text));
    }
    sync(e, t) {
      this.dom || this.createDOM(), this.dom.nodeValue != this.text && (t && t.node == this.dom && (t.written = true), this.dom.nodeValue = this.text);
    }
    reuseDOM(e) {
      e.nodeType == 3 && this.createDOM(e);
    }
    merge(e, t, n) {
      return this.flags & 8 || n && (!(n instanceof Oi) || this.length - (t - e) + n.length > RC || n.flags & 8) ? false : (this.text = this.text.slice(0, e) + (n ? n.text : "") + this.text.slice(t), this.markDirty(), true);
    }
    split(e) {
      let t = new Oi(this.text.slice(e));
      return this.text = this.text.slice(0, e), this.markDirty(), t.flags |= this.flags & 8, t;
    }
    localPosFromDOM(e, t) {
      return e == this.dom ? t : t ? this.text.length : 0;
    }
    domAtPos(e) {
      return new Et(this.dom, e);
    }
    domBoundsAround(e, t, n) {
      return {
        from: n,
        to: n + this.length,
        startDOM: this.dom,
        endDOM: this.dom.nextSibling
      };
    }
    coordsAt(e, t) {
      return zC(this.dom, e, t);
    }
  }
  class _n extends Ye {
    constructor(e, t = [], n = 0) {
      super(), this.mark = e, this.children = t, this.length = n;
      for (let r of t) r.setParent(this);
    }
    setAttrs(e) {
      if (Bv(e), this.mark.class && (e.className = this.mark.class), this.mark.attrs) for (let t in this.mark.attrs) e.setAttribute(t, this.mark.attrs[t]);
      return e;
    }
    canReuseDOM(e) {
      return super.canReuseDOM(e) && !((this.flags | e.flags) & 8);
    }
    reuseDOM(e) {
      e.nodeName == this.mark.tagName.toUpperCase() && (this.setDOM(e), this.flags |= 6);
    }
    sync(e, t) {
      this.dom ? this.flags & 4 && this.setAttrs(this.dom) : this.setDOM(this.setAttrs(document.createElement(this.mark.tagName))), super.sync(e, t);
    }
    merge(e, t, n, r, a, c) {
      return n && (!(n instanceof _n && n.mark.eq(this.mark)) || e && a <= 0 || t < this.length && c <= 0) ? false : (Uv(this, e, t, n ? n.children.slice() : [], a - 1, c - 1), this.markDirty(), true);
    }
    split(e) {
      let t = [], n = 0, r = -1, a = 0;
      for (let f of this.children) {
        let h = n + f.length;
        h > e && t.push(n < e ? f.split(e - n) : f), r < 0 && n >= e && (r = a), n = h, a++;
      }
      let c = this.length - e;
      return this.length = e, r > -1 && (this.children.length = r, this.markDirty()), new _n(this.mark, t, c);
    }
    domAtPos(e) {
      return Vv(this, e);
    }
    coordsAt(e, t) {
      return jv(this, e, t);
    }
  }
  function zC(l, e, t) {
    let n = l.nodeValue.length;
    e > n && (e = n);
    let r = e, a = e, c = 0;
    e == 0 && t < 0 || e == n && t >= 0 ? F.chrome || F.gecko || (e ? (r--, c = 1) : a < n && (a++, c = -1)) : t < 0 ? r-- : a < n && a++;
    let f = ql(l, r, a).getClientRects();
    if (!f.length) return null;
    let h = f[(c ? c < 0 : t >= 0) ? 0 : f.length - 1];
    return F.safari && !c && h.width == 0 && (h = Array.prototype.find.call(f, (g) => g.width) || h), c ? Ea(h, c < 0) : h || null;
  }
  class Sn extends Ye {
    static create(e, t, n) {
      return new Sn(e, t, n);
    }
    constructor(e, t, n) {
      super(), this.widget = e, this.length = t, this.side = n, this.prevWidget = null;
    }
    split(e) {
      let t = Sn.create(this.widget, this.length - e, this.side);
      return this.length -= e, t;
    }
    sync(e) {
      (!this.dom || !this.widget.updateDOM(this.dom, e)) && (this.dom && this.prevWidget && this.prevWidget.destroy(this.dom), this.prevWidget = null, this.setDOM(this.widget.toDOM(e)), this.widget.editable || (this.dom.contentEditable = "false"));
    }
    getSide() {
      return this.side;
    }
    merge(e, t, n, r, a, c) {
      return n && (!(n instanceof Sn) || !this.widget.compare(n.widget) || e > 0 && a <= 0 || t < this.length && c <= 0) ? false : (this.length = e + (n ? n.length : 0) + (this.length - t), true);
    }
    become(e) {
      return e instanceof Sn && e.side == this.side && this.widget.constructor == e.widget.constructor ? (this.widget.compare(e.widget) || this.markDirty(true), this.dom && !this.prevWidget && (this.prevWidget = this.widget), this.widget = e.widget, this.length = e.length, true) : false;
    }
    ignoreMutation() {
      return true;
    }
    ignoreEvent(e) {
      return this.widget.ignoreEvent(e);
    }
    get overrideDOMText() {
      if (this.length == 0) return Re.empty;
      let e = this;
      for (; e.parent; ) e = e.parent;
      let { view: t } = e, n = t && t.state.doc, r = this.posAtStart;
      return n ? n.slice(r, r + this.length) : Re.empty;
    }
    domAtPos(e) {
      return (this.length ? e == 0 : this.side > 0) ? Et.before(this.dom) : Et.after(this.dom, e == this.length);
    }
    domBoundsAround() {
      return null;
    }
    coordsAt(e, t) {
      let n = this.widget.coordsAt(this.dom, e, t);
      if (n) return n;
      let r = this.dom.getClientRects(), a = null;
      if (!r.length) return null;
      let c = this.side ? this.side < 0 : e > 0;
      for (let f = c ? r.length - 1 : 0; a = r[f], !(e > 0 ? f == 0 : f == r.length - 1 || a.top < a.bottom); f += c ? -1 : 1) ;
      return Ea(a, !c);
    }
    get isEditable() {
      return false;
    }
    get isWidget() {
      return true;
    }
    get isHidden() {
      return this.widget.isHidden;
    }
    destroy() {
      super.destroy(), this.dom && this.widget.destroy(this.dom);
    }
  }
  class Xs extends Ye {
    constructor(e) {
      super(), this.side = e;
    }
    get length() {
      return 0;
    }
    merge() {
      return false;
    }
    become(e) {
      return e instanceof Xs && e.side == this.side;
    }
    split() {
      return new Xs(this.side);
    }
    sync() {
      if (!this.dom) {
        let e = document.createElement("img");
        e.className = "cm-widgetBuffer", e.setAttribute("aria-hidden", "true"), this.setDOM(e);
      }
    }
    getSide() {
      return this.side;
    }
    domAtPos(e) {
      return this.side > 0 ? Et.before(this.dom) : Et.after(this.dom);
    }
    localPosFromDOM() {
      return 0;
    }
    domBoundsAround() {
      return null;
    }
    coordsAt(e) {
      return this.dom.getBoundingClientRect();
    }
    get overrideDOMText() {
      return Re.empty;
    }
    get isHidden() {
      return true;
    }
  }
  Oi.prototype.children = Sn.prototype.children = Xs.prototype.children = Dm;
  function Vv(l, e) {
    let t = l.dom, { children: n } = l, r = 0;
    for (let a = 0; r < n.length; r++) {
      let c = n[r], f = a + c.length;
      if (!(f == a && c.getSide() <= 0)) {
        if (e > a && e < f && c.dom.parentNode == t) return c.domAtPos(e - a);
        if (e <= a) break;
        a = f;
      }
    }
    for (let a = r; a > 0; a--) {
      let c = n[a - 1];
      if (c.dom.parentNode == t) return c.domAtPos(c.length);
    }
    for (let a = r; a < n.length; a++) {
      let c = n[a];
      if (c.dom.parentNode == t) return c.domAtPos(0);
    }
    return new Et(t, 0);
  }
  function qv(l, e, t) {
    let n, { children: r } = l;
    t > 0 && e instanceof _n && r.length && (n = r[r.length - 1]) instanceof _n && n.mark.eq(e.mark) ? qv(n, e.children[0], t - 1) : (r.push(e), e.setParent(l)), l.length += e.length;
  }
  function jv(l, e, t) {
    let n = null, r = -1, a = null, c = -1;
    function f(g, p) {
      for (let b = 0, v = 0; b < g.children.length && v <= p; b++) {
        let S = g.children[b], x = v + S.length;
        x >= p && (S.children.length ? f(S, p - v) : (!a || a.isHidden && (t > 0 || LC(a, S))) && (x > p || v == x && S.getSide() > 0) ? (a = S, c = p - v) : (v < p || v == x && S.getSide() < 0 && !S.isHidden) && (n = S, r = p - v)), v = x;
      }
    }
    f(l, e);
    let h = (t < 0 ? n : a) || n || a;
    return h ? h.coordsAt(Math.max(0, h == n ? r : c), t) : NC(l);
  }
  function NC(l) {
    let e = l.dom.lastChild;
    if (!e) return l.dom.getBoundingClientRect();
    let t = Ks(e);
    return t[t.length - 1] || null;
  }
  function LC(l, e) {
    let t = l.coordsAt(0, 1), n = e.coordsAt(0, 1);
    return t && n && n.top < t.bottom;
  }
  function Zd(l, e) {
    for (let t in l) t == "class" && e.class ? e.class += " " + l.class : t == "style" && e.style ? e.style += ";" + l.style : e[t] = l[t];
    return e;
  }
  const Dy = /* @__PURE__ */ Object.create(null);
  function Qc(l, e, t) {
    if (l == e) return true;
    l || (l = Dy), e || (e = Dy);
    let n = Object.keys(l), r = Object.keys(e);
    if (n.length - (t && n.indexOf(t) > -1 ? 1 : 0) != r.length - (t && r.indexOf(t) > -1 ? 1 : 0)) return false;
    for (let a of n) if (a != t && (r.indexOf(a) == -1 || l[a] !== e[a])) return false;
    return true;
  }
  function Jd(l, e, t) {
    let n = false;
    if (e) for (let r in e) t && r in t || (n = true, r == "style" ? l.style.cssText = "" : l.removeAttribute(r));
    if (t) for (let r in t) e && e[r] == t[r] || (n = true, r == "style" ? l.style.cssText = t[r] : l.setAttribute(r, t[r]));
    return n;
  }
  function HC(l) {
    let e = /* @__PURE__ */ Object.create(null);
    for (let t = 0; t < l.attributes.length; t++) {
      let n = l.attributes[t];
      e[n.name] = n.value;
    }
    return e;
  }
  class Cn {
    eq(e) {
      return false;
    }
    updateDOM(e, t) {
      return false;
    }
    compare(e) {
      return this == e || this.constructor == e.constructor && this.eq(e);
    }
    get estimatedHeight() {
      return -1;
    }
    get lineBreaks() {
      return 0;
    }
    ignoreEvent(e) {
      return true;
    }
    coordsAt(e, t, n) {
      return null;
    }
    get isHidden() {
      return false;
    }
    get editable() {
      return false;
    }
    destroy(e) {
    }
  }
  var Ut = (function(l) {
    return l[l.Text = 0] = "Text", l[l.WidgetBefore = 1] = "WidgetBefore", l[l.WidgetAfter = 2] = "WidgetAfter", l[l.WidgetRange = 3] = "WidgetRange", l;
  })(Ut || (Ut = {}));
  class ce extends Ul {
    constructor(e, t, n, r) {
      super(), this.startSide = e, this.endSide = t, this.widget = n, this.spec = r;
    }
    get heightRelevant() {
      return false;
    }
    static mark(e) {
      return new Oa(e);
    }
    static widget(e) {
      let t = Math.max(-1e4, Math.min(1e4, e.side || 0)), n = !!e.block;
      return t += n && !e.inlineOrder ? t > 0 ? 3e8 : -4e8 : t > 0 ? 1e8 : -1e8, new al(e, t, t, n, e.widget || null, false);
    }
    static replace(e) {
      let t = !!e.block, n, r;
      if (e.isBlockGap) n = -5e8, r = 4e8;
      else {
        let { start: a, end: c } = Yv(e, t);
        n = (a ? t ? -3e8 : -1 : 5e8) - 1, r = (c ? t ? 2e8 : 1 : -6e8) + 1;
      }
      return new al(e, n, r, t, e.widget || null, true);
    }
    static line(e) {
      return new Ba(e);
    }
    static set(e, t = false) {
      return Be.of(e, t);
    }
    hasHeight() {
      return this.widget ? this.widget.estimatedHeight > -1 : false;
    }
  }
  ce.none = Be.empty;
  class Oa extends ce {
    constructor(e) {
      let { start: t, end: n } = Yv(e);
      super(t ? -1 : 5e8, n ? 1 : -6e8, null, e), this.tagName = e.tagName || "span", this.class = e.class || "", this.attrs = e.attributes || null;
    }
    eq(e) {
      var t, n;
      return this == e || e instanceof Oa && this.tagName == e.tagName && (this.class || ((t = this.attrs) === null || t === void 0 ? void 0 : t.class)) == (e.class || ((n = e.attrs) === null || n === void 0 ? void 0 : n.class)) && Qc(this.attrs, e.attrs, "class");
    }
    range(e, t = e) {
      if (e >= t) throw new RangeError("Mark decorations may not be empty");
      return super.range(e, t);
    }
  }
  Oa.prototype.point = false;
  class Ba extends ce {
    constructor(e) {
      super(-2e8, -2e8, null, e);
    }
    eq(e) {
      return e instanceof Ba && this.spec.class == e.spec.class && Qc(this.spec.attributes, e.spec.attributes);
    }
    range(e, t = e) {
      if (t != e) throw new RangeError("Line decoration ranges must be zero-length");
      return super.range(e, t);
    }
  }
  Ba.prototype.mapMode = Ht.TrackBefore;
  Ba.prototype.point = true;
  class al extends ce {
    constructor(e, t, n, r, a, c) {
      super(t, n, a, e), this.block = r, this.isReplace = c, this.mapMode = r ? t <= 0 ? Ht.TrackBefore : Ht.TrackAfter : Ht.TrackDel;
    }
    get type() {
      return this.startSide != this.endSide ? Ut.WidgetRange : this.startSide <= 0 ? Ut.WidgetBefore : Ut.WidgetAfter;
    }
    get heightRelevant() {
      return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0);
    }
    eq(e) {
      return e instanceof al && UC(this.widget, e.widget) && this.block == e.block && this.startSide == e.startSide && this.endSide == e.endSide;
    }
    range(e, t = e) {
      if (this.isReplace && (e > t || e == t && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
      if (!this.isReplace && t != e) throw new RangeError("Widget decorations can only have zero-length ranges");
      return super.range(e, t);
    }
  }
  al.prototype.point = true;
  function Yv(l, e = false) {
    let { inclusiveStart: t, inclusiveEnd: n } = l;
    return t == null && (t = l.inclusive), n == null && (n = l.inclusive), {
      start: t ?? e,
      end: n ?? e
    };
  }
  function UC(l, e) {
    return l == e || !!(l && e && l.compare(e));
  }
  function Nc(l, e, t, n = 0) {
    let r = t.length - 1;
    r >= 0 && t[r] + n >= l ? t[r] = Math.max(t[r], e) : t.push(l, e);
  }
  class ft extends Ye {
    constructor() {
      super(...arguments), this.children = [], this.length = 0, this.prevAttrs = void 0, this.attrs = null, this.breakAfter = 0;
    }
    merge(e, t, n, r, a, c) {
      if (n) {
        if (!(n instanceof ft)) return false;
        this.dom || n.transferDOM(this);
      }
      return r && this.setDeco(n ? n.attrs : null), Uv(this, e, t, n ? n.children.slice() : [], a, c), true;
    }
    split(e) {
      let t = new ft();
      if (t.breakAfter = this.breakAfter, this.length == 0) return t;
      let { i: n, off: r } = this.childPos(e);
      r && (t.append(this.children[n].split(r), 0), this.children[n].merge(r, this.children[n].length, null, false, 0, 0), n++);
      for (let a = n; a < this.children.length; a++) t.append(this.children[a], 0);
      for (; n > 0 && this.children[n - 1].length == 0; ) this.children[--n].destroy();
      return this.children.length = n, this.markDirty(), this.length = e, t;
    }
    transferDOM(e) {
      this.dom && (this.markDirty(), e.setDOM(this.dom), e.prevAttrs = this.prevAttrs === void 0 ? this.attrs : this.prevAttrs, this.prevAttrs = void 0, this.dom = null);
    }
    setDeco(e) {
      Qc(this.attrs, e) || (this.dom && (this.prevAttrs = this.attrs, this.markDirty()), this.attrs = e);
    }
    append(e, t) {
      qv(this, e, t);
    }
    addLineDeco(e) {
      let t = e.spec.attributes, n = e.spec.class;
      t && (this.attrs = Zd(t, this.attrs || {})), n && (this.attrs = Zd({
        class: n
      }, this.attrs || {}));
    }
    domAtPos(e) {
      return Vv(this, e);
    }
    reuseDOM(e) {
      e.nodeName == "DIV" && (this.setDOM(e), this.flags |= 6);
    }
    sync(e, t) {
      var n;
      this.dom ? this.flags & 4 && (Bv(this.dom), this.dom.className = "cm-line", this.prevAttrs = this.attrs ? null : void 0) : (this.setDOM(document.createElement("div")), this.dom.className = "cm-line", this.prevAttrs = this.attrs ? null : void 0), this.prevAttrs !== void 0 && (Jd(this.dom, this.prevAttrs, this.attrs), this.dom.classList.add("cm-line"), this.prevAttrs = void 0), super.sync(e, t);
      let r = this.dom.lastChild;
      for (; r && Ye.get(r) instanceof _n; ) r = r.lastChild;
      if (!r || !this.length || r.nodeName != "BR" && ((n = Ye.get(r)) === null || n === void 0 ? void 0 : n.isEditable) == false && (!F.ios || !this.children.some((a) => a instanceof Oi))) {
        let a = document.createElement("BR");
        a.cmIgnore = true, this.dom.appendChild(a);
      }
    }
    measureTextSize() {
      if (this.children.length == 0 || this.length > 20) return null;
      let e = 0, t;
      for (let n of this.children) {
        if (!(n instanceof Oi) || /[^ -~]/.test(n.text)) return null;
        let r = Ks(n.dom);
        if (r.length != 1) return null;
        e += r[0].width, t = r[0].height;
      }
      return e ? {
        lineHeight: this.dom.getBoundingClientRect().height,
        charWidth: e / this.length,
        textHeight: t
      } : null;
    }
    coordsAt(e, t) {
      let n = jv(this, e, t);
      if (!this.children.length && n && this.parent) {
        let { heightOracle: r } = this.parent.view.viewState, a = n.bottom - n.top;
        if (Math.abs(a - r.lineHeight) < 2 && r.textHeight < a) {
          let c = (a - r.textHeight) / 2;
          return {
            top: n.top + c,
            bottom: n.bottom - c,
            left: n.left,
            right: n.left
          };
        }
      }
      return n;
    }
    become(e) {
      return e instanceof ft && this.children.length == 0 && e.children.length == 0 && Qc(this.attrs, e.attrs) && this.breakAfter == e.breakAfter;
    }
    covers() {
      return true;
    }
    static find(e, t) {
      for (let n = 0, r = 0; n < e.children.length; n++) {
        let a = e.children[n], c = r + a.length;
        if (c >= t) {
          if (a instanceof ft) return a;
          if (c > t) break;
        }
        r = c + a.breakAfter;
      }
      return null;
    }
  }
  class wn extends Ye {
    constructor(e, t, n) {
      super(), this.widget = e, this.length = t, this.deco = n, this.breakAfter = 0, this.prevWidget = null;
    }
    merge(e, t, n, r, a, c) {
      return n && (!(n instanceof wn) || !this.widget.compare(n.widget) || e > 0 && a <= 0 || t < this.length && c <= 0) ? false : (this.length = e + (n ? n.length : 0) + (this.length - t), true);
    }
    domAtPos(e) {
      return e == 0 ? Et.before(this.dom) : Et.after(this.dom, e == this.length);
    }
    split(e) {
      let t = this.length - e;
      this.length = e;
      let n = new wn(this.widget, t, this.deco);
      return n.breakAfter = this.breakAfter, n;
    }
    get children() {
      return Dm;
    }
    sync(e) {
      (!this.dom || !this.widget.updateDOM(this.dom, e)) && (this.dom && this.prevWidget && this.prevWidget.destroy(this.dom), this.prevWidget = null, this.setDOM(this.widget.toDOM(e)), this.widget.editable || (this.dom.contentEditable = "false"));
    }
    get overrideDOMText() {
      return this.parent ? this.parent.view.state.doc.slice(this.posAtStart, this.posAtEnd) : Re.empty;
    }
    domBoundsAround() {
      return null;
    }
    become(e) {
      return e instanceof wn && e.widget.constructor == this.widget.constructor ? (e.widget.compare(this.widget) || this.markDirty(true), this.dom && !this.prevWidget && (this.prevWidget = this.widget), this.widget = e.widget, this.length = e.length, this.deco = e.deco, this.breakAfter = e.breakAfter, true) : false;
    }
    ignoreMutation() {
      return true;
    }
    ignoreEvent(e) {
      return this.widget.ignoreEvent(e);
    }
    get isEditable() {
      return false;
    }
    get isWidget() {
      return true;
    }
    coordsAt(e, t) {
      let n = this.widget.coordsAt(this.dom, e, t);
      return n || (this.widget instanceof Fd ? null : Ea(this.dom.getBoundingClientRect(), this.length ? e == 0 : t <= 0));
    }
    destroy() {
      super.destroy(), this.dom && this.widget.destroy(this.dom);
    }
    covers(e) {
      let { startSide: t, endSide: n } = this.deco;
      return t == n ? false : e < 0 ? t < 0 : n > 0;
    }
  }
  class Fd extends Cn {
    constructor(e) {
      super(), this.height = e;
    }
    toDOM() {
      let e = document.createElement("div");
      return e.className = "cm-gap", this.updateDOM(e), e;
    }
    eq(e) {
      return e.height == this.height;
    }
    updateDOM(e) {
      return e.style.height = this.height + "px", true;
    }
    get editable() {
      return true;
    }
    get estimatedHeight() {
      return this.height;
    }
    ignoreEvent() {
      return false;
    }
  }
  class ca {
    constructor(e, t, n, r) {
      this.doc = e, this.pos = t, this.end = n, this.disallowBlockEffectsFor = r, this.content = [], this.curLine = null, this.breakAtStart = 0, this.pendingBuffer = 0, this.bufferMarks = [], this.atCursorPos = true, this.openStart = -1, this.openEnd = -1, this.text = "", this.textOff = 0, this.cursor = e.iter(), this.skip = t;
    }
    posCovered() {
      if (this.content.length == 0) return !this.breakAtStart && this.doc.lineAt(this.pos).from != this.pos;
      let e = this.content[this.content.length - 1];
      return !(e.breakAfter || e instanceof wn && e.deco.endSide < 0);
    }
    getLine() {
      return this.curLine || (this.content.push(this.curLine = new ft()), this.atCursorPos = true), this.curLine;
    }
    flushBuffer(e = this.bufferMarks) {
      this.pendingBuffer && (this.curLine.append(oc(new Xs(-1), e), e.length), this.pendingBuffer = 0);
    }
    addBlockWidget(e) {
      this.flushBuffer(), this.curLine = null, this.content.push(e);
    }
    finish(e) {
      this.pendingBuffer && e <= this.bufferMarks.length ? this.flushBuffer() : this.pendingBuffer = 0, !this.posCovered() && !(e && this.content.length && this.content[this.content.length - 1] instanceof wn) && this.getLine();
    }
    buildText(e, t, n) {
      for (; e > 0; ) {
        if (this.textOff == this.text.length) {
          let { value: c, lineBreak: f, done: h } = this.cursor.next(this.skip);
          if (this.skip = 0, h) throw new Error("Ran out of text content when drawing inline views");
          if (f) {
            this.posCovered() || this.getLine(), this.content.length ? this.content[this.content.length - 1].breakAfter = 1 : this.breakAtStart = 1, this.flushBuffer(), this.curLine = null, this.atCursorPos = true, e--;
            continue;
          } else this.text = c, this.textOff = 0;
        }
        let r = Math.min(this.text.length - this.textOff, e), a = Math.min(r, 512);
        this.flushBuffer(t.slice(t.length - n)), this.getLine().append(oc(new Oi(this.text.slice(this.textOff, this.textOff + a)), t), n), this.atCursorPos = true, this.textOff += a, e -= a, n = r <= a ? 0 : t.length;
      }
    }
    span(e, t, n, r) {
      this.buildText(t - e, n, r), this.pos = t, this.openStart < 0 && (this.openStart = r);
    }
    point(e, t, n, r, a, c) {
      if (this.disallowBlockEffectsFor[c] && n instanceof al) {
        if (n.block) throw new RangeError("Block decorations may not be specified via plugins");
        if (t > this.doc.lineAt(this.pos).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins");
      }
      let f = t - e;
      if (n instanceof al) if (n.block) n.startSide > 0 && !this.posCovered() && this.getLine(), this.addBlockWidget(new wn(n.widget || Qs.block, f, n));
      else {
        let h = Sn.create(n.widget || Qs.inline, f, f ? 0 : n.startSide), g = this.atCursorPos && !h.isEditable && a <= r.length && (e < t || n.startSide > 0), p = !h.isEditable && (e < t || a > r.length || n.startSide <= 0), b = this.getLine();
        this.pendingBuffer == 2 && !g && !h.isEditable && (this.pendingBuffer = 0), this.flushBuffer(r), g && (b.append(oc(new Xs(1), r), a), a = r.length + Math.max(0, a - r.length)), b.append(oc(h, r), a), this.atCursorPos = p, this.pendingBuffer = p ? e < t || a > r.length ? 1 : 2 : 0, this.pendingBuffer && (this.bufferMarks = r.slice());
      }
      else this.doc.lineAt(this.pos).from == this.pos && this.getLine().addLineDeco(n);
      f && (this.textOff + f <= this.text.length ? this.textOff += f : (this.skip += f - (this.text.length - this.textOff), this.text = "", this.textOff = 0), this.pos = t), this.openStart < 0 && (this.openStart = a);
    }
    static build(e, t, n, r, a) {
      let c = new ca(e, t, n, a);
      return c.openEnd = Be.spans(r, t, n, c), c.openStart < 0 && (c.openStart = c.openEnd), c.finish(c.openEnd), c;
    }
  }
  function oc(l, e) {
    for (let t of e) l = new _n(t, [
      l
    ], l.length);
    return l;
  }
  class Qs extends Cn {
    constructor(e) {
      super(), this.tag = e;
    }
    eq(e) {
      return e.tag == this.tag;
    }
    toDOM() {
      return document.createElement(this.tag);
    }
    updateDOM(e) {
      return e.nodeName.toLowerCase() == this.tag;
    }
    get isHidden() {
      return true;
    }
  }
  Qs.inline = new Qs("span");
  Qs.block = new Qs("div");
  var Je = (function(l) {
    return l[l.LTR = 0] = "LTR", l[l.RTL = 1] = "RTL", l;
  })(Je || (Je = {}));
  const jl = Je.LTR, Em = Je.RTL;
  function Gv(l) {
    let e = [];
    for (let t = 0; t < l.length; t++) e.push(1 << +l[t]);
    return e;
  }
  const VC = Gv("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"), qC = Gv("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"), Pd = /* @__PURE__ */ Object.create(null), Vi = [];
  for (let l of [
    "()",
    "[]",
    "{}"
  ]) {
    let e = l.charCodeAt(0), t = l.charCodeAt(1);
    Pd[e] = t, Pd[t] = -e;
  }
  function Kv(l) {
    return l <= 247 ? VC[l] : 1424 <= l && l <= 1524 ? 2 : 1536 <= l && l <= 1785 ? qC[l - 1536] : 1774 <= l && l <= 2220 ? 4 : 8192 <= l && l <= 8204 ? 256 : 64336 <= l && l <= 65023 ? 4 : 1;
  }
  const jC = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
  class tl {
    get dir() {
      return this.level % 2 ? Em : jl;
    }
    constructor(e, t, n) {
      this.from = e, this.to = t, this.level = n;
    }
    side(e, t) {
      return this.dir == t == e ? this.to : this.from;
    }
    forward(e, t) {
      return e == (this.dir == t);
    }
    static find(e, t, n, r) {
      let a = -1;
      for (let c = 0; c < e.length; c++) {
        let f = e[c];
        if (f.from <= t && f.to >= t) {
          if (f.level == n) return c;
          (a < 0 || (r != 0 ? r < 0 ? f.from < t : f.to > t : e[a].level > f.level)) && (a = c);
        }
      }
      if (a < 0) throw new RangeError("Index out of range");
      return a;
    }
  }
  function Xv(l, e) {
    if (l.length != e.length) return false;
    for (let t = 0; t < l.length; t++) {
      let n = l[t], r = e[t];
      if (n.from != r.from || n.to != r.to || n.direction != r.direction || !Xv(n.inner, r.inner)) return false;
    }
    return true;
  }
  const Xe = [];
  function YC(l, e, t, n, r) {
    for (let a = 0; a <= n.length; a++) {
      let c = a ? n[a - 1].to : e, f = a < n.length ? n[a].from : t, h = a ? 256 : r;
      for (let g = c, p = h, b = h; g < f; g++) {
        let v = Kv(l.charCodeAt(g));
        v == 512 ? v = p : v == 8 && b == 4 && (v = 16), Xe[g] = v == 4 ? 2 : v, v & 7 && (b = v), p = v;
      }
      for (let g = c, p = h, b = h; g < f; g++) {
        let v = Xe[g];
        if (v == 128) g < f - 1 && p == Xe[g + 1] && p & 24 ? v = Xe[g] = p : Xe[g] = 256;
        else if (v == 64) {
          let S = g + 1;
          for (; S < f && Xe[S] == 64; ) S++;
          let x = g && p == 8 || S < t && Xe[S] == 8 ? b == 1 ? 1 : 8 : 256;
          for (let _ = g; _ < S; _++) Xe[_] = x;
          g = S - 1;
        } else v == 8 && b == 1 && (Xe[g] = 1);
        p = v, v & 7 && (b = v);
      }
    }
  }
  function GC(l, e, t, n, r) {
    let a = r == 1 ? 2 : 1;
    for (let c = 0, f = 0, h = 0; c <= n.length; c++) {
      let g = c ? n[c - 1].to : e, p = c < n.length ? n[c].from : t;
      for (let b = g, v, S, x; b < p; b++) if (S = Pd[v = l.charCodeAt(b)]) if (S < 0) {
        for (let _ = f - 3; _ >= 0; _ -= 3) if (Vi[_ + 1] == -S) {
          let k = Vi[_ + 2], T = k & 2 ? r : k & 4 ? k & 1 ? a : r : 0;
          T && (Xe[b] = Xe[Vi[_]] = T), f = _;
          break;
        }
      } else {
        if (Vi.length == 189) break;
        Vi[f++] = b, Vi[f++] = v, Vi[f++] = h;
      }
      else if ((x = Xe[b]) == 2 || x == 1) {
        let _ = x == r;
        h = _ ? 0 : 1;
        for (let k = f - 3; k >= 0; k -= 3) {
          let T = Vi[k + 2];
          if (T & 2) break;
          if (_) Vi[k + 2] |= 2;
          else {
            if (T & 4) break;
            Vi[k + 2] |= 4;
          }
        }
      }
    }
  }
  function KC(l, e, t, n) {
    for (let r = 0, a = n; r <= t.length; r++) {
      let c = r ? t[r - 1].to : l, f = r < t.length ? t[r].from : e;
      for (let h = c; h < f; ) {
        let g = Xe[h];
        if (g == 256) {
          let p = h + 1;
          for (; ; ) if (p == f) {
            if (r == t.length) break;
            p = t[r++].to, f = r < t.length ? t[r].from : e;
          } else if (Xe[p] == 256) p++;
          else break;
          let b = a == 1, v = (p < e ? Xe[p] : n) == 1, S = b == v ? b ? 1 : 2 : n;
          for (let x = p, _ = r, k = _ ? t[_ - 1].to : l; x > h; ) x == k && (x = t[--_].from, k = _ ? t[_ - 1].to : l), Xe[--x] = S;
          h = p;
        } else a = g, h++;
      }
    }
  }
  function Id(l, e, t, n, r, a, c) {
    let f = n % 2 ? 2 : 1;
    if (n % 2 == r % 2) for (let h = e, g = 0; h < t; ) {
      let p = true, b = false;
      if (g == a.length || h < a[g].from) {
        let _ = Xe[h];
        _ != f && (p = false, b = _ == 16);
      }
      let v = !p && f == 1 ? [] : null, S = p ? n : n + 1, x = h;
      e: for (; ; ) if (g < a.length && x == a[g].from) {
        if (b) break e;
        let _ = a[g];
        if (!p) for (let k = _.to, T = g + 1; ; ) {
          if (k == t) break e;
          if (T < a.length && a[T].from == k) k = a[T++].to;
          else {
            if (Xe[k] == f) break e;
            break;
          }
        }
        if (g++, v) v.push(_);
        else {
          _.from > h && c.push(new tl(h, _.from, S));
          let k = _.direction == jl != !(S % 2);
          $d(l, k ? n + 1 : n, r, _.inner, _.from, _.to, c), h = _.to;
        }
        x = _.to;
      } else {
        if (x == t || (p ? Xe[x] != f : Xe[x] == f)) break;
        x++;
      }
      v ? Id(l, h, x, n + 1, r, v, c) : h < x && c.push(new tl(h, x, S)), h = x;
    }
    else for (let h = t, g = a.length; h > e; ) {
      let p = true, b = false;
      if (!g || h > a[g - 1].to) {
        let _ = Xe[h - 1];
        _ != f && (p = false, b = _ == 16);
      }
      let v = !p && f == 1 ? [] : null, S = p ? n : n + 1, x = h;
      e: for (; ; ) if (g && x == a[g - 1].to) {
        if (b) break e;
        let _ = a[--g];
        if (!p) for (let k = _.from, T = g; ; ) {
          if (k == e) break e;
          if (T && a[T - 1].to == k) k = a[--T].from;
          else {
            if (Xe[k - 1] == f) break e;
            break;
          }
        }
        if (v) v.push(_);
        else {
          _.to < h && c.push(new tl(_.to, h, S));
          let k = _.direction == jl != !(S % 2);
          $d(l, k ? n + 1 : n, r, _.inner, _.from, _.to, c), h = _.from;
        }
        x = _.from;
      } else {
        if (x == e || (p ? Xe[x - 1] != f : Xe[x - 1] == f)) break;
        x--;
      }
      v ? Id(l, x, h, n + 1, r, v, c) : x < h && c.push(new tl(x, h, S)), h = x;
    }
  }
  function $d(l, e, t, n, r, a, c) {
    let f = e % 2 ? 2 : 1;
    YC(l, r, a, n, f), GC(l, r, a, n, f), KC(r, a, n, f), Id(l, r, a, e, t, n, c);
  }
  function XC(l, e, t) {
    if (!l) return [
      new tl(0, 0, e == Em ? 1 : 0)
    ];
    if (e == jl && !t.length && !jC.test(l)) return Qv(l.length);
    if (t.length) for (; l.length > Xe.length; ) Xe[Xe.length] = 256;
    let n = [], r = e == jl ? 0 : 1;
    return $d(l, r, r, t, 0, l.length, n), n;
  }
  function Qv(l) {
    return [
      new tl(0, l, 0)
    ];
  }
  let Wv = "";
  function QC(l, e, t, n, r) {
    var a;
    let c = n.head - l.from, f = tl.find(e, c, (a = n.bidiLevel) !== null && a !== void 0 ? a : -1, n.assoc), h = e[f], g = h.side(r, t);
    if (c == g) {
      let v = f += r ? 1 : -1;
      if (v < 0 || v >= e.length) return null;
      h = e[f = v], c = h.side(!r, t), g = h.side(r, t);
    }
    let p = kt(l.text, c, h.forward(r, t));
    (p < h.from || p > h.to) && (p = g), Wv = l.text.slice(Math.min(c, p), Math.max(c, p));
    let b = f == (r ? e.length - 1 : 0) ? null : e[f + (r ? 1 : -1)];
    return b && p == g && b.level + (r ? 0 : 1) < h.level ? X.cursor(b.side(!r, t) + l.from, b.forward(r, t) ? 1 : -1, b.level) : X.cursor(p + l.from, h.forward(r, t) ? -1 : 1, h.level);
  }
  function WC(l, e, t) {
    for (let n = e; n < t; n++) {
      let r = Kv(l.charCodeAt(n));
      if (r == 1) return jl;
      if (r == 2 || r == 4) return Em;
    }
    return jl;
  }
  const Zv = te.define(), Jv = te.define(), Fv = te.define(), Pv = te.define(), em = te.define(), Iv = te.define(), $v = te.define(), Om = te.define(), Bm = te.define(), e2 = te.define({
    combine: (l) => l.some((e) => e)
  }), t2 = te.define({
    combine: (l) => l.some((e) => e)
  }), i2 = te.define();
  class Hs {
    constructor(e, t = "nearest", n = "nearest", r = 5, a = 5, c = false) {
      this.range = e, this.y = t, this.x = n, this.yMargin = r, this.xMargin = a, this.isSnapshot = c;
    }
    map(e) {
      return e.empty ? this : new Hs(this.range.map(e), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
    }
    clip(e) {
      return this.range.to <= e.doc.length ? this : new Hs(X.cursor(e.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
    }
  }
  const cc = we.define({
    map: (l, e) => l.map(e)
  }), n2 = we.define();
  function Jt(l, e, t) {
    let n = l.facet(Pv);
    n.length ? n[0](e) : window.onerror && window.onerror(String(e), t, void 0, void 0, e) || (t ? console.error(t + ":", e) : console.error(e));
  }
  const vn = te.define({
    combine: (l) => l.length ? l[0] : true
  });
  let ZC = 0;
  const Os = te.define({
    combine(l) {
      return l.filter((e, t) => {
        for (let n = 0; n < t; n++) if (l[n].plugin == e.plugin) return false;
        return true;
      });
    }
  });
  class it {
    constructor(e, t, n, r, a) {
      this.id = e, this.create = t, this.domEventHandlers = n, this.domEventObservers = r, this.baseExtensions = a(this), this.extension = this.baseExtensions.concat(Os.of({
        plugin: this,
        arg: void 0
      }));
    }
    of(e) {
      return this.baseExtensions.concat(Os.of({
        plugin: this,
        arg: e
      }));
    }
    static define(e, t) {
      const { eventHandlers: n, eventObservers: r, provide: a, decorations: c } = t || {};
      return new it(ZC++, e, n, r, (f) => {
        let h = [];
        return c && h.push(ya.of((g) => {
          let p = g.plugin(f);
          return p ? c(p) : ce.none;
        })), a && h.push(a(f)), h;
      });
    }
    static fromClass(e, t) {
      return it.define((n, r) => new e(n, r), t);
    }
  }
  class id {
    constructor(e) {
      this.spec = e, this.mustUpdate = null, this.value = null;
    }
    get plugin() {
      return this.spec && this.spec.plugin;
    }
    update(e) {
      if (this.value) {
        if (this.mustUpdate) {
          let t = this.mustUpdate;
          if (this.mustUpdate = null, this.value.update) try {
            this.value.update(t);
          } catch (n) {
            if (Jt(t.state, n, "CodeMirror plugin crashed"), this.value.destroy) try {
              this.value.destroy();
            } catch {
            }
            this.deactivate();
          }
        }
      } else if (this.spec) try {
        this.value = this.spec.plugin.create(e, this.spec.arg);
      } catch (t) {
        Jt(e.state, t, "CodeMirror plugin crashed"), this.deactivate();
      }
      return this;
    }
    destroy(e) {
      var t;
      if (!((t = this.value) === null || t === void 0) && t.destroy) try {
        this.value.destroy();
      } catch (n) {
        Jt(e.state, n, "CodeMirror plugin crashed");
      }
    }
    deactivate() {
      this.spec = this.value = null;
    }
  }
  const l2 = te.define(), Rm = te.define(), ya = te.define(), s2 = te.define(), Ra = te.define(), r2 = te.define();
  function Ey(l, e) {
    let t = l.state.facet(r2);
    if (!t.length) return t;
    let n = t.map((a) => a instanceof Function ? a(l) : a), r = [];
    return Be.spans(n, e.from, e.to, {
      point() {
      },
      span(a, c, f, h) {
        let g = a - e.from, p = c - e.from, b = r;
        for (let v = f.length - 1; v >= 0; v--, h--) {
          let S = f[v].spec.bidiIsolate, x;
          if (S == null && (S = WC(e.text, g, p)), h > 0 && b.length && (x = b[b.length - 1]).to == g && x.direction == S) x.to = p, b = x.inner;
          else {
            let _ = {
              from: g,
              to: p,
              direction: S,
              inner: []
            };
            b.push(_), b = _.inner;
          }
        }
      }
    }), r;
  }
  const a2 = te.define();
  function zm(l) {
    let e = 0, t = 0, n = 0, r = 0;
    for (let a of l.state.facet(a2)) {
      let c = a(l);
      c && (c.left != null && (e = Math.max(e, c.left)), c.right != null && (t = Math.max(t, c.right)), c.top != null && (n = Math.max(n, c.top)), c.bottom != null && (r = Math.max(r, c.bottom)));
    }
    return {
      left: e,
      right: t,
      top: n,
      bottom: r
    };
  }
  const ea = te.define();
  class _i {
    constructor(e, t, n, r) {
      this.fromA = e, this.toA = t, this.fromB = n, this.toB = r;
    }
    join(e) {
      return new _i(Math.min(this.fromA, e.fromA), Math.max(this.toA, e.toA), Math.min(this.fromB, e.fromB), Math.max(this.toB, e.toB));
    }
    addToSet(e) {
      let t = e.length, n = this;
      for (; t > 0; t--) {
        let r = e[t - 1];
        if (!(r.fromA > n.toA)) {
          if (r.toA < n.fromA) break;
          n = n.join(r), e.splice(t - 1, 1);
        }
      }
      return e.splice(t, 0, n), e;
    }
    static extendWithRanges(e, t) {
      if (t.length == 0) return e;
      let n = [];
      for (let r = 0, a = 0, c = 0, f = 0; ; r++) {
        let h = r == e.length ? null : e[r], g = c - f, p = h ? h.fromB : 1e9;
        for (; a < t.length && t[a] < p; ) {
          let b = t[a], v = t[a + 1], S = Math.max(f, b), x = Math.min(p, v);
          if (S <= x && new _i(S + g, x + g, S, x).addToSet(n), v > p) break;
          a += 2;
        }
        if (!h) return n;
        new _i(h.fromA, h.toA, h.fromB, h.toB).addToSet(n), c = h.toA, f = h.toB;
      }
    }
  }
  class Wc {
    constructor(e, t, n) {
      this.view = e, this.state = t, this.transactions = n, this.flags = 0, this.startState = e.state, this.changes = dt.empty(this.startState.doc.length);
      for (let a of n) this.changes = this.changes.compose(a.changes);
      let r = [];
      this.changes.iterChangedRanges((a, c, f, h) => r.push(new _i(a, c, f, h))), this.changedRanges = r;
    }
    static create(e, t, n) {
      return new Wc(e, t, n);
    }
    get viewportChanged() {
      return (this.flags & 4) > 0;
    }
    get viewportMoved() {
      return (this.flags & 8) > 0;
    }
    get heightChanged() {
      return (this.flags & 2) > 0;
    }
    get geometryChanged() {
      return this.docChanged || (this.flags & 18) > 0;
    }
    get focusChanged() {
      return (this.flags & 1) > 0;
    }
    get docChanged() {
      return !this.changes.empty;
    }
    get selectionSet() {
      return this.transactions.some((e) => e.selection);
    }
    get empty() {
      return this.flags == 0 && this.transactions.length == 0;
    }
  }
  class Oy extends Ye {
    get length() {
      return this.view.state.doc.length;
    }
    constructor(e) {
      super(), this.view = e, this.decorations = [], this.dynamicDecorationMap = [
        false
      ], this.domChanged = null, this.hasComposition = null, this.markedForComposition = /* @__PURE__ */ new Set(), this.editContextFormatting = ce.none, this.lastCompositionAfterCursor = false, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = false, this.lastUpdate = Date.now(), this.setDOM(e.contentDOM), this.children = [
        new ft()
      ], this.children[0].setParent(this), this.updateDeco(), this.updateInner([
        new _i(0, 0, 0, e.state.doc.length)
      ], 0, null);
    }
    update(e) {
      var t;
      let n = e.changedRanges;
      this.minWidth > 0 && n.length && (n.every(({ fromA: g, toA: p }) => p < this.minWidthFrom || g > this.minWidthTo) ? (this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(e);
      let r = -1;
      this.view.inputState.composing >= 0 && !this.view.observer.editContext && (!((t = this.domChanged) === null || t === void 0) && t.newSel ? r = this.domChanged.newSel.head : !t3(e.changes, this.hasComposition) && !e.selectionSet && (r = e.state.selection.main.head));
      let a = r > -1 ? FC(this.view, e.changes, r) : null;
      if (this.domChanged = null, this.hasComposition) {
        this.markedForComposition.clear();
        let { from: g, to: p } = this.hasComposition;
        n = new _i(g, p, e.changes.mapPos(g, -1), e.changes.mapPos(p, 1)).addToSet(n.slice());
      }
      this.hasComposition = a ? {
        from: a.range.fromB,
        to: a.range.toB
      } : null, (F.ie || F.chrome) && !a && e && e.state.doc.lines != e.startState.doc.lines && (this.forceSelection = true);
      let c = this.decorations, f = this.updateDeco(), h = $C(c, f, e.changes);
      return n = _i.extendWithRanges(n, h), !(this.flags & 7) && n.length == 0 ? false : (this.updateInner(n, e.startState.doc.length, a), e.transactions.length && (this.lastUpdate = Date.now()), true);
    }
    updateInner(e, t, n) {
      this.view.viewState.mustMeasureContent = true, this.updateChildren(e, t, n);
      let { observer: r } = this.view;
      r.ignore(() => {
        this.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
        let c = F.chrome || F.ios ? {
          node: r.selectionRange.focusNode,
          written: false
        } : void 0;
        this.sync(this.view, c), this.flags &= -8, c && (c.written || r.selectionRange.focusNode != c.node) && (this.forceSelection = true), this.dom.style.height = "";
      }), this.markedForComposition.forEach((c) => c.flags &= -9);
      let a = [];
      if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length) for (let c of this.children) c instanceof wn && c.widget instanceof Fd && a.push(c.dom);
      r.updateGaps(a);
    }
    updateChildren(e, t, n) {
      let r = n ? n.range.addToSet(e.slice()) : e, a = this.childCursor(t);
      for (let c = r.length - 1; ; c--) {
        let f = c >= 0 ? r[c] : null;
        if (!f) break;
        let { fromA: h, toA: g, fromB: p, toB: b } = f, v, S, x, _;
        if (n && n.range.fromB < b && n.range.toB > p) {
          let Q = ca.build(this.view.state.doc, p, n.range.fromB, this.decorations, this.dynamicDecorationMap), N = ca.build(this.view.state.doc, n.range.toB, b, this.decorations, this.dynamicDecorationMap);
          S = Q.breakAtStart, x = Q.openStart, _ = N.openEnd;
          let G = this.compositionView(n);
          N.breakAtStart ? G.breakAfter = 1 : N.content.length && G.merge(G.length, G.length, N.content[0], false, N.openStart, 0) && (G.breakAfter = N.content[0].breakAfter, N.content.shift()), Q.content.length && G.merge(0, 0, Q.content[Q.content.length - 1], true, 0, Q.openEnd) && Q.content.pop(), v = Q.content.concat(G).concat(N.content);
        } else ({ content: v, breakAtStart: S, openStart: x, openEnd: _ } = ca.build(this.view.state.doc, p, b, this.decorations, this.dynamicDecorationMap));
        let { i: k, off: T } = a.findPos(g, 1), { i: j, off: L } = a.findPos(h, -1);
        Hv(this, j, L, k, T, v, S, x, _);
      }
      n && this.fixCompositionDOM(n);
    }
    updateEditContextFormatting(e) {
      this.editContextFormatting = this.editContextFormatting.map(e.changes);
      for (let t of e.transactions) for (let n of t.effects) n.is(n2) && (this.editContextFormatting = n.value);
    }
    compositionView(e) {
      let t = new Oi(e.text.nodeValue);
      t.flags |= 8;
      for (let { deco: r } of e.marks) t = new _n(r, [
        t
      ], t.length);
      let n = new ft();
      return n.append(t, 0), n;
    }
    fixCompositionDOM(e) {
      let t = (a, c) => {
        c.flags |= 8 | (c.children.some((h) => h.flags & 7) ? 1 : 0), this.markedForComposition.add(c);
        let f = Ye.get(a);
        f && f != c && (f.dom = null), c.setDOM(a);
      }, n = this.childPos(e.range.fromB, 1), r = this.children[n.i];
      t(e.line, r);
      for (let a = e.marks.length - 1; a >= -1; a--) n = r.childPos(n.off, 1), r = r.children[n.i], t(a >= 0 ? e.marks[a].node : e.text, r);
    }
    updateSelection(e = false, t = false) {
      (e || !this.view.observer.selectionRange.focusNode) && this.view.observer.readSelectionRange();
      let n = this.view.root.activeElement, r = n == this.dom, a = !r && !(this.view.state.facet(vn) || this.dom.tabIndex > -1) && zc(this.dom, this.view.observer.selectionRange) && !(n && this.dom.contains(n));
      if (!(r || t || a)) return;
      let c = this.forceSelection;
      this.forceSelection = false;
      let f = this.view.state.selection.main, h = this.moveToLine(this.domAtPos(f.anchor)), g = f.empty ? h : this.moveToLine(this.domAtPos(f.head));
      if (F.gecko && f.empty && !this.hasComposition && JC(h)) {
        let b = document.createTextNode("");
        this.view.observer.ignore(() => h.node.insertBefore(b, h.node.childNodes[h.offset] || null)), h = g = new Et(b, 0), c = true;
      }
      let p = this.view.observer.selectionRange;
      (c || !p.focusNode || (!oa(h.node, h.offset, p.anchorNode, p.anchorOffset) || !oa(g.node, g.offset, p.focusNode, p.focusOffset)) && !this.suppressWidgetCursorChange(p, f)) && (this.view.observer.ignore(() => {
        F.android && F.chrome && this.dom.contains(p.focusNode) && e3(p.focusNode, this.dom) && (this.dom.blur(), this.dom.focus({
          preventScroll: true
        }));
        let b = ba(this.view.root);
        if (b) if (f.empty) {
          if (F.gecko) {
            let v = PC(h.node, h.offset);
            if (v && v != 3) {
              let S = (v == 1 ? zv : Nv)(h.node, h.offset);
              S && (h = new Et(S.node, S.offset));
            }
          }
          b.collapse(h.node, h.offset), f.bidiLevel != null && b.caretBidiLevel !== void 0 && (b.caretBidiLevel = f.bidiLevel);
        } else if (b.extend) {
          b.collapse(h.node, h.offset);
          try {
            b.extend(g.node, g.offset);
          } catch {
          }
        } else {
          let v = document.createRange();
          f.anchor > f.head && ([h, g] = [
            g,
            h
          ]), v.setEnd(g.node, g.offset), v.setStart(h.node, h.offset), b.removeAllRanges(), b.addRange(v);
        }
        a && this.view.root.activeElement == this.dom && (this.dom.blur(), n && n.focus());
      }), this.view.observer.setSelectionRange(h, g)), this.impreciseAnchor = h.precise ? null : new Et(p.anchorNode, p.anchorOffset), this.impreciseHead = g.precise ? null : new Et(p.focusNode, p.focusOffset);
    }
    suppressWidgetCursorChange(e, t) {
      return this.hasComposition && t.empty && oa(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) && this.posFromDOM(e.focusNode, e.focusOffset) == t.head;
    }
    enforceCursorAssoc() {
      if (this.hasComposition) return;
      let { view: e } = this, t = e.state.selection.main, n = ba(e.root), { anchorNode: r, anchorOffset: a } = e.observer.selectionRange;
      if (!n || !t.empty || !t.assoc || !n.modify) return;
      let c = ft.find(this, t.head);
      if (!c) return;
      let f = c.posAtStart;
      if (t.head == f || t.head == f + c.length) return;
      let h = this.coordsAt(t.head, -1), g = this.coordsAt(t.head, 1);
      if (!h || !g || h.bottom > g.top) return;
      let p = this.domAtPos(t.head + t.assoc);
      n.collapse(p.node, p.offset), n.modify("move", t.assoc < 0 ? "forward" : "backward", "lineboundary"), e.observer.readSelectionRange();
      let b = e.observer.selectionRange;
      e.docView.posFromDOM(b.anchorNode, b.anchorOffset) != t.from && n.collapse(r, a);
    }
    moveToLine(e) {
      let t = this.dom, n;
      if (e.node != t) return e;
      for (let r = e.offset; !n && r < t.childNodes.length; r++) {
        let a = Ye.get(t.childNodes[r]);
        a instanceof ft && (n = a.domAtPos(0));
      }
      for (let r = e.offset - 1; !n && r >= 0; r--) {
        let a = Ye.get(t.childNodes[r]);
        a instanceof ft && (n = a.domAtPos(a.length));
      }
      return n ? new Et(n.node, n.offset, true) : e;
    }
    nearest(e) {
      for (let t = e; t; ) {
        let n = Ye.get(t);
        if (n && n.rootView == this) return n;
        t = t.parentNode;
      }
      return null;
    }
    posFromDOM(e, t) {
      let n = this.nearest(e);
      if (!n) throw new RangeError("Trying to find position for a DOM position outside of the document");
      return n.localPosFromDOM(e, t) + n.posAtStart;
    }
    domAtPos(e) {
      let { i: t, off: n } = this.childCursor().findPos(e, -1);
      for (; t < this.children.length - 1; ) {
        let r = this.children[t];
        if (n < r.length || r instanceof ft) break;
        t++, n = 0;
      }
      return this.children[t].domAtPos(n);
    }
    coordsAt(e, t) {
      let n = null, r = 0;
      for (let a = this.length, c = this.children.length - 1; c >= 0; c--) {
        let f = this.children[c], h = a - f.breakAfter, g = h - f.length;
        if (h < e) break;
        if (g <= e && (g < e || f.covers(-1)) && (h > e || f.covers(1)) && (!n || f instanceof ft && !(n instanceof ft && t >= 0))) n = f, r = g;
        else if (n && g == e && h == e && f instanceof wn && Math.abs(t) < 2) {
          if (f.deco.startSide < 0) break;
          c && (n = null);
        }
        a = g;
      }
      return n ? n.coordsAt(e - r, t) : null;
    }
    coordsForChar(e) {
      let { i: t, off: n } = this.childPos(e, 1), r = this.children[t];
      if (!(r instanceof ft)) return null;
      for (; r.children.length; ) {
        let { i: f, off: h } = r.childPos(n, 1);
        for (; ; f++) {
          if (f == r.children.length) return null;
          if ((r = r.children[f]).length) break;
        }
        n = h;
      }
      if (!(r instanceof Oi)) return null;
      let a = kt(r.text, n);
      if (a == n) return null;
      let c = ql(r.dom, n, a).getClientRects();
      for (let f = 0; f < c.length; f++) {
        let h = c[f];
        if (f == c.length - 1 || h.top < h.bottom && h.left < h.right) return h;
      }
      return null;
    }
    measureVisibleLineHeights(e) {
      let t = [], { from: n, to: r } = e, a = this.view.contentDOM.clientWidth, c = a > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1, f = -1, h = this.view.textDirection == Je.LTR;
      for (let g = 0, p = 0; p < this.children.length; p++) {
        let b = this.children[p], v = g + b.length;
        if (v > r) break;
        if (g >= n) {
          let S = b.dom.getBoundingClientRect();
          if (t.push(S.height), c) {
            let x = b.dom.lastChild, _ = x ? Ks(x) : [];
            if (_.length) {
              let k = _[_.length - 1], T = h ? k.right - S.left : S.right - k.left;
              T > f && (f = T, this.minWidth = a, this.minWidthFrom = g, this.minWidthTo = v);
            }
          }
        }
        g = v + b.breakAfter;
      }
      return t;
    }
    textDirectionAt(e) {
      let { i: t } = this.childPos(e, 1);
      return getComputedStyle(this.children[t].dom).direction == "rtl" ? Je.RTL : Je.LTR;
    }
    measureTextSize() {
      for (let a of this.children) if (a instanceof ft) {
        let c = a.measureTextSize();
        if (c) return c;
      }
      let e = document.createElement("div"), t, n, r;
      return e.className = "cm-line", e.style.width = "99999px", e.style.position = "absolute", e.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore(() => {
        this.dom.appendChild(e);
        let a = Ks(e.firstChild)[0];
        t = e.getBoundingClientRect().height, n = a ? a.width / 27 : 7, r = a ? a.height : t, e.remove();
      }), {
        lineHeight: t,
        charWidth: n,
        textHeight: r
      };
    }
    childCursor(e = this.length) {
      let t = this.children.length;
      return t && (e -= this.children[--t].length), new Lv(this.children, e, t);
    }
    computeBlockGapDeco() {
      let e = [], t = this.view.viewState;
      for (let n = 0, r = 0; ; r++) {
        let a = r == t.viewports.length ? null : t.viewports[r], c = a ? a.from - 1 : this.length;
        if (c > n) {
          let f = (t.lineBlockAt(c).bottom - t.lineBlockAt(n).top) / this.view.scaleY;
          e.push(ce.replace({
            widget: new Fd(f),
            block: true,
            inclusive: true,
            isBlockGap: true
          }).range(n, c));
        }
        if (!a) break;
        n = a.to + 1;
      }
      return ce.set(e);
    }
    updateDeco() {
      let e = 1, t = this.view.state.facet(ya).map((a) => (this.dynamicDecorationMap[e++] = typeof a == "function") ? a(this.view) : a), n = false, r = this.view.state.facet(s2).map((a, c) => {
        let f = typeof a == "function";
        return f && (n = true), f ? a(this.view) : a;
      });
      for (r.length && (this.dynamicDecorationMap[e++] = n, t.push(Be.join(r))), this.decorations = [
        this.editContextFormatting,
        ...t,
        this.computeBlockGapDeco(),
        this.view.viewState.lineGapDeco
      ]; e < this.decorations.length; ) this.dynamicDecorationMap[e++] = false;
      return this.decorations;
    }
    scrollIntoView(e) {
      if (e.isSnapshot) {
        let g = this.view.viewState.lineBlockAt(e.range.head);
        this.view.scrollDOM.scrollTop = g.top - e.yMargin, this.view.scrollDOM.scrollLeft = e.xMargin;
        return;
      }
      for (let g of this.view.state.facet(i2)) try {
        if (g(this.view, e.range, e)) return true;
      } catch (p) {
        Jt(this.view.state, p, "scroll handler");
      }
      let { range: t } = e, n = this.coordsAt(t.head, t.empty ? t.assoc : t.head > t.anchor ? -1 : 1), r;
      if (!n) return;
      !t.empty && (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) && (n = {
        left: Math.min(n.left, r.left),
        top: Math.min(n.top, r.top),
        right: Math.max(n.right, r.right),
        bottom: Math.max(n.bottom, r.bottom)
      });
      let a = zm(this.view), c = {
        left: n.left - a.left,
        top: n.top - a.top,
        right: n.right + a.right,
        bottom: n.bottom + a.bottom
      }, { offsetWidth: f, offsetHeight: h } = this.view.scrollDOM;
      TC(this.view.scrollDOM, c, t.head < t.anchor ? -1 : 1, e.x, e.y, Math.max(Math.min(e.xMargin, f), -f), Math.max(Math.min(e.yMargin, h), -h), this.view.textDirection == Je.LTR);
    }
    lineHasWidget(e) {
      let { i: t } = this.childCursor().findPos(e);
      if (t == this.children.length) return false;
      let n = (r) => r instanceof Sn || r.children.some(n);
      return n(this.children[t]);
    }
  }
  function JC(l) {
    return l.node.nodeType == 1 && l.node.firstChild && (l.offset == 0 || l.node.childNodes[l.offset - 1].contentEditable == "false") && (l.offset == l.node.childNodes.length || l.node.childNodes[l.offset].contentEditable == "false");
  }
  function o2(l, e) {
    let t = l.observer.selectionRange;
    if (!t.focusNode) return null;
    let n = zv(t.focusNode, t.focusOffset), r = Nv(t.focusNode, t.focusOffset), a = n || r;
    if (r && n && r.node != n.node) {
      let f = Ye.get(r.node);
      if (!f || f instanceof Oi && f.text != r.node.nodeValue) a = r;
      else if (l.docView.lastCompositionAfterCursor) {
        let h = Ye.get(n.node);
        !h || h instanceof Oi && h.text != n.node.nodeValue || (a = r);
      }
    }
    if (l.docView.lastCompositionAfterCursor = a != n, !a) return null;
    let c = e - a.offset;
    return {
      from: c,
      to: c + a.node.nodeValue.length,
      node: a.node
    };
  }
  function FC(l, e, t) {
    let n = o2(l, t);
    if (!n) return null;
    let { node: r, from: a, to: c } = n, f = r.nodeValue;
    if (/[\n\r]/.test(f) || l.state.doc.sliceString(n.from, n.to) != f) return null;
    let h = e.invertedDesc, g = new _i(h.mapPos(a), h.mapPos(c), a, c), p = [];
    for (let b = r.parentNode; ; b = b.parentNode) {
      let v = Ye.get(b);
      if (v instanceof _n) p.push({
        node: b,
        deco: v.mark
      });
      else {
        if (v instanceof ft || b.nodeName == "DIV" && b.parentNode == l.contentDOM) return {
          range: g,
          text: r,
          marks: p,
          line: b
        };
        if (b != l.contentDOM) p.push({
          node: b,
          deco: new Oa({
            inclusive: true,
            attributes: HC(b),
            tagName: b.tagName.toLowerCase()
          })
        });
        else return null;
      }
    }
  }
  function PC(l, e) {
    return l.nodeType != 1 ? 0 : (e && l.childNodes[e - 1].contentEditable == "false" ? 1 : 0) | (e < l.childNodes.length && l.childNodes[e].contentEditable == "false" ? 2 : 0);
  }
  let IC = class {
    constructor() {
      this.changes = [];
    }
    compareRange(e, t) {
      Nc(e, t, this.changes);
    }
    comparePoint(e, t) {
      Nc(e, t, this.changes);
    }
    boundChange(e) {
      Nc(e, e, this.changes);
    }
  };
  function $C(l, e, t) {
    let n = new IC();
    return Be.compare(l, e, t, n), n.changes;
  }
  function e3(l, e) {
    for (let t = l; t && t != e; t = t.assignedSlot || t.parentNode) if (t.nodeType == 1 && t.contentEditable == "false") return true;
    return false;
  }
  function t3(l, e) {
    let t = false;
    return e && l.iterChangedRanges((n, r) => {
      n < e.to && r > e.from && (t = true);
    }), t;
  }
  function i3(l, e, t = 1) {
    let n = l.charCategorizer(e), r = l.doc.lineAt(e), a = e - r.from;
    if (r.length == 0) return X.cursor(e);
    a == 0 ? t = 1 : a == r.length && (t = -1);
    let c = a, f = a;
    t < 0 ? c = kt(r.text, a, false) : f = kt(r.text, a);
    let h = n(r.text.slice(c, f));
    for (; c > 0; ) {
      let g = kt(r.text, c, false);
      if (n(r.text.slice(g, c)) != h) break;
      c = g;
    }
    for (; f < r.length; ) {
      let g = kt(r.text, f);
      if (n(r.text.slice(f, g)) != h) break;
      f = g;
    }
    return X.range(c + r.from, f + r.from);
  }
  function n3(l, e) {
    return e.left > l ? e.left - l : Math.max(0, l - e.right);
  }
  function l3(l, e) {
    return e.top > l ? e.top - l : Math.max(0, l - e.bottom);
  }
  function nd(l, e) {
    return l.top < e.bottom - 1 && l.bottom > e.top + 1;
  }
  function By(l, e) {
    return e < l.top ? {
      top: e,
      left: l.left,
      right: l.right,
      bottom: l.bottom
    } : l;
  }
  function Ry(l, e) {
    return e > l.bottom ? {
      top: l.top,
      left: l.left,
      right: l.right,
      bottom: e
    } : l;
  }
  function tm(l, e, t) {
    let n, r, a, c, f = false, h, g, p, b;
    for (let x = l.firstChild; x; x = x.nextSibling) {
      let _ = Ks(x);
      for (let k = 0; k < _.length; k++) {
        let T = _[k];
        r && nd(r, T) && (T = By(Ry(T, r.bottom), r.top));
        let j = n3(e, T), L = l3(t, T);
        if (j == 0 && L == 0) return x.nodeType == 3 ? zy(x, e, t) : tm(x, e, t);
        (!n || c > L || c == L && a > j) && (n = x, r = T, a = j, c = L, f = j ? e < T.left ? k > 0 : k < _.length - 1 : true), j == 0 ? t > T.bottom && (!p || p.bottom < T.bottom) ? (h = x, p = T) : t < T.top && (!b || b.top > T.top) && (g = x, b = T) : p && nd(p, T) ? p = Ry(p, T.bottom) : b && nd(b, T) && (b = By(b, T.top));
      }
    }
    if (p && p.bottom >= t ? (n = h, r = p) : b && b.top <= t && (n = g, r = b), !n) return {
      node: l,
      offset: 0
    };
    let v = Math.max(r.left, Math.min(r.right, e));
    if (n.nodeType == 3) return zy(n, v, t);
    if (f && n.contentEditable != "false") return tm(n, v, t);
    let S = Array.prototype.indexOf.call(l.childNodes, n) + (e >= (r.left + r.right) / 2 ? 1 : 0);
    return {
      node: l,
      offset: S
    };
  }
  function zy(l, e, t) {
    let n = l.nodeValue.length, r = -1, a = 1e9, c = 0;
    for (let f = 0; f < n; f++) {
      let h = ql(l, f, f + 1).getClientRects();
      for (let g = 0; g < h.length; g++) {
        let p = h[g];
        if (p.top == p.bottom) continue;
        c || (c = e - p.left);
        let b = (p.top > t ? p.top - t : t - p.bottom) - 1;
        if (p.left - 1 <= e && p.right + 1 >= e && b < a) {
          let v = e >= (p.left + p.right) / 2, S = v;
          if (F.chrome || F.gecko) {
            let x = ql(l, f).getBoundingClientRect();
            Math.abs(x.left - p.right) < 0.1 && (S = !v);
          }
          if (b <= 0) return {
            node: l,
            offset: f + (S ? 1 : 0)
          };
          r = f + (S ? 1 : 0), a = b;
        }
      }
    }
    return {
      node: l,
      offset: r > -1 ? r : c > 0 ? l.nodeValue.length : 0
    };
  }
  function c2(l, e, t, n = -1) {
    var r, a;
    let c = l.contentDOM.getBoundingClientRect(), f = c.top + l.viewState.paddingTop, h, { docHeight: g } = l.viewState, { x: p, y: b } = e, v = b - f;
    if (v < 0) return 0;
    if (v > g) return l.state.doc.length;
    for (let Q = l.viewState.heightOracle.textHeight / 2, N = false; h = l.elementAtHeight(v), h.type != Ut.Text; ) for (; v = n > 0 ? h.bottom + Q : h.top - Q, !(v >= 0 && v <= g); ) {
      if (N) return t ? null : 0;
      N = true, n = -n;
    }
    b = f + v;
    let S = h.from;
    if (S < l.viewport.from) return l.viewport.from == 0 ? 0 : t ? null : Ny(l, c, h, p, b);
    if (S > l.viewport.to) return l.viewport.to == l.state.doc.length ? l.state.doc.length : t ? null : Ny(l, c, h, p, b);
    let x = l.dom.ownerDocument, _ = l.root.elementFromPoint ? l.root : x, k = _.elementFromPoint(p, b);
    k && !l.contentDOM.contains(k) && (k = null), k || (p = Math.max(c.left + 1, Math.min(c.right - 1, p)), k = _.elementFromPoint(p, b), k && !l.contentDOM.contains(k) && (k = null));
    let T, j = -1;
    if (k && ((r = l.docView.nearest(k)) === null || r === void 0 ? void 0 : r.isEditable) != false) {
      if (x.caretPositionFromPoint) {
        let Q = x.caretPositionFromPoint(p, b);
        Q && ({ offsetNode: T, offset: j } = Q);
      } else if (x.caretRangeFromPoint) {
        let Q = x.caretRangeFromPoint(p, b);
        Q && ({ startContainer: T, startOffset: j } = Q);
      }
      T && (!l.contentDOM.contains(T) || F.safari && s3(T, j, p) || F.chrome && r3(T, j, p)) && (T = void 0), T && (j = Math.min(Pi(T), j));
    }
    if (!T || !l.docView.dom.contains(T)) {
      let Q = ft.find(l.docView, S);
      if (!Q) return v > h.top + h.height / 2 ? h.to : h.from;
      ({ node: T, offset: j } = tm(Q.dom, p, b));
    }
    let L = l.docView.nearest(T);
    if (!L) return null;
    if (L.isWidget && ((a = L.dom) === null || a === void 0 ? void 0 : a.nodeType) == 1) {
      let Q = L.dom.getBoundingClientRect();
      return e.y < Q.top || e.y <= Q.bottom && e.x <= (Q.left + Q.right) / 2 ? L.posAtStart : L.posAtEnd;
    } else return L.localPosFromDOM(T, j) + L.posAtStart;
  }
  function Ny(l, e, t, n, r) {
    let a = Math.round((n - e.left) * l.defaultCharacterWidth);
    if (l.lineWrapping && t.height > l.defaultLineHeight * 1.5) {
      let f = l.viewState.heightOracle.textHeight, h = Math.floor((r - t.top - (l.defaultLineHeight - f) * 0.5) / f);
      a += h * l.viewState.heightOracle.lineLength;
    }
    let c = l.state.sliceDoc(t.from, t.to);
    return t.from + qd(c, a, l.state.tabSize);
  }
  function u2(l, e, t) {
    let n, r = l;
    if (l.nodeType != 3 || e != (n = l.nodeValue.length)) return false;
    for (; ; ) {
      let a = r.nextSibling;
      if (a) {
        if (a.nodeName == "BR") break;
        return false;
      } else {
        let c = r.parentNode;
        if (!c || c.nodeName == "DIV") break;
        r = c;
      }
    }
    return ql(l, n - 1, n).getBoundingClientRect().right > t;
  }
  function s3(l, e, t) {
    return u2(l, e, t);
  }
  function r3(l, e, t) {
    if (e != 0) return u2(l, e, t);
    for (let r = l; ; ) {
      let a = r.parentNode;
      if (!a || a.nodeType != 1 || a.firstChild != r) return false;
      if (a.classList.contains("cm-line")) break;
      r = a;
    }
    let n = l.nodeType == 1 ? l.getBoundingClientRect() : ql(l, 0, Math.max(l.nodeValue.length, 1)).getBoundingClientRect();
    return t - n.left > 5;
  }
  function im(l, e, t) {
    let n = l.lineBlockAt(e);
    if (Array.isArray(n.type)) {
      let r;
      for (let a of n.type) {
        if (a.from > e) break;
        if (!(a.to < e)) {
          if (a.from < e && a.to > e) return a;
          (!r || a.type == Ut.Text && (r.type != a.type || (t < 0 ? a.from < e : a.to > e))) && (r = a);
        }
      }
      return r || n;
    }
    return n;
  }
  function a3(l, e, t, n) {
    let r = im(l, e.head, e.assoc || -1), a = !n || r.type != Ut.Text || !(l.lineWrapping || r.widgetLineBreaks) ? null : l.coordsAtPos(e.assoc < 0 && e.head > r.from ? e.head - 1 : e.head);
    if (a) {
      let c = l.dom.getBoundingClientRect(), f = l.textDirectionAt(r.from), h = l.posAtCoords({
        x: t == (f == Je.LTR) ? c.right - 1 : c.left + 1,
        y: (a.top + a.bottom) / 2
      });
      if (h != null) return X.cursor(h, t ? -1 : 1);
    }
    return X.cursor(t ? r.to : r.from, t ? -1 : 1);
  }
  function Ly(l, e, t, n) {
    let r = l.state.doc.lineAt(e.head), a = l.bidiSpans(r), c = l.textDirectionAt(r.from);
    for (let f = e, h = null; ; ) {
      let g = QC(r, a, c, f, t), p = Wv;
      if (!g) {
        if (r.number == (t ? l.state.doc.lines : 1)) return f;
        p = `
`, r = l.state.doc.line(r.number + (t ? 1 : -1)), a = l.bidiSpans(r), g = l.visualLineSide(r, !t);
      }
      if (h) {
        if (!h(p)) return f;
      } else {
        if (!n) return g;
        h = n(p);
      }
      f = g;
    }
  }
  function o3(l, e, t) {
    let n = l.state.charCategorizer(e), r = n(t);
    return (a) => {
      let c = n(a);
      return r == Ie.Space && (r = c), r == c;
    };
  }
  function c3(l, e, t, n) {
    let r = e.head, a = t ? 1 : -1;
    if (r == (t ? l.state.doc.length : 0)) return X.cursor(r, e.assoc);
    let c = e.goalColumn, f, h = l.contentDOM.getBoundingClientRect(), g = l.coordsAtPos(r, e.assoc || -1), p = l.documentTop;
    if (g) c == null && (c = g.left - h.left), f = a < 0 ? g.top : g.bottom;
    else {
      let S = l.viewState.lineBlockAt(r);
      c == null && (c = Math.min(h.right - h.left, l.defaultCharacterWidth * (r - S.from))), f = (a < 0 ? S.top : S.bottom) + p;
    }
    let b = h.left + c, v = n ?? l.viewState.heightOracle.textHeight >> 1;
    for (let S = 0; ; S += 10) {
      let x = f + (v + S) * a, _ = c2(l, {
        x: b,
        y: x
      }, false, a);
      if (x < h.top || x > h.bottom || (a < 0 ? _ < r : _ > r)) {
        let k = l.docView.coordsForChar(_), T = !k || x < k.top ? -1 : 1;
        return X.cursor(_, T, void 0, c);
      }
    }
  }
  function ua(l, e, t) {
    for (; ; ) {
      let n = 0;
      for (let r of l) r.between(e - 1, e + 1, (a, c, f) => {
        if (e > a && e < c) {
          let h = n || t || (e - a < c - e ? -1 : 1);
          e = h < 0 ? a : c, n = h;
        }
      });
      if (!n) return e;
    }
  }
  function f2(l, e) {
    let t = null;
    for (let n = 0; n < e.ranges.length; n++) {
      let r = e.ranges[n], a = null;
      if (r.empty) {
        let c = ua(l, r.from, 0);
        c != r.from && (a = X.cursor(c, -1));
      } else {
        let c = ua(l, r.from, -1), f = ua(l, r.to, 1);
        (c != r.from || f != r.to) && (a = X.range(r.from == r.anchor ? c : f, r.from == r.head ? c : f));
      }
      a && (t || (t = e.ranges.slice()), t[n] = a);
    }
    return t ? X.create(t, e.mainIndex) : e;
  }
  function ld(l, e, t) {
    let n = ua(l.state.facet(Ra).map((r) => r(l)), t.from, e.head > t.from ? -1 : 1);
    return n == t.from ? t : X.cursor(n, n < t.from ? 1 : -1);
  }
  const ta = "\uFFFF";
  class u3 {
    constructor(e, t) {
      this.points = e, this.text = "", this.lineSeparator = t.facet(De.lineSeparator);
    }
    append(e) {
      this.text += e;
    }
    lineBreak() {
      this.text += ta;
    }
    readRange(e, t) {
      if (!e) return this;
      let n = e.parentNode;
      for (let r = e; ; ) {
        this.findPointBefore(n, r);
        let a = this.text.length;
        this.readNode(r);
        let c = r.nextSibling;
        if (c == t) break;
        let f = Ye.get(r), h = Ye.get(c);
        (f && h ? f.breakAfter : (f ? f.breakAfter : Xc(r)) || Xc(c) && (r.nodeName != "BR" || r.cmIgnore) && this.text.length > a) && !h3(c, t) && this.lineBreak(), r = c;
      }
      return this.findPointBefore(n, t), this;
    }
    readTextNode(e) {
      let t = e.nodeValue;
      for (let n of this.points) n.node == e && (n.pos = this.text.length + Math.min(n.offset, t.length));
      for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g; ; ) {
        let a = -1, c = 1, f;
        if (this.lineSeparator ? (a = t.indexOf(this.lineSeparator, n), c = this.lineSeparator.length) : (f = r.exec(t)) && (a = f.index, c = f[0].length), this.append(t.slice(n, a < 0 ? t.length : a)), a < 0) break;
        if (this.lineBreak(), c > 1) for (let h of this.points) h.node == e && h.pos > this.text.length && (h.pos -= c - 1);
        n = a + c;
      }
    }
    readNode(e) {
      if (e.cmIgnore) return;
      let t = Ye.get(e), n = t && t.overrideDOMText;
      if (n != null) {
        this.findPointInside(e, n.length);
        for (let r = n.iter(); !r.next().done; ) r.lineBreak ? this.lineBreak() : this.append(r.value);
      } else e.nodeType == 3 ? this.readTextNode(e) : e.nodeName == "BR" ? e.nextSibling && this.lineBreak() : e.nodeType == 1 && this.readRange(e.firstChild, null);
    }
    findPointBefore(e, t) {
      for (let n of this.points) n.node == e && e.childNodes[n.offset] == t && (n.pos = this.text.length);
    }
    findPointInside(e, t) {
      for (let n of this.points) (e.nodeType == 3 ? n.node == e : e.contains(n.node)) && (n.pos = this.text.length + (f3(e, n.node, n.offset) ? t : 0));
    }
  }
  function f3(l, e, t) {
    for (; ; ) {
      if (!e || t < Pi(e)) return false;
      if (e == l) return true;
      t = Vl(e) + 1, e = e.parentNode;
    }
  }
  function h3(l, e) {
    let t;
    for (; !(l == e || !l); l = l.nextSibling) {
      let n = Ye.get(l);
      if (!((n == null ? void 0 : n.isWidget) || l.cmIgnore)) return false;
      n && (t || (t = [])).push(n);
    }
    if (t) for (let n of t) {
      let r = n.overrideDOMText;
      if (r == null ? void 0 : r.length) return false;
    }
    return true;
  }
  class Hy {
    constructor(e, t) {
      this.node = e, this.offset = t, this.pos = -1;
    }
  }
  class d3 {
    constructor(e, t, n, r) {
      this.typeOver = r, this.bounds = null, this.text = "", this.domChanged = t > -1;
      let { impreciseHead: a, impreciseAnchor: c } = e.docView;
      if (e.state.readOnly && t > -1) this.newSel = null;
      else if (t > -1 && (this.bounds = e.docView.domBoundsAround(t, n, 0))) {
        let f = a || c ? [] : g3(e), h = new u3(f, e.state);
        h.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = h.text, this.newSel = p3(f, this.bounds.from);
      } else {
        let f = e.observer.selectionRange, h = a && a.node == f.focusNode && a.offset == f.focusOffset || !Wd(e.contentDOM, f.focusNode) ? e.state.selection.main.head : e.docView.posFromDOM(f.focusNode, f.focusOffset), g = c && c.node == f.anchorNode && c.offset == f.anchorOffset || !Wd(e.contentDOM, f.anchorNode) ? e.state.selection.main.anchor : e.docView.posFromDOM(f.anchorNode, f.anchorOffset), p = e.viewport;
        if ((F.ios || F.chrome) && e.state.selection.main.empty && h != g && (p.from > 0 || p.to < e.state.doc.length)) {
          let b = Math.min(h, g), v = Math.max(h, g), S = p.from - b, x = p.to - v;
          (S == 0 || S == 1 || b == 0) && (x == 0 || x == -1 || v == e.state.doc.length) && (h = 0, g = e.state.doc.length);
        }
        e.inputState.composing > -1 && e.state.selection.ranges.length > 1 ? this.newSel = e.state.selection.replaceRange(X.range(g, h)) : this.newSel = X.single(g, h);
      }
    }
  }
  function h2(l, e) {
    let t, { newSel: n } = e, r = l.state.selection.main, a = l.inputState.lastKeyTime > Date.now() - 100 ? l.inputState.lastKeyCode : -1;
    if (e.bounds) {
      let { from: c, to: f } = e.bounds, h = r.from, g = null;
      (a === 8 || F.android && e.text.length < f - c) && (h = r.to, g = "end");
      let p = d2(l.state.doc.sliceString(c, f, ta), e.text, h - c, g);
      p && (F.chrome && a == 13 && p.toB == p.from + 2 && e.text.slice(p.from, p.toB) == ta + ta && p.toB--, t = {
        from: c + p.from,
        to: c + p.toA,
        insert: Re.of(e.text.slice(p.from, p.toB).split(ta))
      });
    } else n && (!l.hasFocus && l.state.facet(vn) || n.main.eq(r)) && (n = null);
    if (!t && !n) return false;
    if (!t && e.typeOver && !r.empty && n && n.main.empty ? t = {
      from: r.from,
      to: r.to,
      insert: l.state.doc.slice(r.from, r.to)
    } : (F.mac || F.android) && t && t.from == t.to && t.from == r.head - 1 && /^\. ?$/.test(t.insert.toString()) && l.contentDOM.getAttribute("autocorrect") == "off" ? (n && t.insert.length == 2 && (n = X.single(n.main.anchor - 1, n.main.head - 1)), t = {
      from: t.from,
      to: t.to,
      insert: Re.of([
        t.insert.toString().replace(".", " ")
      ])
    }) : t && t.from >= r.from && t.to <= r.to && (t.from != r.from || t.to != r.to) && r.to - r.from - (t.to - t.from) <= 4 ? t = {
      from: r.from,
      to: r.to,
      insert: l.state.doc.slice(r.from, t.from).append(t.insert).append(l.state.doc.slice(t.to, r.to))
    } : l.state.doc.lineAt(r.from).to < r.to && l.docView.lineHasWidget(r.to) && l.inputState.insertingTextAt > Date.now() - 50 ? t = {
      from: r.from,
      to: r.to,
      insert: l.state.toText(l.inputState.insertingText)
    } : F.chrome && t && t.from == t.to && t.from == r.head && t.insert.toString() == `
 ` && l.lineWrapping && (n && (n = X.single(n.main.anchor - 1, n.main.head - 1)), t = {
      from: r.from,
      to: r.to,
      insert: Re.of([
        " "
      ])
    }), t) return Nm(l, t, n, a);
    if (n && !n.main.eq(r)) {
      let c = false, f = "select";
      return l.inputState.lastSelectionTime > Date.now() - 50 && (l.inputState.lastSelectionOrigin == "select" && (c = true), f = l.inputState.lastSelectionOrigin, f == "select.pointer" && (n = f2(l.state.facet(Ra).map((h) => h(l)), n))), l.dispatch({
        selection: n,
        scrollIntoView: c,
        userEvent: f
      }), true;
    } else return false;
  }
  function Nm(l, e, t, n = -1) {
    if (F.ios && l.inputState.flushIOSKey(e)) return true;
    let r = l.state.selection.main;
    if (F.android && (e.to == r.to && (e.from == r.from || e.from == r.from - 1 && l.state.sliceDoc(e.from, r.from) == " ") && e.insert.length == 1 && e.insert.lines == 2 && Ls(l.contentDOM, "Enter", 13) || (e.from == r.from - 1 && e.to == r.to && e.insert.length == 0 || n == 8 && e.insert.length < e.to - e.from && e.to > r.head) && Ls(l.contentDOM, "Backspace", 8) || e.from == r.from && e.to == r.to + 1 && e.insert.length == 0 && Ls(l.contentDOM, "Delete", 46))) return true;
    let a = e.insert.toString();
    l.inputState.composing >= 0 && l.inputState.composing++;
    let c, f = () => c || (c = m3(l, e, t));
    return l.state.facet(Iv).some((h) => h(l, e.from, e.to, a, f)) || l.dispatch(f()), true;
  }
  function m3(l, e, t) {
    let n, r = l.state, a = r.selection.main, c = -1;
    if (e.from == e.to && e.from < a.from || e.from > a.to) {
      let h = e.from < a.from ? -1 : 1, g = h < 0 ? a.from : a.to, p = ua(r.facet(Ra).map((b) => b(l)), g, h);
      e.from == p && (c = p);
    }
    if (c > -1) n = {
      changes: e,
      selection: X.cursor(e.from + e.insert.length, -1)
    };
    else if (e.from >= a.from && e.to <= a.to && e.to - e.from >= (a.to - a.from) / 3 && (!t || t.main.empty && t.main.from == e.from + e.insert.length) && l.inputState.composing < 0) {
      let h = a.from < e.from ? r.sliceDoc(a.from, e.from) : "", g = a.to > e.to ? r.sliceDoc(e.to, a.to) : "";
      n = r.replaceSelection(l.state.toText(h + e.insert.sliceString(0, void 0, l.state.lineBreak) + g));
    } else {
      let h = r.changes(e), g = t && t.main.to <= h.newLength ? t.main : void 0;
      if (r.selection.ranges.length > 1 && (l.inputState.composing >= 0 || l.inputState.compositionPendingChange) && e.to <= a.to + 10 && e.to >= a.to - 10) {
        let p = l.state.sliceDoc(e.from, e.to), b, v = t && o2(l, t.main.head);
        if (v) {
          let x = e.insert.length - (e.to - e.from);
          b = {
            from: v.from,
            to: v.to - x
          };
        } else b = l.state.doc.lineAt(a.head);
        let S = a.to - e.to;
        n = r.changeByRange((x) => {
          if (x.from == a.from && x.to == a.to) return {
            changes: h,
            range: g || x.map(h)
          };
          let _ = x.to - S, k = _ - p.length;
          if (l.state.sliceDoc(k, _) != p || _ >= b.from && k <= b.to) return {
            range: x
          };
          let T = r.changes({
            from: k,
            to: _,
            insert: e.insert
          }), j = x.to - a.to;
          return {
            changes: T,
            range: g ? X.range(Math.max(0, g.anchor + j), Math.max(0, g.head + j)) : x.map(T)
          };
        });
      } else n = {
        changes: h,
        selection: g && r.selection.replaceRange(g)
      };
    }
    let f = "input.type";
    return (l.composing || l.inputState.compositionPendingChange && l.inputState.compositionEndedAt > Date.now() - 50) && (l.inputState.compositionPendingChange = false, f += ".compose", l.inputState.compositionFirstChange && (f += ".start", l.inputState.compositionFirstChange = false)), r.update(n, {
      userEvent: f,
      scrollIntoView: true
    });
  }
  function d2(l, e, t, n) {
    let r = Math.min(l.length, e.length), a = 0;
    for (; a < r && l.charCodeAt(a) == e.charCodeAt(a); ) a++;
    if (a == r && l.length == e.length) return null;
    let c = l.length, f = e.length;
    for (; c > 0 && f > 0 && l.charCodeAt(c - 1) == e.charCodeAt(f - 1); ) c--, f--;
    if (n == "end") {
      let h = Math.max(0, a - Math.min(c, f));
      t -= c + h - a;
    }
    if (c < a && l.length < e.length) {
      let h = t <= a && t >= c ? a - t : 0;
      a -= h, f = a + (f - c), c = a;
    } else if (f < a) {
      let h = t <= a && t >= f ? a - t : 0;
      a -= h, c = a + (c - f), f = a;
    }
    return {
      from: a,
      toA: c,
      toB: f
    };
  }
  function g3(l) {
    let e = [];
    if (l.root.activeElement != l.contentDOM) return e;
    let { anchorNode: t, anchorOffset: n, focusNode: r, focusOffset: a } = l.observer.selectionRange;
    return t && (e.push(new Hy(t, n)), (r != t || a != n) && e.push(new Hy(r, a))), e;
  }
  function p3(l, e) {
    if (l.length == 0) return null;
    let t = l[0].pos, n = l.length == 2 ? l[1].pos : t;
    return t > -1 && n > -1 ? X.single(t + e, n + e) : null;
  }
  class b3 {
    setSelectionOrigin(e) {
      this.lastSelectionOrigin = e, this.lastSelectionTime = Date.now();
    }
    constructor(e) {
      this.view = e, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = /* @__PURE__ */ Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = false, this.compositionPendingChange = false, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = e.hasFocus, F.safari && e.contentDOM.addEventListener("input", () => null), F.gecko && R3(e.contentDOM.ownerDocument);
    }
    handleEvent(e) {
      !C3(this.view, e) || this.ignoreDuringComposition(e) || e.type == "keydown" && this.keydown(e) || (this.view.updateState != 0 ? Promise.resolve().then(() => this.runHandlers(e.type, e)) : this.runHandlers(e.type, e));
    }
    runHandlers(e, t) {
      let n = this.handlers[e];
      if (n) {
        for (let r of n.observers) r(this.view, t);
        for (let r of n.handlers) {
          if (t.defaultPrevented) break;
          if (r(this.view, t)) {
            t.preventDefault();
            break;
          }
        }
      }
    }
    ensureHandlers(e) {
      let t = y3(e), n = this.handlers, r = this.view.contentDOM;
      for (let a in t) if (a != "scroll") {
        let c = !t[a].handlers.length, f = n[a];
        f && c != !f.handlers.length && (r.removeEventListener(a, this.handleEvent), f = null), f || r.addEventListener(a, this.handleEvent, {
          passive: c
        });
      }
      for (let a in n) a != "scroll" && !t[a] && r.removeEventListener(a, this.handleEvent);
      this.handlers = t;
    }
    keydown(e) {
      if (this.lastKeyCode = e.keyCode, this.lastKeyTime = Date.now(), e.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return true;
      if (this.tabFocusMode > 0 && e.keyCode != 27 && g2.indexOf(e.keyCode) < 0 && (this.tabFocusMode = -1), F.android && F.chrome && !e.synthetic && (e.keyCode == 13 || e.keyCode == 8)) return this.view.observer.delayAndroidKey(e.key, e.keyCode), true;
      let t;
      return F.ios && !e.synthetic && !e.altKey && !e.metaKey && ((t = m2.find((n) => n.keyCode == e.keyCode)) && !e.ctrlKey || v3.indexOf(e.key) > -1 && e.ctrlKey && !e.shiftKey) ? (this.pendingIOSKey = t || e, setTimeout(() => this.flushIOSKey(), 250), true) : (e.keyCode != 229 && this.view.observer.forceFlush(), false);
    }
    flushIOSKey(e) {
      let t = this.pendingIOSKey;
      return !t || t.key == "Enter" && e && e.from < e.to && /^\S+$/.test(e.insert.toString()) ? false : (this.pendingIOSKey = void 0, Ls(this.view.contentDOM, t.key, t.keyCode, t instanceof KeyboardEvent ? t : void 0));
    }
    ignoreDuringComposition(e) {
      return !/^key/.test(e.type) || e.synthetic ? false : this.composing > 0 ? true : F.safari && !F.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100 ? (this.compositionPendingKey = false, true) : false;
    }
    startMouseSelection(e) {
      this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = e;
    }
    update(e) {
      this.view.observer.update(e), this.mouseSelection && this.mouseSelection.update(e), this.draggedContent && e.docChanged && (this.draggedContent = this.draggedContent.map(e.changes)), e.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0);
    }
    destroy() {
      this.mouseSelection && this.mouseSelection.destroy();
    }
  }
  function Uy(l, e) {
    return (t, n) => {
      try {
        return e.call(l, n, t);
      } catch (r) {
        Jt(t.state, r);
      }
    };
  }
  function y3(l) {
    let e = /* @__PURE__ */ Object.create(null);
    function t(n) {
      return e[n] || (e[n] = {
        observers: [],
        handlers: []
      });
    }
    for (let n of l) {
      let r = n.spec, a = r && r.plugin.domEventHandlers, c = r && r.plugin.domEventObservers;
      if (a) for (let f in a) {
        let h = a[f];
        h && t(f).handlers.push(Uy(n.value, h));
      }
      if (c) for (let f in c) {
        let h = c[f];
        h && t(f).observers.push(Uy(n.value, h));
      }
    }
    for (let n in Bi) t(n).handlers.push(Bi[n]);
    for (let n in Ci) t(n).observers.push(Ci[n]);
    return e;
  }
  const m2 = [
    {
      key: "Backspace",
      keyCode: 8,
      inputType: "deleteContentBackward"
    },
    {
      key: "Enter",
      keyCode: 13,
      inputType: "insertParagraph"
    },
    {
      key: "Enter",
      keyCode: 13,
      inputType: "insertLineBreak"
    },
    {
      key: "Delete",
      keyCode: 46,
      inputType: "deleteContentForward"
    }
  ], v3 = "dthko", g2 = [
    16,
    17,
    18,
    20,
    91,
    92,
    224,
    225
  ], uc = 6;
  function fc(l) {
    return Math.max(0, l) * 0.7 + 8;
  }
  function S3(l, e) {
    return Math.max(Math.abs(l.clientX - e.clientX), Math.abs(l.clientY - e.clientY));
  }
  class w3 {
    constructor(e, t, n, r) {
      this.view = e, this.startEvent = t, this.style = n, this.mustSelect = r, this.scrollSpeed = {
        x: 0,
        y: 0
      }, this.scrolling = -1, this.lastEvent = t, this.scrollParents = DC(e.contentDOM), this.atoms = e.state.facet(Ra).map((c) => c(e));
      let a = e.contentDOM.ownerDocument;
      a.addEventListener("mousemove", this.move = this.move.bind(this)), a.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = t.shiftKey, this.multiple = e.state.facet(De.allowMultipleSelections) && x3(e, t), this.dragging = A3(e, t) && y2(t) == 1 ? null : false;
    }
    start(e) {
      this.dragging === false && this.select(e);
    }
    move(e) {
      if (e.buttons == 0) return this.destroy();
      if (this.dragging || this.dragging == null && S3(this.startEvent, e) < 10) return;
      this.select(this.lastEvent = e);
      let t = 0, n = 0, r = 0, a = 0, c = this.view.win.innerWidth, f = this.view.win.innerHeight;
      this.scrollParents.x && ({ left: r, right: c } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({ top: a, bottom: f } = this.scrollParents.y.getBoundingClientRect());
      let h = zm(this.view);
      e.clientX - h.left <= r + uc ? t = -fc(r - e.clientX) : e.clientX + h.right >= c - uc && (t = fc(e.clientX - c)), e.clientY - h.top <= a + uc ? n = -fc(a - e.clientY) : e.clientY + h.bottom >= f - uc && (n = fc(e.clientY - f)), this.setScrollSpeed(t, n);
    }
    up(e) {
      this.dragging == null && this.select(this.lastEvent), this.dragging || e.preventDefault(), this.destroy();
    }
    destroy() {
      this.setScrollSpeed(0, 0);
      let e = this.view.contentDOM.ownerDocument;
      e.removeEventListener("mousemove", this.move), e.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null;
    }
    setScrollSpeed(e, t) {
      this.scrollSpeed = {
        x: e,
        y: t
      }, e || t ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1);
    }
    scroll() {
      let { x: e, y: t } = this.scrollSpeed;
      e && this.scrollParents.x && (this.scrollParents.x.scrollLeft += e, e = 0), t && this.scrollParents.y && (this.scrollParents.y.scrollTop += t, t = 0), (e || t) && this.view.win.scrollBy(e, t), this.dragging === false && this.select(this.lastEvent);
    }
    select(e) {
      let { view: t } = this, n = f2(this.atoms, this.style.get(e, this.extend, this.multiple));
      (this.mustSelect || !n.eq(t.state.selection, this.dragging === false)) && this.view.dispatch({
        selection: n,
        userEvent: "select.pointer"
      }), this.mustSelect = false;
    }
    update(e) {
      e.transactions.some((t) => t.isUserEvent("input.type")) ? this.destroy() : this.style.update(e) && setTimeout(() => this.select(this.lastEvent), 20);
    }
  }
  function x3(l, e) {
    let t = l.state.facet(Zv);
    return t.length ? t[0](e) : F.mac ? e.metaKey : e.ctrlKey;
  }
  function _3(l, e) {
    let t = l.state.facet(Jv);
    return t.length ? t[0](e) : F.mac ? !e.altKey : !e.ctrlKey;
  }
  function A3(l, e) {
    let { main: t } = l.state.selection;
    if (t.empty) return false;
    let n = ba(l.root);
    if (!n || n.rangeCount == 0) return true;
    let r = n.getRangeAt(0).getClientRects();
    for (let a = 0; a < r.length; a++) {
      let c = r[a];
      if (c.left <= e.clientX && c.right >= e.clientX && c.top <= e.clientY && c.bottom >= e.clientY) return true;
    }
    return false;
  }
  function C3(l, e) {
    if (!e.bubbles) return true;
    if (e.defaultPrevented) return false;
    for (let t = e.target, n; t != l.contentDOM; t = t.parentNode) if (!t || t.nodeType == 11 || (n = Ye.get(t)) && n.ignoreEvent(e)) return false;
    return true;
  }
  const Bi = /* @__PURE__ */ Object.create(null), Ci = /* @__PURE__ */ Object.create(null), p2 = F.ie && F.ie_version < 15 || F.ios && F.webkit_version < 604;
  function k3(l) {
    let e = l.dom.parentNode;
    if (!e) return;
    let t = e.appendChild(document.createElement("textarea"));
    t.style.cssText = "position: fixed; left: -10000px; top: 10px", t.focus(), setTimeout(() => {
      l.focus(), t.remove(), b2(l, t.value);
    }, 50);
  }
  function mu(l, e, t) {
    for (let n of l.facet(e)) t = n(t, l);
    return t;
  }
  function b2(l, e) {
    e = mu(l.state, Om, e);
    let { state: t } = l, n, r = 1, a = t.toText(e), c = a.lines == t.selection.ranges.length;
    if (nm != null && t.selection.ranges.every((h) => h.empty) && nm == a.toString()) {
      let h = -1;
      n = t.changeByRange((g) => {
        let p = t.doc.lineAt(g.from);
        if (p.from == h) return {
          range: g
        };
        h = p.from;
        let b = t.toText((c ? a.line(r++).text : e) + t.lineBreak);
        return {
          changes: {
            from: p.from,
            insert: b
          },
          range: X.cursor(g.from + b.length)
        };
      });
    } else c ? n = t.changeByRange((h) => {
      let g = a.line(r++);
      return {
        changes: {
          from: h.from,
          to: h.to,
          insert: g.text
        },
        range: X.cursor(h.from + g.length)
      };
    }) : n = t.replaceSelection(a);
    l.dispatch(n, {
      userEvent: "input.paste",
      scrollIntoView: true
    });
  }
  Ci.scroll = (l) => {
    l.inputState.lastScrollTop = l.scrollDOM.scrollTop, l.inputState.lastScrollLeft = l.scrollDOM.scrollLeft;
  };
  Bi.keydown = (l, e) => (l.inputState.setSelectionOrigin("select"), e.keyCode == 27 && l.inputState.tabFocusMode != 0 && (l.inputState.tabFocusMode = Date.now() + 2e3), false);
  Ci.touchstart = (l, e) => {
    l.inputState.lastTouchTime = Date.now(), l.inputState.setSelectionOrigin("select.pointer");
  };
  Ci.touchmove = (l) => {
    l.inputState.setSelectionOrigin("select.pointer");
  };
  Bi.mousedown = (l, e) => {
    if (l.observer.flush(), l.inputState.lastTouchTime > Date.now() - 2e3) return false;
    let t = null;
    for (let n of l.state.facet(Fv)) if (t = n(l, e), t) break;
    if (!t && e.button == 0 && (t = D3(l, e)), t) {
      let n = !l.hasFocus;
      l.inputState.startMouseSelection(new w3(l, e, t, n)), n && l.observer.ignore(() => {
        Ov(l.contentDOM);
        let a = l.root.activeElement;
        a && !a.contains(l.contentDOM) && a.blur();
      });
      let r = l.inputState.mouseSelection;
      if (r) return r.start(e), r.dragging === false;
    } else l.inputState.setSelectionOrigin("select.pointer");
    return false;
  };
  function Vy(l, e, t, n) {
    if (n == 1) return X.cursor(e, t);
    if (n == 2) return i3(l.state, e, t);
    {
      let r = ft.find(l.docView, e), a = l.state.doc.lineAt(r ? r.posAtEnd : e), c = r ? r.posAtStart : a.from, f = r ? r.posAtEnd : a.to;
      return f < l.state.doc.length && f == a.to && f++, X.range(c, f);
    }
  }
  let qy = (l, e, t) => e >= t.top && e <= t.bottom && l >= t.left && l <= t.right;
  function M3(l, e, t, n) {
    let r = ft.find(l.docView, e);
    if (!r) return 1;
    let a = e - r.posAtStart;
    if (a == 0) return 1;
    if (a == r.length) return -1;
    let c = r.coordsAt(a, -1);
    if (c && qy(t, n, c)) return -1;
    let f = r.coordsAt(a, 1);
    return f && qy(t, n, f) ? 1 : c && c.bottom >= n ? -1 : 1;
  }
  function jy(l, e) {
    let t = l.posAtCoords({
      x: e.clientX,
      y: e.clientY
    }, false);
    return {
      pos: t,
      bias: M3(l, t, e.clientX, e.clientY)
    };
  }
  const T3 = F.ie && F.ie_version <= 11;
  let Yy = null, Gy = 0, Ky = 0;
  function y2(l) {
    if (!T3) return l.detail;
    let e = Yy, t = Ky;
    return Yy = l, Ky = Date.now(), Gy = !e || t > Date.now() - 400 && Math.abs(e.clientX - l.clientX) < 2 && Math.abs(e.clientY - l.clientY) < 2 ? (Gy + 1) % 3 : 1;
  }
  function D3(l, e) {
    let t = jy(l, e), n = y2(e), r = l.state.selection;
    return {
      update(a) {
        a.docChanged && (t.pos = a.changes.mapPos(t.pos), r = r.map(a.changes));
      },
      get(a, c, f) {
        let h = jy(l, a), g, p = Vy(l, h.pos, h.bias, n);
        if (t.pos != h.pos && !c) {
          let b = Vy(l, t.pos, t.bias, n), v = Math.min(b.from, p.from), S = Math.max(b.to, p.to);
          p = v < p.from ? X.range(v, S) : X.range(S, v);
        }
        return c ? r.replaceRange(r.main.extend(p.from, p.to)) : f && n == 1 && r.ranges.length > 1 && (g = E3(r, h.pos)) ? g : f ? r.addRange(p) : X.create([
          p
        ]);
      }
    };
  }
  function E3(l, e) {
    for (let t = 0; t < l.ranges.length; t++) {
      let { from: n, to: r } = l.ranges[t];
      if (n <= e && r >= e) return X.create(l.ranges.slice(0, t).concat(l.ranges.slice(t + 1)), l.mainIndex == t ? 0 : l.mainIndex - (l.mainIndex > t ? 1 : 0));
    }
    return null;
  }
  Bi.dragstart = (l, e) => {
    let { selection: { main: t } } = l.state;
    if (e.target.draggable) {
      let r = l.docView.nearest(e.target);
      if (r && r.isWidget) {
        let a = r.posAtStart, c = a + r.length;
        (a >= t.to || c <= t.from) && (t = X.range(a, c));
      }
    }
    let { inputState: n } = l;
    return n.mouseSelection && (n.mouseSelection.dragging = true), n.draggedContent = t, e.dataTransfer && (e.dataTransfer.setData("Text", mu(l.state, Bm, l.state.sliceDoc(t.from, t.to))), e.dataTransfer.effectAllowed = "copyMove"), false;
  };
  Bi.dragend = (l) => (l.inputState.draggedContent = null, false);
  function Xy(l, e, t, n) {
    if (t = mu(l.state, Om, t), !t) return;
    let r = l.posAtCoords({
      x: e.clientX,
      y: e.clientY
    }, false), { draggedContent: a } = l.inputState, c = n && a && _3(l, e) ? {
      from: a.from,
      to: a.to
    } : null, f = {
      from: r,
      insert: t
    }, h = l.state.changes(c ? [
      c,
      f
    ] : f);
    l.focus(), l.dispatch({
      changes: h,
      selection: {
        anchor: h.mapPos(r, -1),
        head: h.mapPos(r, 1)
      },
      userEvent: c ? "move.drop" : "input.drop"
    }), l.inputState.draggedContent = null;
  }
  Bi.drop = (l, e) => {
    if (!e.dataTransfer) return false;
    if (l.state.readOnly) return true;
    let t = e.dataTransfer.files;
    if (t && t.length) {
      let n = Array(t.length), r = 0, a = () => {
        ++r == t.length && Xy(l, e, n.filter((c) => c != null).join(l.state.lineBreak), false);
      };
      for (let c = 0; c < t.length; c++) {
        let f = new FileReader();
        f.onerror = a, f.onload = () => {
          /[\x00-\x08\x0e-\x1f]{2}/.test(f.result) || (n[c] = f.result), a();
        }, f.readAsText(t[c]);
      }
      return true;
    } else {
      let n = e.dataTransfer.getData("Text");
      if (n) return Xy(l, e, n, true), true;
    }
    return false;
  };
  Bi.paste = (l, e) => {
    if (l.state.readOnly) return true;
    l.observer.flush();
    let t = p2 ? null : e.clipboardData;
    return t ? (b2(l, t.getData("text/plain") || t.getData("text/uri-list")), true) : (k3(l), false);
  };
  function O3(l, e) {
    let t = l.dom.parentNode;
    if (!t) return;
    let n = t.appendChild(document.createElement("textarea"));
    n.style.cssText = "position: fixed; left: -10000px; top: 10px", n.value = e, n.focus(), n.selectionEnd = e.length, n.selectionStart = 0, setTimeout(() => {
      n.remove(), l.focus();
    }, 50);
  }
  function B3(l) {
    let e = [], t = [], n = false;
    for (let r of l.selection.ranges) r.empty || (e.push(l.sliceDoc(r.from, r.to)), t.push(r));
    if (!e.length) {
      let r = -1;
      for (let { from: a } of l.selection.ranges) {
        let c = l.doc.lineAt(a);
        c.number > r && (e.push(c.text), t.push({
          from: c.from,
          to: Math.min(l.doc.length, c.to + 1)
        })), r = c.number;
      }
      n = true;
    }
    return {
      text: mu(l, Bm, e.join(l.lineBreak)),
      ranges: t,
      linewise: n
    };
  }
  let nm = null;
  Bi.copy = Bi.cut = (l, e) => {
    let { text: t, ranges: n, linewise: r } = B3(l.state);
    if (!t && !r) return false;
    nm = r ? t : null, e.type == "cut" && !l.state.readOnly && l.dispatch({
      changes: n,
      scrollIntoView: true,
      userEvent: "delete.cut"
    });
    let a = p2 ? null : e.clipboardData;
    return a ? (a.clearData(), a.setData("text/plain", t), true) : (O3(l, t), false);
  };
  const v2 = Ii.define();
  function S2(l, e) {
    let t = [];
    for (let n of l.facet($v)) {
      let r = n(l, e);
      r && t.push(r);
    }
    return t.length ? l.update({
      effects: t,
      annotations: v2.of(true)
    }) : null;
  }
  function w2(l) {
    setTimeout(() => {
      let e = l.hasFocus;
      if (e != l.inputState.notifiedFocused) {
        let t = S2(l.state, e);
        t ? l.dispatch(t) : l.update([]);
      }
    }, 10);
  }
  Ci.focus = (l) => {
    l.inputState.lastFocusTime = Date.now(), !l.scrollDOM.scrollTop && (l.inputState.lastScrollTop || l.inputState.lastScrollLeft) && (l.scrollDOM.scrollTop = l.inputState.lastScrollTop, l.scrollDOM.scrollLeft = l.inputState.lastScrollLeft), w2(l);
  };
  Ci.blur = (l) => {
    l.observer.clearSelectionRange(), w2(l);
  };
  Ci.compositionstart = Ci.compositionupdate = (l) => {
    l.observer.editContext || (l.inputState.compositionFirstChange == null && (l.inputState.compositionFirstChange = true), l.inputState.composing < 0 && (l.inputState.composing = 0));
  };
  Ci.compositionend = (l) => {
    l.observer.editContext || (l.inputState.composing = -1, l.inputState.compositionEndedAt = Date.now(), l.inputState.compositionPendingKey = true, l.inputState.compositionPendingChange = l.observer.pendingRecords().length > 0, l.inputState.compositionFirstChange = null, F.chrome && F.android ? l.observer.flushSoon() : l.inputState.compositionPendingChange ? Promise.resolve().then(() => l.observer.flush()) : setTimeout(() => {
      l.inputState.composing < 0 && l.docView.hasComposition && l.update([]);
    }, 50));
  };
  Ci.contextmenu = (l) => {
    l.inputState.lastContextMenu = Date.now();
  };
  Bi.beforeinput = (l, e) => {
    var t, n;
    if ((e.inputType == "insertText" || e.inputType == "insertCompositionText") && (l.inputState.insertingText = e.data, l.inputState.insertingTextAt = Date.now()), e.inputType == "insertReplacementText" && l.observer.editContext) {
      let a = (t = e.dataTransfer) === null || t === void 0 ? void 0 : t.getData("text/plain"), c = e.getTargetRanges();
      if (a && c.length) {
        let f = c[0], h = l.posAtDOM(f.startContainer, f.startOffset), g = l.posAtDOM(f.endContainer, f.endOffset);
        return Nm(l, {
          from: h,
          to: g,
          insert: l.state.toText(a)
        }, null), true;
      }
    }
    let r;
    if (F.chrome && F.android && (r = m2.find((a) => a.inputType == e.inputType)) && (l.observer.delayAndroidKey(r.key, r.keyCode), r.key == "Backspace" || r.key == "Delete")) {
      let a = ((n = window.visualViewport) === null || n === void 0 ? void 0 : n.height) || 0;
      setTimeout(() => {
        var c;
        (((c = window.visualViewport) === null || c === void 0 ? void 0 : c.height) || 0) > a + 10 && l.hasFocus && (l.contentDOM.blur(), l.focus());
      }, 100);
    }
    return F.ios && e.inputType == "deleteContentForward" && l.observer.flushSoon(), F.safari && e.inputType == "insertText" && l.inputState.composing >= 0 && setTimeout(() => Ci.compositionend(l, e), 20), false;
  };
  const Qy = /* @__PURE__ */ new Set();
  function R3(l) {
    Qy.has(l) || (Qy.add(l), l.addEventListener("copy", () => {
    }), l.addEventListener("cut", () => {
    }));
  }
  const Wy = [
    "pre-wrap",
    "normal",
    "pre-line",
    "break-spaces"
  ];
  let Ws = false;
  function Zy() {
    Ws = false;
  }
  class z3 {
    constructor(e) {
      this.lineWrapping = e, this.doc = Re.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30;
    }
    heightForGap(e, t) {
      let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1;
      return this.lineWrapping && (n += Math.max(0, Math.ceil((t - e - n * this.lineLength * 0.5) / this.lineLength))), this.lineHeight * n;
    }
    heightForLine(e) {
      return this.lineWrapping ? (1 + Math.max(0, Math.ceil((e - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight;
    }
    setDoc(e) {
      return this.doc = e, this;
    }
    mustRefreshForWrapping(e) {
      return Wy.indexOf(e) > -1 != this.lineWrapping;
    }
    mustRefreshForHeights(e) {
      let t = false;
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        r < 0 ? n++ : this.heightSamples[Math.floor(r * 10)] || (t = true, this.heightSamples[Math.floor(r * 10)] = true);
      }
      return t;
    }
    refresh(e, t, n, r, a, c) {
      let f = Wy.indexOf(e) > -1, h = Math.round(t) != Math.round(this.lineHeight) || this.lineWrapping != f;
      if (this.lineWrapping = f, this.lineHeight = t, this.charWidth = n, this.textHeight = r, this.lineLength = a, h) {
        this.heightSamples = {};
        for (let g = 0; g < c.length; g++) {
          let p = c[g];
          p < 0 ? g++ : this.heightSamples[Math.floor(p * 10)] = true;
        }
      }
      return h;
    }
  }
  class N3 {
    constructor(e, t) {
      this.from = e, this.heights = t, this.index = 0;
    }
    get more() {
      return this.index < this.heights.length;
    }
  }
  class Xi {
    constructor(e, t, n, r, a) {
      this.from = e, this.length = t, this.top = n, this.height = r, this._content = a;
    }
    get type() {
      return typeof this._content == "number" ? Ut.Text : Array.isArray(this._content) ? this._content : this._content.type;
    }
    get to() {
      return this.from + this.length;
    }
    get bottom() {
      return this.top + this.height;
    }
    get widget() {
      return this._content instanceof al ? this._content.widget : null;
    }
    get widgetLineBreaks() {
      return typeof this._content == "number" ? this._content : 0;
    }
    join(e) {
      let t = (Array.isArray(this._content) ? this._content : [
        this
      ]).concat(Array.isArray(e._content) ? e._content : [
        e
      ]);
      return new Xi(this.from, this.length + e.length, this.top, this.height + e.height, t);
    }
  }
  var Ze = (function(l) {
    return l[l.ByPos = 0] = "ByPos", l[l.ByHeight = 1] = "ByHeight", l[l.ByPosNoHeight = 2] = "ByPosNoHeight", l;
  })(Ze || (Ze = {}));
  const Lc = 1e-3;
  class Vt {
    constructor(e, t, n = 2) {
      this.length = e, this.height = t, this.flags = n;
    }
    get outdated() {
      return (this.flags & 2) > 0;
    }
    set outdated(e) {
      this.flags = (e ? 2 : 0) | this.flags & -3;
    }
    setHeight(e) {
      this.height != e && (Math.abs(this.height - e) > Lc && (Ws = true), this.height = e);
    }
    replace(e, t, n) {
      return Vt.of(n);
    }
    decomposeLeft(e, t) {
      t.push(this);
    }
    decomposeRight(e, t) {
      t.push(this);
    }
    applyChanges(e, t, n, r) {
      let a = this, c = n.doc;
      for (let f = r.length - 1; f >= 0; f--) {
        let { fromA: h, toA: g, fromB: p, toB: b } = r[f], v = a.lineAt(h, Ze.ByPosNoHeight, n.setDoc(t), 0, 0), S = v.to >= g ? v : a.lineAt(g, Ze.ByPosNoHeight, n, 0, 0);
        for (b += S.to - g, g = S.to; f > 0 && v.from <= r[f - 1].toA; ) h = r[f - 1].fromA, p = r[f - 1].fromB, f--, h < v.from && (v = a.lineAt(h, Ze.ByPosNoHeight, n, 0, 0));
        p += v.from - h, h = v.from;
        let x = Lm.build(n.setDoc(c), e, p, b);
        a = Zc(a, a.replace(h, g, x));
      }
      return a.updateHeight(n, 0);
    }
    static empty() {
      return new oi(0, 0);
    }
    static of(e) {
      if (e.length == 1) return e[0];
      let t = 0, n = e.length, r = 0, a = 0;
      for (; ; ) if (t == n) if (r > a * 2) {
        let f = e[t - 1];
        f.break ? e.splice(--t, 1, f.left, null, f.right) : e.splice(--t, 1, f.left, f.right), n += 1 + f.break, r -= f.size;
      } else if (a > r * 2) {
        let f = e[n];
        f.break ? e.splice(n, 1, f.left, null, f.right) : e.splice(n, 1, f.left, f.right), n += 2 + f.break, a -= f.size;
      } else break;
      else if (r < a) {
        let f = e[t++];
        f && (r += f.size);
      } else {
        let f = e[--n];
        f && (a += f.size);
      }
      let c = 0;
      return e[t - 1] == null ? (c = 1, t--) : e[t] == null && (c = 1, n++), new L3(Vt.of(e.slice(0, t)), c, Vt.of(e.slice(n)));
    }
  }
  function Zc(l, e) {
    return l == e ? l : (l.constructor != e.constructor && (Ws = true), e);
  }
  Vt.prototype.size = 1;
  class x2 extends Vt {
    constructor(e, t, n) {
      super(e, t), this.deco = n;
    }
    blockAt(e, t, n, r) {
      return new Xi(r, this.length, n, this.height, this.deco || 0);
    }
    lineAt(e, t, n, r, a) {
      return this.blockAt(0, n, r, a);
    }
    forEachLine(e, t, n, r, a, c) {
      e <= a + this.length && t >= a && c(this.blockAt(0, n, r, a));
    }
    updateHeight(e, t = 0, n = false, r) {
      return r && r.from <= t && r.more && this.setHeight(r.heights[r.index++]), this.outdated = false, this;
    }
    toString() {
      return `block(${this.length})`;
    }
  }
  class oi extends x2 {
    constructor(e, t) {
      super(e, t, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0;
    }
    blockAt(e, t, n, r) {
      return new Xi(r, this.length, n, this.height, this.breaks);
    }
    replace(e, t, n) {
      let r = n[0];
      return n.length == 1 && (r instanceof oi || r instanceof _t && r.flags & 4) && Math.abs(this.length - r.length) < 10 ? (r instanceof _t ? r = new oi(r.length, this.height) : r.height = this.height, this.outdated || (r.outdated = false), r) : Vt.of(n);
    }
    updateHeight(e, t = 0, n = false, r) {
      return r && r.from <= t && r.more ? this.setHeight(r.heights[r.index++]) : (n || this.outdated) && this.setHeight(Math.max(this.widgetHeight, e.heightForLine(this.length - this.collapsed)) + this.breaks * e.lineHeight), this.outdated = false, this;
    }
    toString() {
      return `line(${this.length}${this.collapsed ? -this.collapsed : ""}${this.widgetHeight ? ":" + this.widgetHeight : ""})`;
    }
  }
  class _t extends Vt {
    constructor(e) {
      super(e, 0);
    }
    heightMetrics(e, t) {
      let n = e.doc.lineAt(t).number, r = e.doc.lineAt(t + this.length).number, a = r - n + 1, c, f = 0;
      if (e.lineWrapping) {
        let h = Math.min(this.height, e.lineHeight * a);
        c = h / a, this.length > a + 1 && (f = (this.height - h) / (this.length - a - 1));
      } else c = this.height / a;
      return {
        firstLine: n,
        lastLine: r,
        perLine: c,
        perChar: f
      };
    }
    blockAt(e, t, n, r) {
      let { firstLine: a, lastLine: c, perLine: f, perChar: h } = this.heightMetrics(t, r);
      if (t.lineWrapping) {
        let g = r + (e < t.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (e - n) / this.height)) * this.length)), p = t.doc.lineAt(g), b = f + p.length * h, v = Math.max(n, e - b / 2);
        return new Xi(p.from, p.length, v, b, 0);
      } else {
        let g = Math.max(0, Math.min(c - a, Math.floor((e - n) / f))), { from: p, length: b } = t.doc.line(a + g);
        return new Xi(p, b, n + f * g, f, 0);
      }
    }
    lineAt(e, t, n, r, a) {
      if (t == Ze.ByHeight) return this.blockAt(e, n, r, a);
      if (t == Ze.ByPosNoHeight) {
        let { from: S, to: x } = n.doc.lineAt(e);
        return new Xi(S, x - S, 0, 0, 0);
      }
      let { firstLine: c, perLine: f, perChar: h } = this.heightMetrics(n, a), g = n.doc.lineAt(e), p = f + g.length * h, b = g.number - c, v = r + f * b + h * (g.from - a - b);
      return new Xi(g.from, g.length, Math.max(r, Math.min(v, r + this.height - p)), p, 0);
    }
    forEachLine(e, t, n, r, a, c) {
      e = Math.max(e, a), t = Math.min(t, a + this.length);
      let { firstLine: f, perLine: h, perChar: g } = this.heightMetrics(n, a);
      for (let p = e, b = r; p <= t; ) {
        let v = n.doc.lineAt(p);
        if (p == e) {
          let x = v.number - f;
          b += h * x + g * (e - a - x);
        }
        let S = h + g * v.length;
        c(new Xi(v.from, v.length, b, S, 0)), b += S, p = v.to + 1;
      }
    }
    replace(e, t, n) {
      let r = this.length - t;
      if (r > 0) {
        let a = n[n.length - 1];
        a instanceof _t ? n[n.length - 1] = new _t(a.length + r) : n.push(null, new _t(r - 1));
      }
      if (e > 0) {
        let a = n[0];
        a instanceof _t ? n[0] = new _t(e + a.length) : n.unshift(new _t(e - 1), null);
      }
      return Vt.of(n);
    }
    decomposeLeft(e, t) {
      t.push(new _t(e - 1), null);
    }
    decomposeRight(e, t) {
      t.push(null, new _t(this.length - e - 1));
    }
    updateHeight(e, t = 0, n = false, r) {
      let a = t + this.length;
      if (r && r.from <= t + this.length && r.more) {
        let c = [], f = Math.max(t, r.from), h = -1;
        for (r.from > t && c.push(new _t(r.from - t - 1).updateHeight(e, t)); f <= a && r.more; ) {
          let p = e.doc.lineAt(f).length;
          c.length && c.push(null);
          let b = r.heights[r.index++];
          h == -1 ? h = b : Math.abs(b - h) >= Lc && (h = -2);
          let v = new oi(p, b);
          v.outdated = false, c.push(v), f += p + 1;
        }
        f <= a && c.push(null, new _t(a - f).updateHeight(e, f));
        let g = Vt.of(c);
        return (h < 0 || Math.abs(g.height - this.height) >= Lc || Math.abs(h - this.heightMetrics(e, t).perLine) >= Lc) && (Ws = true), Zc(this, g);
      } else (n || this.outdated) && (this.setHeight(e.heightForGap(t, t + this.length)), this.outdated = false);
      return this;
    }
    toString() {
      return `gap(${this.length})`;
    }
  }
  class L3 extends Vt {
    constructor(e, t, n) {
      super(e.length + t + n.length, e.height + n.height, t | (e.outdated || n.outdated ? 2 : 0)), this.left = e, this.right = n, this.size = e.size + n.size;
    }
    get break() {
      return this.flags & 1;
    }
    blockAt(e, t, n, r) {
      let a = n + this.left.height;
      return e < a ? this.left.blockAt(e, t, n, r) : this.right.blockAt(e, t, a, r + this.left.length + this.break);
    }
    lineAt(e, t, n, r, a) {
      let c = r + this.left.height, f = a + this.left.length + this.break, h = t == Ze.ByHeight ? e < c : e < f, g = h ? this.left.lineAt(e, t, n, r, a) : this.right.lineAt(e, t, n, c, f);
      if (this.break || (h ? g.to < f : g.from > f)) return g;
      let p = t == Ze.ByPosNoHeight ? Ze.ByPosNoHeight : Ze.ByPos;
      return h ? g.join(this.right.lineAt(f, p, n, c, f)) : this.left.lineAt(f, p, n, r, a).join(g);
    }
    forEachLine(e, t, n, r, a, c) {
      let f = r + this.left.height, h = a + this.left.length + this.break;
      if (this.break) e < h && this.left.forEachLine(e, t, n, r, a, c), t >= h && this.right.forEachLine(e, t, n, f, h, c);
      else {
        let g = this.lineAt(h, Ze.ByPos, n, r, a);
        e < g.from && this.left.forEachLine(e, g.from - 1, n, r, a, c), g.to >= e && g.from <= t && c(g), t > g.to && this.right.forEachLine(g.to + 1, t, n, f, h, c);
      }
    }
    replace(e, t, n) {
      let r = this.left.length + this.break;
      if (t < r) return this.balanced(this.left.replace(e, t, n), this.right);
      if (e > this.left.length) return this.balanced(this.left, this.right.replace(e - r, t - r, n));
      let a = [];
      e > 0 && this.decomposeLeft(e, a);
      let c = a.length;
      for (let f of n) a.push(f);
      if (e > 0 && Jy(a, c - 1), t < this.length) {
        let f = a.length;
        this.decomposeRight(t, a), Jy(a, f);
      }
      return Vt.of(a);
    }
    decomposeLeft(e, t) {
      let n = this.left.length;
      if (e <= n) return this.left.decomposeLeft(e, t);
      t.push(this.left), this.break && (n++, e >= n && t.push(null)), e > n && this.right.decomposeLeft(e - n, t);
    }
    decomposeRight(e, t) {
      let n = this.left.length, r = n + this.break;
      if (e >= r) return this.right.decomposeRight(e - r, t);
      e < n && this.left.decomposeRight(e, t), this.break && e < r && t.push(null), t.push(this.right);
    }
    balanced(e, t) {
      return e.size > 2 * t.size || t.size > 2 * e.size ? Vt.of(this.break ? [
        e,
        null,
        t
      ] : [
        e,
        t
      ]) : (this.left = Zc(this.left, e), this.right = Zc(this.right, t), this.setHeight(e.height + t.height), this.outdated = e.outdated || t.outdated, this.size = e.size + t.size, this.length = e.length + this.break + t.length, this);
    }
    updateHeight(e, t = 0, n = false, r) {
      let { left: a, right: c } = this, f = t + a.length + this.break, h = null;
      return r && r.from <= t + a.length && r.more ? h = a = a.updateHeight(e, t, n, r) : a.updateHeight(e, t, n), r && r.from <= f + c.length && r.more ? h = c = c.updateHeight(e, f, n, r) : c.updateHeight(e, f, n), h ? this.balanced(a, c) : (this.height = this.left.height + this.right.height, this.outdated = false, this);
    }
    toString() {
      return this.left + (this.break ? " " : "-") + this.right;
    }
  }
  function Jy(l, e) {
    let t, n;
    l[e] == null && (t = l[e - 1]) instanceof _t && (n = l[e + 1]) instanceof _t && l.splice(e - 1, 3, new _t(t.length + 1 + n.length));
  }
  const H3 = 5;
  class Lm {
    constructor(e, t) {
      this.pos = e, this.oracle = t, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = e;
    }
    get isCovered() {
      return this.covering && this.nodes[this.nodes.length - 1] == this.covering;
    }
    span(e, t) {
      if (this.lineStart > -1) {
        let n = Math.min(t, this.lineEnd), r = this.nodes[this.nodes.length - 1];
        r instanceof oi ? r.length += n - this.pos : (n > this.pos || !this.isCovered) && this.nodes.push(new oi(n - this.pos, -1)), this.writtenTo = n, t > n && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1);
      }
      this.pos = t;
    }
    point(e, t, n) {
      if (e < t || n.heightRelevant) {
        let r = n.widget ? n.widget.estimatedHeight : 0, a = n.widget ? n.widget.lineBreaks : 0;
        r < 0 && (r = this.oracle.lineHeight);
        let c = t - e;
        n.block ? this.addBlock(new x2(c, r, n)) : (c || a || r >= H3) && this.addLineDeco(r, a, c);
      } else t > e && this.span(e, t);
      this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to);
    }
    enterLine() {
      if (this.lineStart > -1) return;
      let { from: e, to: t } = this.oracle.doc.lineAt(this.pos);
      this.lineStart = e, this.lineEnd = t, this.writtenTo < e && ((this.writtenTo < e - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, e - 1)), this.nodes.push(null)), this.pos > e && this.nodes.push(new oi(this.pos - e, -1)), this.writtenTo = this.pos;
    }
    blankContent(e, t) {
      let n = new _t(t - e);
      return this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n;
    }
    ensureLine() {
      this.enterLine();
      let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
      if (e instanceof oi) return e;
      let t = new oi(0, -1);
      return this.nodes.push(t), t;
    }
    addBlock(e) {
      this.enterLine();
      let t = e.deco;
      t && t.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(e), this.writtenTo = this.pos = this.pos + e.length, t && t.endSide > 0 && (this.covering = e);
    }
    addLineDeco(e, t, n) {
      let r = this.ensureLine();
      r.length += n, r.collapsed += n, r.widgetHeight = Math.max(r.widgetHeight, e), r.breaks += t, this.writtenTo = this.pos = this.pos + n;
    }
    finish(e) {
      let t = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
      this.lineStart > -1 && !(t instanceof oi) && !this.isCovered ? this.nodes.push(new oi(0, -1)) : (this.writtenTo < this.pos || t == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos));
      let n = e;
      for (let r of this.nodes) r instanceof oi && r.updateHeight(this.oracle, n), n += r ? r.length : 1;
      return this.nodes;
    }
    static build(e, t, n, r) {
      let a = new Lm(n, e);
      return Be.spans(t, n, r, a, 0), a.finish(n);
    }
  }
  function U3(l, e, t) {
    let n = new V3();
    return Be.compare(l, e, t, n, 0), n.changes;
  }
  class V3 {
    constructor() {
      this.changes = [];
    }
    compareRange() {
    }
    comparePoint(e, t, n, r) {
      (e < t || n && n.heightRelevant || r && r.heightRelevant) && Nc(e, t, this.changes, 5);
    }
  }
  function q3(l, e) {
    let t = l.getBoundingClientRect(), n = l.ownerDocument, r = n.defaultView || window, a = Math.max(0, t.left), c = Math.min(r.innerWidth, t.right), f = Math.max(0, t.top), h = Math.min(r.innerHeight, t.bottom);
    for (let g = l.parentNode; g && g != n.body; ) if (g.nodeType == 1) {
      let p = g, b = window.getComputedStyle(p);
      if ((p.scrollHeight > p.clientHeight || p.scrollWidth > p.clientWidth) && b.overflow != "visible") {
        let v = p.getBoundingClientRect();
        a = Math.max(a, v.left), c = Math.min(c, v.right), f = Math.max(f, v.top), h = Math.min(g == l.parentNode ? r.innerHeight : h, v.bottom);
      }
      g = b.position == "absolute" || b.position == "fixed" ? p.offsetParent : p.parentNode;
    } else if (g.nodeType == 11) g = g.host;
    else break;
    return {
      left: a - t.left,
      right: Math.max(a, c) - t.left,
      top: f - (t.top + e),
      bottom: Math.max(f, h) - (t.top + e)
    };
  }
  function j3(l) {
    let e = l.getBoundingClientRect(), t = l.ownerDocument.defaultView || window;
    return e.left < t.innerWidth && e.right > 0 && e.top < t.innerHeight && e.bottom > 0;
  }
  function Y3(l, e) {
    let t = l.getBoundingClientRect();
    return {
      left: 0,
      right: t.right - t.left,
      top: e,
      bottom: t.bottom - (t.top + e)
    };
  }
  class sd {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.size = n, this.displaySize = r;
    }
    static same(e, t) {
      if (e.length != t.length) return false;
      for (let n = 0; n < e.length; n++) {
        let r = e[n], a = t[n];
        if (r.from != a.from || r.to != a.to || r.size != a.size) return false;
      }
      return true;
    }
    draw(e, t) {
      return ce.replace({
        widget: new G3(this.displaySize * (t ? e.scaleY : e.scaleX), t)
      }).range(this.from, this.to);
    }
  }
  class G3 extends Cn {
    constructor(e, t) {
      super(), this.size = e, this.vertical = t;
    }
    eq(e) {
      return e.size == this.size && e.vertical == this.vertical;
    }
    toDOM() {
      let e = document.createElement("div");
      return this.vertical ? e.style.height = this.size + "px" : (e.style.width = this.size + "px", e.style.height = "2px", e.style.display = "inline-block"), e;
    }
    get estimatedHeight() {
      return this.vertical ? this.size : -1;
    }
  }
  class Fy {
    constructor(e) {
      this.state = e, this.pixelViewport = {
        left: 0,
        right: window.innerWidth,
        top: 0,
        bottom: 0
      }, this.inView = true, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scrollTop = 0, this.scrolledToBottom = false, this.scaleX = 1, this.scaleY = 1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Py, this.scrollTarget = null, this.printing = false, this.mustMeasureContent = true, this.defaultTextDirection = Je.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = false;
      let t = e.facet(Rm).some((n) => typeof n != "function" && n.class == "cm-lineWrapping");
      this.heightOracle = new z3(t), this.stateDeco = e.facet(ya).filter((n) => typeof n != "function"), this.heightMap = Vt.empty().applyChanges(this.stateDeco, Re.empty, this.heightOracle.setDoc(e.doc), [
        new _i(0, 0, 0, e.doc.length)
      ]);
      for (let n = 0; n < 2 && (this.viewport = this.getViewport(0, null), !!this.updateForViewport()); n++) ;
      this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ce.set(this.lineGaps.map((n) => n.draw(this, false))), this.computeVisibleRanges();
    }
    updateForViewport() {
      let e = [
        this.viewport
      ], { main: t } = this.state.selection;
      for (let n = 0; n <= 1; n++) {
        let r = n ? t.head : t.anchor;
        if (!e.some(({ from: a, to: c }) => r >= a && r <= c)) {
          let { from: a, to: c } = this.lineBlockAt(r);
          e.push(new hc(a, c));
        }
      }
      return this.viewports = e.sort((n, r) => n.from - r.from), this.updateScaler();
    }
    updateScaler() {
      let e = this.scaler;
      return this.scaler = this.heightMap.height <= 7e6 ? Py : new Hm(this.heightOracle, this.heightMap, this.viewports), e.eq(this.scaler) ? 0 : 2;
    }
    updateViewportLines() {
      this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (e) => {
        this.viewportLines.push(ia(e, this.scaler));
      });
    }
    update(e, t = null) {
      this.state = e.state;
      let n = this.stateDeco;
      this.stateDeco = this.state.facet(ya).filter((p) => typeof p != "function");
      let r = e.changedRanges, a = _i.extendWithRanges(r, U3(n, this.stateDeco, e ? e.changes : dt.empty(this.state.doc.length))), c = this.heightMap.height, f = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollTop);
      Zy(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, e.startState.doc, this.heightOracle.setDoc(this.state.doc), a), (this.heightMap.height != c || Ws) && (e.flags |= 2), f ? (this.scrollAnchorPos = e.changes.mapPos(f.from, -1), this.scrollAnchorHeight = f.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = c);
      let h = a.length ? this.mapViewport(this.viewport, e.changes) : this.viewport;
      (t && (t.range.head < h.from || t.range.head > h.to) || !this.viewportIsAppropriate(h)) && (h = this.getViewport(0, t));
      let g = h.from != this.viewport.from || h.to != this.viewport.to;
      this.viewport = h, e.flags |= this.updateForViewport(), (g || !e.changes.empty || e.flags & 2) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes))), e.flags |= this.computeVisibleRanges(e.changes), t && (this.scrollTarget = t), !this.mustEnforceCursorAssoc && e.selectionSet && e.view.lineWrapping && e.state.selection.main.empty && e.state.selection.main.assoc && !e.state.facet(t2) && (this.mustEnforceCursorAssoc = true);
    }
    measure(e) {
      let t = e.contentDOM, n = window.getComputedStyle(t), r = this.heightOracle, a = n.whiteSpace;
      this.defaultTextDirection = n.direction == "rtl" ? Je.RTL : Je.LTR;
      let c = this.heightOracle.mustRefreshForWrapping(a), f = t.getBoundingClientRect(), h = c || this.mustMeasureContent || this.contentDOMHeight != f.height;
      this.contentDOMHeight = f.height, this.mustMeasureContent = false;
      let g = 0, p = 0;
      if (f.width && f.height) {
        let { scaleX: Q, scaleY: N } = Ev(t, f);
        (Q > 5e-3 && Math.abs(this.scaleX - Q) > 5e-3 || N > 5e-3 && Math.abs(this.scaleY - N) > 5e-3) && (this.scaleX = Q, this.scaleY = N, g |= 16, c = h = true);
      }
      let b = (parseInt(n.paddingTop) || 0) * this.scaleY, v = (parseInt(n.paddingBottom) || 0) * this.scaleY;
      (this.paddingTop != b || this.paddingBottom != v) && (this.paddingTop = b, this.paddingBottom = v, g |= 18), this.editorWidth != e.scrollDOM.clientWidth && (r.lineWrapping && (h = true), this.editorWidth = e.scrollDOM.clientWidth, g |= 16);
      let S = e.scrollDOM.scrollTop * this.scaleY;
      this.scrollTop != S && (this.scrollAnchorHeight = -1, this.scrollTop = S), this.scrolledToBottom = Rv(e.scrollDOM);
      let x = (this.printing ? Y3 : q3)(t, this.paddingTop), _ = x.top - this.pixelViewport.top, k = x.bottom - this.pixelViewport.bottom;
      this.pixelViewport = x;
      let T = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
      if (T != this.inView && (this.inView = T, T && (h = true)), !this.inView && !this.scrollTarget && !j3(e.dom)) return 0;
      let j = f.width;
      if ((this.contentDOMWidth != j || this.editorHeight != e.scrollDOM.clientHeight) && (this.contentDOMWidth = f.width, this.editorHeight = e.scrollDOM.clientHeight, g |= 16), h) {
        let Q = e.docView.measureVisibleLineHeights(this.viewport);
        if (r.mustRefreshForHeights(Q) && (c = true), c || r.lineWrapping && Math.abs(j - this.contentDOMWidth) > r.charWidth) {
          let { lineHeight: N, charWidth: G, textHeight: V } = e.docView.measureTextSize();
          c = N > 0 && r.refresh(a, N, G, V, Math.max(5, j / G), Q), c && (e.docView.minWidth = 0, g |= 16);
        }
        _ > 0 && k > 0 ? p = Math.max(_, k) : _ < 0 && k < 0 && (p = Math.min(_, k)), Zy();
        for (let N of this.viewports) {
          let G = N.from == this.viewport.from ? Q : e.docView.measureVisibleLineHeights(N);
          this.heightMap = (c ? Vt.empty().applyChanges(this.stateDeco, Re.empty, this.heightOracle, [
            new _i(0, 0, 0, e.state.doc.length)
          ]) : this.heightMap).updateHeight(r, 0, c, new N3(N.from, G));
        }
        Ws && (g |= 2);
      }
      let L = !this.viewportIsAppropriate(this.viewport, p) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
      return L && (g & 2 && (g |= this.updateScaler()), this.viewport = this.getViewport(p, this.scrollTarget), g |= this.updateForViewport()), (g & 2 || L) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(c ? [] : this.lineGaps, e)), g |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = false, e.docView.enforceCursorAssoc()), g;
    }
    get visibleTop() {
      return this.scaler.fromDOM(this.pixelViewport.top);
    }
    get visibleBottom() {
      return this.scaler.fromDOM(this.pixelViewport.bottom);
    }
    getViewport(e, t) {
      let n = 0.5 - Math.max(-0.5, Math.min(0.5, e / 1e3 / 2)), r = this.heightMap, a = this.heightOracle, { visibleTop: c, visibleBottom: f } = this, h = new hc(r.lineAt(c - n * 1e3, Ze.ByHeight, a, 0, 0).from, r.lineAt(f + (1 - n) * 1e3, Ze.ByHeight, a, 0, 0).to);
      if (t) {
        let { head: g } = t.range;
        if (g < h.from || g > h.to) {
          let p = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top), b = r.lineAt(g, Ze.ByPos, a, 0, 0), v;
          t.y == "center" ? v = (b.top + b.bottom) / 2 - p / 2 : t.y == "start" || t.y == "nearest" && g < h.from ? v = b.top : v = b.bottom - p, h = new hc(r.lineAt(v - 1e3 / 2, Ze.ByHeight, a, 0, 0).from, r.lineAt(v + p + 1e3 / 2, Ze.ByHeight, a, 0, 0).to);
        }
      }
      return h;
    }
    mapViewport(e, t) {
      let n = t.mapPos(e.from, -1), r = t.mapPos(e.to, 1);
      return new hc(this.heightMap.lineAt(n, Ze.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(r, Ze.ByPos, this.heightOracle, 0, 0).to);
    }
    viewportIsAppropriate({ from: e, to: t }, n = 0) {
      if (!this.inView) return true;
      let { top: r } = this.heightMap.lineAt(e, Ze.ByPos, this.heightOracle, 0, 0), { bottom: a } = this.heightMap.lineAt(t, Ze.ByPos, this.heightOracle, 0, 0), { visibleTop: c, visibleBottom: f } = this;
      return (e == 0 || r <= c - Math.max(10, Math.min(-n, 250))) && (t == this.state.doc.length || a >= f + Math.max(10, Math.min(n, 250))) && r > c - 2 * 1e3 && a < f + 2 * 1e3;
    }
    mapLineGaps(e, t) {
      if (!e.length || t.empty) return e;
      let n = [];
      for (let r of e) t.touchesRange(r.from, r.to) || n.push(new sd(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize));
      return n;
    }
    ensureLineGaps(e, t) {
      let n = this.heightOracle.lineWrapping, r = n ? 1e4 : 2e3, a = r >> 1, c = r << 1;
      if (this.defaultTextDirection != Je.LTR && !n) return [];
      let f = [], h = (p, b, v, S) => {
        if (b - p < a) return;
        let x = this.state.selection.main, _ = [
          x.from
        ];
        x.empty || _.push(x.to);
        for (let T of _) if (T > p && T < b) {
          h(p, T - 10, v, S), h(T + 10, b, v, S);
          return;
        }
        let k = X3(e, (T) => T.from >= v.from && T.to <= v.to && Math.abs(T.from - p) < a && Math.abs(T.to - b) < a && !_.some((j) => T.from < j && T.to > j));
        if (!k) {
          if (b < v.to && t && n && t.visibleRanges.some((L) => L.from <= b && L.to >= b)) {
            let L = t.moveToLineBoundary(X.cursor(b), false, true).head;
            L > p && (b = L);
          }
          let T = this.gapSize(v, p, b, S), j = n || T < 2e6 ? T : 2e6;
          k = new sd(p, b, T, j);
        }
        f.push(k);
      }, g = (p) => {
        if (p.length < c || p.type != Ut.Text) return;
        let b = K3(p.from, p.to, this.stateDeco);
        if (b.total < c) return;
        let v = this.scrollTarget ? this.scrollTarget.range.head : null, S, x;
        if (n) {
          let _ = r / this.heightOracle.lineLength * this.heightOracle.lineHeight, k, T;
          if (v != null) {
            let j = mc(b, v), L = ((this.visibleBottom - this.visibleTop) / 2 + _) / p.height;
            k = j - L, T = j + L;
          } else k = (this.visibleTop - p.top - _) / p.height, T = (this.visibleBottom - p.top + _) / p.height;
          S = dc(b, k), x = dc(b, T);
        } else {
          let _ = b.total * this.heightOracle.charWidth, k = r * this.heightOracle.charWidth, T = 0;
          if (_ > 2e6) for (let G of e) G.from >= p.from && G.from < p.to && G.size != G.displaySize && G.from * this.heightOracle.charWidth + T < this.pixelViewport.left && (T = G.size - G.displaySize);
          let j = this.pixelViewport.left + T, L = this.pixelViewport.right + T, Q, N;
          if (v != null) {
            let G = mc(b, v), V = ((L - j) / 2 + k) / _;
            Q = G - V, N = G + V;
          } else Q = (j - k) / _, N = (L + k) / _;
          S = dc(b, Q), x = dc(b, N);
        }
        S > p.from && h(p.from, S, p, b), x < p.to && h(x, p.to, p, b);
      };
      for (let p of this.viewportLines) Array.isArray(p.type) ? p.type.forEach(g) : g(p);
      return f;
    }
    gapSize(e, t, n, r) {
      let a = mc(r, n) - mc(r, t);
      return this.heightOracle.lineWrapping ? e.height * a : r.total * this.heightOracle.charWidth * a;
    }
    updateLineGaps(e) {
      sd.same(e, this.lineGaps) || (this.lineGaps = e, this.lineGapDeco = ce.set(e.map((t) => t.draw(this, this.heightOracle.lineWrapping))));
    }
    computeVisibleRanges(e) {
      let t = this.stateDeco;
      this.lineGaps.length && (t = t.concat(this.lineGapDeco));
      let n = [];
      Be.spans(t, this.viewport.from, this.viewport.to, {
        span(a, c) {
          n.push({
            from: a,
            to: c
          });
        },
        point() {
        }
      }, 20);
      let r = 0;
      if (n.length != this.visibleRanges.length) r = 12;
      else for (let a = 0; a < n.length && !(r & 8); a++) {
        let c = this.visibleRanges[a], f = n[a];
        (c.from != f.from || c.to != f.to) && (r |= 4, e && e.mapPos(c.from, -1) == f.from && e.mapPos(c.to, 1) == f.to || (r |= 8));
      }
      return this.visibleRanges = n, r;
    }
    lineBlockAt(e) {
      return e >= this.viewport.from && e <= this.viewport.to && this.viewportLines.find((t) => t.from <= e && t.to >= e) || ia(this.heightMap.lineAt(e, Ze.ByPos, this.heightOracle, 0, 0), this.scaler);
    }
    lineBlockAtHeight(e) {
      return e >= this.viewportLines[0].top && e <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((t) => t.top <= e && t.bottom >= e) || ia(this.heightMap.lineAt(this.scaler.fromDOM(e), Ze.ByHeight, this.heightOracle, 0, 0), this.scaler);
    }
    scrollAnchorAt(e) {
      let t = this.lineBlockAtHeight(e + 8);
      return t.from >= this.viewport.from || this.viewportLines[0].top - e > 200 ? t : this.viewportLines[0];
    }
    elementAtHeight(e) {
      return ia(this.heightMap.blockAt(this.scaler.fromDOM(e), this.heightOracle, 0, 0), this.scaler);
    }
    get docHeight() {
      return this.scaler.toDOM(this.heightMap.height);
    }
    get contentHeight() {
      return this.docHeight + this.paddingTop + this.paddingBottom;
    }
  }
  class hc {
    constructor(e, t) {
      this.from = e, this.to = t;
    }
  }
  function K3(l, e, t) {
    let n = [], r = l, a = 0;
    return Be.spans(t, l, e, {
      span() {
      },
      point(c, f) {
        c > r && (n.push({
          from: r,
          to: c
        }), a += c - r), r = f;
      }
    }, 20), r < e && (n.push({
      from: r,
      to: e
    }), a += e - r), {
      total: a,
      ranges: n
    };
  }
  function dc({ total: l, ranges: e }, t) {
    if (t <= 0) return e[0].from;
    if (t >= 1) return e[e.length - 1].to;
    let n = Math.floor(l * t);
    for (let r = 0; ; r++) {
      let { from: a, to: c } = e[r], f = c - a;
      if (n <= f) return a + n;
      n -= f;
    }
  }
  function mc(l, e) {
    let t = 0;
    for (let { from: n, to: r } of l.ranges) {
      if (e <= r) {
        t += e - n;
        break;
      }
      t += r - n;
    }
    return t / l.total;
  }
  function X3(l, e) {
    for (let t of l) if (e(t)) return t;
  }
  const Py = {
    toDOM(l) {
      return l;
    },
    fromDOM(l) {
      return l;
    },
    scale: 1,
    eq(l) {
      return l == this;
    }
  };
  class Hm {
    constructor(e, t, n) {
      let r = 0, a = 0, c = 0;
      this.viewports = n.map(({ from: f, to: h }) => {
        let g = t.lineAt(f, Ze.ByPos, e, 0, 0).top, p = t.lineAt(h, Ze.ByPos, e, 0, 0).bottom;
        return r += p - g, {
          from: f,
          to: h,
          top: g,
          bottom: p,
          domTop: 0,
          domBottom: 0
        };
      }), this.scale = (7e6 - r) / (t.height - r);
      for (let f of this.viewports) f.domTop = c + (f.top - a) * this.scale, c = f.domBottom = f.domTop + (f.bottom - f.top), a = f.bottom;
    }
    toDOM(e) {
      for (let t = 0, n = 0, r = 0; ; t++) {
        let a = t < this.viewports.length ? this.viewports[t] : null;
        if (!a || e < a.top) return r + (e - n) * this.scale;
        if (e <= a.bottom) return a.domTop + (e - a.top);
        n = a.bottom, r = a.domBottom;
      }
    }
    fromDOM(e) {
      for (let t = 0, n = 0, r = 0; ; t++) {
        let a = t < this.viewports.length ? this.viewports[t] : null;
        if (!a || e < a.domTop) return n + (e - r) / this.scale;
        if (e <= a.domBottom) return a.top + (e - a.domTop);
        n = a.bottom, r = a.domBottom;
      }
    }
    eq(e) {
      return e instanceof Hm ? this.scale == e.scale && this.viewports.length == e.viewports.length && this.viewports.every((t, n) => t.from == e.viewports[n].from && t.to == e.viewports[n].to) : false;
    }
  }
  function ia(l, e) {
    if (e.scale == 1) return l;
    let t = e.toDOM(l.top), n = e.toDOM(l.bottom);
    return new Xi(l.from, l.length, t, n - t, Array.isArray(l._content) ? l._content.map((r) => ia(r, e)) : l._content);
  }
  const gc = te.define({
    combine: (l) => l.join(" ")
  }), lm = te.define({
    combine: (l) => l.indexOf(true) > -1
  }), sm = sl.newName(), _2 = sl.newName(), A2 = sl.newName(), C2 = {
    "&light": "." + _2,
    "&dark": "." + A2
  };
  function rm(l, e, t) {
    return new sl(e, {
      finish(n) {
        return /&/.test(n) ? n.replace(/&\w*/, (r) => {
          if (r == "&") return l;
          if (!t || !t[r]) throw new RangeError(`Unsupported selector: ${r}`);
          return t[r];
        }) : l + " " + n;
      }
    });
  }
  const Q3 = rm("." + sm, {
    "&": {
      position: "relative !important",
      boxSizing: "border-box",
      "&.cm-focused": {
        outline: "1px dotted #212121"
      },
      display: "flex !important",
      flexDirection: "column"
    },
    ".cm-scroller": {
      display: "flex !important",
      alignItems: "flex-start !important",
      fontFamily: "monospace",
      lineHeight: 1.4,
      height: "100%",
      overflowX: "auto",
      position: "relative",
      zIndex: 0,
      overflowAnchor: "none"
    },
    ".cm-content": {
      margin: 0,
      flexGrow: 2,
      flexShrink: 0,
      display: "block",
      whiteSpace: "pre",
      wordWrap: "normal",
      boxSizing: "border-box",
      minHeight: "100%",
      padding: "4px 0",
      outline: "none",
      "&[contenteditable=true]": {
        WebkitUserModify: "read-write-plaintext-only"
      }
    },
    ".cm-lineWrapping": {
      whiteSpace_fallback: "pre-wrap",
      whiteSpace: "break-spaces",
      wordBreak: "break-word",
      overflowWrap: "anywhere",
      flexShrink: 1
    },
    "&light .cm-content": {
      caretColor: "black"
    },
    "&dark .cm-content": {
      caretColor: "white"
    },
    ".cm-line": {
      display: "block",
      padding: "0 2px 0 6px"
    },
    ".cm-layer": {
      position: "absolute",
      left: 0,
      top: 0,
      contain: "size style",
      "& > *": {
        position: "absolute"
      }
    },
    "&light .cm-selectionBackground": {
      background: "#d9d9d9"
    },
    "&dark .cm-selectionBackground": {
      background: "#222"
    },
    "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
      background: "#d7d4f0"
    },
    "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
      background: "#233"
    },
    ".cm-cursorLayer": {
      pointerEvents: "none"
    },
    "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
      animation: "steps(1) cm-blink 1.2s infinite"
    },
    "@keyframes cm-blink": {
      "0%": {},
      "50%": {
        opacity: 0
      },
      "100%": {}
    },
    "@keyframes cm-blink2": {
      "0%": {},
      "50%": {
        opacity: 0
      },
      "100%": {}
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeft: "1.2px solid black",
      marginLeft: "-0.6px",
      pointerEvents: "none"
    },
    ".cm-cursor": {
      display: "none"
    },
    "&dark .cm-cursor": {
      borderLeftColor: "#ddd"
    },
    ".cm-dropCursor": {
      position: "absolute"
    },
    "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
      display: "block"
    },
    ".cm-iso": {
      unicodeBidi: "isolate"
    },
    ".cm-announced": {
      position: "fixed",
      top: "-10000px"
    },
    "@media print": {
      ".cm-announced": {
        display: "none"
      }
    },
    "&light .cm-activeLine": {
      backgroundColor: "#cceeff44"
    },
    "&dark .cm-activeLine": {
      backgroundColor: "#99eeff33"
    },
    "&light .cm-specialChar": {
      color: "red"
    },
    "&dark .cm-specialChar": {
      color: "#f78"
    },
    ".cm-gutters": {
      flexShrink: 0,
      display: "flex",
      height: "100%",
      boxSizing: "border-box",
      zIndex: 200
    },
    ".cm-gutters-before": {
      insetInlineStart: 0
    },
    ".cm-gutters-after": {
      insetInlineEnd: 0
    },
    "&light .cm-gutters": {
      backgroundColor: "#f5f5f5",
      color: "#6c6c6c",
      border: "0px solid #ddd",
      "&.cm-gutters-before": {
        borderRightWidth: "1px"
      },
      "&.cm-gutters-after": {
        borderLeftWidth: "1px"
      }
    },
    "&dark .cm-gutters": {
      backgroundColor: "#333338",
      color: "#ccc"
    },
    ".cm-gutter": {
      display: "flex !important",
      flexDirection: "column",
      flexShrink: 0,
      boxSizing: "border-box",
      minHeight: "100%",
      overflow: "hidden"
    },
    ".cm-gutterElement": {
      boxSizing: "border-box"
    },
    ".cm-lineNumbers .cm-gutterElement": {
      padding: "0 3px 0 5px",
      minWidth: "20px",
      textAlign: "right",
      whiteSpace: "nowrap"
    },
    "&light .cm-activeLineGutter": {
      backgroundColor: "#e2f2ff"
    },
    "&dark .cm-activeLineGutter": {
      backgroundColor: "#222227"
    },
    ".cm-panels": {
      boxSizing: "border-box",
      position: "sticky",
      left: 0,
      right: 0,
      zIndex: 300
    },
    "&light .cm-panels": {
      backgroundColor: "#f5f5f5",
      color: "black"
    },
    "&light .cm-panels-top": {
      borderBottom: "1px solid #ddd"
    },
    "&light .cm-panels-bottom": {
      borderTop: "1px solid #ddd"
    },
    "&dark .cm-panels": {
      backgroundColor: "#333338",
      color: "white"
    },
    ".cm-dialog": {
      padding: "2px 19px 4px 6px",
      position: "relative",
      "& label": {
        fontSize: "80%"
      }
    },
    ".cm-dialog-close": {
      position: "absolute",
      top: "3px",
      right: "4px",
      backgroundColor: "inherit",
      border: "none",
      font: "inherit",
      fontSize: "14px",
      padding: "0"
    },
    ".cm-tab": {
      display: "inline-block",
      overflow: "hidden",
      verticalAlign: "bottom"
    },
    ".cm-widgetBuffer": {
      verticalAlign: "text-top",
      height: "1em",
      width: 0,
      display: "inline"
    },
    ".cm-placeholder": {
      color: "#888",
      display: "inline-block",
      verticalAlign: "top",
      userSelect: "none"
    },
    ".cm-highlightSpace": {
      backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
      backgroundPosition: "center"
    },
    ".cm-highlightTab": {
      backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,
      backgroundSize: "auto 100%",
      backgroundPosition: "right 90%",
      backgroundRepeat: "no-repeat"
    },
    ".cm-trailingSpace": {
      backgroundColor: "#ff332255"
    },
    ".cm-button": {
      verticalAlign: "middle",
      color: "inherit",
      fontSize: "70%",
      padding: ".2em 1em",
      borderRadius: "1px"
    },
    "&light .cm-button": {
      backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
      border: "1px solid #888",
      "&:active": {
        backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
      }
    },
    "&dark .cm-button": {
      backgroundImage: "linear-gradient(#393939, #111)",
      border: "1px solid #888",
      "&:active": {
        backgroundImage: "linear-gradient(#111, #333)"
      }
    },
    ".cm-textfield": {
      verticalAlign: "middle",
      color: "inherit",
      fontSize: "70%",
      border: "1px solid silver",
      padding: ".2em .5em"
    },
    "&light .cm-textfield": {
      backgroundColor: "white"
    },
    "&dark .cm-textfield": {
      border: "1px solid #555",
      backgroundColor: "inherit"
    }
  }, C2), W3 = {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    characterDataOldValue: true
  }, rd = F.ie && F.ie_version <= 11;
  class Z3 {
    constructor(e) {
      this.view = e, this.active = false, this.editContext = null, this.selectionRange = new EC(), this.selectionChanged = false, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = false, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = e.contentDOM, this.observer = new MutationObserver((t) => {
        for (let n of t) this.queue.push(n);
        (F.ie && F.ie_version <= 11 || F.ios && e.composing) && t.some((n) => n.type == "childList" && n.removedNodes.length || n.type == "characterData" && n.oldValue.length > n.target.nodeValue.length) ? this.flushSoon() : this.flush();
      }), window.EditContext && F.android && e.constructor.EDIT_CONTEXT !== false && !(F.chrome && F.chrome_version < 126) && (this.editContext = new F3(e), e.state.facet(vn) && (e.contentDOM.editContext = this.editContext.editContext)), rd && (this.onCharData = (t) => {
        this.queue.push({
          target: t.target,
          type: "characterData",
          oldValue: t.prevValue
        }), this.flushSoon();
      }), this.onSelectionChange = this.onSelectionChange.bind(this), this.onResize = this.onResize.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), typeof ResizeObserver == "function" && (this.resizeScroll = new ResizeObserver(() => {
        var t;
        ((t = this.view.docView) === null || t === void 0 ? void 0 : t.lastUpdate) < Date.now() - 75 && this.onResize();
      }), this.resizeScroll.observe(e.scrollDOM)), this.addWindowListeners(this.win = e.win), this.start(), typeof IntersectionObserver == "function" && (this.intersection = new IntersectionObserver((t) => {
        this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), t.length > 0 && t[t.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")));
      }, {
        threshold: [
          0,
          1e-3
        ]
      }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((t) => {
        t.length > 0 && t[t.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"));
      }, {})), this.listenForScroll(), this.readSelectionRange();
    }
    onScrollChanged(e) {
      this.view.inputState.runHandlers("scroll", e), this.intersecting && this.view.measure();
    }
    onScroll(e) {
      this.intersecting && this.flush(false), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(e);
    }
    onResize() {
      this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => {
        this.resizeTimeout = -1, this.view.requestMeasure();
      }, 50));
    }
    onPrint(e) {
      (e.type == "change" || !e.type) && !e.matches || (this.view.viewState.printing = true, this.view.measure(), setTimeout(() => {
        this.view.viewState.printing = false, this.view.requestMeasure();
      }, 500));
    }
    updateGaps(e) {
      if (this.gapIntersection && (e.length != this.gaps.length || this.gaps.some((t, n) => t != e[n]))) {
        this.gapIntersection.disconnect();
        for (let t of e) this.gapIntersection.observe(t);
        this.gaps = e;
      }
    }
    onSelectionChange(e) {
      let t = this.selectionChanged;
      if (!this.readSelectionRange() || this.delayedAndroidKey) return;
      let { view: n } = this, r = this.selectionRange;
      if (n.state.facet(vn) ? n.root.activeElement != this.dom : !zc(this.dom, r)) return;
      let a = r.anchorNode && n.docView.nearest(r.anchorNode);
      if (a && a.ignoreEvent(e)) {
        t || (this.selectionChanged = false);
        return;
      }
      (F.ie && F.ie_version <= 11 || F.android && F.chrome) && !n.state.selection.main.empty && r.focusNode && oa(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset) ? this.flushSoon() : this.flush(false);
    }
    readSelectionRange() {
      let { view: e } = this, t = ba(e.root);
      if (!t) return false;
      let n = F.safari && e.root.nodeType == 11 && e.root.activeElement == this.dom && J3(this.view, t) || t;
      if (!n || this.selectionRange.eq(n)) return false;
      let r = zc(this.dom, n);
      return r && !this.selectionChanged && e.inputState.lastFocusTime > Date.now() - 200 && e.inputState.lastTouchTime < Date.now() - 300 && BC(this.dom, n) ? (this.view.inputState.lastFocusTime = 0, e.docView.updateSelection(), false) : (this.selectionRange.setRange(n), r && (this.selectionChanged = true), true);
    }
    setSelectionRange(e, t) {
      this.selectionRange.set(e.node, e.offset, t.node, t.offset), this.selectionChanged = false;
    }
    clearSelectionRange() {
      this.selectionRange.set(null, 0, null, 0);
    }
    listenForScroll() {
      this.parentCheck = -1;
      let e = 0, t = null;
      for (let n = this.dom; n; ) if (n.nodeType == 1) !t && e < this.scrollTargets.length && this.scrollTargets[e] == n ? e++ : t || (t = this.scrollTargets.slice(0, e)), t && t.push(n), n = n.assignedSlot || n.parentNode;
      else if (n.nodeType == 11) n = n.host;
      else break;
      if (e < this.scrollTargets.length && !t && (t = this.scrollTargets.slice(0, e)), t) {
        for (let n of this.scrollTargets) n.removeEventListener("scroll", this.onScroll);
        for (let n of this.scrollTargets = t) n.addEventListener("scroll", this.onScroll);
      }
    }
    ignore(e) {
      if (!this.active) return e();
      try {
        return this.stop(), e();
      } finally {
        this.start(), this.clear();
      }
    }
    start() {
      this.active || (this.observer.observe(this.dom, W3), rd && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = true);
    }
    stop() {
      this.active && (this.active = false, this.observer.disconnect(), rd && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData));
    }
    clear() {
      this.processRecords(), this.queue.length = 0, this.selectionChanged = false;
    }
    delayAndroidKey(e, t) {
      var n;
      if (!this.delayedAndroidKey) {
        let r = () => {
          let a = this.delayedAndroidKey;
          a && (this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = a.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && a.force && Ls(this.dom, a.key, a.keyCode));
        };
        this.flushingAndroidKey = this.view.win.requestAnimationFrame(r);
      }
      (!this.delayedAndroidKey || e == "Enter") && (this.delayedAndroidKey = {
        key: e,
        keyCode: t,
        force: this.lastChange < Date.now() - 50 || !!(!((n = this.delayedAndroidKey) === null || n === void 0) && n.force)
      });
    }
    clearDelayedAndroidKey() {
      this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1;
    }
    flushSoon() {
      this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
        this.delayedFlush = -1, this.flush();
      }));
    }
    forceFlush() {
      this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush();
    }
    pendingRecords() {
      for (let e of this.observer.takeRecords()) this.queue.push(e);
      return this.queue;
    }
    processRecords() {
      let e = this.pendingRecords();
      e.length && (this.queue = []);
      let t = -1, n = -1, r = false;
      for (let a of e) {
        let c = this.readMutation(a);
        c && (c.typeOver && (r = true), t == -1 ? { from: t, to: n } = c : (t = Math.min(c.from, t), n = Math.max(c.to, n)));
      }
      return {
        from: t,
        to: n,
        typeOver: r
      };
    }
    readChange() {
      let { from: e, to: t, typeOver: n } = this.processRecords(), r = this.selectionChanged && zc(this.dom, this.selectionRange);
      if (e < 0 && !r) return null;
      e > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = false;
      let a = new d3(this.view, e, t, n);
      return this.view.docView.domChanged = {
        newSel: a.newSel ? a.newSel.main : null
      }, a;
    }
    flush(e = true) {
      if (this.delayedFlush >= 0 || this.delayedAndroidKey) return false;
      e && this.readSelectionRange();
      let t = this.readChange();
      if (!t) return this.view.requestMeasure(), false;
      let n = this.view.state, r = h2(this.view, t);
      return this.view.state == n && (t.domChanged || t.newSel && !t.newSel.main.eq(this.view.state.selection.main)) && this.view.update([]), r;
    }
    readMutation(e) {
      let t = this.view.docView.nearest(e.target);
      if (!t || t.ignoreMutation(e)) return null;
      if (t.markDirty(e.type == "attributes"), e.type == "attributes" && (t.flags |= 4), e.type == "childList") {
        let n = Iy(t, e.previousSibling || e.target.previousSibling, -1), r = Iy(t, e.nextSibling || e.target.nextSibling, 1);
        return {
          from: n ? t.posAfter(n) : t.posAtStart,
          to: r ? t.posBefore(r) : t.posAtEnd,
          typeOver: false
        };
      } else return e.type == "characterData" ? {
        from: t.posAtStart,
        to: t.posAtEnd,
        typeOver: e.target.nodeValue == e.oldValue
      } : null;
    }
    setWindow(e) {
      e != this.win && (this.removeWindowListeners(this.win), this.win = e, this.addWindowListeners(this.win));
    }
    addWindowListeners(e) {
      e.addEventListener("resize", this.onResize), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : e.addEventListener("beforeprint", this.onPrint), e.addEventListener("scroll", this.onScroll), e.document.addEventListener("selectionchange", this.onSelectionChange);
    }
    removeWindowListeners(e) {
      e.removeEventListener("scroll", this.onScroll), e.removeEventListener("resize", this.onResize), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : e.removeEventListener("beforeprint", this.onPrint), e.document.removeEventListener("selectionchange", this.onSelectionChange);
    }
    update(e) {
      this.editContext && (this.editContext.update(e), e.startState.facet(vn) != e.state.facet(vn) && (e.view.contentDOM.editContext = e.state.facet(vn) ? this.editContext.editContext : null));
    }
    destroy() {
      var e, t, n;
      this.stop(), (e = this.intersection) === null || e === void 0 || e.disconnect(), (t = this.gapIntersection) === null || t === void 0 || t.disconnect(), (n = this.resizeScroll) === null || n === void 0 || n.disconnect();
      for (let r of this.scrollTargets) r.removeEventListener("scroll", this.onScroll);
      this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy());
    }
  }
  function Iy(l, e, t) {
    for (; e; ) {
      let n = Ye.get(e);
      if (n && n.parent == l) return n;
      let r = e.parentNode;
      e = r != l.dom ? r : t > 0 ? e.nextSibling : e.previousSibling;
    }
    return null;
  }
  function $y(l, e) {
    let t = e.startContainer, n = e.startOffset, r = e.endContainer, a = e.endOffset, c = l.docView.domAtPos(l.state.selection.main.anchor);
    return oa(c.node, c.offset, r, a) && ([t, n, r, a] = [
      r,
      a,
      t,
      n
    ]), {
      anchorNode: t,
      anchorOffset: n,
      focusNode: r,
      focusOffset: a
    };
  }
  function J3(l, e) {
    if (e.getComposedRanges) {
      let r = e.getComposedRanges(l.root)[0];
      if (r) return $y(l, r);
    }
    let t = null;
    function n(r) {
      r.preventDefault(), r.stopImmediatePropagation(), t = r.getTargetRanges()[0];
    }
    return l.contentDOM.addEventListener("beforeinput", n, true), l.dom.ownerDocument.execCommand("indent"), l.contentDOM.removeEventListener("beforeinput", n, true), t ? $y(l, t) : null;
  }
  class F3 {
    constructor(e) {
      this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = /* @__PURE__ */ Object.create(null), this.composing = null, this.resetRange(e.state);
      let t = this.editContext = new window.EditContext({
        text: e.state.doc.sliceString(this.from, this.to),
        selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, e.state.selection.main.anchor))),
        selectionEnd: this.toContextPos(e.state.selection.main.head)
      });
      this.handlers.textupdate = (n) => {
        let r = e.state.selection.main, { anchor: a, head: c } = r, f = this.toEditorPos(n.updateRangeStart), h = this.toEditorPos(n.updateRangeEnd);
        e.inputState.composing >= 0 && !this.composing && (this.composing = {
          contextBase: n.updateRangeStart,
          editorBase: f,
          drifted: false
        });
        let g = h - f > n.text.length;
        f == this.from && a < this.from ? f = a : h == this.to && a > this.to && (h = a);
        let p = d2(e.state.sliceDoc(f, h), n.text, (g ? r.from : r.to) - f, g ? "end" : null);
        if (!p) {
          let v = X.single(this.toEditorPos(n.selectionStart), this.toEditorPos(n.selectionEnd));
          v.main.eq(r) || e.dispatch({
            selection: v,
            userEvent: "select"
          });
          return;
        }
        let b = {
          from: p.from + f,
          to: p.toA + f,
          insert: Re.of(n.text.slice(p.from, p.toB).split(`
`))
        };
        if ((F.mac || F.android) && b.from == c - 1 && /^\. ?$/.test(n.text) && e.contentDOM.getAttribute("autocorrect") == "off" && (b = {
          from: f,
          to: h,
          insert: Re.of([
            n.text.replace(".", " ")
          ])
        }), this.pendingContextChange = b, !e.state.readOnly) {
          let v = this.to - this.from + (b.to - b.from + b.insert.length);
          Nm(e, b, X.single(this.toEditorPos(n.selectionStart, v), this.toEditorPos(n.selectionEnd, v)));
        }
        this.pendingContextChange && (this.revertPending(e.state), this.setSelection(e.state)), b.from < b.to && !b.insert.length && e.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0, n.updateRangeStart - 1), Math.min(t.text.length, n.updateRangeStart + 1))) && this.handlers.compositionend(n);
      }, this.handlers.characterboundsupdate = (n) => {
        let r = [], a = null;
        for (let c = this.toEditorPos(n.rangeStart), f = this.toEditorPos(n.rangeEnd); c < f; c++) {
          let h = e.coordsForChar(c);
          a = h && new DOMRect(h.left, h.top, h.right - h.left, h.bottom - h.top) || a || new DOMRect(), r.push(a);
        }
        t.updateCharacterBounds(n.rangeStart, r);
      }, this.handlers.textformatupdate = (n) => {
        let r = [];
        for (let a of n.getTextFormats()) {
          let c = a.underlineStyle, f = a.underlineThickness;
          if (!/none/i.test(c) && !/none/i.test(f)) {
            let h = this.toEditorPos(a.rangeStart), g = this.toEditorPos(a.rangeEnd);
            if (h < g) {
              let p = `text-decoration: underline ${/^[a-z]/.test(c) ? c + " " : c == "Dashed" ? "dashed " : c == "Squiggle" ? "wavy " : ""}${/thin/i.test(f) ? 1 : 2}px`;
              r.push(ce.mark({
                attributes: {
                  style: p
                }
              }).range(h, g));
            }
          }
        }
        e.dispatch({
          effects: n2.of(ce.set(r))
        });
      }, this.handlers.compositionstart = () => {
        e.inputState.composing < 0 && (e.inputState.composing = 0, e.inputState.compositionFirstChange = true);
      }, this.handlers.compositionend = () => {
        if (e.inputState.composing = -1, e.inputState.compositionFirstChange = null, this.composing) {
          let { drifted: n } = this.composing;
          this.composing = null, n && this.reset(e.state);
        }
      };
      for (let n in this.handlers) t.addEventListener(n, this.handlers[n]);
      this.measureReq = {
        read: (n) => {
          this.editContext.updateControlBounds(n.contentDOM.getBoundingClientRect());
          let r = ba(n.root);
          r && r.rangeCount && this.editContext.updateSelectionBounds(r.getRangeAt(0).getBoundingClientRect());
        }
      };
    }
    applyEdits(e) {
      let t = 0, n = false, r = this.pendingContextChange;
      return e.changes.iterChanges((a, c, f, h, g) => {
        if (n) return;
        let p = g.length - (c - a);
        if (r && c >= r.to) if (r.from == a && r.to == c && r.insert.eq(g)) {
          r = this.pendingContextChange = null, t += p, this.to += p;
          return;
        } else r = null, this.revertPending(e.state);
        if (a += t, c += t, c <= this.from) this.from += p, this.to += p;
        else if (a < this.to) {
          if (a < this.from || c > this.to || this.to - this.from + g.length > 3e4) {
            n = true;
            return;
          }
          this.editContext.updateText(this.toContextPos(a), this.toContextPos(c), g.toString()), this.to += p;
        }
        t += p;
      }), r && !n && this.revertPending(e.state), !n;
    }
    update(e) {
      let t = this.pendingContextChange, n = e.startState.selection.main;
      this.composing && (this.composing.drifted || !e.changes.touchesRange(n.from, n.to) && e.transactions.some((r) => !r.isUserEvent("input.type") && r.changes.touchesRange(this.from, this.to))) ? (this.composing.drifted = true, this.composing.editorBase = e.changes.mapPos(this.composing.editorBase)) : !this.applyEdits(e) || !this.rangeIsValid(e.state) ? (this.pendingContextChange = null, this.reset(e.state)) : (e.docChanged || e.selectionSet || t) && this.setSelection(e.state), (e.geometryChanged || e.docChanged || e.selectionSet) && e.view.requestMeasure(this.measureReq);
    }
    resetRange(e) {
      let { head: t } = e.selection.main;
      this.from = Math.max(0, t - 1e4), this.to = Math.min(e.doc.length, t + 1e4);
    }
    reset(e) {
      this.resetRange(e), this.editContext.updateText(0, this.editContext.text.length, e.doc.sliceString(this.from, this.to)), this.setSelection(e);
    }
    revertPending(e) {
      let t = this.pendingContextChange;
      this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(t.from), this.toContextPos(t.from + t.insert.length), e.doc.sliceString(t.from, t.to));
    }
    setSelection(e) {
      let { main: t } = e.selection, n = this.toContextPos(Math.max(this.from, Math.min(this.to, t.anchor))), r = this.toContextPos(t.head);
      (this.editContext.selectionStart != n || this.editContext.selectionEnd != r) && this.editContext.updateSelection(n, r);
    }
    rangeIsValid(e) {
      let { head: t } = e.selection.main;
      return !(this.from > 0 && t - this.from < 500 || this.to < e.doc.length && this.to - t < 500 || this.to - this.from > 1e4 * 3);
    }
    toEditorPos(e, t = this.to - this.from) {
      e = Math.min(e, t);
      let n = this.composing;
      return n && n.drifted ? n.editorBase + (e - n.contextBase) : e + this.from;
    }
    toContextPos(e) {
      let t = this.composing;
      return t && t.drifted ? t.contextBase + (e - t.editorBase) : e - this.from;
    }
    destroy() {
      for (let e in this.handlers) this.editContext.removeEventListener(e, this.handlers[e]);
    }
  }
  class P {
    get state() {
      return this.viewState.state;
    }
    get viewport() {
      return this.viewState.viewport;
    }
    get visibleRanges() {
      return this.viewState.visibleRanges;
    }
    get inView() {
      return this.viewState.inView;
    }
    get composing() {
      return !!this.inputState && this.inputState.composing > 0;
    }
    get compositionStarted() {
      return !!this.inputState && this.inputState.composing >= 0;
    }
    get root() {
      return this._root;
    }
    get win() {
      return this.dom.ownerDocument.defaultView || window;
    }
    constructor(e = {}) {
      var t;
      this.plugins = [], this.pluginMap = /* @__PURE__ */ new Map(), this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = false, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), e.parent && e.parent.appendChild(this.dom);
      let { dispatch: n } = e;
      this.dispatchTransactions = e.dispatchTransactions || n && ((r) => r.forEach((a) => n(a, this))) || ((r) => this.update(r)), this.dispatch = this.dispatch.bind(this), this._root = e.root || OC(e.parent) || document, this.viewState = new Fy(e.state || De.create(e)), e.scrollTo && e.scrollTo.is(cc) && (this.viewState.scrollTarget = e.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Os).map((r) => new id(r));
      for (let r of this.plugins) r.update(this);
      this.observer = new Z3(this), this.inputState = new b3(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Oy(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), !((t = document.fonts) === null || t === void 0) && t.ready && document.fonts.ready.then(() => this.requestMeasure());
    }
    dispatch(...e) {
      let t = e.length == 1 && e[0] instanceof mt ? e : e.length == 1 && Array.isArray(e[0]) ? e[0] : [
        this.state.update(...e)
      ];
      this.dispatchTransactions(t, this);
    }
    update(e) {
      if (this.updateState != 0) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
      let t = false, n = false, r, a = this.state;
      for (let v of e) {
        if (v.startState != a) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
        a = v.state;
      }
      if (this.destroyed) {
        this.viewState.state = a;
        return;
      }
      let c = this.hasFocus, f = 0, h = null;
      e.some((v) => v.annotation(v2)) ? (this.inputState.notifiedFocused = c, f = 1) : c != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = c, h = S2(a, c), h || (f = 1));
      let g = this.observer.delayedAndroidKey, p = null;
      if (g ? (this.observer.clearDelayedAndroidKey(), p = this.observer.readChange(), (p && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (p = null)) : this.observer.clear(), a.facet(De.phrases) != this.state.facet(De.phrases)) return this.setState(a);
      r = Wc.create(this, a, e), r.flags |= f;
      let b = this.viewState.scrollTarget;
      try {
        this.updateState = 2;
        for (let v of e) {
          if (b && (b = b.map(v.changes)), v.scrollIntoView) {
            let { main: S } = v.state.selection;
            b = new Hs(S.empty ? S : X.cursor(S.head, S.head > S.anchor ? -1 : 1));
          }
          for (let S of v.effects) S.is(cc) && (b = S.value.clip(this.state));
        }
        this.viewState.update(r, b), this.bidiCache = Jc.update(this.bidiCache, r.changes), r.empty || (this.updatePlugins(r), this.inputState.update(r)), t = this.docView.update(r), this.state.facet(ea) != this.styleModules && this.mountStyles(), n = this.updateAttrs(), this.showAnnouncements(e), this.docView.updateSelection(t, e.some((v) => v.isUserEvent("select.pointer")));
      } finally {
        this.updateState = 0;
      }
      if (r.startState.facet(gc) != r.state.facet(gc) && (this.viewState.mustMeasureContent = true), (t || n || b || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), t && this.docViewUpdate(), !r.empty) for (let v of this.state.facet(em)) try {
        v(r);
      } catch (S) {
        Jt(this.state, S, "update listener");
      }
      (h || p) && Promise.resolve().then(() => {
        h && this.state == h.startState && this.dispatch(h), p && !h2(this, p) && g.force && Ls(this.contentDOM, g.key, g.keyCode);
      });
    }
    setState(e) {
      if (this.updateState != 0) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
      if (this.destroyed) {
        this.viewState.state = e;
        return;
      }
      this.updateState = 2;
      let t = this.hasFocus;
      try {
        for (let n of this.plugins) n.destroy(this);
        this.viewState = new Fy(e), this.plugins = e.facet(Os).map((n) => new id(n)), this.pluginMap.clear();
        for (let n of this.plugins) n.update(this);
        this.docView.destroy(), this.docView = new Oy(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = [];
      } finally {
        this.updateState = 0;
      }
      t && this.focus(), this.requestMeasure();
    }
    updatePlugins(e) {
      let t = e.startState.facet(Os), n = e.state.facet(Os);
      if (t != n) {
        let r = [];
        for (let a of n) {
          let c = t.indexOf(a);
          if (c < 0) r.push(new id(a));
          else {
            let f = this.plugins[c];
            f.mustUpdate = e, r.push(f);
          }
        }
        for (let a of this.plugins) a.mustUpdate != e && a.destroy(this);
        this.plugins = r, this.pluginMap.clear();
      } else for (let r of this.plugins) r.mustUpdate = e;
      for (let r = 0; r < this.plugins.length; r++) this.plugins[r].update(this);
      t != n && this.inputState.ensureHandlers(this.plugins);
    }
    docViewUpdate() {
      for (let e of this.plugins) {
        let t = e.value;
        if (t && t.docViewUpdate) try {
          t.docViewUpdate(this);
        } catch (n) {
          Jt(this.state, n, "doc view update listener");
        }
      }
    }
    measure(e = true) {
      if (this.destroyed) return;
      if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
        this.measureScheduled = -1, this.requestMeasure();
        return;
      }
      this.measureScheduled = 0, e && this.observer.forceFlush();
      let t = null, n = this.scrollDOM, r = n.scrollTop * this.scaleY, { scrollAnchorPos: a, scrollAnchorHeight: c } = this.viewState;
      Math.abs(r - this.viewState.scrollTop) > 1 && (c = -1), this.viewState.scrollAnchorHeight = -1;
      try {
        for (let f = 0; ; f++) {
          if (c < 0) if (Rv(n)) a = -1, c = this.viewState.heightMap.height;
          else {
            let S = this.viewState.scrollAnchorAt(r);
            a = S.from, c = S.top;
          }
          this.updateState = 1;
          let h = this.viewState.measure(this);
          if (!h && !this.measureRequests.length && this.viewState.scrollTarget == null) break;
          if (f > 5) {
            console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
            break;
          }
          let g = [];
          h & 4 || ([this.measureRequests, g] = [
            g,
            this.measureRequests
          ]);
          let p = g.map((S) => {
            try {
              return S.read(this);
            } catch (x) {
              return Jt(this.state, x), e1;
            }
          }), b = Wc.create(this, this.state, []), v = false;
          b.flags |= h, t ? t.flags |= h : t = b, this.updateState = 2, b.empty || (this.updatePlugins(b), this.inputState.update(b), this.updateAttrs(), v = this.docView.update(b), v && this.docViewUpdate());
          for (let S = 0; S < g.length; S++) if (p[S] != e1) try {
            let x = g[S];
            x.write && x.write(p[S], this);
          } catch (x) {
            Jt(this.state, x);
          }
          if (v && this.docView.updateSelection(true), !b.viewportChanged && this.measureRequests.length == 0) {
            if (this.viewState.editorHeight) if (this.viewState.scrollTarget) {
              this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, c = -1;
              continue;
            } else {
              let x = (a < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(a).top) - c;
              if (x > 1 || x < -1) {
                r = r + x, n.scrollTop = r / this.scaleY, c = -1;
                continue;
              }
            }
            break;
          }
        }
      } finally {
        this.updateState = 0, this.measureScheduled = -1;
      }
      if (t && !t.empty) for (let f of this.state.facet(em)) f(t);
    }
    get themeClasses() {
      return sm + " " + (this.state.facet(lm) ? A2 : _2) + " " + this.state.facet(gc);
    }
    updateAttrs() {
      let e = t1(this, l2, {
        class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
      }), t = {
        spellcheck: "false",
        autocorrect: "off",
        autocapitalize: "off",
        writingsuggestions: "false",
        translate: "no",
        contenteditable: this.state.facet(vn) ? "true" : "false",
        class: "cm-content",
        style: `${F.tabSize}: ${this.state.tabSize}`,
        role: "textbox",
        "aria-multiline": "true"
      };
      this.state.readOnly && (t["aria-readonly"] = "true"), t1(this, Rm, t);
      let n = this.observer.ignore(() => {
        let r = Jd(this.contentDOM, this.contentAttrs, t), a = Jd(this.dom, this.editorAttrs, e);
        return r || a;
      });
      return this.editorAttrs = e, this.contentAttrs = t, n;
    }
    showAnnouncements(e) {
      let t = true;
      for (let n of e) for (let r of n.effects) if (r.is(P.announce)) {
        t && (this.announceDOM.textContent = ""), t = false;
        let a = this.announceDOM.appendChild(document.createElement("div"));
        a.textContent = r.value;
      }
    }
    mountStyles() {
      this.styleModules = this.state.facet(ea);
      let e = this.state.facet(P.cspNonce);
      sl.mount(this.root, this.styleModules.concat(Q3).reverse(), e ? {
        nonce: e
      } : void 0);
    }
    readMeasured() {
      if (this.updateState == 2) throw new Error("Reading the editor layout isn't allowed during an update");
      this.updateState == 0 && this.measureScheduled > -1 && this.measure(false);
    }
    requestMeasure(e) {
      if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), e) {
        if (this.measureRequests.indexOf(e) > -1) return;
        if (e.key != null) {
          for (let t = 0; t < this.measureRequests.length; t++) if (this.measureRequests[t].key === e.key) {
            this.measureRequests[t] = e;
            return;
          }
        }
        this.measureRequests.push(e);
      }
    }
    plugin(e) {
      let t = this.pluginMap.get(e);
      return (t === void 0 || t && t.plugin != e) && this.pluginMap.set(e, t = this.plugins.find((n) => n.plugin == e) || null), t && t.update(this).value;
    }
    get documentTop() {
      return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop;
    }
    get documentPadding() {
      return {
        top: this.viewState.paddingTop,
        bottom: this.viewState.paddingBottom
      };
    }
    get scaleX() {
      return this.viewState.scaleX;
    }
    get scaleY() {
      return this.viewState.scaleY;
    }
    elementAtHeight(e) {
      return this.readMeasured(), this.viewState.elementAtHeight(e);
    }
    lineBlockAtHeight(e) {
      return this.readMeasured(), this.viewState.lineBlockAtHeight(e);
    }
    get viewportLineBlocks() {
      return this.viewState.viewportLines;
    }
    lineBlockAt(e) {
      return this.viewState.lineBlockAt(e);
    }
    get contentHeight() {
      return this.viewState.contentHeight;
    }
    moveByChar(e, t, n) {
      return ld(this, e, Ly(this, e, t, n));
    }
    moveByGroup(e, t) {
      return ld(this, e, Ly(this, e, t, (n) => o3(this, e.head, n)));
    }
    visualLineSide(e, t) {
      let n = this.bidiSpans(e), r = this.textDirectionAt(e.from), a = n[t ? n.length - 1 : 0];
      return X.cursor(a.side(t, r) + e.from, a.forward(!t, r) ? 1 : -1);
    }
    moveToLineBoundary(e, t, n = true) {
      return a3(this, e, t, n);
    }
    moveVertically(e, t, n) {
      return ld(this, e, c3(this, e, t, n));
    }
    domAtPos(e) {
      return this.docView.domAtPos(e);
    }
    posAtDOM(e, t = 0) {
      return this.docView.posFromDOM(e, t);
    }
    posAtCoords(e, t = true) {
      return this.readMeasured(), c2(this, e, t);
    }
    coordsAtPos(e, t = 1) {
      this.readMeasured();
      let n = this.docView.coordsAt(e, t);
      if (!n || n.left == n.right) return n;
      let r = this.state.doc.lineAt(e), a = this.bidiSpans(r), c = a[tl.find(a, e - r.from, -1, t)];
      return Ea(n, c.dir == Je.LTR == t > 0);
    }
    coordsForChar(e) {
      return this.readMeasured(), this.docView.coordsForChar(e);
    }
    get defaultCharacterWidth() {
      return this.viewState.heightOracle.charWidth;
    }
    get defaultLineHeight() {
      return this.viewState.heightOracle.lineHeight;
    }
    get textDirection() {
      return this.viewState.defaultTextDirection;
    }
    textDirectionAt(e) {
      return !this.state.facet(e2) || e < this.viewport.from || e > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(e));
    }
    get lineWrapping() {
      return this.viewState.heightOracle.lineWrapping;
    }
    bidiSpans(e) {
      if (e.length > P3) return Qv(e.length);
      let t = this.textDirectionAt(e.from), n;
      for (let a of this.bidiCache) if (a.from == e.from && a.dir == t && (a.fresh || Xv(a.isolates, n = Ey(this, e)))) return a.order;
      n || (n = Ey(this, e));
      let r = XC(e.text, t, n);
      return this.bidiCache.push(new Jc(e.from, e.to, t, n, true, r)), r;
    }
    get hasFocus() {
      var e;
      return (this.dom.ownerDocument.hasFocus() || F.safari && ((e = this.inputState) === null || e === void 0 ? void 0 : e.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM;
    }
    focus() {
      this.observer.ignore(() => {
        Ov(this.contentDOM), this.docView.updateSelection();
      });
    }
    setRoot(e) {
      this._root != e && (this._root = e, this.observer.setWindow((e.nodeType == 9 ? e : e.ownerDocument).defaultView || window), this.mountStyles());
    }
    destroy() {
      this.root.activeElement == this.contentDOM && this.contentDOM.blur();
      for (let e of this.plugins) e.destroy(this);
      this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = true;
    }
    static scrollIntoView(e, t = {}) {
      return cc.of(new Hs(typeof e == "number" ? X.cursor(e) : e, t.y, t.x, t.yMargin, t.xMargin));
    }
    scrollSnapshot() {
      let { scrollTop: e, scrollLeft: t } = this.scrollDOM, n = this.viewState.scrollAnchorAt(e);
      return cc.of(new Hs(X.cursor(n.from), "start", "start", n.top - e, t, true));
    }
    setTabFocusMode(e) {
      e == null ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : typeof e == "boolean" ? this.inputState.tabFocusMode = e ? 0 : -1 : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + e);
    }
    static domEventHandlers(e) {
      return it.define(() => ({}), {
        eventHandlers: e
      });
    }
    static domEventObservers(e) {
      return it.define(() => ({}), {
        eventObservers: e
      });
    }
    static theme(e, t) {
      let n = sl.newName(), r = [
        gc.of(n),
        ea.of(rm(`.${n}`, e))
      ];
      return t && t.dark && r.push(lm.of(true)), r;
    }
    static baseTheme(e) {
      return Gl.lowest(ea.of(rm("." + sm, e, C2)));
    }
    static findFromDOM(e) {
      var t;
      let n = e.querySelector(".cm-content"), r = n && Ye.get(n) || Ye.get(e);
      return ((t = r == null ? void 0 : r.rootView) === null || t === void 0 ? void 0 : t.view) || null;
    }
  }
  P.styleModule = ea;
  P.inputHandler = Iv;
  P.clipboardInputFilter = Om;
  P.clipboardOutputFilter = Bm;
  P.scrollHandler = i2;
  P.focusChangeEffect = $v;
  P.perLineTextDirection = e2;
  P.exceptionSink = Pv;
  P.updateListener = em;
  P.editable = vn;
  P.mouseSelectionStyle = Fv;
  P.dragMovesSelection = Jv;
  P.clickAddsSelectionRange = Zv;
  P.decorations = ya;
  P.outerDecorations = s2;
  P.atomicRanges = Ra;
  P.bidiIsolatedRanges = r2;
  P.scrollMargins = a2;
  P.darkTheme = lm;
  P.cspNonce = te.define({
    combine: (l) => l.length ? l[0] : ""
  });
  P.contentAttributes = Rm;
  P.editorAttributes = l2;
  P.lineWrapping = P.contentAttributes.of({
    class: "cm-lineWrapping"
  });
  P.announce = we.define();
  const P3 = 4096, e1 = {};
  class Jc {
    constructor(e, t, n, r, a, c) {
      this.from = e, this.to = t, this.dir = n, this.isolates = r, this.fresh = a, this.order = c;
    }
    static update(e, t) {
      if (t.empty && !e.some((a) => a.fresh)) return e;
      let n = [], r = e.length ? e[e.length - 1].dir : Je.LTR;
      for (let a = Math.max(0, e.length - 10); a < e.length; a++) {
        let c = e[a];
        c.dir == r && !t.touchesRange(c.from, c.to) && n.push(new Jc(t.mapPos(c.from, 1), t.mapPos(c.to, -1), c.dir, c.isolates, false, c.order));
      }
      return n;
    }
  }
  function t1(l, e, t) {
    for (let n = l.state.facet(e), r = n.length - 1; r >= 0; r--) {
      let a = n[r], c = typeof a == "function" ? a(l) : a;
      c && Zd(c, t);
    }
    return t;
  }
  const I3 = F.mac ? "mac" : F.windows ? "win" : F.linux ? "linux" : "key";
  function $3(l, e) {
    const t = l.split(/-(?!$)/);
    let n = t[t.length - 1];
    n == "Space" && (n = " ");
    let r, a, c, f;
    for (let h = 0; h < t.length - 1; ++h) {
      const g = t[h];
      if (/^(cmd|meta|m)$/i.test(g)) f = true;
      else if (/^a(lt)?$/i.test(g)) r = true;
      else if (/^(c|ctrl|control)$/i.test(g)) a = true;
      else if (/^s(hift)?$/i.test(g)) c = true;
      else if (/^mod$/i.test(g)) e == "mac" ? f = true : a = true;
      else throw new Error("Unrecognized modifier name: " + g);
    }
    return r && (n = "Alt-" + n), a && (n = "Ctrl-" + n), f && (n = "Meta-" + n), c && (n = "Shift-" + n), n;
  }
  function pc(l, e, t) {
    return e.altKey && (l = "Alt-" + l), e.ctrlKey && (l = "Ctrl-" + l), e.metaKey && (l = "Meta-" + l), t !== false && e.shiftKey && (l = "Shift-" + l), l;
  }
  const ek = Gl.default(P.domEventHandlers({
    keydown(l, e) {
      return M2(k2(e.state), l, e, "editor");
    }
  })), gu = te.define({
    enables: ek
  }), i1 = /* @__PURE__ */ new WeakMap();
  function k2(l) {
    let e = l.facet(gu), t = i1.get(e);
    return t || i1.set(e, t = nk(e.reduce((n, r) => n.concat(r), []))), t;
  }
  function tk(l, e, t) {
    return M2(k2(l.state), e, l, t);
  }
  let $n = null;
  const ik = 4e3;
  function nk(l, e = I3) {
    let t = /* @__PURE__ */ Object.create(null), n = /* @__PURE__ */ Object.create(null), r = (c, f) => {
      let h = n[c];
      if (h == null) n[c] = f;
      else if (h != f) throw new Error("Key binding " + c + " is used both as a regular binding and as a multi-stroke prefix");
    }, a = (c, f, h, g, p) => {
      var b, v;
      let S = t[c] || (t[c] = /* @__PURE__ */ Object.create(null)), x = f.split(/ (?!$)/).map((T) => $3(T, e));
      for (let T = 1; T < x.length; T++) {
        let j = x.slice(0, T).join(" ");
        r(j, true), S[j] || (S[j] = {
          preventDefault: true,
          stopPropagation: false,
          run: [
            (L) => {
              let Q = $n = {
                view: L,
                prefix: j,
                scope: c
              };
              return setTimeout(() => {
                $n == Q && ($n = null);
              }, ik), true;
            }
          ]
        });
      }
      let _ = x.join(" ");
      r(_, false);
      let k = S[_] || (S[_] = {
        preventDefault: false,
        stopPropagation: false,
        run: ((v = (b = S._any) === null || b === void 0 ? void 0 : b.run) === null || v === void 0 ? void 0 : v.slice()) || []
      });
      h && k.run.push(h), g && (k.preventDefault = true), p && (k.stopPropagation = true);
    };
    for (let c of l) {
      let f = c.scope ? c.scope.split(" ") : [
        "editor"
      ];
      if (c.any) for (let g of f) {
        let p = t[g] || (t[g] = /* @__PURE__ */ Object.create(null));
        p._any || (p._any = {
          preventDefault: false,
          stopPropagation: false,
          run: []
        });
        let { any: b } = c;
        for (let v in p) p[v].run.push((S) => b(S, am));
      }
      let h = c[e] || c.key;
      if (h) for (let g of f) a(g, h, c.run, c.preventDefault, c.stopPropagation), c.shift && a(g, "Shift-" + h, c.shift, c.preventDefault, c.stopPropagation);
    }
    return t;
  }
  let am = null;
  function M2(l, e, t, n) {
    am = e;
    let r = CC(e), a = Wt(r, 0), c = Ki(a) == r.length && r != " ", f = "", h = false, g = false, p = false;
    $n && $n.view == t && $n.scope == n && (f = $n.prefix + " ", g2.indexOf(e.keyCode) < 0 && (g = true, $n = null));
    let b = /* @__PURE__ */ new Set(), v = (k) => {
      if (k) {
        for (let T of k.run) if (!b.has(T) && (b.add(T), T(t))) return k.stopPropagation && (p = true), true;
        k.preventDefault && (k.stopPropagation && (p = true), g = true);
      }
      return false;
    }, S = l[n], x, _;
    return S && (v(S[f + pc(r, e, !c)]) ? h = true : c && (e.altKey || e.metaKey || e.ctrlKey) && !(F.windows && e.ctrlKey && e.altKey) && !(F.mac && e.altKey && !(e.ctrlKey || e.metaKey)) && (x = rl[e.keyCode]) && x != r ? (v(S[f + pc(x, e, true)]) || e.shiftKey && (_ = pa[e.keyCode]) != r && _ != x && v(S[f + pc(_, e, false)])) && (h = true) : c && e.shiftKey && v(S[f + pc(r, e, true)]) && (h = true), !h && v(S._any) && (h = true)), g && (h = true), h && p && e.stopPropagation(), am = null, h;
  }
  class za {
    constructor(e, t, n, r, a) {
      this.className = e, this.left = t, this.top = n, this.width = r, this.height = a;
    }
    draw() {
      let e = document.createElement("div");
      return e.className = this.className, this.adjust(e), e;
    }
    update(e, t) {
      return t.className != this.className ? false : (this.adjust(e), true);
    }
    adjust(e) {
      e.style.left = this.left + "px", e.style.top = this.top + "px", this.width != null && (e.style.width = this.width + "px"), e.style.height = this.height + "px";
    }
    eq(e) {
      return this.left == e.left && this.top == e.top && this.width == e.width && this.height == e.height && this.className == e.className;
    }
    static forRange(e, t, n) {
      if (n.empty) {
        let r = e.coordsAtPos(n.head, n.assoc || 1);
        if (!r) return [];
        let a = T2(e);
        return [
          new za(t, r.left - a.left, r.top - a.top, null, r.bottom - r.top)
        ];
      } else return lk(e, t, n);
    }
  }
  function T2(l) {
    let e = l.scrollDOM.getBoundingClientRect();
    return {
      left: (l.textDirection == Je.LTR ? e.left : e.right - l.scrollDOM.clientWidth * l.scaleX) - l.scrollDOM.scrollLeft * l.scaleX,
      top: e.top - l.scrollDOM.scrollTop * l.scaleY
    };
  }
  function n1(l, e, t, n) {
    let r = l.coordsAtPos(e, t * 2);
    if (!r) return n;
    let a = l.dom.getBoundingClientRect(), c = (r.top + r.bottom) / 2, f = l.posAtCoords({
      x: a.left + 1,
      y: c
    }), h = l.posAtCoords({
      x: a.right - 1,
      y: c
    });
    return f == null || h == null ? n : {
      from: Math.max(n.from, Math.min(f, h)),
      to: Math.min(n.to, Math.max(f, h))
    };
  }
  function lk(l, e, t) {
    if (t.to <= l.viewport.from || t.from >= l.viewport.to) return [];
    let n = Math.max(t.from, l.viewport.from), r = Math.min(t.to, l.viewport.to), a = l.textDirection == Je.LTR, c = l.contentDOM, f = c.getBoundingClientRect(), h = T2(l), g = c.querySelector(".cm-line"), p = g && window.getComputedStyle(g), b = f.left + (p ? parseInt(p.paddingLeft) + Math.min(0, parseInt(p.textIndent)) : 0), v = f.right - (p ? parseInt(p.paddingRight) : 0), S = im(l, n, 1), x = im(l, r, -1), _ = S.type == Ut.Text ? S : null, k = x.type == Ut.Text ? x : null;
    if (_ && (l.lineWrapping || S.widgetLineBreaks) && (_ = n1(l, n, 1, _)), k && (l.lineWrapping || x.widgetLineBreaks) && (k = n1(l, r, -1, k)), _ && k && _.from == k.from && _.to == k.to) return j(L(t.from, t.to, _));
    {
      let N = _ ? L(t.from, null, _) : Q(S, false), G = k ? L(null, t.to, k) : Q(x, true), V = [];
      return (_ || S).to < (k || x).from - (_ && k ? 1 : 0) || S.widgetLineBreaks > 1 && N.bottom + l.defaultLineHeight / 2 < G.top ? V.push(T(b, N.bottom, v, G.top)) : N.bottom < G.top && l.elementAtHeight((N.bottom + G.top) / 2).type == Ut.Text && (N.bottom = G.top = (N.bottom + G.top) / 2), j(N).concat(V).concat(j(G));
    }
    function T(N, G, V, le) {
      return new za(e, N - h.left, G - h.top, V - N, le - G);
    }
    function j({ top: N, bottom: G, horizontal: V }) {
      let le = [];
      for (let ee = 0; ee < V.length; ee += 2) le.push(T(V[ee], N, V[ee + 1], G));
      return le;
    }
    function L(N, G, V) {
      let le = 1e9, ee = -1e9, be = [];
      function ae(he, ye, R, W, ie) {
        let re = l.coordsAtPos(he, he == V.to ? -2 : 2), me = l.coordsAtPos(R, R == V.from ? 2 : -2);
        !re || !me || (le = Math.min(re.top, me.top, le), ee = Math.max(re.bottom, me.bottom, ee), ie == Je.LTR ? be.push(a && ye ? b : re.left, a && W ? v : me.right) : be.push(!a && W ? b : me.left, !a && ye ? v : re.right));
      }
      let I = N ?? V.from, fe = G ?? V.to;
      for (let he of l.visibleRanges) if (he.to > I && he.from < fe) for (let ye = Math.max(he.from, I), R = Math.min(he.to, fe); ; ) {
        let W = l.state.doc.lineAt(ye);
        for (let ie of l.bidiSpans(W)) {
          let re = ie.from + W.from, me = ie.to + W.from;
          if (re >= R) break;
          me > ye && ae(Math.max(re, ye), N == null && re <= I, Math.min(me, R), G == null && me >= fe, ie.dir);
        }
        if (ye = W.to + 1, ye >= R) break;
      }
      return be.length == 0 && ae(I, N == null, fe, G == null, l.textDirection), {
        top: le,
        bottom: ee,
        horizontal: be
      };
    }
    function Q(N, G) {
      let V = f.top + (G ? N.top : N.bottom);
      return {
        top: V,
        bottom: V,
        horizontal: []
      };
    }
  }
  function sk(l, e) {
    return l.constructor == e.constructor && l.eq(e);
  }
  class rk {
    constructor(e, t) {
      this.view = e, this.layer = t, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
        read: this.measure.bind(this),
        write: this.draw.bind(this)
      }, this.dom = e.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), t.above && this.dom.classList.add("cm-layer-above"), t.class && this.dom.classList.add(t.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(e.state), e.requestMeasure(this.measureReq), t.mount && t.mount(this.dom, e);
    }
    update(e) {
      e.startState.facet(Hc) != e.state.facet(Hc) && this.setOrder(e.state), (this.layer.update(e, this.dom) || e.geometryChanged) && (this.scale(), e.view.requestMeasure(this.measureReq));
    }
    docViewUpdate(e) {
      this.layer.updateOnDocViewUpdate !== false && e.requestMeasure(this.measureReq);
    }
    setOrder(e) {
      let t = 0, n = e.facet(Hc);
      for (; t < n.length && n[t] != this.layer; ) t++;
      this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - t);
    }
    measure() {
      return this.layer.markers(this.view);
    }
    scale() {
      let { scaleX: e, scaleY: t } = this.view;
      (e != this.scaleX || t != this.scaleY) && (this.scaleX = e, this.scaleY = t, this.dom.style.transform = `scale(${1 / e}, ${1 / t})`);
    }
    draw(e) {
      if (e.length != this.drawn.length || e.some((t, n) => !sk(t, this.drawn[n]))) {
        let t = this.dom.firstChild, n = 0;
        for (let r of e) r.update && t && r.constructor && this.drawn[n].constructor && r.update(t, this.drawn[n]) ? (t = t.nextSibling, n++) : this.dom.insertBefore(r.draw(), t);
        for (; t; ) {
          let r = t.nextSibling;
          t.remove(), t = r;
        }
        this.drawn = e, F.safari && F.safari_version >= 26 && (this.dom.style.display = this.dom.firstChild ? "" : "none");
      }
    }
    destroy() {
      this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove();
    }
  }
  const Hc = te.define();
  function D2(l) {
    return [
      it.define((e) => new rk(e, l)),
      Hc.of(l)
    ];
  }
  const va = te.define({
    combine(l) {
      return $i(l, {
        cursorBlinkRate: 1200,
        drawRangeCursor: true
      }, {
        cursorBlinkRate: (e, t) => Math.min(e, t),
        drawRangeCursor: (e, t) => e || t
      });
    }
  });
  function ak(l = {}) {
    return [
      va.of(l),
      ok,
      ck,
      uk,
      t2.of(true)
    ];
  }
  function E2(l) {
    return l.startState.facet(va) != l.state.facet(va);
  }
  const ok = D2({
    above: true,
    markers(l) {
      let { state: e } = l, t = e.facet(va), n = [];
      for (let r of e.selection.ranges) {
        let a = r == e.selection.main;
        if (r.empty || t.drawRangeCursor) {
          let c = a ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary", f = r.empty ? r : X.cursor(r.head, r.head > r.anchor ? -1 : 1);
          for (let h of za.forRange(l, c, f)) n.push(h);
        }
      }
      return n;
    },
    update(l, e) {
      l.transactions.some((n) => n.selection) && (e.style.animationName = e.style.animationName == "cm-blink" ? "cm-blink2" : "cm-blink");
      let t = E2(l);
      return t && l1(l.state, e), l.docChanged || l.selectionSet || t;
    },
    mount(l, e) {
      l1(e.state, l);
    },
    class: "cm-cursorLayer"
  });
  function l1(l, e) {
    e.style.animationDuration = l.facet(va).cursorBlinkRate + "ms";
  }
  const ck = D2({
    above: false,
    markers(l) {
      return l.state.selection.ranges.map((e) => e.empty ? [] : za.forRange(l, "cm-selectionBackground", e)).reduce((e, t) => e.concat(t));
    },
    update(l, e) {
      return l.docChanged || l.selectionSet || l.viewportChanged || E2(l);
    },
    class: "cm-selectionLayer"
  }), uk = Gl.highest(P.theme({
    ".cm-line": {
      "& ::selection, &::selection": {
        backgroundColor: "transparent !important"
      },
      caretColor: "transparent !important"
    },
    ".cm-content": {
      caretColor: "transparent !important",
      "& :focus": {
        caretColor: "initial !important",
        "&::selection, & ::selection": {
          backgroundColor: "Highlight !important"
        }
      }
    }
  })), O2 = we.define({
    map(l, e) {
      return l == null ? null : e.mapPos(l);
    }
  }), na = Mt.define({
    create() {
      return null;
    },
    update(l, e) {
      return l != null && (l = e.changes.mapPos(l)), e.effects.reduce((t, n) => n.is(O2) ? n.value : t, l);
    }
  }), fk = it.fromClass(class {
    constructor(l) {
      this.view = l, this.cursor = null, this.measureReq = {
        read: this.readPos.bind(this),
        write: this.drawCursor.bind(this)
      };
    }
    update(l) {
      var e;
      let t = l.state.field(na);
      t == null ? this.cursor != null && ((e = this.cursor) === null || e === void 0 || e.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (l.startState.field(na) != t || l.docChanged || l.geometryChanged) && this.view.requestMeasure(this.measureReq));
    }
    readPos() {
      let { view: l } = this, e = l.state.field(na), t = e != null && l.coordsAtPos(e);
      if (!t) return null;
      let n = l.scrollDOM.getBoundingClientRect();
      return {
        left: t.left - n.left + l.scrollDOM.scrollLeft * l.scaleX,
        top: t.top - n.top + l.scrollDOM.scrollTop * l.scaleY,
        height: t.bottom - t.top
      };
    }
    drawCursor(l) {
      if (this.cursor) {
        let { scaleX: e, scaleY: t } = this.view;
        l ? (this.cursor.style.left = l.left / e + "px", this.cursor.style.top = l.top / t + "px", this.cursor.style.height = l.height / t + "px") : this.cursor.style.left = "-100000px";
      }
    }
    destroy() {
      this.cursor && this.cursor.remove();
    }
    setDropPos(l) {
      this.view.state.field(na) != l && this.view.dispatch({
        effects: O2.of(l)
      });
    }
  }, {
    eventObservers: {
      dragover(l) {
        this.setDropPos(this.view.posAtCoords({
          x: l.clientX,
          y: l.clientY
        }));
      },
      dragleave(l) {
        (l.target == this.view.contentDOM || !this.view.contentDOM.contains(l.relatedTarget)) && this.setDropPos(null);
      },
      dragend() {
        this.setDropPos(null);
      },
      drop() {
        this.setDropPos(null);
      }
    }
  });
  function hk() {
    return [
      na,
      fk
    ];
  }
  function s1(l, e, t, n, r) {
    e.lastIndex = 0;
    for (let a = l.iterRange(t, n), c = t, f; !a.next().done; c += a.value.length) if (!a.lineBreak) for (; f = e.exec(a.value); ) r(c + f.index, f);
  }
  function dk(l, e) {
    let t = l.visibleRanges;
    if (t.length == 1 && t[0].from == l.viewport.from && t[0].to == l.viewport.to) return t;
    let n = [];
    for (let { from: r, to: a } of t) r = Math.max(l.state.doc.lineAt(r).from, r - e), a = Math.min(l.state.doc.lineAt(a).to, a + e), n.length && n[n.length - 1].to >= r ? n[n.length - 1].to = a : n.push({
      from: r,
      to: a
    });
    return n;
  }
  class mk {
    constructor(e) {
      const { regexp: t, decoration: n, decorate: r, boundary: a, maxLength: c = 1e3 } = e;
      if (!t.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
      if (this.regexp = t, r) this.addMatch = (f, h, g, p) => r(p, g, g + f[0].length, f, h);
      else if (typeof n == "function") this.addMatch = (f, h, g, p) => {
        let b = n(f, h, g);
        b && p(g, g + f[0].length, b);
      };
      else if (n) this.addMatch = (f, h, g, p) => p(g, g + f[0].length, n);
      else throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
      this.boundary = a, this.maxLength = c;
    }
    createDeco(e) {
      let t = new xn(), n = t.add.bind(t);
      for (let { from: r, to: a } of dk(e, this.maxLength)) s1(e.state.doc, this.regexp, r, a, (c, f) => this.addMatch(f, e, c, n));
      return t.finish();
    }
    updateDeco(e, t) {
      let n = 1e9, r = -1;
      return e.docChanged && e.changes.iterChanges((a, c, f, h) => {
        h >= e.view.viewport.from && f <= e.view.viewport.to && (n = Math.min(f, n), r = Math.max(h, r));
      }), e.viewportMoved || r - n > 1e3 ? this.createDeco(e.view) : r > -1 ? this.updateRange(e.view, t.map(e.changes), n, r) : t;
    }
    updateRange(e, t, n, r) {
      for (let a of e.visibleRanges) {
        let c = Math.max(a.from, n), f = Math.min(a.to, r);
        if (f >= c) {
          let h = e.state.doc.lineAt(c), g = h.to < f ? e.state.doc.lineAt(f) : h, p = Math.max(a.from, h.from), b = Math.min(a.to, g.to);
          if (this.boundary) {
            for (; c > h.from; c--) if (this.boundary.test(h.text[c - 1 - h.from])) {
              p = c;
              break;
            }
            for (; f < g.to; f++) if (this.boundary.test(g.text[f - g.from])) {
              b = f;
              break;
            }
          }
          let v = [], S, x = (_, k, T) => v.push(T.range(_, k));
          if (h == g) for (this.regexp.lastIndex = p - h.from; (S = this.regexp.exec(h.text)) && S.index < b - h.from; ) this.addMatch(S, e, S.index + h.from, x);
          else s1(e.state.doc, this.regexp, p, b, (_, k) => this.addMatch(k, e, _, x));
          t = t.update({
            filterFrom: p,
            filterTo: b,
            filter: (_, k) => _ < p || k > b,
            add: v
          });
        }
      }
      return t;
    }
  }
  const om = /x/.unicode != null ? "gu" : "g", gk = new RegExp(`[\0-\b
-\x7F-\x9F\xAD\u061C\u200B\u200E\u200F\u2028\u2029\u202D\u202E\u2066\u2067\u2069\uFEFF\uFFF9-\uFFFC]`, om), pk = {
    0: "null",
    7: "bell",
    8: "backspace",
    10: "newline",
    11: "vertical tab",
    13: "carriage return",
    27: "escape",
    8203: "zero width space",
    8204: "zero width non-joiner",
    8205: "zero width joiner",
    8206: "left-to-right mark",
    8207: "right-to-left mark",
    8232: "line separator",
    8237: "left-to-right override",
    8238: "right-to-left override",
    8294: "left-to-right isolate",
    8295: "right-to-left isolate",
    8297: "pop directional isolate",
    8233: "paragraph separator",
    65279: "zero width no-break space",
    65532: "object replacement"
  };
  let ad = null;
  function bk() {
    var l;
    if (ad == null && typeof document < "u" && document.body) {
      let e = document.body.style;
      ad = ((l = e.tabSize) !== null && l !== void 0 ? l : e.MozTabSize) != null;
    }
    return ad || false;
  }
  const Uc = te.define({
    combine(l) {
      let e = $i(l, {
        render: null,
        specialChars: gk,
        addSpecialChars: null
      });
      return (e.replaceTabs = !bk()) && (e.specialChars = new RegExp("	|" + e.specialChars.source, om)), e.addSpecialChars && (e.specialChars = new RegExp(e.specialChars.source + "|" + e.addSpecialChars.source, om)), e;
    }
  });
  function yk(l = {}) {
    return [
      Uc.of(l),
      vk()
    ];
  }
  let r1 = null;
  function vk() {
    return r1 || (r1 = it.fromClass(class {
      constructor(l) {
        this.view = l, this.decorations = ce.none, this.decorationCache = /* @__PURE__ */ Object.create(null), this.decorator = this.makeDecorator(l.state.facet(Uc)), this.decorations = this.decorator.createDeco(l);
      }
      makeDecorator(l) {
        return new mk({
          regexp: l.specialChars,
          decoration: (e, t, n) => {
            let { doc: r } = t.state, a = Wt(e[0], 0);
            if (a == 9) {
              let c = r.lineAt(n), f = t.state.tabSize, h = Ps(c.text, f, n - c.from);
              return ce.replace({
                widget: new _k((f - h % f) * this.view.defaultCharacterWidth / this.view.scaleX)
              });
            }
            return this.decorationCache[a] || (this.decorationCache[a] = ce.replace({
              widget: new xk(l, a)
            }));
          },
          boundary: l.replaceTabs ? void 0 : /[^]/
        });
      }
      update(l) {
        let e = l.state.facet(Uc);
        l.startState.facet(Uc) != e ? (this.decorator = this.makeDecorator(e), this.decorations = this.decorator.createDeco(l.view)) : this.decorations = this.decorator.updateDeco(l, this.decorations);
      }
    }, {
      decorations: (l) => l.decorations
    }));
  }
  const Sk = "\u2022";
  function wk(l) {
    return l >= 32 ? Sk : l == 10 ? "\u2424" : String.fromCharCode(9216 + l);
  }
  class xk extends Cn {
    constructor(e, t) {
      super(), this.options = e, this.code = t;
    }
    eq(e) {
      return e.code == this.code;
    }
    toDOM(e) {
      let t = wk(this.code), n = e.state.phrase("Control character") + " " + (pk[this.code] || "0x" + this.code.toString(16)), r = this.options.render && this.options.render(this.code, n, t);
      if (r) return r;
      let a = document.createElement("span");
      return a.textContent = t, a.title = n, a.setAttribute("aria-label", n), a.className = "cm-specialChar", a;
    }
    ignoreEvent() {
      return false;
    }
  }
  class _k extends Cn {
    constructor(e) {
      super(), this.width = e;
    }
    eq(e) {
      return e.width == this.width;
    }
    toDOM() {
      let e = document.createElement("span");
      return e.textContent = "	", e.className = "cm-tab", e.style.width = this.width + "px", e;
    }
    ignoreEvent() {
      return false;
    }
  }
  function Ak() {
    return kk;
  }
  const Ck = ce.line({
    class: "cm-activeLine"
  }), kk = it.fromClass(class {
    constructor(l) {
      this.decorations = this.getDeco(l);
    }
    update(l) {
      (l.docChanged || l.selectionSet) && (this.decorations = this.getDeco(l.view));
    }
    getDeco(l) {
      let e = -1, t = [];
      for (let n of l.state.selection.ranges) {
        let r = l.lineBlockAt(n.head);
        r.from > e && (t.push(Ck.range(r.from)), e = r.from);
      }
      return ce.set(t);
    }
  }, {
    decorations: (l) => l.decorations
  });
  class Mk extends Cn {
    constructor(e) {
      super(), this.content = e;
    }
    toDOM(e) {
      let t = document.createElement("span");
      return t.className = "cm-placeholder", t.style.pointerEvents = "none", t.appendChild(typeof this.content == "string" ? document.createTextNode(this.content) : typeof this.content == "function" ? this.content(e) : this.content.cloneNode(true)), t.setAttribute("aria-hidden", "true"), t;
    }
    coordsAt(e) {
      let t = e.firstChild ? Ks(e.firstChild) : [];
      if (!t.length) return null;
      let n = window.getComputedStyle(e.parentNode), r = Ea(t[0], n.direction != "rtl"), a = parseInt(n.lineHeight);
      return r.bottom - r.top > a * 1.5 ? {
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.top + a
      } : r;
    }
    ignoreEvent() {
      return false;
    }
  }
  function Tk(l) {
    let e = it.fromClass(class {
      constructor(t) {
        this.view = t, this.placeholder = l ? ce.set([
          ce.widget({
            widget: new Mk(l),
            side: 1
          }).range(0)
        ]) : ce.none;
      }
      get decorations() {
        return this.view.state.doc.length ? ce.none : this.placeholder;
      }
    }, {
      decorations: (t) => t.decorations
    });
    return typeof l == "string" ? [
      e,
      P.contentAttributes.of({
        "aria-placeholder": l
      })
    ] : e;
  }
  const cm = 2e3;
  function Dk(l, e, t) {
    let n = Math.min(e.line, t.line), r = Math.max(e.line, t.line), a = [];
    if (e.off > cm || t.off > cm || e.col < 0 || t.col < 0) {
      let c = Math.min(e.off, t.off), f = Math.max(e.off, t.off);
      for (let h = n; h <= r; h++) {
        let g = l.doc.line(h);
        g.length <= f && a.push(X.range(g.from + c, g.to + f));
      }
    } else {
      let c = Math.min(e.col, t.col), f = Math.max(e.col, t.col);
      for (let h = n; h <= r; h++) {
        let g = l.doc.line(h), p = qd(g.text, c, l.tabSize, true);
        if (p < 0) a.push(X.cursor(g.to));
        else {
          let b = qd(g.text, f, l.tabSize);
          a.push(X.range(g.from + p, g.from + b));
        }
      }
    }
    return a;
  }
  function Ek(l, e) {
    let t = l.coordsAtPos(l.viewport.from);
    return t ? Math.round(Math.abs((t.left - e) / l.defaultCharacterWidth)) : -1;
  }
  function a1(l, e) {
    let t = l.posAtCoords({
      x: e.clientX,
      y: e.clientY
    }, false), n = l.state.doc.lineAt(t), r = t - n.from, a = r > cm ? -1 : r == n.length ? Ek(l, e.clientX) : Ps(n.text, l.state.tabSize, t - n.from);
    return {
      line: n.number,
      col: a,
      off: r
    };
  }
  function Ok(l, e) {
    let t = a1(l, e), n = l.state.selection;
    return t ? {
      update(r) {
        if (r.docChanged) {
          let a = r.changes.mapPos(r.startState.doc.line(t.line).from), c = r.state.doc.lineAt(a);
          t = {
            line: c.number,
            col: t.col,
            off: Math.min(t.off, c.length)
          }, n = n.map(r.changes);
        }
      },
      get(r, a, c) {
        let f = a1(l, r);
        if (!f) return n;
        let h = Dk(l.state, t, f);
        return h.length ? c ? X.create(h.concat(n.ranges)) : X.create(h) : n;
      }
    } : null;
  }
  function Bk(l) {
    let e = ((t) => t.altKey && t.button == 0);
    return P.mouseSelectionStyle.of((t, n) => e(n) ? Ok(t, n) : null);
  }
  const Rk = {
    Alt: [
      18,
      (l) => !!l.altKey
    ],
    Control: [
      17,
      (l) => !!l.ctrlKey
    ],
    Shift: [
      16,
      (l) => !!l.shiftKey
    ],
    Meta: [
      91,
      (l) => !!l.metaKey
    ]
  }, zk = {
    style: "cursor: crosshair"
  };
  function Nk(l = {}) {
    let [e, t] = Rk[l.key || "Alt"], n = it.fromClass(class {
      constructor(r) {
        this.view = r, this.isDown = false;
      }
      set(r) {
        this.isDown != r && (this.isDown = r, this.view.update([]));
      }
    }, {
      eventObservers: {
        keydown(r) {
          this.set(r.keyCode == e || t(r));
        },
        keyup(r) {
          (r.keyCode == e || !t(r)) && this.set(false);
        },
        mousemove(r) {
          this.set(t(r));
        }
      }
    });
    return [
      n,
      P.contentAttributes.of((r) => {
        var a;
        return !((a = r.plugin(n)) === null || a === void 0) && a.isDown ? zk : null;
      })
    ];
  }
  const bc = "-10000px";
  class B2 {
    constructor(e, t, n, r) {
      this.facet = t, this.createTooltipView = n, this.removeTooltipView = r, this.input = e.state.facet(t), this.tooltips = this.input.filter((c) => c);
      let a = null;
      this.tooltipViews = this.tooltips.map((c) => a = n(c, a));
    }
    update(e, t) {
      var n;
      let r = e.state.facet(this.facet), a = r.filter((h) => h);
      if (r === this.input) {
        for (let h of this.tooltipViews) h.update && h.update(e);
        return false;
      }
      let c = [], f = t ? [] : null;
      for (let h = 0; h < a.length; h++) {
        let g = a[h], p = -1;
        if (g) {
          for (let b = 0; b < this.tooltips.length; b++) {
            let v = this.tooltips[b];
            v && v.create == g.create && (p = b);
          }
          if (p < 0) c[h] = this.createTooltipView(g, h ? c[h - 1] : null), f && (f[h] = !!g.above);
          else {
            let b = c[h] = this.tooltipViews[p];
            f && (f[h] = t[p]), b.update && b.update(e);
          }
        }
      }
      for (let h of this.tooltipViews) c.indexOf(h) < 0 && (this.removeTooltipView(h), (n = h.destroy) === null || n === void 0 || n.call(h));
      return t && (f.forEach((h, g) => t[g] = h), t.length = f.length), this.input = r, this.tooltips = a, this.tooltipViews = c, true;
    }
  }
  function Lk(l) {
    let e = l.dom.ownerDocument.documentElement;
    return {
      top: 0,
      left: 0,
      bottom: e.clientHeight,
      right: e.clientWidth
    };
  }
  const od = te.define({
    combine: (l) => {
      var e, t, n;
      return {
        position: F.ios ? "absolute" : ((e = l.find((r) => r.position)) === null || e === void 0 ? void 0 : e.position) || "fixed",
        parent: ((t = l.find((r) => r.parent)) === null || t === void 0 ? void 0 : t.parent) || null,
        tooltipSpace: ((n = l.find((r) => r.tooltipSpace)) === null || n === void 0 ? void 0 : n.tooltipSpace) || Lk
      };
    }
  }), o1 = /* @__PURE__ */ new WeakMap(), Um = it.fromClass(class {
    constructor(l) {
      this.view = l, this.above = [], this.inView = true, this.madeAbsolute = false, this.lastTransaction = 0, this.measureTimeout = -1;
      let e = l.state.facet(od);
      this.position = e.position, this.parent = e.parent, this.classes = l.themeClasses, this.createContainer(), this.measureReq = {
        read: this.readMeasure.bind(this),
        write: this.writeMeasure.bind(this),
        key: this
      }, this.resizeObserver = typeof ResizeObserver == "function" ? new ResizeObserver(() => this.measureSoon()) : null, this.manager = new B2(l, Vm, (t, n) => this.createTooltip(t, n), (t) => {
        this.resizeObserver && this.resizeObserver.unobserve(t.dom), t.dom.remove();
      }), this.above = this.manager.tooltips.map((t) => !!t.above), this.intersectionObserver = typeof IntersectionObserver == "function" ? new IntersectionObserver((t) => {
        Date.now() > this.lastTransaction - 50 && t.length > 0 && t[t.length - 1].intersectionRatio < 1 && this.measureSoon();
      }, {
        threshold: [
          1
        ]
      }) : null, this.observeIntersection(), l.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure();
    }
    createContainer() {
      this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom;
    }
    observeIntersection() {
      if (this.intersectionObserver) {
        this.intersectionObserver.disconnect();
        for (let l of this.manager.tooltipViews) this.intersectionObserver.observe(l.dom);
      }
    }
    measureSoon() {
      this.measureTimeout < 0 && (this.measureTimeout = setTimeout(() => {
        this.measureTimeout = -1, this.maybeMeasure();
      }, 50));
    }
    update(l) {
      l.transactions.length && (this.lastTransaction = Date.now());
      let e = this.manager.update(l, this.above);
      e && this.observeIntersection();
      let t = e || l.geometryChanged, n = l.state.facet(od);
      if (n.position != this.position && !this.madeAbsolute) {
        this.position = n.position;
        for (let r of this.manager.tooltipViews) r.dom.style.position = this.position;
        t = true;
      }
      if (n.parent != this.parent) {
        this.parent && this.container.remove(), this.parent = n.parent, this.createContainer();
        for (let r of this.manager.tooltipViews) this.container.appendChild(r.dom);
        t = true;
      } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
      t && this.maybeMeasure();
    }
    createTooltip(l, e) {
      let t = l.create(this.view), n = e ? e.dom : null;
      if (t.dom.classList.add("cm-tooltip"), l.arrow && !t.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
        let r = document.createElement("div");
        r.className = "cm-tooltip-arrow", t.dom.appendChild(r);
      }
      return t.dom.style.position = this.position, t.dom.style.top = bc, t.dom.style.left = "0px", this.container.insertBefore(t.dom, n), t.mount && t.mount(this.view), this.resizeObserver && this.resizeObserver.observe(t.dom), t;
    }
    destroy() {
      var l, e, t;
      this.view.win.removeEventListener("resize", this.measureSoon);
      for (let n of this.manager.tooltipViews) n.dom.remove(), (l = n.destroy) === null || l === void 0 || l.call(n);
      this.parent && this.container.remove(), (e = this.resizeObserver) === null || e === void 0 || e.disconnect(), (t = this.intersectionObserver) === null || t === void 0 || t.disconnect(), clearTimeout(this.measureTimeout);
    }
    readMeasure() {
      let l = 1, e = 1, t = false;
      if (this.position == "fixed" && this.manager.tooltipViews.length) {
        let { dom: a } = this.manager.tooltipViews[0];
        if (F.safari) {
          let c = a.getBoundingClientRect();
          t = Math.abs(c.top + 1e4) > 1 || Math.abs(c.left) > 1;
        } else t = !!a.offsetParent && a.offsetParent != this.container.ownerDocument.body;
      }
      if (t || this.position == "absolute") if (this.parent) {
        let a = this.parent.getBoundingClientRect();
        a.width && a.height && (l = a.width / this.parent.offsetWidth, e = a.height / this.parent.offsetHeight);
      } else ({ scaleX: l, scaleY: e } = this.view.viewState);
      let n = this.view.scrollDOM.getBoundingClientRect(), r = zm(this.view);
      return {
        visible: {
          left: n.left + r.left,
          top: n.top + r.top,
          right: n.right - r.right,
          bottom: n.bottom - r.bottom
        },
        parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
        pos: this.manager.tooltips.map((a, c) => {
          let f = this.manager.tooltipViews[c];
          return f.getCoords ? f.getCoords(a.pos) : this.view.coordsAtPos(a.pos);
        }),
        size: this.manager.tooltipViews.map(({ dom: a }) => a.getBoundingClientRect()),
        space: this.view.state.facet(od).tooltipSpace(this.view),
        scaleX: l,
        scaleY: e,
        makeAbsolute: t
      };
    }
    writeMeasure(l) {
      var e;
      if (l.makeAbsolute) {
        this.madeAbsolute = true, this.position = "absolute";
        for (let f of this.manager.tooltipViews) f.dom.style.position = "absolute";
      }
      let { visible: t, space: n, scaleX: r, scaleY: a } = l, c = [];
      for (let f = 0; f < this.manager.tooltips.length; f++) {
        let h = this.manager.tooltips[f], g = this.manager.tooltipViews[f], { dom: p } = g, b = l.pos[f], v = l.size[f];
        if (!b || h.clip !== false && (b.bottom <= Math.max(t.top, n.top) || b.top >= Math.min(t.bottom, n.bottom) || b.right < Math.max(t.left, n.left) - 0.1 || b.left > Math.min(t.right, n.right) + 0.1)) {
          p.style.top = bc;
          continue;
        }
        let S = h.arrow ? g.dom.querySelector(".cm-tooltip-arrow") : null, x = S ? 7 : 0, _ = v.right - v.left, k = (e = o1.get(g)) !== null && e !== void 0 ? e : v.bottom - v.top, T = g.offset || Uk, j = this.view.textDirection == Je.LTR, L = v.width > n.right - n.left ? j ? n.left : n.right - v.width : j ? Math.max(n.left, Math.min(b.left - (S ? 14 : 0) + T.x, n.right - _)) : Math.min(Math.max(n.left, b.left - _ + (S ? 14 : 0) - T.x), n.right - _), Q = this.above[f];
        !h.strictSide && (Q ? b.top - k - x - T.y < n.top : b.bottom + k + x + T.y > n.bottom) && Q == n.bottom - b.bottom > b.top - n.top && (Q = this.above[f] = !Q);
        let N = (Q ? b.top - n.top : n.bottom - b.bottom) - x;
        if (N < k && g.resize !== false) {
          if (N < this.view.defaultLineHeight) {
            p.style.top = bc;
            continue;
          }
          o1.set(g, k), p.style.height = (k = N) / a + "px";
        } else p.style.height && (p.style.height = "");
        let G = Q ? b.top - k - x - T.y : b.bottom + x + T.y, V = L + _;
        if (g.overlap !== true) for (let le of c) le.left < V && le.right > L && le.top < G + k && le.bottom > G && (G = Q ? le.top - k - 2 - x : le.bottom + x + 2);
        if (this.position == "absolute" ? (p.style.top = (G - l.parent.top) / a + "px", c1(p, (L - l.parent.left) / r)) : (p.style.top = G / a + "px", c1(p, L / r)), S) {
          let le = b.left + (j ? T.x : -T.x) - (L + 14 - 7);
          S.style.left = le / r + "px";
        }
        g.overlap !== true && c.push({
          left: L,
          top: G,
          right: V,
          bottom: G + k
        }), p.classList.toggle("cm-tooltip-above", Q), p.classList.toggle("cm-tooltip-below", !Q), g.positioned && g.positioned(l.space);
      }
    }
    maybeMeasure() {
      if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView))) for (let l of this.manager.tooltipViews) l.dom.style.top = bc;
    }
  }, {
    eventObservers: {
      scroll() {
        this.maybeMeasure();
      }
    }
  });
  function c1(l, e) {
    let t = parseInt(l.style.left, 10);
    (isNaN(t) || Math.abs(e - t) > 1) && (l.style.left = e + "px");
  }
  const Hk = P.baseTheme({
    ".cm-tooltip": {
      zIndex: 500,
      boxSizing: "border-box"
    },
    "&light .cm-tooltip": {
      border: "1px solid #bbb",
      backgroundColor: "#f5f5f5"
    },
    "&light .cm-tooltip-section:not(:first-child)": {
      borderTop: "1px solid #bbb"
    },
    "&dark .cm-tooltip": {
      backgroundColor: "#333338",
      color: "white"
    },
    ".cm-tooltip-arrow": {
      height: "7px",
      width: "14px",
      position: "absolute",
      zIndex: -1,
      overflow: "hidden",
      "&:before, &:after": {
        content: "''",
        position: "absolute",
        width: 0,
        height: 0,
        borderLeft: "7px solid transparent",
        borderRight: "7px solid transparent"
      },
      ".cm-tooltip-above &": {
        bottom: "-7px",
        "&:before": {
          borderTop: "7px solid #bbb"
        },
        "&:after": {
          borderTop: "7px solid #f5f5f5",
          bottom: "1px"
        }
      },
      ".cm-tooltip-below &": {
        top: "-7px",
        "&:before": {
          borderBottom: "7px solid #bbb"
        },
        "&:after": {
          borderBottom: "7px solid #f5f5f5",
          top: "1px"
        }
      }
    },
    "&dark .cm-tooltip .cm-tooltip-arrow": {
      "&:before": {
        borderTopColor: "#333338",
        borderBottomColor: "#333338"
      },
      "&:after": {
        borderTopColor: "transparent",
        borderBottomColor: "transparent"
      }
    }
  }), Uk = {
    x: 0,
    y: 0
  }, Vm = te.define({
    enables: [
      Um,
      Hk
    ]
  }), Fc = te.define({
    combine: (l) => l.reduce((e, t) => e.concat(t), [])
  });
  class pu {
    static create(e) {
      return new pu(e);
    }
    constructor(e) {
      this.view = e, this.mounted = false, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new B2(e, Fc, (t, n) => this.createHostedView(t, n), (t) => t.dom.remove());
    }
    createHostedView(e, t) {
      let n = e.create(this.view);
      return n.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(n.dom, t ? t.dom.nextSibling : this.dom.firstChild), this.mounted && n.mount && n.mount(this.view), n;
    }
    mount(e) {
      for (let t of this.manager.tooltipViews) t.mount && t.mount(e);
      this.mounted = true;
    }
    positioned(e) {
      for (let t of this.manager.tooltipViews) t.positioned && t.positioned(e);
    }
    update(e) {
      this.manager.update(e);
    }
    destroy() {
      var e;
      for (let t of this.manager.tooltipViews) (e = t.destroy) === null || e === void 0 || e.call(t);
    }
    passProp(e) {
      let t;
      for (let n of this.manager.tooltipViews) {
        let r = n[e];
        if (r !== void 0) {
          if (t === void 0) t = r;
          else if (t !== r) return;
        }
      }
      return t;
    }
    get offset() {
      return this.passProp("offset");
    }
    get getCoords() {
      return this.passProp("getCoords");
    }
    get overlap() {
      return this.passProp("overlap");
    }
    get resize() {
      return this.passProp("resize");
    }
  }
  const Vk = Vm.compute([
    Fc
  ], (l) => {
    let e = l.facet(Fc);
    return e.length === 0 ? null : {
      pos: Math.min(...e.map((t) => t.pos)),
      end: Math.max(...e.map((t) => {
        var n;
        return (n = t.end) !== null && n !== void 0 ? n : t.pos;
      })),
      create: pu.create,
      above: e[0].above,
      arrow: e.some((t) => t.arrow)
    };
  });
  class qk {
    constructor(e, t, n, r, a) {
      this.view = e, this.source = t, this.field = n, this.setHover = r, this.hoverTime = a, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
        x: 0,
        y: 0,
        target: e.dom,
        time: 0
      }, this.checkHover = this.checkHover.bind(this), e.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), e.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this));
    }
    update() {
      this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout(() => this.startHover(), 20));
    }
    get active() {
      return this.view.state.field(this.field);
    }
    checkHover() {
      if (this.hoverTimeout = -1, this.active.length) return;
      let e = Date.now() - this.lastMove.time;
      e < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - e) : this.startHover();
    }
    startHover() {
      clearTimeout(this.restartTimeout);
      let { view: e, lastMove: t } = this, n = e.docView.nearest(t.target);
      if (!n) return;
      let r, a = 1;
      if (n instanceof Sn) r = n.posAtStart;
      else {
        if (r = e.posAtCoords(t), r == null) return;
        let f = e.coordsAtPos(r);
        if (!f || t.y < f.top || t.y > f.bottom || t.x < f.left - e.defaultCharacterWidth || t.x > f.right + e.defaultCharacterWidth) return;
        let h = e.bidiSpans(e.state.doc.lineAt(r)).find((p) => p.from <= r && p.to >= r), g = h && h.dir == Je.RTL ? -1 : 1;
        a = t.x < f.left ? -g : g;
      }
      let c = this.source(e, r, a);
      if (c == null ? void 0 : c.then) {
        let f = this.pending = {
          pos: r
        };
        c.then((h) => {
          this.pending == f && (this.pending = null, h && !(Array.isArray(h) && !h.length) && e.dispatch({
            effects: this.setHover.of(Array.isArray(h) ? h : [
              h
            ])
          }));
        }, (h) => Jt(e.state, h, "hover tooltip"));
      } else c && !(Array.isArray(c) && !c.length) && e.dispatch({
        effects: this.setHover.of(Array.isArray(c) ? c : [
          c
        ])
      });
    }
    get tooltip() {
      let e = this.view.plugin(Um), t = e ? e.manager.tooltips.findIndex((n) => n.create == pu.create) : -1;
      return t > -1 ? e.manager.tooltipViews[t] : null;
    }
    mousemove(e) {
      var t, n;
      this.lastMove = {
        x: e.clientX,
        y: e.clientY,
        target: e.target,
        time: Date.now()
      }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
      let { active: r, tooltip: a } = this;
      if (r.length && a && !jk(a.dom, e) || this.pending) {
        let { pos: c } = r[0] || this.pending, f = (n = (t = r[0]) === null || t === void 0 ? void 0 : t.end) !== null && n !== void 0 ? n : c;
        (c == f ? this.view.posAtCoords(this.lastMove) != c : !Yk(this.view, c, f, e.clientX, e.clientY)) && (this.view.dispatch({
          effects: this.setHover.of([])
        }), this.pending = null);
      }
    }
    mouseleave(e) {
      clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
      let { active: t } = this;
      if (t.length) {
        let { tooltip: n } = this;
        n && n.dom.contains(e.relatedTarget) ? this.watchTooltipLeave(n.dom) : this.view.dispatch({
          effects: this.setHover.of([])
        });
      }
    }
    watchTooltipLeave(e) {
      let t = (n) => {
        e.removeEventListener("mouseleave", t), this.active.length && !this.view.dom.contains(n.relatedTarget) && this.view.dispatch({
          effects: this.setHover.of([])
        });
      };
      e.addEventListener("mouseleave", t);
    }
    destroy() {
      clearTimeout(this.hoverTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove);
    }
  }
  const yc = 4;
  function jk(l, e) {
    let { left: t, right: n, top: r, bottom: a } = l.getBoundingClientRect(), c;
    if (c = l.querySelector(".cm-tooltip-arrow")) {
      let f = c.getBoundingClientRect();
      r = Math.min(f.top, r), a = Math.max(f.bottom, a);
    }
    return e.clientX >= t - yc && e.clientX <= n + yc && e.clientY >= r - yc && e.clientY <= a + yc;
  }
  function Yk(l, e, t, n, r, a) {
    let c = l.scrollDOM.getBoundingClientRect(), f = l.documentTop + l.documentPadding.top + l.contentHeight;
    if (c.left > n || c.right < n || c.top > r || Math.min(c.bottom, f) < r) return false;
    let h = l.posAtCoords({
      x: n,
      y: r
    }, false);
    return h >= e && h <= t;
  }
  function Gk(l, e = {}) {
    let t = we.define(), n = Mt.define({
      create() {
        return [];
      },
      update(r, a) {
        if (r.length && (e.hideOnChange && (a.docChanged || a.selection) ? r = [] : e.hideOn && (r = r.filter((c) => !e.hideOn(a, c))), a.docChanged)) {
          let c = [];
          for (let f of r) {
            let h = a.changes.mapPos(f.pos, -1, Ht.TrackDel);
            if (h != null) {
              let g = Object.assign(/* @__PURE__ */ Object.create(null), f);
              g.pos = h, g.end != null && (g.end = a.changes.mapPos(g.end)), c.push(g);
            }
          }
          r = c;
        }
        for (let c of a.effects) c.is(t) && (r = c.value), c.is(Kk) && (r = []);
        return r;
      },
      provide: (r) => Fc.from(r)
    });
    return {
      active: n,
      extension: [
        n,
        it.define((r) => new qk(r, l, n, t, e.hoverTime || 300)),
        Vk
      ]
    };
  }
  function R2(l, e) {
    let t = l.plugin(Um);
    if (!t) return null;
    let n = t.manager.tooltips.indexOf(e);
    return n < 0 ? null : t.manager.tooltipViews[n];
  }
  const Kk = we.define(), u1 = te.define({
    combine(l) {
      let e, t;
      for (let n of l) e = e || n.topContainer, t = t || n.bottomContainer;
      return {
        topContainer: e,
        bottomContainer: t
      };
    }
  });
  function Sa(l, e) {
    let t = l.plugin(z2), n = t ? t.specs.indexOf(e) : -1;
    return n > -1 ? t.panels[n] : null;
  }
  const z2 = it.fromClass(class {
    constructor(l) {
      this.input = l.state.facet(wa), this.specs = this.input.filter((t) => t), this.panels = this.specs.map((t) => t(l));
      let e = l.state.facet(u1);
      this.top = new vc(l, true, e.topContainer), this.bottom = new vc(l, false, e.bottomContainer), this.top.sync(this.panels.filter((t) => t.top)), this.bottom.sync(this.panels.filter((t) => !t.top));
      for (let t of this.panels) t.dom.classList.add("cm-panel"), t.mount && t.mount();
    }
    update(l) {
      let e = l.state.facet(u1);
      this.top.container != e.topContainer && (this.top.sync([]), this.top = new vc(l.view, true, e.topContainer)), this.bottom.container != e.bottomContainer && (this.bottom.sync([]), this.bottom = new vc(l.view, false, e.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
      let t = l.state.facet(wa);
      if (t != this.input) {
        let n = t.filter((h) => h), r = [], a = [], c = [], f = [];
        for (let h of n) {
          let g = this.specs.indexOf(h), p;
          g < 0 ? (p = h(l.view), f.push(p)) : (p = this.panels[g], p.update && p.update(l)), r.push(p), (p.top ? a : c).push(p);
        }
        this.specs = n, this.panels = r, this.top.sync(a), this.bottom.sync(c);
        for (let h of f) h.dom.classList.add("cm-panel"), h.mount && h.mount();
      } else for (let n of this.panels) n.update && n.update(l);
    }
    destroy() {
      this.top.sync([]), this.bottom.sync([]);
    }
  }, {
    provide: (l) => P.scrollMargins.of((e) => {
      let t = e.plugin(l);
      return t && {
        top: t.top.scrollMargin(),
        bottom: t.bottom.scrollMargin()
      };
    })
  });
  class vc {
    constructor(e, t, n) {
      this.view = e, this.top = t, this.container = n, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses();
    }
    sync(e) {
      for (let t of this.panels) t.destroy && e.indexOf(t) < 0 && t.destroy();
      this.panels = e, this.syncDOM();
    }
    syncDOM() {
      if (this.panels.length == 0) {
        this.dom && (this.dom.remove(), this.dom = void 0);
        return;
      }
      if (!this.dom) {
        this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
        let t = this.container || this.view.dom;
        t.insertBefore(this.dom, this.top ? t.firstChild : null);
      }
      let e = this.dom.firstChild;
      for (let t of this.panels) if (t.dom.parentNode == this.dom) {
        for (; e != t.dom; ) e = f1(e);
        e = e.nextSibling;
      } else this.dom.insertBefore(t.dom, e);
      for (; e; ) e = f1(e);
    }
    scrollMargin() {
      return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top);
    }
    syncClasses() {
      if (!(!this.container || this.classes == this.view.themeClasses)) {
        for (let e of this.classes.split(" ")) e && this.container.classList.remove(e);
        for (let e of (this.classes = this.view.themeClasses).split(" ")) e && this.container.classList.add(e);
      }
    }
  }
  function f1(l) {
    let e = l.nextSibling;
    return l.remove(), e;
  }
  const wa = te.define({
    enables: z2
  });
  class An extends Ul {
    compare(e) {
      return this == e || this.constructor == e.constructor && this.eq(e);
    }
    eq(e) {
      return false;
    }
    destroy(e) {
    }
  }
  An.prototype.elementClass = "";
  An.prototype.toDOM = void 0;
  An.prototype.mapMode = Ht.TrackBefore;
  An.prototype.startSide = An.prototype.endSide = -1;
  An.prototype.point = true;
  const Vc = te.define(), Xk = te.define(), Qk = {
    class: "",
    renderEmptyElements: false,
    elementStyle: "",
    markers: () => Be.empty,
    lineMarker: () => null,
    widgetMarker: () => null,
    lineMarkerChange: null,
    initialSpacer: null,
    updateSpacer: null,
    domEventHandlers: {},
    side: "before"
  }, fa = te.define();
  function Wk(l) {
    return [
      N2(),
      fa.of({
        ...Qk,
        ...l
      })
    ];
  }
  const h1 = te.define({
    combine: (l) => l.some((e) => e)
  });
  function N2(l) {
    return [
      Zk
    ];
  }
  const Zk = it.fromClass(class {
    constructor(l) {
      this.view = l, this.domAfter = null, this.prevViewport = l.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = l.state.facet(fa).map((e) => new m1(l, e)), this.fixed = !l.state.facet(h1);
      for (let e of this.gutters) e.config.side == "after" ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
      this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(false), l.scrollDOM.insertBefore(this.dom, l.contentDOM);
    }
    getDOMAfter() {
      return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter;
    }
    update(l) {
      if (this.updateGutters(l)) {
        let e = this.prevViewport, t = l.view.viewport, n = Math.min(e.to, t.to) - Math.max(e.from, t.from);
        this.syncGutters(n < (t.to - t.from) * 0.8);
      }
      if (l.geometryChanged) {
        let e = this.view.contentHeight / this.view.scaleY + "px";
        this.dom.style.minHeight = e, this.domAfter && (this.domAfter.style.minHeight = e);
      }
      this.view.state.facet(h1) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = l.view.viewport;
    }
    syncGutters(l) {
      let e = this.dom.nextSibling;
      l && (this.dom.remove(), this.domAfter && this.domAfter.remove());
      let t = Be.iter(this.view.state.facet(Vc), this.view.viewport.from), n = [], r = this.gutters.map((a) => new Jk(a, this.view.viewport, -this.view.documentPadding.top));
      for (let a of this.view.viewportLineBlocks) if (n.length && (n = []), Array.isArray(a.type)) {
        let c = true;
        for (let f of a.type) if (f.type == Ut.Text && c) {
          um(t, n, f.from);
          for (let h of r) h.line(this.view, f, n);
          c = false;
        } else if (f.widget) for (let h of r) h.widget(this.view, f);
      } else if (a.type == Ut.Text) {
        um(t, n, a.from);
        for (let c of r) c.line(this.view, a, n);
      } else if (a.widget) for (let c of r) c.widget(this.view, a);
      for (let a of r) a.finish();
      l && (this.view.scrollDOM.insertBefore(this.dom, e), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter));
    }
    updateGutters(l) {
      let e = l.startState.facet(fa), t = l.state.facet(fa), n = l.docChanged || l.heightChanged || l.viewportChanged || !Be.eq(l.startState.facet(Vc), l.state.facet(Vc), l.view.viewport.from, l.view.viewport.to);
      if (e == t) for (let r of this.gutters) r.update(l) && (n = true);
      else {
        n = true;
        let r = [];
        for (let a of t) {
          let c = e.indexOf(a);
          c < 0 ? r.push(new m1(this.view, a)) : (this.gutters[c].update(l), r.push(this.gutters[c]));
        }
        for (let a of this.gutters) a.dom.remove(), r.indexOf(a) < 0 && a.destroy();
        for (let a of r) a.config.side == "after" ? this.getDOMAfter().appendChild(a.dom) : this.dom.appendChild(a.dom);
        this.gutters = r;
      }
      return n;
    }
    destroy() {
      for (let l of this.gutters) l.destroy();
      this.dom.remove(), this.domAfter && this.domAfter.remove();
    }
  }, {
    provide: (l) => P.scrollMargins.of((e) => {
      let t = e.plugin(l);
      if (!t || t.gutters.length == 0 || !t.fixed) return null;
      let n = t.dom.offsetWidth * e.scaleX, r = t.domAfter ? t.domAfter.offsetWidth * e.scaleX : 0;
      return e.textDirection == Je.LTR ? {
        left: n,
        right: r
      } : {
        right: n,
        left: r
      };
    })
  });
  function d1(l) {
    return Array.isArray(l) ? l : [
      l
    ];
  }
  function um(l, e, t) {
    for (; l.value && l.from <= t; ) l.from == t && e.push(l.value), l.next();
  }
  class Jk {
    constructor(e, t, n) {
      this.gutter = e, this.height = n, this.i = 0, this.cursor = Be.iter(e.markers, t.from);
    }
    addElement(e, t, n) {
      let { gutter: r } = this, a = (t.top - this.height) / e.scaleY, c = t.height / e.scaleY;
      if (this.i == r.elements.length) {
        let f = new L2(e, c, a, n);
        r.elements.push(f), r.dom.appendChild(f.dom);
      } else r.elements[this.i].update(e, c, a, n);
      this.height = t.bottom, this.i++;
    }
    line(e, t, n) {
      let r = [];
      um(this.cursor, r, t.from), n.length && (r = r.concat(n));
      let a = this.gutter.config.lineMarker(e, t, r);
      a && r.unshift(a);
      let c = this.gutter;
      r.length == 0 && !c.config.renderEmptyElements || this.addElement(e, t, r);
    }
    widget(e, t) {
      let n = this.gutter.config.widgetMarker(e, t.widget, t), r = n ? [
        n
      ] : null;
      for (let a of e.state.facet(Xk)) {
        let c = a(e, t.widget, t);
        c && (r || (r = [])).push(c);
      }
      r && this.addElement(e, t, r);
    }
    finish() {
      let e = this.gutter;
      for (; e.elements.length > this.i; ) {
        let t = e.elements.pop();
        e.dom.removeChild(t.dom), t.destroy();
      }
    }
  }
  class m1 {
    constructor(e, t) {
      this.view = e, this.config = t, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
      for (let n in t.domEventHandlers) this.dom.addEventListener(n, (r) => {
        let a = r.target, c;
        if (a != this.dom && this.dom.contains(a)) {
          for (; a.parentNode != this.dom; ) a = a.parentNode;
          let h = a.getBoundingClientRect();
          c = (h.top + h.bottom) / 2;
        } else c = r.clientY;
        let f = e.lineBlockAtHeight(c - e.documentTop);
        t.domEventHandlers[n](e, f, r) && r.preventDefault();
      });
      this.markers = d1(t.markers(e)), t.initialSpacer && (this.spacer = new L2(e, 0, 0, [
        t.initialSpacer(e)
      ]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none");
    }
    update(e) {
      let t = this.markers;
      if (this.markers = d1(this.config.markers(e.view)), this.spacer && this.config.updateSpacer) {
        let r = this.config.updateSpacer(this.spacer.markers[0], e);
        r != this.spacer.markers[0] && this.spacer.update(e.view, 0, 0, [
          r
        ]);
      }
      let n = e.view.viewport;
      return !Be.eq(this.markers, t, n.from, n.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(e) : false);
    }
    destroy() {
      for (let e of this.elements) e.destroy();
    }
  }
  class L2 {
    constructor(e, t, n, r) {
      this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(e, t, n, r);
    }
    update(e, t, n, r) {
      this.height != t && (this.height = t, this.dom.style.height = t + "px"), this.above != n && (this.dom.style.marginTop = (this.above = n) ? n + "px" : ""), Fk(this.markers, r) || this.setMarkers(e, r);
    }
    setMarkers(e, t) {
      let n = "cm-gutterElement", r = this.dom.firstChild;
      for (let a = 0, c = 0; ; ) {
        let f = c, h = a < t.length ? t[a++] : null, g = false;
        if (h) {
          let p = h.elementClass;
          p && (n += " " + p);
          for (let b = c; b < this.markers.length; b++) if (this.markers[b].compare(h)) {
            f = b, g = true;
            break;
          }
        } else f = this.markers.length;
        for (; c < f; ) {
          let p = this.markers[c++];
          if (p.toDOM) {
            p.destroy(r);
            let b = r.nextSibling;
            r.remove(), r = b;
          }
        }
        if (!h) break;
        h.toDOM && (g ? r = r.nextSibling : this.dom.insertBefore(h.toDOM(e), r)), g && c++;
      }
      this.dom.className = n, this.markers = t;
    }
    destroy() {
      this.setMarkers(null, []);
    }
  }
  function Fk(l, e) {
    if (l.length != e.length) return false;
    for (let t = 0; t < l.length; t++) if (!l[t].compare(e[t])) return false;
    return true;
  }
  const Pk = te.define(), Ik = te.define(), Bs = te.define({
    combine(l) {
      return $i(l, {
        formatNumber: String,
        domEventHandlers: {}
      }, {
        domEventHandlers(e, t) {
          let n = Object.assign({}, e);
          for (let r in t) {
            let a = n[r], c = t[r];
            n[r] = a ? (f, h, g) => a(f, h, g) || c(f, h, g) : c;
          }
          return n;
        }
      });
    }
  });
  class cd extends An {
    constructor(e) {
      super(), this.number = e;
    }
    eq(e) {
      return this.number == e.number;
    }
    toDOM() {
      return document.createTextNode(this.number);
    }
  }
  function ud(l, e) {
    return l.state.facet(Bs).formatNumber(e, l.state);
  }
  const $k = fa.compute([
    Bs
  ], (l) => ({
    class: "cm-lineNumbers",
    renderEmptyElements: false,
    markers(e) {
      return e.state.facet(Pk);
    },
    lineMarker(e, t, n) {
      return n.some((r) => r.toDOM) ? null : new cd(ud(e, e.state.doc.lineAt(t.from).number));
    },
    widgetMarker: (e, t, n) => {
      for (let r of e.state.facet(Ik)) {
        let a = r(e, t, n);
        if (a) return a;
      }
      return null;
    },
    lineMarkerChange: (e) => e.startState.facet(Bs) != e.state.facet(Bs),
    initialSpacer(e) {
      return new cd(ud(e, g1(e.state.doc.lines)));
    },
    updateSpacer(e, t) {
      let n = ud(t.view, g1(t.view.state.doc.lines));
      return n == e.number ? e : new cd(n);
    },
    domEventHandlers: l.facet(Bs).domEventHandlers,
    side: "before"
  }));
  function e4(l = {}) {
    return [
      Bs.of(l),
      N2(),
      $k
    ];
  }
  function g1(l) {
    let e = 9;
    for (; e < l; ) e = e * 10 + 9;
    return e;
  }
  const t4 = new class extends An {
    constructor() {
      super(...arguments), this.elementClass = "cm-activeLineGutter";
    }
  }(), i4 = Vc.compute([
    "selection"
  ], (l) => {
    let e = [], t = -1;
    for (let n of l.selection.ranges) {
      let r = l.doc.lineAt(n.head).from;
      r > t && (t = r, e.push(t4.range(r)));
    }
    return Be.of(e);
  });
  function n4() {
    return i4;
  }
  const l4 = 1024;
  let s4 = 0;
  class fd {
    constructor(e, t) {
      this.from = e, this.to = t;
    }
  }
  class Ee {
    constructor(e = {}) {
      this.id = s4++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => {
        throw new Error("This node type doesn't define a deserialize function");
      }), this.combine = e.combine || null;
    }
    add(e) {
      if (this.perNode) throw new RangeError("Can't add per-node props to node types");
      return typeof e != "function" && (e = ki.match(e)), (t) => {
        let n = e(t);
        return n === void 0 ? null : [
          this,
          n
        ];
      };
    }
  }
  Ee.closedBy = new Ee({
    deserialize: (l) => l.split(" ")
  });
  Ee.openedBy = new Ee({
    deserialize: (l) => l.split(" ")
  });
  Ee.group = new Ee({
    deserialize: (l) => l.split(" ")
  });
  Ee.isolate = new Ee({
    deserialize: (l) => {
      if (l && l != "rtl" && l != "ltr" && l != "auto") throw new RangeError("Invalid value for isolate: " + l);
      return l || "auto";
    }
  });
  Ee.contextHash = new Ee({
    perNode: true
  });
  Ee.lookAhead = new Ee({
    perNode: true
  });
  Ee.mounted = new Ee({
    perNode: true
  });
  class Pc {
    constructor(e, t, n) {
      this.tree = e, this.overlay = t, this.parser = n;
    }
    static get(e) {
      return e && e.props && e.props[Ee.mounted.id];
    }
  }
  const r4 = /* @__PURE__ */ Object.create(null);
  class ki {
    constructor(e, t, n, r = 0) {
      this.name = e, this.props = t, this.id = n, this.flags = r;
    }
    static define(e) {
      let t = e.props && e.props.length ? /* @__PURE__ */ Object.create(null) : r4, n = (e.top ? 1 : 0) | (e.skipped ? 2 : 0) | (e.error ? 4 : 0) | (e.name == null ? 8 : 0), r = new ki(e.name || "", t, e.id, n);
      if (e.props) {
        for (let a of e.props) if (Array.isArray(a) || (a = a(r)), a) {
          if (a[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
          t[a[0].id] = a[1];
        }
      }
      return r;
    }
    prop(e) {
      return this.props[e.id];
    }
    get isTop() {
      return (this.flags & 1) > 0;
    }
    get isSkipped() {
      return (this.flags & 2) > 0;
    }
    get isError() {
      return (this.flags & 4) > 0;
    }
    get isAnonymous() {
      return (this.flags & 8) > 0;
    }
    is(e) {
      if (typeof e == "string") {
        if (this.name == e) return true;
        let t = this.prop(Ee.group);
        return t ? t.indexOf(e) > -1 : false;
      }
      return this.id == e;
    }
    static match(e) {
      let t = /* @__PURE__ */ Object.create(null);
      for (let n in e) for (let r of n.split(" ")) t[r] = e[n];
      return (n) => {
        for (let r = n.prop(Ee.group), a = -1; a < (r ? r.length : 0); a++) {
          let c = t[a < 0 ? n.name : r[a]];
          if (c) return c;
        }
      };
    }
  }
  ki.none = new ki("", /* @__PURE__ */ Object.create(null), 0, 8);
  const Sc = /* @__PURE__ */ new WeakMap(), p1 = /* @__PURE__ */ new WeakMap();
  var Ct;
  (function(l) {
    l[l.ExcludeBuffers = 1] = "ExcludeBuffers", l[l.IncludeAnonymous = 2] = "IncludeAnonymous", l[l.IgnoreMounts = 4] = "IgnoreMounts", l[l.IgnoreOverlays = 8] = "IgnoreOverlays";
  })(Ct || (Ct = {}));
  class Ot {
    constructor(e, t, n, r, a) {
      if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, a && a.length) {
        this.props = /* @__PURE__ */ Object.create(null);
        for (let [c, f] of a) this.props[typeof c == "number" ? c : c.id] = f;
      }
    }
    toString() {
      let e = Pc.get(this);
      if (e && !e.overlay) return e.tree.toString();
      let t = "";
      for (let n of this.children) {
        let r = n.toString();
        r && (t && (t += ","), t += r);
      }
      return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? "(" + t + ")" : "") : t;
    }
    cursor(e = 0) {
      return new hm(this.topNode, e);
    }
    cursorAt(e, t = 0, n = 0) {
      let r = Sc.get(this) || this.topNode, a = new hm(r);
      return a.moveTo(e, t), Sc.set(this, a._tree), a;
    }
    get topNode() {
      return new Ai(this, 0, 0, null);
    }
    resolve(e, t = 0) {
      let n = xa(Sc.get(this) || this.topNode, e, t, false);
      return Sc.set(this, n), n;
    }
    resolveInner(e, t = 0) {
      let n = xa(p1.get(this) || this.topNode, e, t, true);
      return p1.set(this, n), n;
    }
    resolveStack(e, t = 0) {
      return c4(this, e, t);
    }
    iterate(e) {
      let { enter: t, leave: n, from: r = 0, to: a = this.length } = e, c = e.mode || 0, f = (c & Ct.IncludeAnonymous) > 0;
      for (let h = this.cursor(c | Ct.IncludeAnonymous); ; ) {
        let g = false;
        if (h.from <= a && h.to >= r && (!f && h.type.isAnonymous || t(h) !== false)) {
          if (h.firstChild()) continue;
          g = true;
        }
        for (; g && n && (f || !h.type.isAnonymous) && n(h), !h.nextSibling(); ) {
          if (!h.parent()) return;
          g = true;
        }
      }
    }
    prop(e) {
      return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e);
    }
    get propValues() {
      let e = [];
      if (this.props) for (let t in this.props) e.push([
        +t,
        this.props[t]
      ]);
      return e;
    }
    balance(e = {}) {
      return this.children.length <= 8 ? this : Ym(ki.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new Ot(this.type, t, n, r, this.propValues), e.makeTree || ((t, n, r) => new Ot(ki.none, t, n, r)));
    }
    static build(e) {
      return u4(e);
    }
  }
  Ot.empty = new Ot(ki.none, [], [], 0);
  class qm {
    constructor(e, t) {
      this.buffer = e, this.index = t;
    }
    get id() {
      return this.buffer[this.index - 4];
    }
    get start() {
      return this.buffer[this.index - 3];
    }
    get end() {
      return this.buffer[this.index - 2];
    }
    get size() {
      return this.buffer[this.index - 1];
    }
    get pos() {
      return this.index;
    }
    next() {
      this.index -= 4;
    }
    fork() {
      return new qm(this.buffer, this.index);
    }
  }
  class ol {
    constructor(e, t, n) {
      this.buffer = e, this.length = t, this.set = n;
    }
    get type() {
      return ki.none;
    }
    toString() {
      let e = [];
      for (let t = 0; t < this.buffer.length; ) e.push(this.childString(t)), t = this.buffer[t + 3];
      return e.join(",");
    }
    childString(e) {
      let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], a = r.name;
      if (/\W/.test(a) && !r.isError && (a = JSON.stringify(a)), e += 4, n == e) return a;
      let c = [];
      for (; e < n; ) c.push(this.childString(e)), e = this.buffer[e + 3];
      return a + "(" + c.join(",") + ")";
    }
    findChild(e, t, n, r, a) {
      let { buffer: c } = this, f = -1;
      for (let h = e; h != t && !(H2(a, r, c[h + 1], c[h + 2]) && (f = h, n > 0)); h = c[h + 3]) ;
      return f;
    }
    slice(e, t, n) {
      let r = this.buffer, a = new Uint16Array(t - e), c = 0;
      for (let f = e, h = 0; f < t; ) {
        a[h++] = r[f++], a[h++] = r[f++] - n;
        let g = a[h++] = r[f++] - n;
        a[h++] = r[f++] - e, c = Math.max(c, g);
      }
      return new ol(a, c, this.set);
    }
  }
  function H2(l, e, t, n) {
    switch (l) {
      case -2:
        return t < e;
      case -1:
        return n >= e && t < e;
      case 0:
        return t < e && n > e;
      case 1:
        return t <= e && n > e;
      case 2:
        return n > e;
      case 4:
        return true;
    }
  }
  function xa(l, e, t, n) {
    for (var r; l.from == l.to || (t < 1 ? l.from >= e : l.from > e) || (t > -1 ? l.to <= e : l.to < e); ) {
      let c = !n && l instanceof Ai && l.index < 0 ? null : l.parent;
      if (!c) return l;
      l = c;
    }
    let a = n ? 0 : Ct.IgnoreOverlays;
    if (n) for (let c = l, f = c.parent; f; c = f, f = c.parent) c instanceof Ai && c.index < 0 && ((r = f.enter(e, t, a)) === null || r === void 0 ? void 0 : r.from) != c.from && (l = f);
    for (; ; ) {
      let c = l.enter(e, t, a);
      if (!c) return l;
      l = c;
    }
  }
  class U2 {
    cursor(e = 0) {
      return new hm(this, e);
    }
    getChild(e, t = null, n = null) {
      let r = b1(this, e, t, n);
      return r.length ? r[0] : null;
    }
    getChildren(e, t = null, n = null) {
      return b1(this, e, t, n);
    }
    resolve(e, t = 0) {
      return xa(this, e, t, false);
    }
    resolveInner(e, t = 0) {
      return xa(this, e, t, true);
    }
    matchContext(e) {
      return fm(this.parent, e);
    }
    enterUnfinishedNodesBefore(e) {
      let t = this.childBefore(e), n = this;
      for (; t; ) {
        let r = t.lastChild;
        if (!r || r.to != t.to) break;
        r.type.isError && r.from == r.to ? (n = t, t = r.prevSibling) : t = r;
      }
      return n;
    }
    get node() {
      return this;
    }
    get next() {
      return this.parent;
    }
  }
  class Ai extends U2 {
    constructor(e, t, n, r) {
      super(), this._tree = e, this.from = t, this.index = n, this._parent = r;
    }
    get type() {
      return this._tree.type;
    }
    get name() {
      return this._tree.type.name;
    }
    get to() {
      return this.from + this._tree.length;
    }
    nextChild(e, t, n, r, a = 0) {
      for (let c = this; ; ) {
        for (let { children: f, positions: h } = c._tree, g = t > 0 ? f.length : -1; e != g; e += t) {
          let p = f[e], b = h[e] + c.from;
          if (H2(r, n, b, b + p.length)) {
            if (p instanceof ol) {
              if (a & Ct.ExcludeBuffers) continue;
              let v = p.findChild(0, p.buffer.length, t, n - b, r);
              if (v > -1) return new il(new a4(c, p, e, b), null, v);
            } else if (a & Ct.IncludeAnonymous || !p.type.isAnonymous || jm(p)) {
              let v;
              if (!(a & Ct.IgnoreMounts) && (v = Pc.get(p)) && !v.overlay) return new Ai(v.tree, b, e, c);
              let S = new Ai(p, b, e, c);
              return a & Ct.IncludeAnonymous || !S.type.isAnonymous ? S : S.nextChild(t < 0 ? p.children.length - 1 : 0, t, n, r);
            }
          }
        }
        if (a & Ct.IncludeAnonymous || !c.type.isAnonymous || (c.index >= 0 ? e = c.index + t : e = t < 0 ? -1 : c._parent._tree.children.length, c = c._parent, !c)) return null;
      }
    }
    get firstChild() {
      return this.nextChild(0, 1, 0, 4);
    }
    get lastChild() {
      return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
    }
    childAfter(e) {
      return this.nextChild(0, 1, e, 2);
    }
    childBefore(e) {
      return this.nextChild(this._tree.children.length - 1, -1, e, -2);
    }
    prop(e) {
      return this._tree.prop(e);
    }
    enter(e, t, n = 0) {
      let r;
      if (!(n & Ct.IgnoreOverlays) && (r = Pc.get(this._tree)) && r.overlay) {
        let a = e - this.from;
        for (let { from: c, to: f } of r.overlay) if ((t > 0 ? c <= a : c < a) && (t < 0 ? f >= a : f > a)) return new Ai(r.tree, r.overlay[0].from + this.from, -1, this);
      }
      return this.nextChild(0, 1, e, t, n);
    }
    nextSignificantParent() {
      let e = this;
      for (; e.type.isAnonymous && e._parent; ) e = e._parent;
      return e;
    }
    get parent() {
      return this._parent ? this._parent.nextSignificantParent() : null;
    }
    get nextSibling() {
      return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null;
    }
    get prevSibling() {
      return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null;
    }
    get tree() {
      return this._tree;
    }
    toTree() {
      return this._tree;
    }
    toString() {
      return this._tree.toString();
    }
  }
  function b1(l, e, t, n) {
    let r = l.cursor(), a = [];
    if (!r.firstChild()) return a;
    if (t != null) {
      for (let c = false; !c; ) if (c = r.type.is(t), !r.nextSibling()) return a;
    }
    for (; ; ) {
      if (n != null && r.type.is(n)) return a;
      if (r.type.is(e) && a.push(r.node), !r.nextSibling()) return n == null ? a : [];
    }
  }
  function fm(l, e, t = e.length - 1) {
    for (let n = l; t >= 0; n = n.parent) {
      if (!n) return false;
      if (!n.type.isAnonymous) {
        if (e[t] && e[t] != n.name) return false;
        t--;
      }
    }
    return true;
  }
  class a4 {
    constructor(e, t, n, r) {
      this.parent = e, this.buffer = t, this.index = n, this.start = r;
    }
  }
  class il extends U2 {
    get name() {
      return this.type.name;
    }
    get from() {
      return this.context.start + this.context.buffer.buffer[this.index + 1];
    }
    get to() {
      return this.context.start + this.context.buffer.buffer[this.index + 2];
    }
    constructor(e, t, n) {
      super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]];
    }
    child(e, t, n) {
      let { buffer: r } = this.context, a = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.context.start, n);
      return a < 0 ? null : new il(this.context, this, a);
    }
    get firstChild() {
      return this.child(1, 0, 4);
    }
    get lastChild() {
      return this.child(-1, 0, 4);
    }
    childAfter(e) {
      return this.child(1, e, 2);
    }
    childBefore(e) {
      return this.child(-1, e, -2);
    }
    prop(e) {
      return this.type.prop(e);
    }
    enter(e, t, n = 0) {
      if (n & Ct.ExcludeBuffers) return null;
      let { buffer: r } = this.context, a = r.findChild(this.index + 4, r.buffer[this.index + 3], t > 0 ? 1 : -1, e - this.context.start, t);
      return a < 0 ? null : new il(this.context, this, a);
    }
    get parent() {
      return this._parent || this.context.parent.nextSignificantParent();
    }
    externalSibling(e) {
      return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4);
    }
    get nextSibling() {
      let { buffer: e } = this.context, t = e.buffer[this.index + 3];
      return t < (this._parent ? e.buffer[this._parent.index + 3] : e.buffer.length) ? new il(this.context, this._parent, t) : this.externalSibling(1);
    }
    get prevSibling() {
      let { buffer: e } = this.context, t = this._parent ? this._parent.index + 4 : 0;
      return this.index == t ? this.externalSibling(-1) : new il(this.context, this._parent, e.findChild(t, this.index, -1, 0, 4));
    }
    get tree() {
      return null;
    }
    toTree() {
      let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, a = n.buffer[this.index + 3];
      if (a > r) {
        let c = n.buffer[this.index + 1];
        e.push(n.slice(r, a, c)), t.push(0);
      }
      return new Ot(this.type, e, t, this.to - this.from);
    }
    toString() {
      return this.context.buffer.childString(this.index);
    }
  }
  function V2(l) {
    if (!l.length) return null;
    let e = 0, t = l[0];
    for (let a = 1; a < l.length; a++) {
      let c = l[a];
      (c.from > t.from || c.to < t.to) && (t = c, e = a);
    }
    let n = t instanceof Ai && t.index < 0 ? null : t.parent, r = l.slice();
    return n ? r[e] = n : r.splice(e, 1), new o4(r, t);
  }
  class o4 {
    constructor(e, t) {
      this.heads = e, this.node = t;
    }
    get next() {
      return V2(this.heads);
    }
  }
  function c4(l, e, t) {
    let n = l.resolveInner(e, t), r = null;
    for (let a = n instanceof Ai ? n : n.context.parent; a; a = a.parent) if (a.index < 0) {
      let c = a.parent;
      (r || (r = [
        n
      ])).push(c.resolve(e, t)), a = c;
    } else {
      let c = Pc.get(a.tree);
      if (c && c.overlay && c.overlay[0].from <= e && c.overlay[c.overlay.length - 1].to >= e) {
        let f = new Ai(c.tree, c.overlay[0].from + a.from, -1, a);
        (r || (r = [
          n
        ])).push(xa(f, e, t, false));
      }
    }
    return r ? V2(r) : n;
  }
  class hm {
    get name() {
      return this.type.name;
    }
    constructor(e, t = 0) {
      if (this.mode = t, this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, e instanceof Ai) this.yieldNode(e);
      else {
        this._tree = e.context.parent, this.buffer = e.context;
        for (let n = e._parent; n; n = n._parent) this.stack.unshift(n.index);
        this.bufferNode = e, this.yieldBuf(e.index);
      }
    }
    yieldNode(e) {
      return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, true) : false;
    }
    yieldBuf(e, t) {
      this.index = e;
      let { start: n, buffer: r } = this.buffer;
      return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], true;
    }
    yield(e) {
      return e ? e instanceof Ai ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : false;
    }
    toString() {
      return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
    }
    enterChild(e, t, n) {
      if (!this.buffer) return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode));
      let { buffer: r } = this.buffer, a = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n);
      return a < 0 ? false : (this.stack.push(this.index), this.yieldBuf(a));
    }
    firstChild() {
      return this.enterChild(1, 0, 4);
    }
    lastChild() {
      return this.enterChild(-1, 0, 4);
    }
    childAfter(e) {
      return this.enterChild(1, e, 2);
    }
    childBefore(e) {
      return this.enterChild(-1, e, -2);
    }
    enter(e, t, n = this.mode) {
      return this.buffer ? n & Ct.ExcludeBuffers ? false : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n));
    }
    parent() {
      if (!this.buffer) return this.yieldNode(this.mode & Ct.IncludeAnonymous ? this._tree._parent : this._tree.parent);
      if (this.stack.length) return this.yieldBuf(this.stack.pop());
      let e = this.mode & Ct.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
      return this.buffer = null, this.yieldNode(e);
    }
    sibling(e) {
      if (!this.buffer) return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : false;
      let { buffer: t } = this.buffer, n = this.stack.length - 1;
      if (e < 0) {
        let r = n < 0 ? 0 : this.stack[n] + 4;
        if (this.index != r) return this.yieldBuf(t.findChild(r, this.index, -1, 0, 4));
      } else {
        let r = t.buffer[this.index + 3];
        if (r < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3])) return this.yieldBuf(r);
      }
      return n < 0 ? this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode)) : false;
    }
    nextSibling() {
      return this.sibling(1);
    }
    prevSibling() {
      return this.sibling(-1);
    }
    atLastNode(e) {
      let t, n, { buffer: r } = this;
      if (r) {
        if (e > 0) {
          if (this.index < r.buffer.buffer.length) return false;
        } else for (let a = 0; a < this.index; a++) if (r.buffer.buffer[a + 3] < this.index) return false;
        ({ index: t, parent: n } = r);
      } else ({ index: t, _parent: n } = this._tree);
      for (; n; { index: t, _parent: n } = n) if (t > -1) for (let a = t + e, c = e < 0 ? -1 : n._tree.children.length; a != c; a += e) {
        let f = n._tree.children[a];
        if (this.mode & Ct.IncludeAnonymous || f instanceof ol || !f.type.isAnonymous || jm(f)) return false;
      }
      return true;
    }
    move(e, t) {
      if (t && this.enterChild(e, 0, 4)) return true;
      for (; ; ) {
        if (this.sibling(e)) return true;
        if (this.atLastNode(e) || !this.parent()) return false;
      }
    }
    next(e = true) {
      return this.move(1, e);
    }
    prev(e = true) {
      return this.move(-1, e);
    }
    moveTo(e, t = 0) {
      for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent(); ) ;
      for (; this.enterChild(1, e, t); ) ;
      return this;
    }
    get node() {
      if (!this.buffer) return this._tree;
      let e = this.bufferNode, t = null, n = 0;
      if (e && e.context == this.buffer) e: for (let r = this.index, a = this.stack.length; a >= 0; ) {
        for (let c = e; c; c = c._parent) if (c.index == r) {
          if (r == this.index) return c;
          t = c, n = a + 1;
          break e;
        }
        r = this.stack[--a];
      }
      for (let r = n; r < this.stack.length; r++) t = new il(this.buffer, t, this.stack[r]);
      return this.bufferNode = new il(this.buffer, t, this.index);
    }
    get tree() {
      return this.buffer ? null : this._tree._tree;
    }
    iterate(e, t) {
      for (let n = 0; ; ) {
        let r = false;
        if (this.type.isAnonymous || e(this) !== false) {
          if (this.firstChild()) {
            n++;
            continue;
          }
          this.type.isAnonymous || (r = true);
        }
        for (; ; ) {
          if (r && t && t(this), r = this.type.isAnonymous, !n) return;
          if (this.nextSibling()) break;
          this.parent(), n--, r = true;
        }
      }
    }
    matchContext(e) {
      if (!this.buffer) return fm(this.node.parent, e);
      let { buffer: t } = this.buffer, { types: n } = t.set;
      for (let r = e.length - 1, a = this.stack.length - 1; r >= 0; a--) {
        if (a < 0) return fm(this._tree, e, r);
        let c = n[t.buffer[this.stack[a]]];
        if (!c.isAnonymous) {
          if (e[r] && e[r] != c.name) return false;
          r--;
        }
      }
      return true;
    }
  }
  function jm(l) {
    return l.children.some((e) => e instanceof ol || !e.type.isAnonymous || jm(e));
  }
  function u4(l) {
    var e;
    let { buffer: t, nodeSet: n, maxBufferLength: r = l4, reused: a = [], minRepeatType: c = n.types.length } = l, f = Array.isArray(t) ? new qm(t, t.length) : t, h = n.types, g = 0, p = 0;
    function b(N, G, V, le, ee, be) {
      let { id: ae, start: I, end: fe, size: he } = f, ye = p, R = g;
      if (he < 0) if (f.next(), he == -1) {
        let C = a[ae];
        V.push(C), le.push(I - N);
        return;
      } else if (he == -3) {
        g = ae;
        return;
      } else if (he == -4) {
        p = ae;
        return;
      } else throw new RangeError(`Unrecognized record size: ${he}`);
      let W = h[ae], ie, re, me = I - N;
      if (fe - I <= r && (re = k(f.pos - G, ee))) {
        let C = new Uint16Array(re.size - re.skip), H = f.pos - re.size, Z = C.length;
        for (; f.pos > H; ) Z = T(re.start, C, Z);
        ie = new ol(C, fe - re.start, n), me = re.start - N;
      } else {
        let C = f.pos - he;
        f.next();
        let H = [], Z = [], $ = ae >= c ? ae : -1, de = 0, ve = fe;
        for (; f.pos > C; ) $ >= 0 && f.id == $ && f.size >= 0 ? (f.end <= ve - r && (x(H, Z, I, de, f.end, ve, $, ye, R), de = H.length, ve = f.end), f.next()) : be > 2500 ? v(I, C, H, Z) : b(I, C, H, Z, $, be + 1);
        if ($ >= 0 && de > 0 && de < H.length && x(H, Z, I, de, I, ve, $, ye, R), H.reverse(), Z.reverse(), $ > -1 && de > 0) {
          let Oe = S(W, R);
          ie = Ym(W, H, Z, 0, H.length, 0, fe - I, Oe, Oe);
        } else ie = _(W, H, Z, fe - I, ye - fe, R);
      }
      V.push(ie), le.push(me);
    }
    function v(N, G, V, le) {
      let ee = [], be = 0, ae = -1;
      for (; f.pos > G; ) {
        let { id: I, start: fe, end: he, size: ye } = f;
        if (ye > 4) f.next();
        else {
          if (ae > -1 && fe < ae) break;
          ae < 0 && (ae = he - r), ee.push(I, fe, he), be++, f.next();
        }
      }
      if (be) {
        let I = new Uint16Array(be * 4), fe = ee[ee.length - 2];
        for (let he = ee.length - 3, ye = 0; he >= 0; he -= 3) I[ye++] = ee[he], I[ye++] = ee[he + 1] - fe, I[ye++] = ee[he + 2] - fe, I[ye++] = ye;
        V.push(new ol(I, ee[2] - fe, n)), le.push(fe - N);
      }
    }
    function S(N, G) {
      return (V, le, ee) => {
        let be = 0, ae = V.length - 1, I, fe;
        if (ae >= 0 && (I = V[ae]) instanceof Ot) {
          if (!ae && I.type == N && I.length == ee) return I;
          (fe = I.prop(Ee.lookAhead)) && (be = le[ae] + I.length + fe);
        }
        return _(N, V, le, ee, be, G);
      };
    }
    function x(N, G, V, le, ee, be, ae, I, fe) {
      let he = [], ye = [];
      for (; N.length > le; ) he.push(N.pop()), ye.push(G.pop() + V - ee);
      N.push(_(n.types[ae], he, ye, be - ee, I - be, fe)), G.push(ee - V);
    }
    function _(N, G, V, le, ee, be, ae) {
      if (be) {
        let I = [
          Ee.contextHash,
          be
        ];
        ae = ae ? [
          I
        ].concat(ae) : [
          I
        ];
      }
      if (ee > 25) {
        let I = [
          Ee.lookAhead,
          ee
        ];
        ae = ae ? [
          I
        ].concat(ae) : [
          I
        ];
      }
      return new Ot(N, G, V, le, ae);
    }
    function k(N, G) {
      let V = f.fork(), le = 0, ee = 0, be = 0, ae = V.end - r, I = {
        size: 0,
        start: 0,
        skip: 0
      };
      e: for (let fe = V.pos - N; V.pos > fe; ) {
        let he = V.size;
        if (V.id == G && he >= 0) {
          I.size = le, I.start = ee, I.skip = be, be += 4, le += 4, V.next();
          continue;
        }
        let ye = V.pos - he;
        if (he < 0 || ye < fe || V.start < ae) break;
        let R = V.id >= c ? 4 : 0, W = V.start;
        for (V.next(); V.pos > ye; ) {
          if (V.size < 0) if (V.size == -3 || V.size == -4) R += 4;
          else break e;
          else V.id >= c && (R += 4);
          V.next();
        }
        ee = W, le += he, be += R;
      }
      return (G < 0 || le == N) && (I.size = le, I.start = ee, I.skip = be), I.size > 4 ? I : void 0;
    }
    function T(N, G, V) {
      let { id: le, start: ee, end: be, size: ae } = f;
      if (f.next(), ae >= 0 && le < c) {
        let I = V;
        if (ae > 4) {
          let fe = f.pos - (ae - 4);
          for (; f.pos > fe; ) V = T(N, G, V);
        }
        G[--V] = I, G[--V] = be - N, G[--V] = ee - N, G[--V] = le;
      } else ae == -3 ? g = le : ae == -4 && (p = le);
      return V;
    }
    let j = [], L = [];
    for (; f.pos > 0; ) b(l.start || 0, l.bufferStart || 0, j, L, -1, 0);
    let Q = (e = l.length) !== null && e !== void 0 ? e : j.length ? L[0] + j[0].length : 0;
    return new Ot(h[l.topID], j.reverse(), L.reverse(), Q);
  }
  const y1 = /* @__PURE__ */ new WeakMap();
  function qc(l, e) {
    if (!l.isAnonymous || e instanceof ol || e.type != l) return 1;
    let t = y1.get(e);
    if (t == null) {
      t = 1;
      for (let n of e.children) {
        if (n.type != l || !(n instanceof Ot)) {
          t = 1;
          break;
        }
        t += qc(l, n);
      }
      y1.set(e, t);
    }
    return t;
  }
  function Ym(l, e, t, n, r, a, c, f, h) {
    let g = 0;
    for (let x = n; x < r; x++) g += qc(l, e[x]);
    let p = Math.ceil(g * 1.5 / 8), b = [], v = [];
    function S(x, _, k, T, j) {
      for (let L = k; L < T; ) {
        let Q = L, N = _[L], G = qc(l, x[L]);
        for (L++; L < T; L++) {
          let V = qc(l, x[L]);
          if (G + V >= p) break;
          G += V;
        }
        if (L == Q + 1) {
          if (G > p) {
            let V = x[Q];
            S(V.children, V.positions, 0, V.children.length, _[Q] + j);
            continue;
          }
          b.push(x[Q]);
        } else {
          let V = _[L - 1] + x[L - 1].length - N;
          b.push(Ym(l, x, _, Q, L, N, V, null, h));
        }
        v.push(N + j - a);
      }
    }
    return S(e, t, n, r, 0), (f || h)(b, v, c);
  }
  class Ll {
    constructor(e, t, n, r, a = false, c = false) {
      this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = (a ? 1 : 0) | (c ? 2 : 0);
    }
    get openStart() {
      return (this.open & 1) > 0;
    }
    get openEnd() {
      return (this.open & 2) > 0;
    }
    static addTree(e, t = [], n = false) {
      let r = [
        new Ll(0, e.length, e, 0, false, n)
      ];
      for (let a of t) a.to > e.length && r.push(a);
      return r;
    }
    static applyChanges(e, t, n = 128) {
      if (!t.length) return e;
      let r = [], a = 1, c = e.length ? e[0] : null;
      for (let f = 0, h = 0, g = 0; ; f++) {
        let p = f < t.length ? t[f] : null, b = p ? p.fromA : 1e9;
        if (b - h >= n) for (; c && c.from < b; ) {
          let v = c;
          if (h >= v.from || b <= v.to || g) {
            let S = Math.max(v.from, h) - g, x = Math.min(v.to, b) - g;
            v = S >= x ? null : new Ll(S, x, v.tree, v.offset + g, f > 0, !!p);
          }
          if (v && r.push(v), c.to > b) break;
          c = a < e.length ? e[a++] : null;
        }
        if (!p) break;
        h = p.toA, g = p.toA - p.toB;
      }
      return r;
    }
  }
  class f4 {
    startParse(e, t, n) {
      return typeof e == "string" && (e = new h4(e)), n = n ? n.length ? n.map((r) => new fd(r.from, r.to)) : [
        new fd(0, 0)
      ] : [
        new fd(0, e.length)
      ], this.createParse(e, t || [], n);
    }
    parse(e, t, n) {
      let r = this.startParse(e, t, n);
      for (; ; ) {
        let a = r.advance();
        if (a) return a;
      }
    }
  }
  class h4 {
    constructor(e) {
      this.string = e;
    }
    get length() {
      return this.string.length;
    }
    chunk(e) {
      return this.string.slice(e);
    }
    get lineChunks() {
      return false;
    }
    read(e, t) {
      return this.string.slice(e, t);
    }
  }
  new Ee({
    perNode: true
  });
  let d4 = 0;
  class Si {
    constructor(e, t, n, r) {
      this.name = e, this.set = t, this.base = n, this.modified = r, this.id = d4++;
    }
    toString() {
      let { name: e } = this;
      for (let t of this.modified) t.name && (e = `${t.name}(${e})`);
      return e;
    }
    static define(e, t) {
      let n = typeof e == "string" ? e : "?";
      if (e instanceof Si && (t = e), t == null ? void 0 : t.base) throw new Error("Can not derive from a modified tag");
      let r = new Si(n, [], null, []);
      if (r.set.push(r), t) for (let a of t.set) r.set.push(a);
      return r;
    }
    static defineModifier(e) {
      let t = new Ic(e);
      return (n) => n.modified.indexOf(t) > -1 ? n : Ic.get(n.base || n, n.modified.concat(t).sort((r, a) => r.id - a.id));
    }
  }
  let m4 = 0;
  class Ic {
    constructor(e) {
      this.name = e, this.instances = [], this.id = m4++;
    }
    static get(e, t) {
      if (!t.length) return e;
      let n = t[0].instances.find((f) => f.base == e && g4(t, f.modified));
      if (n) return n;
      let r = [], a = new Si(e.name, r, e, t);
      for (let f of t) f.instances.push(a);
      let c = p4(t);
      for (let f of e.set) if (!f.modified.length) for (let h of c) r.push(Ic.get(f, h));
      return a;
    }
  }
  function g4(l, e) {
    return l.length == e.length && l.every((t, n) => t == e[n]);
  }
  function p4(l) {
    let e = [
      []
    ];
    for (let t = 0; t < l.length; t++) for (let n = 0, r = e.length; n < r; n++) e.push(e[n].concat(l[t]));
    return e.sort((t, n) => n.length - t.length);
  }
  function b4(l) {
    let e = /* @__PURE__ */ Object.create(null);
    for (let t in l) {
      let n = l[t];
      Array.isArray(n) || (n = [
        n
      ]);
      for (let r of t.split(" ")) if (r) {
        let a = [], c = 2, f = r;
        for (let b = 0; ; ) {
          if (f == "..." && b > 0 && b + 3 == r.length) {
            c = 1;
            break;
          }
          let v = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(f);
          if (!v) throw new RangeError("Invalid path: " + r);
          if (a.push(v[0] == "*" ? "" : v[0][0] == '"' ? JSON.parse(v[0]) : v[0]), b += v[0].length, b == r.length) break;
          let S = r[b++];
          if (b == r.length && S == "!") {
            c = 0;
            break;
          }
          if (S != "/") throw new RangeError("Invalid path: " + r);
          f = r.slice(b);
        }
        let h = a.length - 1, g = a[h];
        if (!g) throw new RangeError("Invalid path: " + r);
        let p = new _a(n, c, h > 0 ? a.slice(0, h) : null);
        e[g] = p.sort(e[g]);
      }
    }
    return q2.add(e);
  }
  const q2 = new Ee({
    combine(l, e) {
      let t, n, r;
      for (; l || e; ) {
        if (!l || e && l.depth >= e.depth ? (r = e, e = e.next) : (r = l, l = l.next), t && t.mode == r.mode && !r.context && !t.context) continue;
        let a = new _a(r.tags, r.mode, r.context);
        t ? t.next = a : n = a, t = a;
      }
      return n;
    }
  });
  class _a {
    constructor(e, t, n, r) {
      this.tags = e, this.mode = t, this.context = n, this.next = r;
    }
    get opaque() {
      return this.mode == 0;
    }
    get inherit() {
      return this.mode == 1;
    }
    sort(e) {
      return !e || e.depth < this.depth ? (this.next = e, this) : (e.next = this.sort(e.next), e);
    }
    get depth() {
      return this.context ? this.context.length : 0;
    }
  }
  _a.empty = new _a([], 2, null);
  function j2(l, e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let a of l) if (!Array.isArray(a.tag)) t[a.tag.id] = a.class;
    else for (let c of a.tag) t[c.id] = a.class;
    let { scope: n, all: r = null } = e || {};
    return {
      style: (a) => {
        let c = r;
        for (let f of a) for (let h of f.set) {
          let g = t[h.id];
          if (g) {
            c = c ? c + " " + g : g;
            break;
          }
        }
        return c;
      },
      scope: n
    };
  }
  function y4(l, e) {
    let t = null;
    for (let n of l) {
      let r = n.style(e);
      r && (t = t ? t + " " + r : r);
    }
    return t;
  }
  function v4(l, e, t, n = 0, r = l.length) {
    let a = new S4(n, Array.isArray(e) ? e : [
      e
    ], t);
    a.highlightRange(l.cursor(), n, r, "", a.highlighters), a.flush(r);
  }
  class S4 {
    constructor(e, t, n) {
      this.at = e, this.highlighters = t, this.span = n, this.class = "";
    }
    startSpan(e, t) {
      t != this.class && (this.flush(e), e > this.at && (this.at = e), this.class = t);
    }
    flush(e) {
      e > this.at && this.class && this.span(this.at, e, this.class);
    }
    highlightRange(e, t, n, r, a) {
      let { type: c, from: f, to: h } = e;
      if (f >= n || h <= t) return;
      c.isTop && (a = this.highlighters.filter((S) => !S.scope || S.scope(c)));
      let g = r, p = w4(e) || _a.empty, b = y4(a, p.tags);
      if (b && (g && (g += " "), g += b, p.mode == 1 && (r += (r ? " " : "") + b)), this.startSpan(Math.max(t, f), g), p.opaque) return;
      let v = e.tree && e.tree.prop(Ee.mounted);
      if (v && v.overlay) {
        let S = e.node.enter(v.overlay[0].from + f, 1), x = this.highlighters.filter((k) => !k.scope || k.scope(v.tree.type)), _ = e.firstChild();
        for (let k = 0, T = f; ; k++) {
          let j = k < v.overlay.length ? v.overlay[k] : null, L = j ? j.from + f : h, Q = Math.max(t, T), N = Math.min(n, L);
          if (Q < N && _) for (; e.from < N && (this.highlightRange(e, Q, N, r, a), this.startSpan(Math.min(N, e.to), g), !(e.to >= L || !e.nextSibling())); ) ;
          if (!j || L > n) break;
          T = j.to + f, T > t && (this.highlightRange(S.cursor(), Math.max(t, j.from + f), Math.min(n, T), "", x), this.startSpan(Math.min(n, T), g));
        }
        _ && e.parent();
      } else if (e.firstChild()) {
        v && (r = "");
        do
          if (!(e.to <= t)) {
            if (e.from >= n) break;
            this.highlightRange(e, t, n, r, a), this.startSpan(Math.min(n, e.to), g);
          }
        while (e.nextSibling());
        e.parent();
      }
    }
  }
  function w4(l) {
    let e = l.type.prop(q2);
    for (; e && e.context && !l.matchContext(e.context); ) e = e.next;
    return e || null;
  }
  const J = Si.define, wc = J(), Pn = J(), v1 = J(Pn), S1 = J(Pn), In = J(), xc = J(In), hd = J(In), Yi = J(), El = J(Yi), qi = J(), ji = J(), dm = J(), Pr = J(dm), _c = J(), q = {
    comment: wc,
    lineComment: J(wc),
    blockComment: J(wc),
    docComment: J(wc),
    name: Pn,
    variableName: J(Pn),
    typeName: v1,
    tagName: J(v1),
    propertyName: S1,
    attributeName: J(S1),
    className: J(Pn),
    labelName: J(Pn),
    namespace: J(Pn),
    macroName: J(Pn),
    literal: In,
    string: xc,
    docString: J(xc),
    character: J(xc),
    attributeValue: J(xc),
    number: hd,
    integer: J(hd),
    float: J(hd),
    bool: J(In),
    regexp: J(In),
    escape: J(In),
    color: J(In),
    url: J(In),
    keyword: qi,
    self: J(qi),
    null: J(qi),
    atom: J(qi),
    unit: J(qi),
    modifier: J(qi),
    operatorKeyword: J(qi),
    controlKeyword: J(qi),
    definitionKeyword: J(qi),
    moduleKeyword: J(qi),
    operator: ji,
    derefOperator: J(ji),
    arithmeticOperator: J(ji),
    logicOperator: J(ji),
    bitwiseOperator: J(ji),
    compareOperator: J(ji),
    updateOperator: J(ji),
    definitionOperator: J(ji),
    typeOperator: J(ji),
    controlOperator: J(ji),
    punctuation: dm,
    separator: J(dm),
    bracket: Pr,
    angleBracket: J(Pr),
    squareBracket: J(Pr),
    paren: J(Pr),
    brace: J(Pr),
    content: Yi,
    heading: El,
    heading1: J(El),
    heading2: J(El),
    heading3: J(El),
    heading4: J(El),
    heading5: J(El),
    heading6: J(El),
    contentSeparator: J(Yi),
    list: J(Yi),
    quote: J(Yi),
    emphasis: J(Yi),
    strong: J(Yi),
    link: J(Yi),
    monospace: J(Yi),
    strikethrough: J(Yi),
    inserted: J(),
    deleted: J(),
    changed: J(),
    invalid: J(),
    meta: _c,
    documentMeta: J(_c),
    annotation: J(_c),
    processingInstruction: J(_c),
    definition: Si.defineModifier("definition"),
    constant: Si.defineModifier("constant"),
    function: Si.defineModifier("function"),
    standard: Si.defineModifier("standard"),
    local: Si.defineModifier("local"),
    special: Si.defineModifier("special")
  };
  for (let l in q) {
    let e = q[l];
    e instanceof Si && (e.name = l);
  }
  j2([
    {
      tag: q.link,
      class: "tok-link"
    },
    {
      tag: q.heading,
      class: "tok-heading"
    },
    {
      tag: q.emphasis,
      class: "tok-emphasis"
    },
    {
      tag: q.strong,
      class: "tok-strong"
    },
    {
      tag: q.keyword,
      class: "tok-keyword"
    },
    {
      tag: q.atom,
      class: "tok-atom"
    },
    {
      tag: q.bool,
      class: "tok-bool"
    },
    {
      tag: q.url,
      class: "tok-url"
    },
    {
      tag: q.labelName,
      class: "tok-labelName"
    },
    {
      tag: q.inserted,
      class: "tok-inserted"
    },
    {
      tag: q.deleted,
      class: "tok-deleted"
    },
    {
      tag: q.literal,
      class: "tok-literal"
    },
    {
      tag: q.string,
      class: "tok-string"
    },
    {
      tag: q.number,
      class: "tok-number"
    },
    {
      tag: [
        q.regexp,
        q.escape,
        q.special(q.string)
      ],
      class: "tok-string2"
    },
    {
      tag: q.variableName,
      class: "tok-variableName"
    },
    {
      tag: q.local(q.variableName),
      class: "tok-variableName tok-local"
    },
    {
      tag: q.definition(q.variableName),
      class: "tok-variableName tok-definition"
    },
    {
      tag: q.special(q.variableName),
      class: "tok-variableName2"
    },
    {
      tag: q.definition(q.propertyName),
      class: "tok-propertyName tok-definition"
    },
    {
      tag: q.typeName,
      class: "tok-typeName"
    },
    {
      tag: q.namespace,
      class: "tok-namespace"
    },
    {
      tag: q.className,
      class: "tok-className"
    },
    {
      tag: q.macroName,
      class: "tok-macroName"
    },
    {
      tag: q.propertyName,
      class: "tok-propertyName"
    },
    {
      tag: q.operator,
      class: "tok-operator"
    },
    {
      tag: q.comment,
      class: "tok-comment"
    },
    {
      tag: q.meta,
      class: "tok-meta"
    },
    {
      tag: q.invalid,
      class: "tok-invalid"
    },
    {
      tag: q.punctuation,
      class: "tok-punctuation"
    }
  ]);
  var dd;
  const la = new Ee(), x4 = new Ee();
  class Qi {
    constructor(e, t, n = [], r = "") {
      this.data = e, this.name = r, De.prototype.hasOwnProperty("tree") || Object.defineProperty(De.prototype, "tree", {
        get() {
          return Bt(this);
        }
      }), this.parser = t, this.extension = [
        cl.of(this),
        De.languageData.of((a, c, f) => {
          let h = w1(a, c, f), g = h.type.prop(la);
          if (!g) return [];
          let p = a.facet(g), b = h.type.prop(x4);
          if (b) {
            let v = h.resolve(c - h.from, f);
            for (let S of b) if (S.test(v, a)) {
              let x = a.facet(S.facet);
              return S.type == "replace" ? x : x.concat(p);
            }
          }
          return p;
        })
      ].concat(n);
    }
    isActiveAt(e, t, n = -1) {
      return w1(e, t, n).type.prop(la) == this.data;
    }
    findRegions(e) {
      let t = e.facet(cl);
      if ((t == null ? void 0 : t.data) == this.data) return [
        {
          from: 0,
          to: e.doc.length
        }
      ];
      if (!t || !t.allowsNesting) return [];
      let n = [], r = (a, c) => {
        if (a.prop(la) == this.data) {
          n.push({
            from: c,
            to: c + a.length
          });
          return;
        }
        let f = a.prop(Ee.mounted);
        if (f) {
          if (f.tree.prop(la) == this.data) {
            if (f.overlay) for (let h of f.overlay) n.push({
              from: h.from + c,
              to: h.to + c
            });
            else n.push({
              from: c,
              to: c + a.length
            });
            return;
          } else if (f.overlay) {
            let h = n.length;
            if (r(f.tree, f.overlay[0].from + c), n.length > h) return;
          }
        }
        for (let h = 0; h < a.children.length; h++) {
          let g = a.children[h];
          g instanceof Ot && r(g, a.positions[h] + c);
        }
      };
      return r(Bt(e), 0), n;
    }
    get allowsNesting() {
      return true;
    }
  }
  Qi.setState = we.define();
  function w1(l, e, t) {
    let n = l.facet(cl), r = Bt(l).topNode;
    if (!n || n.allowsNesting) for (let a = r; a; a = a.enter(e, t, Ct.ExcludeBuffers)) a.type.isTop && (r = a);
    return r;
  }
  function Bt(l) {
    let e = l.field(Qi.state, false);
    return e ? e.tree : Ot.empty;
  }
  class _4 {
    constructor(e) {
      this.doc = e, this.cursorPos = 0, this.string = "", this.cursor = e.iter();
    }
    get length() {
      return this.doc.length;
    }
    syncTo(e) {
      return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length;
    }
    chunk(e) {
      return this.syncTo(e), this.string;
    }
    get lineChunks() {
      return true;
    }
    read(e, t) {
      let n = this.cursorPos - this.string.length;
      return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n);
    }
  }
  let Ir = null;
  class $c {
    constructor(e, t, n = [], r, a, c, f, h) {
      this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = a, this.viewport = c, this.skipped = f, this.scheduleOn = h, this.parse = null, this.tempSkipped = [];
    }
    static create(e, t, n) {
      return new $c(e, t, [], Ot.empty, 0, n, [], null);
    }
    startParse() {
      return this.parser.startParse(new _4(this.state.doc), this.fragments);
    }
    work(e, t) {
      return t != null && t >= this.state.doc.length && (t = void 0), this.tree != Ot.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), true) : this.withContext(() => {
        var n;
        if (typeof e == "number") {
          let r = Date.now() + e;
          e = () => Date.now() > r;
        }
        for (this.parse || (this.parse = this.startParse()), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t); ; ) {
          let r = this.parse.advance();
          if (r) if (this.fragments = this.withoutTempSkipped(Ll.addTree(r, this.fragments, this.parse.stoppedAt != null)), this.treeLen = (n = this.parse.stoppedAt) !== null && n !== void 0 ? n : this.state.doc.length, this.tree = r, this.parse = null, this.treeLen < (t ?? this.state.doc.length)) this.parse = this.startParse();
          else return true;
          if (e()) return false;
        }
      });
    }
    takeTree() {
      let e, t;
      this.parse && (e = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e), this.withContext(() => {
        for (; !(t = this.parse.advance()); ) ;
      }), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(Ll.addTree(this.tree, this.fragments, true)), this.parse = null);
    }
    withContext(e) {
      let t = Ir;
      Ir = this;
      try {
        return e();
      } finally {
        Ir = t;
      }
    }
    withoutTempSkipped(e) {
      for (let t; t = this.tempSkipped.pop(); ) e = x1(e, t.from, t.to);
      return e;
    }
    changes(e, t) {
      let { fragments: n, tree: r, treeLen: a, viewport: c, skipped: f } = this;
      if (this.takeTree(), !e.empty) {
        let h = [];
        if (e.iterChangedRanges((g, p, b, v) => h.push({
          fromA: g,
          toA: p,
          fromB: b,
          toB: v
        })), n = Ll.applyChanges(n, h), r = Ot.empty, a = 0, c = {
          from: e.mapPos(c.from, -1),
          to: e.mapPos(c.to, 1)
        }, this.skipped.length) {
          f = [];
          for (let g of this.skipped) {
            let p = e.mapPos(g.from, 1), b = e.mapPos(g.to, -1);
            p < b && f.push({
              from: p,
              to: b
            });
          }
        }
      }
      return new $c(this.parser, t, n, r, a, c, f, this.scheduleOn);
    }
    updateViewport(e) {
      if (this.viewport.from == e.from && this.viewport.to == e.to) return false;
      this.viewport = e;
      let t = this.skipped.length;
      for (let n = 0; n < this.skipped.length; n++) {
        let { from: r, to: a } = this.skipped[n];
        r < e.to && a > e.from && (this.fragments = x1(this.fragments, r, a), this.skipped.splice(n--, 1));
      }
      return this.skipped.length >= t ? false : (this.reset(), true);
    }
    reset() {
      this.parse && (this.takeTree(), this.parse = null);
    }
    skipUntilInView(e, t) {
      this.skipped.push({
        from: e,
        to: t
      });
    }
    static getSkippingParser(e) {
      return new class extends f4 {
        createParse(t, n, r) {
          let a = r[0].from, c = r[r.length - 1].to;
          return {
            parsedPos: a,
            advance() {
              let h = Ir;
              if (h) {
                for (let g of r) h.tempSkipped.push(g);
                e && (h.scheduleOn = h.scheduleOn ? Promise.all([
                  h.scheduleOn,
                  e
                ]) : e);
              }
              return this.parsedPos = c, new Ot(ki.none, [], [], c - a);
            },
            stoppedAt: null,
            stopAt() {
            }
          };
        }
      }();
    }
    isDone(e) {
      e = Math.min(e, this.state.doc.length);
      let t = this.fragments;
      return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e;
    }
    static get() {
      return Ir;
    }
  }
  function x1(l, e, t) {
    return Ll.applyChanges(l, [
      {
        fromA: e,
        toA: t,
        fromB: e,
        toB: t
      }
    ]);
  }
  class Zs {
    constructor(e) {
      this.context = e, this.tree = e.tree;
    }
    apply(e) {
      if (!e.docChanged && this.tree == this.context.tree) return this;
      let t = this.context.changes(e.changes, e.state), n = this.context.treeLen == e.startState.doc.length ? void 0 : Math.max(e.changes.mapPos(this.context.treeLen), t.viewport.to);
      return t.work(20, n) || t.takeTree(), new Zs(t);
    }
    static init(e) {
      let t = Math.min(3e3, e.doc.length), n = $c.create(e.facet(cl).parser, e, {
        from: 0,
        to: t
      });
      return n.work(20, t) || n.takeTree(), new Zs(n);
    }
  }
  Qi.state = Mt.define({
    create: Zs.init,
    update(l, e) {
      for (let t of e.effects) if (t.is(Qi.setState)) return t.value;
      return e.startState.facet(cl) != e.state.facet(cl) ? Zs.init(e.state) : l.apply(e);
    }
  });
  let Y2 = (l) => {
    let e = setTimeout(() => l(), 500);
    return () => clearTimeout(e);
  };
  typeof requestIdleCallback < "u" && (Y2 = (l) => {
    let e = -1, t = setTimeout(() => {
      e = requestIdleCallback(l, {
        timeout: 400
      });
    }, 100);
    return () => e < 0 ? clearTimeout(t) : cancelIdleCallback(e);
  });
  const md = typeof navigator < "u" && (!((dd = navigator.scheduling) === null || dd === void 0) && dd.isInputPending) ? () => navigator.scheduling.isInputPending() : null, A4 = it.fromClass(class {
    constructor(e) {
      this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork();
    }
    update(e) {
      let t = this.view.state.field(Qi.state).context;
      (t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t);
    }
    scheduleWork() {
      if (this.working) return;
      let { state: e } = this.view, t = e.field(Qi.state);
      (t.tree != t.context.tree || !t.context.isDone(e.doc.length)) && (this.working = Y2(this.work));
    }
    work(e) {
      this.working = null;
      let t = Date.now();
      if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
      let { state: n, viewport: { to: r } } = this.view, a = n.field(Qi.state);
      if (a.tree == a.context.tree && a.context.isDone(r + 1e5)) return;
      let c = Date.now() + Math.min(this.chunkBudget, 100, e && !md ? Math.max(25, e.timeRemaining() - 5) : 1e9), f = a.context.treeLen < r && n.doc.length > r + 1e3, h = a.context.work(() => md && md() || Date.now() > c, r + (f ? 0 : 1e5));
      this.chunkBudget -= Date.now() - t, (h || this.chunkBudget <= 0) && (a.context.takeTree(), this.view.dispatch({
        effects: Qi.setState.of(new Zs(a.context))
      })), this.chunkBudget > 0 && !(h && !f) && this.scheduleWork(), this.checkAsyncSchedule(a.context);
    }
    checkAsyncSchedule(e) {
      e.scheduleOn && (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch((t) => Jt(this.view.state, t)).then(() => this.workScheduled--), e.scheduleOn = null);
    }
    destroy() {
      this.working && this.working();
    }
    isWorking() {
      return !!(this.working || this.workScheduled > 0);
    }
  }, {
    eventHandlers: {
      focus() {
        this.scheduleWork();
      }
    }
  }), cl = te.define({
    combine(l) {
      return l.length ? l[0] : null;
    },
    enables: (l) => [
      Qi.state,
      A4,
      P.contentAttributes.compute([
        l
      ], (e) => {
        let t = e.facet(l);
        return t && t.name ? {
          "data-language": t.name
        } : {};
      })
    ]
  }), C4 = te.define(), bu = te.define({
    combine: (l) => {
      if (!l.length) return "  ";
      let e = l[0];
      if (!e || /\S/.test(e) || Array.from(e).some((t) => t != e[0])) throw new Error("Invalid indent unit: " + JSON.stringify(l[0]));
      return e;
    }
  });
  function eu(l) {
    let e = l.facet(bu);
    return e.charCodeAt(0) == 9 ? l.tabSize * e.length : e.length;
  }
  function Aa(l, e) {
    let t = "", n = l.tabSize, r = l.facet(bu)[0];
    if (r == "	") {
      for (; e >= n; ) t += "	", e -= n;
      r = " ";
    }
    for (let a = 0; a < e; a++) t += r;
    return t;
  }
  function Gm(l, e) {
    l instanceof De && (l = new yu(l));
    for (let n of l.state.facet(C4)) {
      let r = n(l, e);
      if (r !== void 0) return r;
    }
    let t = Bt(l.state);
    return t.length >= e ? M4(l, t, e) : null;
  }
  class yu {
    constructor(e, t = {}) {
      this.state = e, this.options = t, this.unit = eu(e);
    }
    lineAt(e, t = 1) {
      let n = this.state.doc.lineAt(e), { simulateBreak: r, simulateDoubleBreak: a } = this.options;
      return r != null && r >= n.from && r <= n.to ? a && r == e ? {
        text: "",
        from: e
      } : (t < 0 ? r < e : r <= e) ? {
        text: n.text.slice(r - n.from),
        from: r
      } : {
        text: n.text.slice(0, r - n.from),
        from: n.from
      } : n;
    }
    textAfterPos(e, t = 1) {
      if (this.options.simulateDoubleBreak && e == this.options.simulateBreak) return "";
      let { text: n, from: r } = this.lineAt(e, t);
      return n.slice(e - r, Math.min(n.length, e + 100 - r));
    }
    column(e, t = 1) {
      let { text: n, from: r } = this.lineAt(e, t), a = this.countColumn(n, e - r), c = this.options.overrideIndentation ? this.options.overrideIndentation(r) : -1;
      return c > -1 && (a += c - this.countColumn(n, n.search(/\S|$/))), a;
    }
    countColumn(e, t = e.length) {
      return Ps(e, this.state.tabSize, t);
    }
    lineIndent(e, t = 1) {
      let { text: n, from: r } = this.lineAt(e, t), a = this.options.overrideIndentation;
      if (a) {
        let c = a(r);
        if (c > -1) return c;
      }
      return this.countColumn(n, n.search(/\S|$/));
    }
    get simulatedBreak() {
      return this.options.simulateBreak || null;
    }
  }
  const k4 = new Ee();
  function M4(l, e, t) {
    let n = e.resolveStack(t), r = e.resolveInner(t, -1).resolve(t, 0).enterUnfinishedNodesBefore(t);
    if (r != n.node) {
      let a = [];
      for (let c = r; c && !(c.from < n.node.from || c.to > n.node.to || c.from == n.node.from && c.type == n.node.type); c = c.parent) a.push(c);
      for (let c = a.length - 1; c >= 0; c--) n = {
        node: a[c],
        next: n
      };
    }
    return G2(n, l, t);
  }
  function G2(l, e, t) {
    for (let n = l; n; n = n.next) {
      let r = D4(n.node);
      if (r) return r(Km.create(e, t, n));
    }
    return 0;
  }
  function T4(l) {
    return l.pos == l.options.simulateBreak && l.options.simulateDoubleBreak;
  }
  function D4(l) {
    let e = l.type.prop(k4);
    if (e) return e;
    let t = l.firstChild, n;
    if (t && (n = t.type.prop(Ee.closedBy))) {
      let r = l.lastChild, a = r && n.indexOf(r.name) > -1;
      return (c) => R4(c, true, 1, void 0, a && !T4(c) ? r.from : void 0);
    }
    return l.parent == null ? E4 : null;
  }
  function E4() {
    return 0;
  }
  class Km extends yu {
    constructor(e, t, n) {
      super(e.state, e.options), this.base = e, this.pos = t, this.context = n;
    }
    get node() {
      return this.context.node;
    }
    static create(e, t, n) {
      return new Km(e, t, n);
    }
    get textAfter() {
      return this.textAfterPos(this.pos);
    }
    get baseIndent() {
      return this.baseIndentFor(this.node);
    }
    baseIndentFor(e) {
      let t = this.state.doc.lineAt(e.from);
      for (; ; ) {
        let n = e.resolve(t.from);
        for (; n.parent && n.parent.from == n.from; ) n = n.parent;
        if (O4(n, e)) break;
        t = this.state.doc.lineAt(n.from);
      }
      return this.lineIndent(t.from);
    }
    continue() {
      return G2(this.context.next, this.base, this.pos);
    }
  }
  function O4(l, e) {
    for (let t = e; t; t = t.parent) if (l == t) return true;
    return false;
  }
  function B4(l) {
    let e = l.node, t = e.childAfter(e.from), n = e.lastChild;
    if (!t) return null;
    let r = l.options.simulateBreak, a = l.state.doc.lineAt(t.from), c = r == null || r <= a.from ? a.to : Math.min(a.to, r);
    for (let f = t.to; ; ) {
      let h = e.childAfter(f);
      if (!h || h == n) return null;
      if (!h.type.isSkipped) {
        if (h.from >= c) return null;
        let g = /^ */.exec(a.text.slice(t.to - a.from))[0].length;
        return {
          from: t.from,
          to: t.to + g
        };
      }
      f = h.to;
    }
  }
  function R4(l, e, t, n, r) {
    let a = l.textAfter, c = a.match(/^\s*/)[0].length, f = n && a.slice(c, c + n.length) == n || r == l.pos + c, h = B4(l);
    return h ? f ? l.column(h.from) : l.column(h.to) : l.baseIndent + (f ? 0 : l.unit * t);
  }
  const z4 = 200;
  function N4() {
    return De.transactionFilter.of((l) => {
      if (!l.docChanged || !l.isUserEvent("input.type") && !l.isUserEvent("input.complete")) return l;
      let e = l.startState.languageDataAt("indentOnInput", l.startState.selection.main.head);
      if (!e.length) return l;
      let t = l.newDoc, { head: n } = l.newSelection.main, r = t.lineAt(n);
      if (n > r.from + z4) return l;
      let a = t.sliceString(r.from, n);
      if (!e.some((g) => g.test(a))) return l;
      let { state: c } = l, f = -1, h = [];
      for (let { head: g } of c.selection.ranges) {
        let p = c.doc.lineAt(g);
        if (p.from == f) continue;
        f = p.from;
        let b = Gm(c, p.from);
        if (b == null) continue;
        let v = /^\s*/.exec(p.text)[0], S = Aa(c, b);
        v != S && h.push({
          from: p.from,
          to: p.from + v.length,
          insert: S
        });
      }
      return h.length ? [
        l,
        {
          changes: h,
          sequential: true
        }
      ] : l;
    });
  }
  const L4 = te.define(), H4 = new Ee();
  function U4(l, e, t) {
    let n = Bt(l);
    if (n.length < t) return null;
    let r = n.resolveStack(t, 1), a = null;
    for (let c = r; c; c = c.next) {
      let f = c.node;
      if (f.to <= t || f.from > t) continue;
      if (a && f.from < e) break;
      let h = f.type.prop(H4);
      if (h && (f.to < n.length - 50 || n.length == l.doc.length || !V4(f))) {
        let g = h(f, l);
        g && g.from <= t && g.from >= e && g.to > t && (a = g);
      }
    }
    return a;
  }
  function V4(l) {
    let e = l.lastChild;
    return e && e.to == l.to && e.type.isError;
  }
  function tu(l, e, t) {
    for (let n of l.facet(L4)) {
      let r = n(l, e, t);
      if (r) return r;
    }
    return U4(l, e, t);
  }
  function K2(l, e) {
    let t = e.mapPos(l.from, 1), n = e.mapPos(l.to, -1);
    return t >= n ? void 0 : {
      from: t,
      to: n
    };
  }
  const vu = we.define({
    map: K2
  }), Na = we.define({
    map: K2
  });
  function X2(l) {
    let e = [];
    for (let { head: t } of l.state.selection.ranges) e.some((n) => n.from <= t && n.to >= t) || e.push(l.lineBlockAt(t));
    return e;
  }
  const Yl = Mt.define({
    create() {
      return ce.none;
    },
    update(l, e) {
      e.isUserEvent("delete") && e.changes.iterChangedRanges((t, n) => l = _1(l, t, n)), l = l.map(e.changes);
      for (let t of e.effects) if (t.is(vu) && !q4(l, t.value.from, t.value.to)) {
        let { preparePlaceholder: n } = e.state.facet(Z2), r = n ? ce.replace({
          widget: new W4(n(e.state, t.value))
        }) : A1;
        l = l.update({
          add: [
            r.range(t.value.from, t.value.to)
          ]
        });
      } else t.is(Na) && (l = l.update({
        filter: (n, r) => t.value.from != n || t.value.to != r,
        filterFrom: t.value.from,
        filterTo: t.value.to
      }));
      return e.selection && (l = _1(l, e.selection.main.head)), l;
    },
    provide: (l) => P.decorations.from(l),
    toJSON(l, e) {
      let t = [];
      return l.between(0, e.doc.length, (n, r) => {
        t.push(n, r);
      }), t;
    },
    fromJSON(l) {
      if (!Array.isArray(l) || l.length % 2) throw new RangeError("Invalid JSON for fold state");
      let e = [];
      for (let t = 0; t < l.length; ) {
        let n = l[t++], r = l[t++];
        if (typeof n != "number" || typeof r != "number") throw new RangeError("Invalid JSON for fold state");
        e.push(A1.range(n, r));
      }
      return ce.set(e, true);
    }
  });
  function _1(l, e, t = e) {
    let n = false;
    return l.between(e, t, (r, a) => {
      r < t && a > e && (n = true);
    }), n ? l.update({
      filterFrom: e,
      filterTo: t,
      filter: (r, a) => r >= t || a <= e
    }) : l;
  }
  function iu(l, e, t) {
    var n;
    let r = null;
    return (n = l.field(Yl, false)) === null || n === void 0 || n.between(e, t, (a, c) => {
      (!r || r.from > a) && (r = {
        from: a,
        to: c
      });
    }), r;
  }
  function q4(l, e, t) {
    let n = false;
    return l.between(e, e, (r, a) => {
      r == e && a == t && (n = true);
    }), n;
  }
  function Q2(l, e) {
    return l.field(Yl, false) ? e : e.concat(we.appendConfig.of(J2()));
  }
  const j4 = (l) => {
    for (let e of X2(l)) {
      let t = tu(l.state, e.from, e.to);
      if (t) return l.dispatch({
        effects: Q2(l.state, [
          vu.of(t),
          W2(l, t)
        ])
      }), true;
    }
    return false;
  }, Y4 = (l) => {
    if (!l.state.field(Yl, false)) return false;
    let e = [];
    for (let t of X2(l)) {
      let n = iu(l.state, t.from, t.to);
      n && e.push(Na.of(n), W2(l, n, false));
    }
    return e.length && l.dispatch({
      effects: e
    }), e.length > 0;
  };
  function W2(l, e, t = true) {
    let n = l.state.doc.lineAt(e.from).number, r = l.state.doc.lineAt(e.to).number;
    return P.announce.of(`${l.state.phrase(t ? "Folded lines" : "Unfolded lines")} ${n} ${l.state.phrase("to")} ${r}.`);
  }
  const G4 = (l) => {
    let { state: e } = l, t = [];
    for (let n = 0; n < e.doc.length; ) {
      let r = l.lineBlockAt(n), a = tu(e, r.from, r.to);
      a && t.push(vu.of(a)), n = (a ? l.lineBlockAt(a.to) : r).to + 1;
    }
    return t.length && l.dispatch({
      effects: Q2(l.state, t)
    }), !!t.length;
  }, K4 = (l) => {
    let e = l.state.field(Yl, false);
    if (!e || !e.size) return false;
    let t = [];
    return e.between(0, l.state.doc.length, (n, r) => {
      t.push(Na.of({
        from: n,
        to: r
      }));
    }), l.dispatch({
      effects: t
    }), true;
  }, X4 = [
    {
      key: "Ctrl-Shift-[",
      mac: "Cmd-Alt-[",
      run: j4
    },
    {
      key: "Ctrl-Shift-]",
      mac: "Cmd-Alt-]",
      run: Y4
    },
    {
      key: "Ctrl-Alt-[",
      run: G4
    },
    {
      key: "Ctrl-Alt-]",
      run: K4
    }
  ], Q4 = {
    placeholderDOM: null,
    preparePlaceholder: null,
    placeholderText: "\u2026"
  }, Z2 = te.define({
    combine(l) {
      return $i(l, Q4);
    }
  });
  function J2(l) {
    return [
      Yl,
      F4
    ];
  }
  function F2(l, e) {
    let { state: t } = l, n = t.facet(Z2), r = (c) => {
      let f = l.lineBlockAt(l.posAtDOM(c.target)), h = iu(l.state, f.from, f.to);
      h && l.dispatch({
        effects: Na.of(h)
      }), c.preventDefault();
    };
    if (n.placeholderDOM) return n.placeholderDOM(l, r, e);
    let a = document.createElement("span");
    return a.textContent = n.placeholderText, a.setAttribute("aria-label", t.phrase("folded code")), a.title = t.phrase("unfold"), a.className = "cm-foldPlaceholder", a.onclick = r, a;
  }
  const A1 = ce.replace({
    widget: new class extends Cn {
      toDOM(l) {
        return F2(l, null);
      }
    }()
  });
  class W4 extends Cn {
    constructor(e) {
      super(), this.value = e;
    }
    eq(e) {
      return this.value == e.value;
    }
    toDOM(e) {
      return F2(e, this.value);
    }
  }
  const Z4 = {
    openText: "\u2304",
    closedText: "\u203A",
    markerDOM: null,
    domEventHandlers: {},
    foldingChanged: () => false
  };
  class gd extends An {
    constructor(e, t) {
      super(), this.config = e, this.open = t;
    }
    eq(e) {
      return this.config == e.config && this.open == e.open;
    }
    toDOM(e) {
      if (this.config.markerDOM) return this.config.markerDOM(this.open);
      let t = document.createElement("span");
      return t.textContent = this.open ? this.config.openText : this.config.closedText, t.title = e.state.phrase(this.open ? "Fold line" : "Unfold line"), t;
    }
  }
  function J4(l = {}) {
    let e = {
      ...Z4,
      ...l
    }, t = new gd(e, true), n = new gd(e, false), r = it.fromClass(class {
      constructor(c) {
        this.from = c.viewport.from, this.markers = this.buildMarkers(c);
      }
      update(c) {
        (c.docChanged || c.viewportChanged || c.startState.facet(cl) != c.state.facet(cl) || c.startState.field(Yl, false) != c.state.field(Yl, false) || Bt(c.startState) != Bt(c.state) || e.foldingChanged(c)) && (this.markers = this.buildMarkers(c.view));
      }
      buildMarkers(c) {
        let f = new xn();
        for (let h of c.viewportLineBlocks) {
          let g = iu(c.state, h.from, h.to) ? n : tu(c.state, h.from, h.to) ? t : null;
          g && f.add(h.from, h.from, g);
        }
        return f.finish();
      }
    }), { domEventHandlers: a } = e;
    return [
      r,
      Wk({
        class: "cm-foldGutter",
        markers(c) {
          var f;
          return ((f = c.plugin(r)) === null || f === void 0 ? void 0 : f.markers) || Be.empty;
        },
        initialSpacer() {
          return new gd(e, false);
        },
        domEventHandlers: {
          ...a,
          click: (c, f, h) => {
            if (a.click && a.click(c, f, h)) return true;
            let g = iu(c.state, f.from, f.to);
            if (g) return c.dispatch({
              effects: Na.of(g)
            }), true;
            let p = tu(c.state, f.from, f.to);
            return p ? (c.dispatch({
              effects: vu.of(p)
            }), true) : false;
          }
        }
      }),
      J2()
    ];
  }
  const F4 = P.baseTheme({
    ".cm-foldPlaceholder": {
      backgroundColor: "#eee",
      border: "1px solid #ddd",
      color: "#888",
      borderRadius: ".2em",
      margin: "0 1px",
      padding: "0 1px",
      cursor: "pointer"
    },
    ".cm-foldGutter span": {
      padding: "0 1px",
      cursor: "pointer"
    }
  });
  class La {
    constructor(e, t) {
      this.specs = e;
      let n;
      function r(f) {
        let h = sl.newName();
        return (n || (n = /* @__PURE__ */ Object.create(null)))["." + h] = f, h;
      }
      const a = typeof t.all == "string" ? t.all : t.all ? r(t.all) : void 0, c = t.scope;
      this.scope = c instanceof Qi ? (f) => f.prop(la) == c.data : c ? (f) => f == c : void 0, this.style = j2(e.map((f) => ({
        tag: f.tag,
        class: f.class || r(Object.assign({}, f, {
          tag: null
        }))
      })), {
        all: a
      }).style, this.module = n ? new sl(n) : null, this.themeType = t.themeType;
    }
    static define(e, t) {
      return new La(e, t || {});
    }
  }
  const mm = te.define(), P2 = te.define({
    combine(l) {
      return l.length ? [
        l[0]
      ] : null;
    }
  });
  function pd(l) {
    let e = l.facet(mm);
    return e.length ? e : l.facet(P2);
  }
  function I2(l, e) {
    let t = [
      I4
    ], n;
    return l instanceof La && (l.module && t.push(P.styleModule.of(l.module)), n = l.themeType), (e == null ? void 0 : e.fallback) ? t.push(P2.of(l)) : n ? t.push(mm.computeN([
      P.darkTheme
    ], (r) => r.facet(P.darkTheme) == (n == "dark") ? [
      l
    ] : [])) : t.push(mm.of(l)), t;
  }
  class P4 {
    constructor(e) {
      this.markCache = /* @__PURE__ */ Object.create(null), this.tree = Bt(e.state), this.decorations = this.buildDeco(e, pd(e.state)), this.decoratedTo = e.viewport.to;
    }
    update(e) {
      let t = Bt(e.state), n = pd(e.state), r = n != pd(e.startState), { viewport: a } = e.view, c = e.changes.mapPos(this.decoratedTo, 1);
      t.length < a.to && !r && t.type == this.tree.type && c >= a.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = c) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = a.to);
    }
    buildDeco(e, t) {
      if (!t || !this.tree.length) return ce.none;
      let n = new xn();
      for (let { from: r, to: a } of e.visibleRanges) v4(this.tree, t, (c, f, h) => {
        n.add(c, f, this.markCache[h] || (this.markCache[h] = ce.mark({
          class: h
        })));
      }, r, a);
      return n.finish();
    }
  }
  const I4 = Gl.high(it.fromClass(P4, {
    decorations: (l) => l.decorations
  })), $4 = La.define([
    {
      tag: q.meta,
      color: "#404740"
    },
    {
      tag: q.link,
      textDecoration: "underline"
    },
    {
      tag: q.heading,
      textDecoration: "underline",
      fontWeight: "bold"
    },
    {
      tag: q.emphasis,
      fontStyle: "italic"
    },
    {
      tag: q.strong,
      fontWeight: "bold"
    },
    {
      tag: q.strikethrough,
      textDecoration: "line-through"
    },
    {
      tag: q.keyword,
      color: "#708"
    },
    {
      tag: [
        q.atom,
        q.bool,
        q.url,
        q.contentSeparator,
        q.labelName
      ],
      color: "#219"
    },
    {
      tag: [
        q.literal,
        q.inserted
      ],
      color: "#164"
    },
    {
      tag: [
        q.string,
        q.deleted
      ],
      color: "#a11"
    },
    {
      tag: [
        q.regexp,
        q.escape,
        q.special(q.string)
      ],
      color: "#e40"
    },
    {
      tag: q.definition(q.variableName),
      color: "#00f"
    },
    {
      tag: q.local(q.variableName),
      color: "#30a"
    },
    {
      tag: [
        q.typeName,
        q.namespace
      ],
      color: "#085"
    },
    {
      tag: q.className,
      color: "#167"
    },
    {
      tag: [
        q.special(q.variableName),
        q.macroName
      ],
      color: "#256"
    },
    {
      tag: q.definition(q.propertyName),
      color: "#00c"
    },
    {
      tag: q.comment,
      color: "#940"
    },
    {
      tag: q.invalid,
      color: "#f00"
    }
  ]), eM = P.baseTheme({
    "&.cm-focused .cm-matchingBracket": {
      backgroundColor: "#328c8252"
    },
    "&.cm-focused .cm-nonmatchingBracket": {
      backgroundColor: "#bb555544"
    }
  }), $2 = 1e4, eS = "()[]{}", tS = te.define({
    combine(l) {
      return $i(l, {
        afterCursor: true,
        brackets: eS,
        maxScanDistance: $2,
        renderMatch: nM
      });
    }
  }), tM = ce.mark({
    class: "cm-matchingBracket"
  }), iM = ce.mark({
    class: "cm-nonmatchingBracket"
  });
  function nM(l) {
    let e = [], t = l.matched ? tM : iM;
    return e.push(t.range(l.start.from, l.start.to)), l.end && e.push(t.range(l.end.from, l.end.to)), e;
  }
  const lM = Mt.define({
    create() {
      return ce.none;
    },
    update(l, e) {
      if (!e.docChanged && !e.selection) return l;
      let t = [], n = e.state.facet(tS);
      for (let r of e.state.selection.ranges) {
        if (!r.empty) continue;
        let a = Wi(e.state, r.head, -1, n) || r.head > 0 && Wi(e.state, r.head - 1, 1, n) || n.afterCursor && (Wi(e.state, r.head, 1, n) || r.head < e.state.doc.length && Wi(e.state, r.head + 1, -1, n));
        a && (t = t.concat(n.renderMatch(a, e.state)));
      }
      return ce.set(t, true);
    },
    provide: (l) => P.decorations.from(l)
  }), sM = [
    lM,
    eM
  ];
  function rM(l = {}) {
    return [
      tS.of(l),
      sM
    ];
  }
  const aM = new Ee();
  function gm(l, e, t) {
    let n = l.prop(e < 0 ? Ee.openedBy : Ee.closedBy);
    if (n) return n;
    if (l.name.length == 1) {
      let r = t.indexOf(l.name);
      if (r > -1 && r % 2 == (e < 0 ? 1 : 0)) return [
        t[r + e]
      ];
    }
    return null;
  }
  function pm(l) {
    let e = l.type.prop(aM);
    return e ? e(l.node) : l;
  }
  function Wi(l, e, t, n = {}) {
    let r = n.maxScanDistance || $2, a = n.brackets || eS, c = Bt(l), f = c.resolveInner(e, t);
    for (let h = f; h; h = h.parent) {
      let g = gm(h.type, t, a);
      if (g && h.from < h.to) {
        let p = pm(h);
        if (p && (t > 0 ? e >= p.from && e < p.to : e > p.from && e <= p.to)) return oM(l, e, t, h, p, g, a);
      }
    }
    return cM(l, e, t, c, f.type, r, a);
  }
  function oM(l, e, t, n, r, a, c) {
    let f = n.parent, h = {
      from: r.from,
      to: r.to
    }, g = 0, p = f == null ? void 0 : f.cursor();
    if (p && (t < 0 ? p.childBefore(n.from) : p.childAfter(n.to))) do
      if (t < 0 ? p.to <= n.from : p.from >= n.to) {
        if (g == 0 && a.indexOf(p.type.name) > -1 && p.from < p.to) {
          let b = pm(p);
          return {
            start: h,
            end: b ? {
              from: b.from,
              to: b.to
            } : void 0,
            matched: true
          };
        } else if (gm(p.type, t, c)) g++;
        else if (gm(p.type, -t, c)) {
          if (g == 0) {
            let b = pm(p);
            return {
              start: h,
              end: b && b.from < b.to ? {
                from: b.from,
                to: b.to
              } : void 0,
              matched: false
            };
          }
          g--;
        }
      }
    while (t < 0 ? p.prevSibling() : p.nextSibling());
    return {
      start: h,
      matched: false
    };
  }
  function cM(l, e, t, n, r, a, c) {
    let f = t < 0 ? l.sliceDoc(e - 1, e) : l.sliceDoc(e, e + 1), h = c.indexOf(f);
    if (h < 0 || h % 2 == 0 != t > 0) return null;
    let g = {
      from: t < 0 ? e - 1 : e,
      to: t > 0 ? e + 1 : e
    }, p = l.doc.iterRange(e, t > 0 ? l.doc.length : 0), b = 0;
    for (let v = 0; !p.next().done && v <= a; ) {
      let S = p.value;
      t < 0 && (v += S.length);
      let x = e + v * t;
      for (let _ = t > 0 ? 0 : S.length - 1, k = t > 0 ? S.length : -1; _ != k; _ += t) {
        let T = c.indexOf(S[_]);
        if (!(T < 0 || n.resolveInner(x + _, 1).type != r)) if (T % 2 == 0 == t > 0) b++;
        else {
          if (b == 1) return {
            start: g,
            end: {
              from: x + _,
              to: x + _ + 1
            },
            matched: T >> 1 == h >> 1
          };
          b--;
        }
      }
      t > 0 && (v += S.length);
    }
    return p.done ? {
      start: g,
      matched: false
    } : null;
  }
  const uM = /* @__PURE__ */ Object.create(null), C1 = [
    ki.none
  ], k1 = [], M1 = /* @__PURE__ */ Object.create(null), fM = /* @__PURE__ */ Object.create(null);
  for (let [l, e] of [
    [
      "variable",
      "variableName"
    ],
    [
      "variable-2",
      "variableName.special"
    ],
    [
      "string-2",
      "string.special"
    ],
    [
      "def",
      "variableName.definition"
    ],
    [
      "tag",
      "tagName"
    ],
    [
      "attribute",
      "attributeName"
    ],
    [
      "type",
      "typeName"
    ],
    [
      "builtin",
      "variableName.standard"
    ],
    [
      "qualifier",
      "modifier"
    ],
    [
      "error",
      "invalid"
    ],
    [
      "header",
      "heading"
    ],
    [
      "property",
      "propertyName"
    ]
  ]) fM[l] = hM(uM, e);
  function bd(l, e) {
    k1.indexOf(l) > -1 || (k1.push(l), console.warn(e));
  }
  function hM(l, e) {
    let t = [];
    for (let f of e.split(" ")) {
      let h = [];
      for (let g of f.split(".")) {
        let p = l[g] || q[g];
        p ? typeof p == "function" ? h.length ? h = h.map(p) : bd(g, `Modifier ${g} used at start of tag`) : h.length ? bd(g, `Tag ${g} used as modifier`) : h = Array.isArray(p) ? p : [
          p
        ] : bd(g, `Unknown highlighting tag ${g}`);
      }
      for (let g of h) t.push(g);
    }
    if (!t.length) return 0;
    let n = e.replace(/ /g, "_"), r = n + " " + t.map((f) => f.id), a = M1[r];
    if (a) return a.id;
    let c = M1[r] = ki.define({
      id: C1.length,
      name: n,
      props: [
        b4({
          [n]: t
        })
      ]
    });
    return C1.push(c), c.id;
  }
  Je.RTL, Je.LTR;
  const dM = (l) => {
    let { state: e } = l, t = e.doc.lineAt(e.selection.main.from), n = Qm(l.state, t.from);
    return n.line ? mM(l) : n.block ? pM(l) : false;
  };
  function Xm(l, e) {
    return ({ state: t, dispatch: n }) => {
      if (t.readOnly) return false;
      let r = l(e, t);
      return r ? (n(t.update(r)), true) : false;
    };
  }
  const mM = Xm(vM, 0), gM = Xm(iS, 0), pM = Xm((l, e) => iS(l, e, yM(e)), 0);
  function Qm(l, e) {
    let t = l.languageDataAt("commentTokens", e, 1);
    return t.length ? t[0] : {};
  }
  const $r = 50;
  function bM(l, { open: e, close: t }, n, r) {
    let a = l.sliceDoc(n - $r, n), c = l.sliceDoc(r, r + $r), f = /\s*$/.exec(a)[0].length, h = /^\s*/.exec(c)[0].length, g = a.length - f;
    if (a.slice(g - e.length, g) == e && c.slice(h, h + t.length) == t) return {
      open: {
        pos: n - f,
        margin: f && 1
      },
      close: {
        pos: r + h,
        margin: h && 1
      }
    };
    let p, b;
    r - n <= 2 * $r ? p = b = l.sliceDoc(n, r) : (p = l.sliceDoc(n, n + $r), b = l.sliceDoc(r - $r, r));
    let v = /^\s*/.exec(p)[0].length, S = /\s*$/.exec(b)[0].length, x = b.length - S - t.length;
    return p.slice(v, v + e.length) == e && b.slice(x, x + t.length) == t ? {
      open: {
        pos: n + v + e.length,
        margin: /\s/.test(p.charAt(v + e.length)) ? 1 : 0
      },
      close: {
        pos: r - S - t.length,
        margin: /\s/.test(b.charAt(x - 1)) ? 1 : 0
      }
    } : null;
  }
  function yM(l) {
    let e = [];
    for (let t of l.selection.ranges) {
      let n = l.doc.lineAt(t.from), r = t.to <= n.to ? n : l.doc.lineAt(t.to);
      r.from > n.from && r.from == t.to && (r = t.to == n.to + 1 ? n : l.doc.lineAt(t.to - 1));
      let a = e.length - 1;
      a >= 0 && e[a].to > n.from ? e[a].to = r.to : e.push({
        from: n.from + /^\s*/.exec(n.text)[0].length,
        to: r.to
      });
    }
    return e;
  }
  function iS(l, e, t = e.selection.ranges) {
    let n = t.map((a) => Qm(e, a.from).block);
    if (!n.every((a) => a)) return null;
    let r = t.map((a, c) => bM(e, n[c], a.from, a.to));
    if (l != 2 && !r.every((a) => a)) return {
      changes: e.changes(t.map((a, c) => r[c] ? [] : [
        {
          from: a.from,
          insert: n[c].open + " "
        },
        {
          from: a.to,
          insert: " " + n[c].close
        }
      ]))
    };
    if (l != 1 && r.some((a) => a)) {
      let a = [];
      for (let c = 0, f; c < r.length; c++) if (f = r[c]) {
        let h = n[c], { open: g, close: p } = f;
        a.push({
          from: g.pos - h.open.length,
          to: g.pos + g.margin
        }, {
          from: p.pos - p.margin,
          to: p.pos + h.close.length
        });
      }
      return {
        changes: a
      };
    }
    return null;
  }
  function vM(l, e, t = e.selection.ranges) {
    let n = [], r = -1;
    for (let { from: a, to: c } of t) {
      let f = n.length, h = 1e9, g = Qm(e, a).line;
      if (g) {
        for (let p = a; p <= c; ) {
          let b = e.doc.lineAt(p);
          if (b.from > r && (a == c || c > b.from)) {
            r = b.from;
            let v = /^\s*/.exec(b.text)[0].length, S = v == b.length, x = b.text.slice(v, v + g.length) == g ? v : -1;
            v < b.text.length && v < h && (h = v), n.push({
              line: b,
              comment: x,
              token: g,
              indent: v,
              empty: S,
              single: false
            });
          }
          p = b.to + 1;
        }
        if (h < 1e9) for (let p = f; p < n.length; p++) n[p].indent < n[p].line.text.length && (n[p].indent = h);
        n.length == f + 1 && (n[f].single = true);
      }
    }
    if (l != 2 && n.some((a) => a.comment < 0 && (!a.empty || a.single))) {
      let a = [];
      for (let { line: f, token: h, indent: g, empty: p, single: b } of n) (b || !p) && a.push({
        from: f.from + g,
        insert: h + " "
      });
      let c = e.changes(a);
      return {
        changes: c,
        selection: e.selection.map(c, 1)
      };
    } else if (l != 1 && n.some((a) => a.comment >= 0)) {
      let a = [];
      for (let { line: c, comment: f, token: h } of n) if (f >= 0) {
        let g = c.from + f, p = g + h.length;
        c.text[p - c.from] == " " && p++, a.push({
          from: g,
          to: p
        });
      }
      return {
        changes: a
      };
    }
    return null;
  }
  const bm = Ii.define(), SM = Ii.define(), wM = te.define(), nS = te.define({
    combine(l) {
      return $i(l, {
        minDepth: 100,
        newGroupDelay: 500,
        joinToEvent: (e, t) => t
      }, {
        minDepth: Math.max,
        newGroupDelay: Math.min,
        joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
      });
    }
  }), lS = Mt.define({
    create() {
      return Zi.empty;
    },
    update(l, e) {
      let t = e.state.facet(nS), n = e.annotation(bm);
      if (n) {
        let h = Ft.fromTransaction(e, n.selection), g = n.side, p = g == 0 ? l.undone : l.done;
        return h ? p = nu(p, p.length, t.minDepth, h) : p = aS(p, e.startState.selection), new Zi(g == 0 ? n.rest : p, g == 0 ? p : n.rest);
      }
      let r = e.annotation(SM);
      if ((r == "full" || r == "before") && (l = l.isolate()), e.annotation(mt.addToHistory) === false) return e.changes.empty ? l : l.addMapping(e.changes.desc);
      let a = Ft.fromTransaction(e), c = e.annotation(mt.time), f = e.annotation(mt.userEvent);
      return a ? l = l.addChanges(a, c, f, t, e) : e.selection && (l = l.addSelection(e.startState.selection, c, f, t.newGroupDelay)), (r == "full" || r == "after") && (l = l.isolate()), l;
    },
    toJSON(l) {
      return {
        done: l.done.map((e) => e.toJSON()),
        undone: l.undone.map((e) => e.toJSON())
      };
    },
    fromJSON(l) {
      return new Zi(l.done.map(Ft.fromJSON), l.undone.map(Ft.fromJSON));
    }
  });
  function xM(l = {}) {
    return [
      lS,
      nS.of(l),
      P.domEventHandlers({
        beforeinput(e, t) {
          let n = e.inputType == "historyUndo" ? sS : e.inputType == "historyRedo" ? ym : null;
          return n ? (e.preventDefault(), n(t)) : false;
        }
      })
    ];
  }
  function Su(l, e) {
    return function({ state: t, dispatch: n }) {
      if (!e && t.readOnly) return false;
      let r = t.field(lS, false);
      if (!r) return false;
      let a = r.pop(l, t, e);
      return a ? (n(a), true) : false;
    };
  }
  const sS = Su(0, false), ym = Su(1, false), _M = Su(0, true), AM = Su(1, true);
  class Ft {
    constructor(e, t, n, r, a) {
      this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = a;
    }
    setSelAfter(e) {
      return new Ft(this.changes, this.effects, this.mapped, this.startSelection, e);
    }
    toJSON() {
      var e, t, n;
      return {
        changes: (e = this.changes) === null || e === void 0 ? void 0 : e.toJSON(),
        mapped: (t = this.mapped) === null || t === void 0 ? void 0 : t.toJSON(),
        startSelection: (n = this.startSelection) === null || n === void 0 ? void 0 : n.toJSON(),
        selectionsAfter: this.selectionsAfter.map((r) => r.toJSON())
      };
    }
    static fromJSON(e) {
      return new Ft(e.changes && dt.fromJSON(e.changes), [], e.mapped && Fi.fromJSON(e.mapped), e.startSelection && X.fromJSON(e.startSelection), e.selectionsAfter.map(X.fromJSON));
    }
    static fromTransaction(e, t) {
      let n = wi;
      for (let r of e.startState.facet(wM)) {
        let a = r(e);
        a.length && (n = n.concat(a));
      }
      return !n.length && e.changes.empty ? null : new Ft(e.changes.invert(e.startState.doc), n, void 0, t || e.startState.selection, wi);
    }
    static selection(e) {
      return new Ft(void 0, wi, void 0, void 0, e);
    }
  }
  function nu(l, e, t, n) {
    let r = e + 1 > t + 20 ? e - t - 1 : 0, a = l.slice(r, e);
    return a.push(n), a;
  }
  function CM(l, e) {
    let t = [], n = false;
    return l.iterChangedRanges((r, a) => t.push(r, a)), e.iterChangedRanges((r, a, c, f) => {
      for (let h = 0; h < t.length; ) {
        let g = t[h++], p = t[h++];
        f >= g && c <= p && (n = true);
      }
    }), n;
  }
  function kM(l, e) {
    return l.ranges.length == e.ranges.length && l.ranges.filter((t, n) => t.empty != e.ranges[n].empty).length === 0;
  }
  function rS(l, e) {
    return l.length ? e.length ? l.concat(e) : l : e;
  }
  const wi = [], MM = 200;
  function aS(l, e) {
    if (l.length) {
      let t = l[l.length - 1], n = t.selectionsAfter.slice(Math.max(0, t.selectionsAfter.length - MM));
      return n.length && n[n.length - 1].eq(e) ? l : (n.push(e), nu(l, l.length - 1, 1e9, t.setSelAfter(n)));
    } else return [
      Ft.selection([
        e
      ])
    ];
  }
  function TM(l) {
    let e = l[l.length - 1], t = l.slice();
    return t[l.length - 1] = e.setSelAfter(e.selectionsAfter.slice(0, e.selectionsAfter.length - 1)), t;
  }
  function yd(l, e) {
    if (!l.length) return l;
    let t = l.length, n = wi;
    for (; t; ) {
      let r = DM(l[t - 1], e, n);
      if (r.changes && !r.changes.empty || r.effects.length) {
        let a = l.slice(0, t);
        return a[t - 1] = r, a;
      } else e = r.mapped, t--, n = r.selectionsAfter;
    }
    return n.length ? [
      Ft.selection(n)
    ] : wi;
  }
  function DM(l, e, t) {
    let n = rS(l.selectionsAfter.length ? l.selectionsAfter.map((f) => f.map(e)) : wi, t);
    if (!l.changes) return Ft.selection(n);
    let r = l.changes.map(e), a = e.mapDesc(l.changes, true), c = l.mapped ? l.mapped.composeDesc(a) : a;
    return new Ft(r, we.mapEffects(l.effects, e), c, l.startSelection.map(a), n);
  }
  const EM = /^(input\.type|delete)($|\.)/;
  class Zi {
    constructor(e, t, n = 0, r = void 0) {
      this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r;
    }
    isolate() {
      return this.prevTime ? new Zi(this.done, this.undone) : this;
    }
    addChanges(e, t, n, r, a) {
      let c = this.done, f = c[c.length - 1];
      return f && f.changes && !f.changes.empty && e.changes && (!n || EM.test(n)) && (!f.selectionsAfter.length && t - this.prevTime < r.newGroupDelay && r.joinToEvent(a, CM(f.changes, e.changes)) || n == "input.type.compose") ? c = nu(c, c.length - 1, r.minDepth, new Ft(e.changes.compose(f.changes), rS(we.mapEffects(e.effects, f.changes), f.effects), f.mapped, f.startSelection, wi)) : c = nu(c, c.length, r.minDepth, e), new Zi(c, wi, t, n);
    }
    addSelection(e, t, n, r) {
      let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : wi;
      return a.length > 0 && t - this.prevTime < r && n == this.prevUserEvent && n && /^select($|\.)/.test(n) && kM(a[a.length - 1], e) ? this : new Zi(aS(this.done, e), this.undone, t, n);
    }
    addMapping(e) {
      return new Zi(yd(this.done, e), yd(this.undone, e), this.prevTime, this.prevUserEvent);
    }
    pop(e, t, n) {
      let r = e == 0 ? this.done : this.undone;
      if (r.length == 0) return null;
      let a = r[r.length - 1], c = a.selectionsAfter[0] || t.selection;
      if (n && a.selectionsAfter.length) return t.update({
        selection: a.selectionsAfter[a.selectionsAfter.length - 1],
        annotations: bm.of({
          side: e,
          rest: TM(r),
          selection: c
        }),
        userEvent: e == 0 ? "select.undo" : "select.redo",
        scrollIntoView: true
      });
      if (a.changes) {
        let f = r.length == 1 ? wi : r.slice(0, r.length - 1);
        return a.mapped && (f = yd(f, a.mapped)), t.update({
          changes: a.changes,
          selection: a.startSelection,
          effects: a.effects,
          annotations: bm.of({
            side: e,
            rest: f,
            selection: c
          }),
          filter: false,
          userEvent: e == 0 ? "undo" : "redo",
          scrollIntoView: true
        });
      } else return null;
    }
  }
  Zi.empty = new Zi(wi, wi);
  const OM = [
    {
      key: "Mod-z",
      run: sS,
      preventDefault: true
    },
    {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ym,
      preventDefault: true
    },
    {
      linux: "Ctrl-Shift-z",
      run: ym,
      preventDefault: true
    },
    {
      key: "Mod-u",
      run: _M,
      preventDefault: true
    },
    {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: AM,
      preventDefault: true
    }
  ];
  function Is(l, e) {
    return X.create(l.ranges.map(e), l.mainIndex);
  }
  function Ri(l, e) {
    return l.update({
      selection: e,
      scrollIntoView: true,
      userEvent: "select"
    });
  }
  function zi({ state: l, dispatch: e }, t) {
    let n = Is(l.selection, t);
    return n.eq(l.selection, true) ? false : (e(Ri(l, n)), true);
  }
  function wu(l, e) {
    return X.cursor(e ? l.to : l.from);
  }
  function oS(l, e) {
    return zi(l, (t) => t.empty ? l.moveByChar(t, e) : wu(t, e));
  }
  function Rt(l) {
    return l.textDirectionAt(l.state.selection.main.head) == Je.LTR;
  }
  const cS = (l) => oS(l, !Rt(l)), uS = (l) => oS(l, Rt(l));
  function fS(l, e) {
    return zi(l, (t) => t.empty ? l.moveByGroup(t, e) : wu(t, e));
  }
  const BM = (l) => fS(l, !Rt(l)), RM = (l) => fS(l, Rt(l));
  function zM(l, e, t) {
    if (e.type.prop(t)) return true;
    let n = e.to - e.from;
    return n && (n > 2 || /[^\s,.;:]/.test(l.sliceDoc(e.from, e.to))) || e.firstChild;
  }
  function xu(l, e, t) {
    let n = Bt(l).resolveInner(e.head), r = t ? Ee.closedBy : Ee.openedBy;
    for (let h = e.head; ; ) {
      let g = t ? n.childAfter(h) : n.childBefore(h);
      if (!g) break;
      zM(l, g, r) ? n = g : h = t ? g.to : g.from;
    }
    let a = n.type.prop(r), c, f;
    return a && (c = t ? Wi(l, n.from, 1) : Wi(l, n.to, -1)) && c.matched ? f = t ? c.end.to : c.end.from : f = t ? n.to : n.from, X.cursor(f, t ? -1 : 1);
  }
  const NM = (l) => zi(l, (e) => xu(l.state, e, !Rt(l))), LM = (l) => zi(l, (e) => xu(l.state, e, Rt(l)));
  function hS(l, e) {
    return zi(l, (t) => {
      if (!t.empty) return wu(t, e);
      let n = l.moveVertically(t, e);
      return n.head != t.head ? n : l.moveToLineBoundary(t, e);
    });
  }
  const dS = (l) => hS(l, false), mS = (l) => hS(l, true);
  function gS(l) {
    let e = l.scrollDOM.clientHeight < l.scrollDOM.scrollHeight - 2, t = 0, n = 0, r;
    if (e) {
      for (let a of l.state.facet(P.scrollMargins)) {
        let c = a(l);
        (c == null ? void 0 : c.top) && (t = Math.max(c == null ? void 0 : c.top, t)), (c == null ? void 0 : c.bottom) && (n = Math.max(c == null ? void 0 : c.bottom, n));
      }
      r = l.scrollDOM.clientHeight - t - n;
    } else r = (l.dom.ownerDocument.defaultView || window).innerHeight;
    return {
      marginTop: t,
      marginBottom: n,
      selfScroll: e,
      height: Math.max(l.defaultLineHeight, r - 5)
    };
  }
  function pS(l, e) {
    let t = gS(l), { state: n } = l, r = Is(n.selection, (c) => c.empty ? l.moveVertically(c, e, t.height) : wu(c, e));
    if (r.eq(n.selection)) return false;
    let a;
    if (t.selfScroll) {
      let c = l.coordsAtPos(n.selection.main.head), f = l.scrollDOM.getBoundingClientRect(), h = f.top + t.marginTop, g = f.bottom - t.marginBottom;
      c && c.top > h && c.bottom < g && (a = P.scrollIntoView(r.main.head, {
        y: "start",
        yMargin: c.top - h
      }));
    }
    return l.dispatch(Ri(n, r), {
      effects: a
    }), true;
  }
  const T1 = (l) => pS(l, false), vm = (l) => pS(l, true);
  function ul(l, e, t) {
    let n = l.lineBlockAt(e.head), r = l.moveToLineBoundary(e, t);
    if (r.head == e.head && r.head != (t ? n.to : n.from) && (r = l.moveToLineBoundary(e, t, false)), !t && r.head == n.from && n.length) {
      let a = /^\s*/.exec(l.state.sliceDoc(n.from, Math.min(n.from + 100, n.to)))[0].length;
      a && e.head != n.from + a && (r = X.cursor(n.from + a));
    }
    return r;
  }
  const HM = (l) => zi(l, (e) => ul(l, e, true)), UM = (l) => zi(l, (e) => ul(l, e, false)), VM = (l) => zi(l, (e) => ul(l, e, !Rt(l))), qM = (l) => zi(l, (e) => ul(l, e, Rt(l))), jM = (l) => zi(l, (e) => X.cursor(l.lineBlockAt(e.head).from, 1)), YM = (l) => zi(l, (e) => X.cursor(l.lineBlockAt(e.head).to, -1));
  function GM(l, e, t) {
    let n = false, r = Is(l.selection, (a) => {
      let c = Wi(l, a.head, -1) || Wi(l, a.head, 1) || a.head > 0 && Wi(l, a.head - 1, 1) || a.head < l.doc.length && Wi(l, a.head + 1, -1);
      if (!c || !c.end) return a;
      n = true;
      let f = c.start.from == a.head ? c.end.to : c.end.from;
      return X.cursor(f);
    });
    return n ? (e(Ri(l, r)), true) : false;
  }
  const KM = ({ state: l, dispatch: e }) => GM(l, e);
  function Mi(l, e) {
    let t = Is(l.state.selection, (n) => {
      let r = e(n);
      return X.range(n.anchor, r.head, r.goalColumn, r.bidiLevel || void 0);
    });
    return t.eq(l.state.selection) ? false : (l.dispatch(Ri(l.state, t)), true);
  }
  function bS(l, e) {
    return Mi(l, (t) => l.moveByChar(t, e));
  }
  const yS = (l) => bS(l, !Rt(l)), vS = (l) => bS(l, Rt(l));
  function SS(l, e) {
    return Mi(l, (t) => l.moveByGroup(t, e));
  }
  const XM = (l) => SS(l, !Rt(l)), QM = (l) => SS(l, Rt(l)), WM = (l) => Mi(l, (e) => xu(l.state, e, !Rt(l))), ZM = (l) => Mi(l, (e) => xu(l.state, e, Rt(l)));
  function wS(l, e) {
    return Mi(l, (t) => l.moveVertically(t, e));
  }
  const xS = (l) => wS(l, false), _S = (l) => wS(l, true);
  function AS(l, e) {
    return Mi(l, (t) => l.moveVertically(t, e, gS(l).height));
  }
  const D1 = (l) => AS(l, false), E1 = (l) => AS(l, true), JM = (l) => Mi(l, (e) => ul(l, e, true)), FM = (l) => Mi(l, (e) => ul(l, e, false)), PM = (l) => Mi(l, (e) => ul(l, e, !Rt(l))), IM = (l) => Mi(l, (e) => ul(l, e, Rt(l))), $M = (l) => Mi(l, (e) => X.cursor(l.lineBlockAt(e.head).from)), eT = (l) => Mi(l, (e) => X.cursor(l.lineBlockAt(e.head).to)), O1 = ({ state: l, dispatch: e }) => (e(Ri(l, {
    anchor: 0
  })), true), B1 = ({ state: l, dispatch: e }) => (e(Ri(l, {
    anchor: l.doc.length
  })), true), R1 = ({ state: l, dispatch: e }) => (e(Ri(l, {
    anchor: l.selection.main.anchor,
    head: 0
  })), true), z1 = ({ state: l, dispatch: e }) => (e(Ri(l, {
    anchor: l.selection.main.anchor,
    head: l.doc.length
  })), true), tT = ({ state: l, dispatch: e }) => (e(l.update({
    selection: {
      anchor: 0,
      head: l.doc.length
    },
    userEvent: "select"
  })), true), iT = ({ state: l, dispatch: e }) => {
    let t = _u(l).map(({ from: n, to: r }) => X.range(n, Math.min(r + 1, l.doc.length)));
    return e(l.update({
      selection: X.create(t),
      userEvent: "select"
    })), true;
  }, nT = ({ state: l, dispatch: e }) => {
    let t = Is(l.selection, (n) => {
      let r = Bt(l), a = r.resolveStack(n.from, 1);
      if (n.empty) {
        let c = r.resolveStack(n.from, -1);
        c.node.from >= a.node.from && c.node.to <= a.node.to && (a = c);
      }
      for (let c = a; c; c = c.next) {
        let { node: f } = c;
        if ((f.from < n.from && f.to >= n.to || f.to > n.to && f.from <= n.from) && c.next) return X.range(f.to, f.from);
      }
      return n;
    });
    return t.eq(l.selection) ? false : (e(Ri(l, t)), true);
  };
  function CS(l, e) {
    let { state: t } = l, n = t.selection, r = t.selection.ranges.slice();
    for (let a of t.selection.ranges) {
      let c = t.doc.lineAt(a.head);
      if (e ? c.to < l.state.doc.length : c.from > 0) for (let f = a; ; ) {
        let h = l.moveVertically(f, e);
        if (h.head < c.from || h.head > c.to) {
          r.some((g) => g.head == h.head) || r.push(h);
          break;
        } else {
          if (h.head == f.head) break;
          f = h;
        }
      }
    }
    return r.length == n.ranges.length ? false : (l.dispatch(Ri(t, X.create(r, r.length - 1))), true);
  }
  const lT = (l) => CS(l, false), sT = (l) => CS(l, true), rT = ({ state: l, dispatch: e }) => {
    let t = l.selection, n = null;
    return t.ranges.length > 1 ? n = X.create([
      t.main
    ]) : t.main.empty || (n = X.create([
      X.cursor(t.main.head)
    ])), n ? (e(Ri(l, n)), true) : false;
  };
  function Ha(l, e) {
    if (l.state.readOnly) return false;
    let t = "delete.selection", { state: n } = l, r = n.changeByRange((a) => {
      let { from: c, to: f } = a;
      if (c == f) {
        let h = e(a);
        h < c ? (t = "delete.backward", h = Ac(l, h, false)) : h > c && (t = "delete.forward", h = Ac(l, h, true)), c = Math.min(c, h), f = Math.max(f, h);
      } else c = Ac(l, c, false), f = Ac(l, f, true);
      return c == f ? {
        range: a
      } : {
        changes: {
          from: c,
          to: f
        },
        range: X.cursor(c, c < a.head ? -1 : 1)
      };
    });
    return r.changes.empty ? false : (l.dispatch(n.update(r, {
      scrollIntoView: true,
      userEvent: t,
      effects: t == "delete.selection" ? P.announce.of(n.phrase("Selection deleted")) : void 0
    })), true);
  }
  function Ac(l, e, t) {
    if (l instanceof P) for (let n of l.state.facet(P.atomicRanges).map((r) => r(l))) n.between(e, e, (r, a) => {
      r < e && a > e && (e = t ? a : r);
    });
    return e;
  }
  const kS = (l, e, t) => Ha(l, (n) => {
    let r = n.from, { state: a } = l, c = a.doc.lineAt(r), f, h;
    if (t && !e && r > c.from && r < c.from + 200 && !/[^ \t]/.test(f = c.text.slice(0, r - c.from))) {
      if (f[f.length - 1] == "	") return r - 1;
      let g = Ps(f, a.tabSize), p = g % eu(a) || eu(a);
      for (let b = 0; b < p && f[f.length - 1 - b] == " "; b++) r--;
      h = r;
    } else h = kt(c.text, r - c.from, e, e) + c.from, h == r && c.number != (e ? a.doc.lines : 1) ? h += e ? 1 : -1 : !e && /[\ufe00-\ufe0f]/.test(c.text.slice(h - c.from, r - c.from)) && (h = kt(c.text, h - c.from, false, false) + c.from);
    return h;
  }), Sm = (l) => kS(l, false, true), MS = (l) => kS(l, true, false), TS = (l, e) => Ha(l, (t) => {
    let n = t.head, { state: r } = l, a = r.doc.lineAt(n), c = r.charCategorizer(n);
    for (let f = null; ; ) {
      if (n == (e ? a.to : a.from)) {
        n == t.head && a.number != (e ? r.doc.lines : 1) && (n += e ? 1 : -1);
        break;
      }
      let h = kt(a.text, n - a.from, e) + a.from, g = a.text.slice(Math.min(n, h) - a.from, Math.max(n, h) - a.from), p = c(g);
      if (f != null && p != f) break;
      (g != " " || n != t.head) && (f = p), n = h;
    }
    return n;
  }), DS = (l) => TS(l, false), aT = (l) => TS(l, true), oT = (l) => Ha(l, (e) => {
    let t = l.lineBlockAt(e.head).to;
    return e.head < t ? t : Math.min(l.state.doc.length, e.head + 1);
  }), cT = (l) => Ha(l, (e) => {
    let t = l.moveToLineBoundary(e, false).head;
    return e.head > t ? t : Math.max(0, e.head - 1);
  }), uT = (l) => Ha(l, (e) => {
    let t = l.moveToLineBoundary(e, true).head;
    return e.head < t ? t : Math.min(l.state.doc.length, e.head + 1);
  }), fT = ({ state: l, dispatch: e }) => {
    if (l.readOnly) return false;
    let t = l.changeByRange((n) => ({
      changes: {
        from: n.from,
        to: n.to,
        insert: Re.of([
          "",
          ""
        ])
      },
      range: X.cursor(n.from)
    }));
    return e(l.update(t, {
      scrollIntoView: true,
      userEvent: "input"
    })), true;
  }, hT = ({ state: l, dispatch: e }) => {
    if (l.readOnly) return false;
    let t = l.changeByRange((n) => {
      if (!n.empty || n.from == 0 || n.from == l.doc.length) return {
        range: n
      };
      let r = n.from, a = l.doc.lineAt(r), c = r == a.from ? r - 1 : kt(a.text, r - a.from, false) + a.from, f = r == a.to ? r + 1 : kt(a.text, r - a.from, true) + a.from;
      return {
        changes: {
          from: c,
          to: f,
          insert: l.doc.slice(r, f).append(l.doc.slice(c, r))
        },
        range: X.cursor(f)
      };
    });
    return t.changes.empty ? false : (e(l.update(t, {
      scrollIntoView: true,
      userEvent: "move.character"
    })), true);
  };
  function _u(l) {
    let e = [], t = -1;
    for (let n of l.selection.ranges) {
      let r = l.doc.lineAt(n.from), a = l.doc.lineAt(n.to);
      if (!n.empty && n.to == a.from && (a = l.doc.lineAt(n.to - 1)), t >= r.number) {
        let c = e[e.length - 1];
        c.to = a.to, c.ranges.push(n);
      } else e.push({
        from: r.from,
        to: a.to,
        ranges: [
          n
        ]
      });
      t = a.number + 1;
    }
    return e;
  }
  function ES(l, e, t) {
    if (l.readOnly) return false;
    let n = [], r = [];
    for (let a of _u(l)) {
      if (t ? a.to == l.doc.length : a.from == 0) continue;
      let c = l.doc.lineAt(t ? a.to + 1 : a.from - 1), f = c.length + 1;
      if (t) {
        n.push({
          from: a.to,
          to: c.to
        }, {
          from: a.from,
          insert: c.text + l.lineBreak
        });
        for (let h of a.ranges) r.push(X.range(Math.min(l.doc.length, h.anchor + f), Math.min(l.doc.length, h.head + f)));
      } else {
        n.push({
          from: c.from,
          to: a.from
        }, {
          from: a.to,
          insert: l.lineBreak + c.text
        });
        for (let h of a.ranges) r.push(X.range(h.anchor - f, h.head - f));
      }
    }
    return n.length ? (e(l.update({
      changes: n,
      scrollIntoView: true,
      selection: X.create(r, l.selection.mainIndex),
      userEvent: "move.line"
    })), true) : false;
  }
  const dT = ({ state: l, dispatch: e }) => ES(l, e, false), mT = ({ state: l, dispatch: e }) => ES(l, e, true);
  function OS(l, e, t) {
    if (l.readOnly) return false;
    let n = [];
    for (let r of _u(l)) t ? n.push({
      from: r.from,
      insert: l.doc.slice(r.from, r.to) + l.lineBreak
    }) : n.push({
      from: r.to,
      insert: l.lineBreak + l.doc.slice(r.from, r.to)
    });
    return e(l.update({
      changes: n,
      scrollIntoView: true,
      userEvent: "input.copyline"
    })), true;
  }
  const gT = ({ state: l, dispatch: e }) => OS(l, e, false), pT = ({ state: l, dispatch: e }) => OS(l, e, true), bT = (l) => {
    if (l.state.readOnly) return false;
    let { state: e } = l, t = e.changes(_u(e).map(({ from: r, to: a }) => (r > 0 ? r-- : a < e.doc.length && a++, {
      from: r,
      to: a
    }))), n = Is(e.selection, (r) => {
      let a;
      if (l.lineWrapping) {
        let c = l.lineBlockAt(r.head), f = l.coordsAtPos(r.head, r.assoc || 1);
        f && (a = c.bottom + l.documentTop - f.bottom + l.defaultLineHeight / 2);
      }
      return l.moveVertically(r, true, a);
    }).map(t);
    return l.dispatch({
      changes: t,
      selection: n,
      scrollIntoView: true,
      userEvent: "delete.line"
    }), true;
  };
  function yT(l, e) {
    if (/\(\)|\[\]|\{\}/.test(l.sliceDoc(e - 1, e + 1))) return {
      from: e,
      to: e
    };
    let t = Bt(l).resolveInner(e), n = t.childBefore(e), r = t.childAfter(e), a;
    return n && r && n.to <= e && r.from >= e && (a = n.type.prop(Ee.closedBy)) && a.indexOf(r.name) > -1 && l.doc.lineAt(n.to).from == l.doc.lineAt(r.from).from && !/\S/.test(l.sliceDoc(n.to, r.from)) ? {
      from: n.to,
      to: r.from
    } : null;
  }
  const N1 = BS(false), vT = BS(true);
  function BS(l) {
    return ({ state: e, dispatch: t }) => {
      if (e.readOnly) return false;
      let n = e.changeByRange((r) => {
        let { from: a, to: c } = r, f = e.doc.lineAt(a), h = !l && a == c && yT(e, a);
        l && (a = c = (c <= f.to ? f : e.doc.lineAt(c)).to);
        let g = new yu(e, {
          simulateBreak: a,
          simulateDoubleBreak: !!h
        }), p = Gm(g, a);
        for (p == null && (p = Ps(/^\s*/.exec(e.doc.lineAt(a).text)[0], e.tabSize)); c < f.to && /\s/.test(f.text[c - f.from]); ) c++;
        h ? { from: a, to: c } = h : a > f.from && a < f.from + 100 && !/\S/.test(f.text.slice(0, a)) && (a = f.from);
        let b = [
          "",
          Aa(e, p)
        ];
        return h && b.push(Aa(e, g.lineIndent(f.from, -1))), {
          changes: {
            from: a,
            to: c,
            insert: Re.of(b)
          },
          range: X.cursor(a + 1 + b[1].length)
        };
      });
      return t(e.update(n, {
        scrollIntoView: true,
        userEvent: "input"
      })), true;
    };
  }
  function Wm(l, e) {
    let t = -1;
    return l.changeByRange((n) => {
      let r = [];
      for (let c = n.from; c <= n.to; ) {
        let f = l.doc.lineAt(c);
        f.number > t && (n.empty || n.to > f.from) && (e(f, r, n), t = f.number), c = f.to + 1;
      }
      let a = l.changes(r);
      return {
        changes: r,
        range: X.range(a.mapPos(n.anchor, 1), a.mapPos(n.head, 1))
      };
    });
  }
  const ST = ({ state: l, dispatch: e }) => {
    if (l.readOnly) return false;
    let t = /* @__PURE__ */ Object.create(null), n = new yu(l, {
      overrideIndentation: (a) => {
        let c = t[a];
        return c ?? -1;
      }
    }), r = Wm(l, (a, c, f) => {
      let h = Gm(n, a.from);
      if (h == null) return;
      /\S/.test(a.text) || (h = 0);
      let g = /^\s*/.exec(a.text)[0], p = Aa(l, h);
      (g != p || f.from < a.from + g.length) && (t[a.from] = h, c.push({
        from: a.from,
        to: a.from + g.length,
        insert: p
      }));
    });
    return r.changes.empty || e(l.update(r, {
      userEvent: "indent"
    })), true;
  }, RS = ({ state: l, dispatch: e }) => l.readOnly ? false : (e(l.update(Wm(l, (t, n) => {
    n.push({
      from: t.from,
      insert: l.facet(bu)
    });
  }), {
    userEvent: "input.indent"
  })), true), zS = ({ state: l, dispatch: e }) => l.readOnly ? false : (e(l.update(Wm(l, (t, n) => {
    let r = /^\s*/.exec(t.text)[0];
    if (!r) return;
    let a = Ps(r, l.tabSize), c = 0, f = Aa(l, Math.max(0, a - eu(l)));
    for (; c < r.length && c < f.length && r.charCodeAt(c) == f.charCodeAt(c); ) c++;
    n.push({
      from: t.from + c,
      to: t.from + r.length,
      insert: f.slice(c)
    });
  }), {
    userEvent: "delete.dedent"
  })), true), wT = (l) => (l.setTabFocusMode(), true), xT = [
    {
      key: "Ctrl-b",
      run: cS,
      shift: yS,
      preventDefault: true
    },
    {
      key: "Ctrl-f",
      run: uS,
      shift: vS
    },
    {
      key: "Ctrl-p",
      run: dS,
      shift: xS
    },
    {
      key: "Ctrl-n",
      run: mS,
      shift: _S
    },
    {
      key: "Ctrl-a",
      run: jM,
      shift: $M
    },
    {
      key: "Ctrl-e",
      run: YM,
      shift: eT
    },
    {
      key: "Ctrl-d",
      run: MS
    },
    {
      key: "Ctrl-h",
      run: Sm
    },
    {
      key: "Ctrl-k",
      run: oT
    },
    {
      key: "Ctrl-Alt-h",
      run: DS
    },
    {
      key: "Ctrl-o",
      run: fT
    },
    {
      key: "Ctrl-t",
      run: hT
    },
    {
      key: "Ctrl-v",
      run: vm
    }
  ], _T = [
    {
      key: "ArrowLeft",
      run: cS,
      shift: yS,
      preventDefault: true
    },
    {
      key: "Mod-ArrowLeft",
      mac: "Alt-ArrowLeft",
      run: BM,
      shift: XM,
      preventDefault: true
    },
    {
      mac: "Cmd-ArrowLeft",
      run: VM,
      shift: PM,
      preventDefault: true
    },
    {
      key: "ArrowRight",
      run: uS,
      shift: vS,
      preventDefault: true
    },
    {
      key: "Mod-ArrowRight",
      mac: "Alt-ArrowRight",
      run: RM,
      shift: QM,
      preventDefault: true
    },
    {
      mac: "Cmd-ArrowRight",
      run: qM,
      shift: IM,
      preventDefault: true
    },
    {
      key: "ArrowUp",
      run: dS,
      shift: xS,
      preventDefault: true
    },
    {
      mac: "Cmd-ArrowUp",
      run: O1,
      shift: R1
    },
    {
      mac: "Ctrl-ArrowUp",
      run: T1,
      shift: D1
    },
    {
      key: "ArrowDown",
      run: mS,
      shift: _S,
      preventDefault: true
    },
    {
      mac: "Cmd-ArrowDown",
      run: B1,
      shift: z1
    },
    {
      mac: "Ctrl-ArrowDown",
      run: vm,
      shift: E1
    },
    {
      key: "PageUp",
      run: T1,
      shift: D1
    },
    {
      key: "PageDown",
      run: vm,
      shift: E1
    },
    {
      key: "Home",
      run: UM,
      shift: FM,
      preventDefault: true
    },
    {
      key: "Mod-Home",
      run: O1,
      shift: R1
    },
    {
      key: "End",
      run: HM,
      shift: JM,
      preventDefault: true
    },
    {
      key: "Mod-End",
      run: B1,
      shift: z1
    },
    {
      key: "Enter",
      run: N1,
      shift: N1
    },
    {
      key: "Mod-a",
      run: tT
    },
    {
      key: "Backspace",
      run: Sm,
      shift: Sm,
      preventDefault: true
    },
    {
      key: "Delete",
      run: MS,
      preventDefault: true
    },
    {
      key: "Mod-Backspace",
      mac: "Alt-Backspace",
      run: DS,
      preventDefault: true
    },
    {
      key: "Mod-Delete",
      mac: "Alt-Delete",
      run: aT,
      preventDefault: true
    },
    {
      mac: "Mod-Backspace",
      run: cT,
      preventDefault: true
    },
    {
      mac: "Mod-Delete",
      run: uT,
      preventDefault: true
    }
  ].concat(xT.map((l) => ({
    mac: l.key,
    run: l.run,
    shift: l.shift
  }))), AT = [
    {
      key: "Alt-ArrowLeft",
      mac: "Ctrl-ArrowLeft",
      run: NM,
      shift: WM
    },
    {
      key: "Alt-ArrowRight",
      mac: "Ctrl-ArrowRight",
      run: LM,
      shift: ZM
    },
    {
      key: "Alt-ArrowUp",
      run: dT
    },
    {
      key: "Shift-Alt-ArrowUp",
      run: gT
    },
    {
      key: "Alt-ArrowDown",
      run: mT
    },
    {
      key: "Shift-Alt-ArrowDown",
      run: pT
    },
    {
      key: "Mod-Alt-ArrowUp",
      run: lT
    },
    {
      key: "Mod-Alt-ArrowDown",
      run: sT
    },
    {
      key: "Escape",
      run: rT
    },
    {
      key: "Mod-Enter",
      run: vT
    },
    {
      key: "Alt-l",
      mac: "Ctrl-l",
      run: iT
    },
    {
      key: "Mod-i",
      run: nT,
      preventDefault: true
    },
    {
      key: "Mod-[",
      run: zS
    },
    {
      key: "Mod-]",
      run: RS
    },
    {
      key: "Mod-Alt-\\",
      run: ST
    },
    {
      key: "Shift-Mod-k",
      run: bT
    },
    {
      key: "Shift-Mod-\\",
      run: KM
    },
    {
      key: "Mod-/",
      run: dM
    },
    {
      key: "Alt-A",
      run: gM
    },
    {
      key: "Ctrl-m",
      mac: "Shift-Alt-m",
      run: wT
    }
  ].concat(_T), CT = {
    key: "Tab",
    run: RS,
    shift: zS
  }, L1 = typeof String.prototype.normalize == "function" ? (l) => l.normalize("NFKD") : (l) => l;
  class Js {
    constructor(e, t, n = 0, r = e.length, a, c) {
      this.test = c, this.value = {
        from: 0,
        to: 0
      }, this.done = false, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = e.iterRange(n, r), this.bufferStart = n, this.normalize = a ? (f) => a(L1(f)) : L1, this.query = this.normalize(t);
    }
    peek() {
      if (this.bufferPos == this.buffer.length) {
        if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
        this.bufferPos = 0, this.buffer = this.iter.value;
      }
      return Wt(this.buffer, this.bufferPos);
    }
    next() {
      for (; this.matches.length; ) this.matches.pop();
      return this.nextOverlapping();
    }
    nextOverlapping() {
      for (; ; ) {
        let e = this.peek();
        if (e < 0) return this.done = true, this;
        let t = Cm(e), n = this.bufferStart + this.bufferPos;
        this.bufferPos += Ki(e);
        let r = this.normalize(t);
        if (r.length) for (let a = 0, c = n; ; a++) {
          let f = r.charCodeAt(a), h = this.match(f, c, this.bufferPos + this.bufferStart);
          if (a == r.length - 1) {
            if (h) return this.value = h, this;
            break;
          }
          c == n && a < t.length && t.charCodeAt(a) == f && c++;
        }
      }
    }
    match(e, t, n) {
      let r = null;
      for (let a = 0; a < this.matches.length; a += 2) {
        let c = this.matches[a], f = false;
        this.query.charCodeAt(c) == e && (c == this.query.length - 1 ? r = {
          from: this.matches[a + 1],
          to: n
        } : (this.matches[a]++, f = true)), f || (this.matches.splice(a, 2), a -= 2);
      }
      return this.query.charCodeAt(0) == e && (this.query.length == 1 ? r = {
        from: t,
        to: n
      } : this.matches.push(1, t)), r && this.test && !this.test(r.from, r.to, this.buffer, this.bufferStart) && (r = null), r;
    }
  }
  typeof Symbol < "u" && (Js.prototype[Symbol.iterator] = function() {
    return this;
  });
  const NS = {
    from: -1,
    to: -1,
    match: /.*/.exec("")
  }, Zm = "gm" + (/x/.unicode == null ? "" : "u");
  class LS {
    constructor(e, t, n, r = 0, a = e.length) {
      if (this.text = e, this.to = a, this.curLine = "", this.done = false, this.value = NS, /\\[sWDnr]|\n|\r|\[\^/.test(t)) return new HS(e, t, n, r, a);
      this.re = new RegExp(t, Zm + ((n == null ? void 0 : n.ignoreCase) ? "i" : "")), this.test = n == null ? void 0 : n.test, this.iter = e.iter();
      let c = e.lineAt(r);
      this.curLineStart = c.from, this.matchPos = lu(e, r), this.getLine(this.curLineStart);
    }
    getLine(e) {
      this.iter.next(e), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next());
    }
    nextLine() {
      this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0);
    }
    next() {
      for (let e = this.matchPos - this.curLineStart; ; ) {
        this.re.lastIndex = e;
        let t = this.matchPos <= this.to && this.re.exec(this.curLine);
        if (t) {
          let n = this.curLineStart + t.index, r = n + t[0].length;
          if (this.matchPos = lu(this.text, r + (n == r ? 1 : 0)), n == this.curLineStart + this.curLine.length && this.nextLine(), (n < r || n > this.value.to) && (!this.test || this.test(n, r, t))) return this.value = {
            from: n,
            to: r,
            match: t
          }, this;
          e = this.matchPos - this.curLineStart;
        } else if (this.curLineStart + this.curLine.length < this.to) this.nextLine(), e = 0;
        else return this.done = true, this;
      }
    }
  }
  const vd = /* @__PURE__ */ new WeakMap();
  class Us {
    constructor(e, t) {
      this.from = e, this.text = t;
    }
    get to() {
      return this.from + this.text.length;
    }
    static get(e, t, n) {
      let r = vd.get(e);
      if (!r || r.from >= n || r.to <= t) {
        let f = new Us(t, e.sliceString(t, n));
        return vd.set(e, f), f;
      }
      if (r.from == t && r.to == n) return r;
      let { text: a, from: c } = r;
      return c > t && (a = e.sliceString(t, c) + a, c = t), r.to < n && (a += e.sliceString(r.to, n)), vd.set(e, new Us(c, a)), new Us(t, a.slice(t - c, n - c));
    }
  }
  class HS {
    constructor(e, t, n, r, a) {
      this.text = e, this.to = a, this.done = false, this.value = NS, this.matchPos = lu(e, r), this.re = new RegExp(t, Zm + ((n == null ? void 0 : n.ignoreCase) ? "i" : "")), this.test = n == null ? void 0 : n.test, this.flat = Us.get(e, r, this.chunkEnd(r + 5e3));
    }
    chunkEnd(e) {
      return e >= this.to ? this.to : this.text.lineAt(e).to;
    }
    next() {
      for (; ; ) {
        let e = this.re.lastIndex = this.matchPos - this.flat.from, t = this.re.exec(this.flat.text);
        if (t && !t[0] && t.index == e && (this.re.lastIndex = e + 1, t = this.re.exec(this.flat.text)), t) {
          let n = this.flat.from + t.index, r = n + t[0].length;
          if ((this.flat.to >= this.to || t.index + t[0].length <= this.flat.text.length - 10) && (!this.test || this.test(n, r, t))) return this.value = {
            from: n,
            to: r,
            match: t
          }, this.matchPos = lu(this.text, r + (n == r ? 1 : 0)), this;
        }
        if (this.flat.to == this.to) return this.done = true, this;
        this.flat = Us.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
      }
    }
  }
  typeof Symbol < "u" && (LS.prototype[Symbol.iterator] = HS.prototype[Symbol.iterator] = function() {
    return this;
  });
  function kT(l) {
    try {
      return new RegExp(l, Zm), true;
    } catch {
      return false;
    }
  }
  function lu(l, e) {
    if (e >= l.length) return e;
    let t = l.lineAt(e), n;
    for (; e < t.to && (n = t.text.charCodeAt(e - t.from)) >= 56320 && n < 57344; ) e++;
    return e;
  }
  function wm(l) {
    let e = String(l.state.doc.lineAt(l.state.selection.main.head).number), t = Ke("input", {
      class: "cm-textfield",
      name: "line",
      value: e
    }), n = Ke("form", {
      class: "cm-gotoLine",
      onkeydown: (a) => {
        a.keyCode == 27 ? (a.preventDefault(), l.dispatch({
          effects: ha.of(false)
        }), l.focus()) : a.keyCode == 13 && (a.preventDefault(), r());
      },
      onsubmit: (a) => {
        a.preventDefault(), r();
      }
    }, Ke("label", l.state.phrase("Go to line"), ": ", t), " ", Ke("button", {
      class: "cm-button",
      type: "submit"
    }, l.state.phrase("go")), Ke("button", {
      name: "close",
      onclick: () => {
        l.dispatch({
          effects: ha.of(false)
        }), l.focus();
      },
      "aria-label": l.state.phrase("close"),
      type: "button"
    }, [
      "\xD7"
    ]));
    function r() {
      let a = /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(t.value);
      if (!a) return;
      let { state: c } = l, f = c.doc.lineAt(c.selection.main.head), [, h, g, p, b] = a, v = p ? +p.slice(1) : 0, S = g ? +g : f.number;
      if (g && b) {
        let k = S / 100;
        h && (k = k * (h == "-" ? -1 : 1) + f.number / c.doc.lines), S = Math.round(c.doc.lines * k);
      } else g && h && (S = S * (h == "-" ? -1 : 1) + f.number);
      let x = c.doc.line(Math.max(1, Math.min(c.doc.lines, S))), _ = X.cursor(x.from + Math.max(0, Math.min(v, x.length)));
      l.dispatch({
        effects: [
          ha.of(false),
          P.scrollIntoView(_.from, {
            y: "center"
          })
        ],
        selection: _
      }), l.focus();
    }
    return {
      dom: n
    };
  }
  const ha = we.define(), H1 = Mt.define({
    create() {
      return true;
    },
    update(l, e) {
      for (let t of e.effects) t.is(ha) && (l = t.value);
      return l;
    },
    provide: (l) => wa.from(l, (e) => e ? wm : null)
  }), MT = (l) => {
    let e = Sa(l, wm);
    if (!e) {
      let t = [
        ha.of(true)
      ];
      l.state.field(H1, false) == null && t.push(we.appendConfig.of([
        H1,
        TT
      ])), l.dispatch({
        effects: t
      }), e = Sa(l, wm);
    }
    return e && e.dom.querySelector("input").select(), true;
  }, TT = P.baseTheme({
    ".cm-panel.cm-gotoLine": {
      padding: "2px 6px 4px",
      position: "relative",
      "& label": {
        fontSize: "80%"
      },
      "& [name=close]": {
        position: "absolute",
        top: "0",
        bottom: "0",
        right: "4px",
        backgroundColor: "inherit",
        border: "none",
        font: "inherit",
        padding: "0"
      }
    }
  }), DT = {
    highlightWordAroundCursor: false,
    minSelectionLength: 1,
    maxMatches: 100,
    wholeWords: false
  }, ET = te.define({
    combine(l) {
      return $i(l, DT, {
        highlightWordAroundCursor: (e, t) => e || t,
        minSelectionLength: Math.min,
        maxMatches: Math.min
      });
    }
  });
  function OT(l) {
    return [
      LT,
      NT
    ];
  }
  const BT = ce.mark({
    class: "cm-selectionMatch"
  }), RT = ce.mark({
    class: "cm-selectionMatch cm-selectionMatch-main"
  });
  function U1(l, e, t, n) {
    return (t == 0 || l(e.sliceDoc(t - 1, t)) != Ie.Word) && (n == e.doc.length || l(e.sliceDoc(n, n + 1)) != Ie.Word);
  }
  function zT(l, e, t, n) {
    return l(e.sliceDoc(t, t + 1)) == Ie.Word && l(e.sliceDoc(n - 1, n)) == Ie.Word;
  }
  const NT = it.fromClass(class {
    constructor(l) {
      this.decorations = this.getDeco(l);
    }
    update(l) {
      (l.selectionSet || l.docChanged || l.viewportChanged) && (this.decorations = this.getDeco(l.view));
    }
    getDeco(l) {
      let e = l.state.facet(ET), { state: t } = l, n = t.selection;
      if (n.ranges.length > 1) return ce.none;
      let r = n.main, a, c = null;
      if (r.empty) {
        if (!e.highlightWordAroundCursor) return ce.none;
        let h = t.wordAt(r.head);
        if (!h) return ce.none;
        c = t.charCategorizer(r.head), a = t.sliceDoc(h.from, h.to);
      } else {
        let h = r.to - r.from;
        if (h < e.minSelectionLength || h > 200) return ce.none;
        if (e.wholeWords) {
          if (a = t.sliceDoc(r.from, r.to), c = t.charCategorizer(r.head), !(U1(c, t, r.from, r.to) && zT(c, t, r.from, r.to))) return ce.none;
        } else if (a = t.sliceDoc(r.from, r.to), !a) return ce.none;
      }
      let f = [];
      for (let h of l.visibleRanges) {
        let g = new Js(t.doc, a, h.from, h.to);
        for (; !g.next().done; ) {
          let { from: p, to: b } = g.value;
          if ((!c || U1(c, t, p, b)) && (r.empty && p <= r.from && b >= r.to ? f.push(RT.range(p, b)) : (p >= r.to || b <= r.from) && f.push(BT.range(p, b)), f.length > e.maxMatches)) return ce.none;
        }
      }
      return ce.set(f);
    }
  }, {
    decorations: (l) => l.decorations
  }), LT = P.baseTheme({
    ".cm-selectionMatch": {
      backgroundColor: "#99ff7780"
    },
    ".cm-searchMatch .cm-selectionMatch": {
      backgroundColor: "transparent"
    }
  }), HT = ({ state: l, dispatch: e }) => {
    let { selection: t } = l, n = X.create(t.ranges.map((r) => l.wordAt(r.head) || X.cursor(r.head)), t.mainIndex);
    return n.eq(t) ? false : (e(l.update({
      selection: n
    })), true);
  };
  function UT(l, e) {
    let { main: t, ranges: n } = l.selection, r = l.wordAt(t.head), a = r && r.from == t.from && r.to == t.to;
    for (let c = false, f = new Js(l.doc, e, n[n.length - 1].to); ; ) if (f.next(), f.done) {
      if (c) return null;
      f = new Js(l.doc, e, 0, Math.max(0, n[n.length - 1].from - 1)), c = true;
    } else {
      if (c && n.some((h) => h.from == f.value.from)) continue;
      if (a) {
        let h = l.wordAt(f.value.from);
        if (!h || h.from != f.value.from || h.to != f.value.to) continue;
      }
      return f.value;
    }
  }
  const VT = ({ state: l, dispatch: e }) => {
    let { ranges: t } = l.selection;
    if (t.some((a) => a.from === a.to)) return HT({
      state: l,
      dispatch: e
    });
    let n = l.sliceDoc(t[0].from, t[0].to);
    if (l.selection.ranges.some((a) => l.sliceDoc(a.from, a.to) != n)) return false;
    let r = UT(l, n);
    return r ? (e(l.update({
      selection: l.selection.addRange(X.range(r.from, r.to), false),
      effects: P.scrollIntoView(r.to)
    })), true) : false;
  }, $s = te.define({
    combine(l) {
      return $i(l, {
        top: false,
        caseSensitive: false,
        literal: false,
        regexp: false,
        wholeWord: false,
        createPanel: (e) => new PT(e),
        scrollToMatch: (e) => P.scrollIntoView(e)
      });
    }
  });
  class US {
    constructor(e) {
      this.search = e.search, this.caseSensitive = !!e.caseSensitive, this.literal = !!e.literal, this.regexp = !!e.regexp, this.replace = e.replace || "", this.valid = !!this.search && (!this.regexp || kT(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!e.wholeWord;
    }
    unquote(e) {
      return this.literal ? e : e.replace(/\\([nrt\\])/g, (t, n) => n == "n" ? `
` : n == "r" ? "\r" : n == "t" ? "	" : "\\");
    }
    eq(e) {
      return this.search == e.search && this.replace == e.replace && this.caseSensitive == e.caseSensitive && this.regexp == e.regexp && this.wholeWord == e.wholeWord;
    }
    create() {
      return this.regexp ? new GT(this) : new jT(this);
    }
    getCursor(e, t = 0, n) {
      let r = e.doc ? e : De.create({
        doc: e
      });
      return n == null && (n = r.doc.length), this.regexp ? Es(this, r, t, n) : Ds(this, r, t, n);
    }
  }
  class VS {
    constructor(e) {
      this.spec = e;
    }
  }
  function Ds(l, e, t, n) {
    return new Js(e.doc, l.unquoted, t, n, l.caseSensitive ? void 0 : (r) => r.toLowerCase(), l.wholeWord ? qT(e.doc, e.charCategorizer(e.selection.main.head)) : void 0);
  }
  function qT(l, e) {
    return (t, n, r, a) => ((a > t || a + r.length < n) && (a = Math.max(0, t - 2), r = l.sliceString(a, Math.min(l.length, n + 2))), (e(su(r, t - a)) != Ie.Word || e(ru(r, t - a)) != Ie.Word) && (e(ru(r, n - a)) != Ie.Word || e(su(r, n - a)) != Ie.Word));
  }
  class jT extends VS {
    constructor(e) {
      super(e);
    }
    nextMatch(e, t, n) {
      let r = Ds(this.spec, e, n, e.doc.length).nextOverlapping();
      if (r.done) {
        let a = Math.min(e.doc.length, t + this.spec.unquoted.length);
        r = Ds(this.spec, e, 0, a).nextOverlapping();
      }
      return r.done || r.value.from == t && r.value.to == n ? null : r.value;
    }
    prevMatchInRange(e, t, n) {
      for (let r = n; ; ) {
        let a = Math.max(t, r - 1e4 - this.spec.unquoted.length), c = Ds(this.spec, e, a, r), f = null;
        for (; !c.nextOverlapping().done; ) f = c.value;
        if (f) return f;
        if (a == t) return null;
        r -= 1e4;
      }
    }
    prevMatch(e, t, n) {
      let r = this.prevMatchInRange(e, 0, t);
      return r || (r = this.prevMatchInRange(e, Math.max(0, n - this.spec.unquoted.length), e.doc.length)), r && (r.from != t || r.to != n) ? r : null;
    }
    getReplacement(e) {
      return this.spec.unquote(this.spec.replace);
    }
    matchAll(e, t) {
      let n = Ds(this.spec, e, 0, e.doc.length), r = [];
      for (; !n.next().done; ) {
        if (r.length >= t) return null;
        r.push(n.value);
      }
      return r;
    }
    highlight(e, t, n, r) {
      let a = Ds(this.spec, e, Math.max(0, t - this.spec.unquoted.length), Math.min(n + this.spec.unquoted.length, e.doc.length));
      for (; !a.next().done; ) r(a.value.from, a.value.to);
    }
  }
  function Es(l, e, t, n) {
    return new LS(e.doc, l.search, {
      ignoreCase: !l.caseSensitive,
      test: l.wholeWord ? YT(e.charCategorizer(e.selection.main.head)) : void 0
    }, t, n);
  }
  function su(l, e) {
    return l.slice(kt(l, e, false), e);
  }
  function ru(l, e) {
    return l.slice(e, kt(l, e));
  }
  function YT(l) {
    return (e, t, n) => !n[0].length || (l(su(n.input, n.index)) != Ie.Word || l(ru(n.input, n.index)) != Ie.Word) && (l(ru(n.input, n.index + n[0].length)) != Ie.Word || l(su(n.input, n.index + n[0].length)) != Ie.Word);
  }
  class GT extends VS {
    nextMatch(e, t, n) {
      let r = Es(this.spec, e, n, e.doc.length).next();
      return r.done && (r = Es(this.spec, e, 0, t).next()), r.done ? null : r.value;
    }
    prevMatchInRange(e, t, n) {
      for (let r = 1; ; r++) {
        let a = Math.max(t, n - r * 1e4), c = Es(this.spec, e, a, n), f = null;
        for (; !c.next().done; ) f = c.value;
        if (f && (a == t || f.from > a + 10)) return f;
        if (a == t) return null;
      }
    }
    prevMatch(e, t, n) {
      return this.prevMatchInRange(e, 0, t) || this.prevMatchInRange(e, n, e.doc.length);
    }
    getReplacement(e) {
      return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (t, n) => {
        if (n == "&") return e.match[0];
        if (n == "$") return "$";
        for (let r = n.length; r > 0; r--) {
          let a = +n.slice(0, r);
          if (a > 0 && a < e.match.length) return e.match[a] + n.slice(r);
        }
        return t;
      });
    }
    matchAll(e, t) {
      let n = Es(this.spec, e, 0, e.doc.length), r = [];
      for (; !n.next().done; ) {
        if (r.length >= t) return null;
        r.push(n.value);
      }
      return r;
    }
    highlight(e, t, n, r) {
      let a = Es(this.spec, e, Math.max(0, t - 250), Math.min(n + 250, e.doc.length));
      for (; !a.next().done; ) r(a.value.from, a.value.to);
    }
  }
  const Ca = we.define(), Jm = we.define(), nl = Mt.define({
    create(l) {
      return new Sd(xm(l).create(), null);
    },
    update(l, e) {
      for (let t of e.effects) t.is(Ca) ? l = new Sd(t.value.create(), l.panel) : t.is(Jm) && (l = new Sd(l.query, t.value ? Fm : null));
      return l;
    },
    provide: (l) => wa.from(l, (e) => e.panel)
  });
  class Sd {
    constructor(e, t) {
      this.query = e, this.panel = t;
    }
  }
  const KT = ce.mark({
    class: "cm-searchMatch"
  }), XT = ce.mark({
    class: "cm-searchMatch cm-searchMatch-selected"
  }), QT = it.fromClass(class {
    constructor(l) {
      this.view = l, this.decorations = this.highlight(l.state.field(nl));
    }
    update(l) {
      let e = l.state.field(nl);
      (e != l.startState.field(nl) || l.docChanged || l.selectionSet || l.viewportChanged) && (this.decorations = this.highlight(e));
    }
    highlight({ query: l, panel: e }) {
      if (!e || !l.spec.valid) return ce.none;
      let { view: t } = this, n = new xn();
      for (let r = 0, a = t.visibleRanges, c = a.length; r < c; r++) {
        let { from: f, to: h } = a[r];
        for (; r < c - 1 && h > a[r + 1].from - 500; ) h = a[++r].to;
        l.highlight(t.state, f, h, (g, p) => {
          let b = t.state.selection.ranges.some((v) => v.from == g && v.to == p);
          n.add(g, p, b ? XT : KT);
        });
      }
      return n.finish();
    }
  }, {
    decorations: (l) => l.decorations
  });
  function Ua(l) {
    return (e) => {
      let t = e.state.field(nl, false);
      return t && t.query.spec.valid ? l(e, t) : YS(e);
    };
  }
  const au = Ua((l, { query: e }) => {
    let { to: t } = l.state.selection.main, n = e.nextMatch(l.state, t, t);
    if (!n) return false;
    let r = X.single(n.from, n.to), a = l.state.facet($s);
    return l.dispatch({
      selection: r,
      effects: [
        Pm(l, n),
        a.scrollToMatch(r.main, l)
      ],
      userEvent: "select.search"
    }), jS(l), true;
  }), ou = Ua((l, { query: e }) => {
    let { state: t } = l, { from: n } = t.selection.main, r = e.prevMatch(t, n, n);
    if (!r) return false;
    let a = X.single(r.from, r.to), c = l.state.facet($s);
    return l.dispatch({
      selection: a,
      effects: [
        Pm(l, r),
        c.scrollToMatch(a.main, l)
      ],
      userEvent: "select.search"
    }), jS(l), true;
  }), WT = Ua((l, { query: e }) => {
    let t = e.matchAll(l.state, 1e3);
    return !t || !t.length ? false : (l.dispatch({
      selection: X.create(t.map((n) => X.range(n.from, n.to))),
      userEvent: "select.search.matches"
    }), true);
  }), ZT = ({ state: l, dispatch: e }) => {
    let t = l.selection;
    if (t.ranges.length > 1 || t.main.empty) return false;
    let { from: n, to: r } = t.main, a = [], c = 0;
    for (let f = new Js(l.doc, l.sliceDoc(n, r)); !f.next().done; ) {
      if (a.length > 1e3) return false;
      f.value.from == n && (c = a.length), a.push(X.range(f.value.from, f.value.to));
    }
    return e(l.update({
      selection: X.create(a, c),
      userEvent: "select.search.matches"
    })), true;
  }, V1 = Ua((l, { query: e }) => {
    let { state: t } = l, { from: n, to: r } = t.selection.main;
    if (t.readOnly) return false;
    let a = e.nextMatch(t, n, n);
    if (!a) return false;
    let c = a, f = [], h, g, p = [];
    c.from == n && c.to == r && (g = t.toText(e.getReplacement(c)), f.push({
      from: c.from,
      to: c.to,
      insert: g
    }), c = e.nextMatch(t, c.from, c.to), p.push(P.announce.of(t.phrase("replaced match on line $", t.doc.lineAt(n).number) + ".")));
    let b = l.state.changes(f);
    return c && (h = X.single(c.from, c.to).map(b), p.push(Pm(l, c)), p.push(t.facet($s).scrollToMatch(h.main, l))), l.dispatch({
      changes: b,
      selection: h,
      effects: p,
      userEvent: "input.replace"
    }), true;
  }), JT = Ua((l, { query: e }) => {
    if (l.state.readOnly) return false;
    let t = e.matchAll(l.state, 1e9).map((r) => {
      let { from: a, to: c } = r;
      return {
        from: a,
        to: c,
        insert: e.getReplacement(r)
      };
    });
    if (!t.length) return false;
    let n = l.state.phrase("replaced $ matches", t.length) + ".";
    return l.dispatch({
      changes: t,
      effects: P.announce.of(n),
      userEvent: "input.replace.all"
    }), true;
  });
  function Fm(l) {
    return l.state.facet($s).createPanel(l);
  }
  function xm(l, e) {
    var t, n, r, a, c;
    let f = l.selection.main, h = f.empty || f.to > f.from + 100 ? "" : l.sliceDoc(f.from, f.to);
    if (e && !h) return e;
    let g = l.facet($s);
    return new US({
      search: ((t = e == null ? void 0 : e.literal) !== null && t !== void 0 ? t : g.literal) ? h : h.replace(/\n/g, "\\n"),
      caseSensitive: (n = e == null ? void 0 : e.caseSensitive) !== null && n !== void 0 ? n : g.caseSensitive,
      literal: (r = e == null ? void 0 : e.literal) !== null && r !== void 0 ? r : g.literal,
      regexp: (a = e == null ? void 0 : e.regexp) !== null && a !== void 0 ? a : g.regexp,
      wholeWord: (c = e == null ? void 0 : e.wholeWord) !== null && c !== void 0 ? c : g.wholeWord
    });
  }
  function qS(l) {
    let e = Sa(l, Fm);
    return e && e.dom.querySelector("[main-field]");
  }
  function jS(l) {
    let e = qS(l);
    e && e == l.root.activeElement && e.select();
  }
  const YS = (l) => {
    let e = l.state.field(nl, false);
    if (e && e.panel) {
      let t = qS(l);
      if (t && t != l.root.activeElement) {
        let n = xm(l.state, e.query.spec);
        n.valid && l.dispatch({
          effects: Ca.of(n)
        }), t.focus(), t.select();
      }
    } else l.dispatch({
      effects: [
        Jm.of(true),
        e ? Ca.of(xm(l.state, e.query.spec)) : we.appendConfig.of($T)
      ]
    });
    return true;
  }, GS = (l) => {
    let e = l.state.field(nl, false);
    if (!e || !e.panel) return false;
    let t = Sa(l, Fm);
    return t && t.dom.contains(l.root.activeElement) && l.focus(), l.dispatch({
      effects: Jm.of(false)
    }), true;
  }, FT = [
    {
      key: "Mod-f",
      run: YS,
      scope: "editor search-panel"
    },
    {
      key: "F3",
      run: au,
      shift: ou,
      scope: "editor search-panel",
      preventDefault: true
    },
    {
      key: "Mod-g",
      run: au,
      shift: ou,
      scope: "editor search-panel",
      preventDefault: true
    },
    {
      key: "Escape",
      run: GS,
      scope: "editor search-panel"
    },
    {
      key: "Mod-Shift-l",
      run: ZT
    },
    {
      key: "Mod-Alt-g",
      run: MT
    },
    {
      key: "Mod-d",
      run: VT,
      preventDefault: true
    }
  ];
  class PT {
    constructor(e) {
      this.view = e;
      let t = this.query = e.state.field(nl).query.spec;
      this.commit = this.commit.bind(this), this.searchField = Ke("input", {
        value: t.search,
        placeholder: ai(e, "Find"),
        "aria-label": ai(e, "Find"),
        class: "cm-textfield",
        name: "search",
        form: "",
        "main-field": "true",
        onchange: this.commit,
        onkeyup: this.commit
      }), this.replaceField = Ke("input", {
        value: t.replace,
        placeholder: ai(e, "Replace"),
        "aria-label": ai(e, "Replace"),
        class: "cm-textfield",
        name: "replace",
        form: "",
        onchange: this.commit,
        onkeyup: this.commit
      }), this.caseField = Ke("input", {
        type: "checkbox",
        name: "case",
        form: "",
        checked: t.caseSensitive,
        onchange: this.commit
      }), this.reField = Ke("input", {
        type: "checkbox",
        name: "re",
        form: "",
        checked: t.regexp,
        onchange: this.commit
      }), this.wordField = Ke("input", {
        type: "checkbox",
        name: "word",
        form: "",
        checked: t.wholeWord,
        onchange: this.commit
      });
      function n(r, a, c) {
        return Ke("button", {
          class: "cm-button",
          name: r,
          onclick: a,
          type: "button"
        }, c);
      }
      this.dom = Ke("div", {
        onkeydown: (r) => this.keydown(r),
        class: "cm-search"
      }, [
        this.searchField,
        n("next", () => au(e), [
          ai(e, "next")
        ]),
        n("prev", () => ou(e), [
          ai(e, "previous")
        ]),
        n("select", () => WT(e), [
          ai(e, "all")
        ]),
        Ke("label", null, [
          this.caseField,
          ai(e, "match case")
        ]),
        Ke("label", null, [
          this.reField,
          ai(e, "regexp")
        ]),
        Ke("label", null, [
          this.wordField,
          ai(e, "by word")
        ]),
        ...e.state.readOnly ? [] : [
          Ke("br"),
          this.replaceField,
          n("replace", () => V1(e), [
            ai(e, "replace")
          ]),
          n("replaceAll", () => JT(e), [
            ai(e, "replace all")
          ])
        ],
        Ke("button", {
          name: "close",
          onclick: () => GS(e),
          "aria-label": ai(e, "close"),
          type: "button"
        }, [
          "\xD7"
        ])
      ]);
    }
    commit() {
      let e = new US({
        search: this.searchField.value,
        caseSensitive: this.caseField.checked,
        regexp: this.reField.checked,
        wholeWord: this.wordField.checked,
        replace: this.replaceField.value
      });
      e.eq(this.query) || (this.query = e, this.view.dispatch({
        effects: Ca.of(e)
      }));
    }
    keydown(e) {
      tk(this.view, e, "search-panel") ? e.preventDefault() : e.keyCode == 13 && e.target == this.searchField ? (e.preventDefault(), (e.shiftKey ? ou : au)(this.view)) : e.keyCode == 13 && e.target == this.replaceField && (e.preventDefault(), V1(this.view));
    }
    update(e) {
      for (let t of e.transactions) for (let n of t.effects) n.is(Ca) && !n.value.eq(this.query) && this.setQuery(n.value);
    }
    setQuery(e) {
      this.query = e, this.searchField.value = e.search, this.replaceField.value = e.replace, this.caseField.checked = e.caseSensitive, this.reField.checked = e.regexp, this.wordField.checked = e.wholeWord;
    }
    mount() {
      this.searchField.select();
    }
    get pos() {
      return 80;
    }
    get top() {
      return this.view.state.facet($s).top;
    }
  }
  function ai(l, e) {
    return l.state.phrase(e);
  }
  const Cc = 30, kc = /[\s\.,:;?!]/;
  function Pm(l, { from: e, to: t }) {
    let n = l.state.doc.lineAt(e), r = l.state.doc.lineAt(t).to, a = Math.max(n.from, e - Cc), c = Math.min(r, t + Cc), f = l.state.sliceDoc(a, c);
    if (a != n.from) {
      for (let h = 0; h < Cc; h++) if (!kc.test(f[h + 1]) && kc.test(f[h])) {
        f = f.slice(h);
        break;
      }
    }
    if (c != r) {
      for (let h = f.length - 1; h > f.length - Cc; h--) if (!kc.test(f[h - 1]) && kc.test(f[h])) {
        f = f.slice(0, h);
        break;
      }
    }
    return P.announce.of(`${l.state.phrase("current match")}. ${f} ${l.state.phrase("on line")} ${n.number}.`);
  }
  const IT = P.baseTheme({
    ".cm-panel.cm-search": {
      padding: "2px 6px 4px",
      position: "relative",
      "& [name=close]": {
        position: "absolute",
        top: "0",
        right: "4px",
        backgroundColor: "inherit",
        border: "none",
        font: "inherit",
        padding: 0,
        margin: 0
      },
      "& input, & button, & label": {
        margin: ".2em .6em .2em 0"
      },
      "& input[type=checkbox]": {
        marginRight: ".2em"
      },
      "& label": {
        fontSize: "80%",
        whiteSpace: "pre"
      }
    },
    "&light .cm-searchMatch": {
      backgroundColor: "#ffff0054"
    },
    "&dark .cm-searchMatch": {
      backgroundColor: "#00ffff8a"
    },
    "&light .cm-searchMatch-selected": {
      backgroundColor: "#ff6a0054"
    },
    "&dark .cm-searchMatch-selected": {
      backgroundColor: "#ff00ff8a"
    }
  }), $T = [
    nl,
    Gl.low(QT),
    IT
  ];
  class KS {
    constructor(e, t, n, r) {
      this.state = e, this.pos = t, this.explicit = n, this.view = r, this.abortListeners = [], this.abortOnDocChange = false;
    }
    tokenBefore(e) {
      let t = Bt(this.state).resolveInner(this.pos, -1);
      for (; t && e.indexOf(t.name) < 0; ) t = t.parent;
      return t ? {
        from: t.from,
        to: this.pos,
        text: this.state.sliceDoc(t.from, this.pos),
        type: t.type
      } : null;
    }
    matchBefore(e) {
      let t = this.state.doc.lineAt(this.pos), n = Math.max(t.from, this.pos - 250), r = t.text.slice(n - t.from, this.pos - t.from), a = r.search(XS(e, false));
      return a < 0 ? null : {
        from: n + a,
        to: this.pos,
        text: r.slice(a)
      };
    }
    get aborted() {
      return this.abortListeners == null;
    }
    addEventListener(e, t, n) {
      e == "abort" && this.abortListeners && (this.abortListeners.push(t), n && n.onDocChange && (this.abortOnDocChange = true));
    }
  }
  function q1(l) {
    let e = Object.keys(l).join(""), t = /\w/.test(e);
    return t && (e = e.replace(/\w/g, "")), `[${t ? "\\w" : ""}${e.replace(/[^\w\s]/g, "\\$&")}]`;
  }
  function e5(l) {
    let e = /* @__PURE__ */ Object.create(null), t = /* @__PURE__ */ Object.create(null);
    for (let { label: r } of l) {
      e[r[0]] = true;
      for (let a = 1; a < r.length; a++) t[r[a]] = true;
    }
    let n = q1(e) + q1(t) + "*$";
    return [
      new RegExp("^" + n),
      new RegExp(n)
    ];
  }
  function t5(l) {
    let e = l.map((r) => typeof r == "string" ? {
      label: r
    } : r), [t, n] = e.every((r) => /^\w+$/.test(r.label)) ? [
      /\w*$/,
      /\w+$/
    ] : e5(e);
    return (r) => {
      let a = r.matchBefore(n);
      return a || r.explicit ? {
        from: a ? a.from : r.pos,
        options: e,
        validFor: t
      } : null;
    };
  }
  class j1 {
    constructor(e, t, n, r) {
      this.completion = e, this.source = t, this.match = n, this.score = r;
    }
  }
  function Hl(l) {
    return l.selection.main.from;
  }
  function XS(l, e) {
    var t;
    let { source: n } = l, r = e && n[0] != "^", a = n[n.length - 1] != "$";
    return !r && !a ? l : new RegExp(`${r ? "^" : ""}(?:${n})${a ? "$" : ""}`, (t = l.flags) !== null && t !== void 0 ? t : l.ignoreCase ? "i" : "");
  }
  const QS = Ii.define();
  function i5(l, e, t, n) {
    let { main: r } = l.selection, a = t - r.from, c = n - r.from;
    return {
      ...l.changeByRange((f) => {
        if (f != r && t != n && l.sliceDoc(f.from + a, f.from + c) != l.sliceDoc(t, n)) return {
          range: f
        };
        let h = l.toText(e);
        return {
          changes: {
            from: f.from + a,
            to: n == r.from ? f.to : f.from + c,
            insert: h
          },
          range: X.cursor(f.from + a + h.length)
        };
      }),
      scrollIntoView: true,
      userEvent: "input.complete"
    };
  }
  const Y1 = /* @__PURE__ */ new WeakMap();
  function n5(l) {
    if (!Array.isArray(l)) return l;
    let e = Y1.get(l);
    return e || Y1.set(l, e = t5(l)), e;
  }
  const cu = we.define(), ka = we.define();
  class l5 {
    constructor(e) {
      this.pattern = e, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
      for (let t = 0; t < e.length; ) {
        let n = Wt(e, t), r = Ki(n);
        this.chars.push(n);
        let a = e.slice(t, t + r), c = a.toUpperCase();
        this.folded.push(Wt(c == a ? a.toLowerCase() : c, 0)), t += r;
      }
      this.astral = e.length != this.chars.length;
    }
    ret(e, t) {
      return this.score = e, this.matched = t, this;
    }
    match(e) {
      if (this.pattern.length == 0) return this.ret(-100, []);
      if (e.length < this.pattern.length) return null;
      let { chars: t, folded: n, any: r, precise: a, byWord: c } = this;
      if (t.length == 1) {
        let j = Wt(e, 0), L = Ki(j), Q = L == e.length ? 0 : -100;
        if (j != t[0]) if (j == n[0]) Q += -200;
        else return null;
        return this.ret(Q, [
          0,
          L
        ]);
      }
      let f = e.indexOf(this.pattern);
      if (f == 0) return this.ret(e.length == this.pattern.length ? 0 : -100, [
        0,
        this.pattern.length
      ]);
      let h = t.length, g = 0;
      if (f < 0) {
        for (let j = 0, L = Math.min(e.length, 200); j < L && g < h; ) {
          let Q = Wt(e, j);
          (Q == t[g] || Q == n[g]) && (r[g++] = j), j += Ki(Q);
        }
        if (g < h) return null;
      }
      let p = 0, b = 0, v = false, S = 0, x = -1, _ = -1, k = /[a-z]/.test(e), T = true;
      for (let j = 0, L = Math.min(e.length, 200), Q = 0; j < L && b < h; ) {
        let N = Wt(e, j);
        f < 0 && (p < h && N == t[p] && (a[p++] = j), S < h && (N == t[S] || N == n[S] ? (S == 0 && (x = j), _ = j + 1, S++) : S = 0));
        let G, V = N < 255 ? N >= 48 && N <= 57 || N >= 97 && N <= 122 ? 2 : N >= 65 && N <= 90 ? 1 : 0 : (G = Cm(N)) != G.toLowerCase() ? 1 : G != G.toUpperCase() ? 2 : 0;
        (!j || V == 1 && k || Q == 0 && V != 0) && (t[b] == N || n[b] == N && (v = true) ? c[b++] = j : c.length && (T = false)), Q = V, j += Ki(N);
      }
      return b == h && c[0] == 0 && T ? this.result(-100 + (v ? -200 : 0), c, e) : S == h && x == 0 ? this.ret(-200 - e.length + (_ == e.length ? 0 : -100), [
        0,
        _
      ]) : f > -1 ? this.ret(-700 - e.length, [
        f,
        f + this.pattern.length
      ]) : S == h ? this.ret(-900 - e.length, [
        x,
        _
      ]) : b == h ? this.result(-100 + (v ? -200 : 0) + -700 + (T ? 0 : -1100), c, e) : t.length == 2 ? null : this.result((r[0] ? -700 : 0) + -200 + -1100, r, e);
    }
    result(e, t, n) {
      let r = [], a = 0;
      for (let c of t) {
        let f = c + (this.astral ? Ki(Wt(n, c)) : 1);
        a && r[a - 1] == c ? r[a - 1] = f : (r[a++] = c, r[a++] = f);
      }
      return this.ret(e - n.length, r);
    }
  }
  class s5 {
    constructor(e) {
      this.pattern = e, this.matched = [], this.score = 0, this.folded = e.toLowerCase();
    }
    match(e) {
      if (e.length < this.pattern.length) return null;
      let t = e.slice(0, this.pattern.length), n = t == this.pattern ? 0 : t.toLowerCase() == this.folded ? -200 : null;
      return n == null ? null : (this.matched = [
        0,
        t.length
      ], this.score = n + (e.length == this.pattern.length ? 0 : -100), this);
    }
  }
  const bt = te.define({
    combine(l) {
      return $i(l, {
        activateOnTyping: true,
        activateOnCompletion: () => false,
        activateOnTypingDelay: 100,
        selectOnOpen: true,
        override: null,
        closeOnBlur: true,
        maxRenderedOptions: 100,
        defaultKeymap: true,
        tooltipClass: () => "",
        optionClass: () => "",
        aboveCursor: false,
        icons: true,
        addToOptions: [],
        positionInfo: r5,
        filterStrict: false,
        compareCompletions: (e, t) => (e.sortText || e.label).localeCompare(t.sortText || t.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (e, t) => e && t,
        closeOnBlur: (e, t) => e && t,
        icons: (e, t) => e && t,
        tooltipClass: (e, t) => (n) => G1(e(n), t(n)),
        optionClass: (e, t) => (n) => G1(e(n), t(n)),
        addToOptions: (e, t) => e.concat(t),
        filterStrict: (e, t) => e || t
      });
    }
  });
  function G1(l, e) {
    return l ? e ? l + " " + e : l : e;
  }
  function r5(l, e, t, n, r, a) {
    let c = l.textDirection == Je.RTL, f = c, h = false, g = "top", p, b, v = e.left - r.left, S = r.right - e.right, x = n.right - n.left, _ = n.bottom - n.top;
    if (f && v < Math.min(x, S) ? f = false : !f && S < Math.min(x, v) && (f = true), x <= (f ? v : S)) p = Math.max(r.top, Math.min(t.top, r.bottom - _)) - e.top, b = Math.min(400, f ? v : S);
    else {
      h = true, b = Math.min(400, (c ? e.right : r.right - e.left) - 30);
      let j = r.bottom - e.bottom;
      j >= _ || j > e.top ? p = t.bottom - e.top : (g = "bottom", p = e.bottom - t.top);
    }
    let k = (e.bottom - e.top) / a.offsetHeight, T = (e.right - e.left) / a.offsetWidth;
    return {
      style: `${g}: ${p / k}px; max-width: ${b / T}px`,
      class: "cm-completionInfo-" + (h ? c ? "left-narrow" : "right-narrow" : f ? "left" : "right")
    };
  }
  function a5(l) {
    let e = l.addToOptions.slice();
    return l.icons && e.push({
      render(t) {
        let n = document.createElement("div");
        return n.classList.add("cm-completionIcon"), t.type && n.classList.add(...t.type.split(/\s+/g).map((r) => "cm-completionIcon-" + r)), n.setAttribute("aria-hidden", "true"), n;
      },
      position: 20
    }), e.push({
      render(t, n, r, a) {
        let c = document.createElement("span");
        c.className = "cm-completionLabel";
        let f = t.displayLabel || t.label, h = 0;
        for (let g = 0; g < a.length; ) {
          let p = a[g++], b = a[g++];
          p > h && c.appendChild(document.createTextNode(f.slice(h, p)));
          let v = c.appendChild(document.createElement("span"));
          v.appendChild(document.createTextNode(f.slice(p, b))), v.className = "cm-completionMatchedText", h = b;
        }
        return h < f.length && c.appendChild(document.createTextNode(f.slice(h))), c;
      },
      position: 50
    }, {
      render(t) {
        if (!t.detail) return null;
        let n = document.createElement("span");
        return n.className = "cm-completionDetail", n.textContent = t.detail, n;
      },
      position: 80
    }), e.sort((t, n) => t.position - n.position).map((t) => t.render);
  }
  function wd(l, e, t) {
    if (l <= t) return {
      from: 0,
      to: l
    };
    if (e < 0 && (e = 0), e <= l >> 1) {
      let r = Math.floor(e / t);
      return {
        from: r * t,
        to: (r + 1) * t
      };
    }
    let n = Math.floor((l - e) / t);
    return {
      from: l - (n + 1) * t,
      to: l - n * t
    };
  }
  class o5 {
    constructor(e, t, n) {
      this.view = e, this.stateField = t, this.applyCompletion = n, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
        read: () => this.measureInfo(),
        write: (h) => this.placeInfo(h),
        key: this
      }, this.space = null, this.currentClass = "";
      let r = e.state.field(t), { options: a, selected: c } = r.open, f = e.state.facet(bt);
      this.optionContent = a5(f), this.optionClass = f.optionClass, this.tooltipClass = f.tooltipClass, this.range = wd(a.length, c, f.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(e.state), this.dom.addEventListener("mousedown", (h) => {
        let { options: g } = e.state.field(t).open;
        for (let p = h.target, b; p && p != this.dom; p = p.parentNode) if (p.nodeName == "LI" && (b = /-(\d+)$/.exec(p.id)) && +b[1] < g.length) {
          this.applyCompletion(e, g[+b[1]]), h.preventDefault();
          return;
        }
      }), this.dom.addEventListener("focusout", (h) => {
        let g = e.state.field(this.stateField, false);
        g && g.tooltip && e.state.facet(bt).closeOnBlur && h.relatedTarget != e.contentDOM && e.dispatch({
          effects: ka.of(null)
        });
      }), this.showOptions(a, r.id);
    }
    mount() {
      this.updateSel();
    }
    showOptions(e, t) {
      this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(e, t, this.range)), this.list.addEventListener("scroll", () => {
        this.info && this.view.requestMeasure(this.placeInfoReq);
      });
    }
    update(e) {
      var t;
      let n = e.state.field(this.stateField), r = e.startState.field(this.stateField);
      if (this.updateTooltipClass(e.state), n != r) {
        let { options: a, selected: c, disabled: f } = n.open;
        (!r.open || r.open.options != a) && (this.range = wd(a.length, c, e.state.facet(bt).maxRenderedOptions), this.showOptions(a, n.id)), this.updateSel(), f != ((t = r.open) === null || t === void 0 ? void 0 : t.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!f);
      }
    }
    updateTooltipClass(e) {
      let t = this.tooltipClass(e);
      if (t != this.currentClass) {
        for (let n of this.currentClass.split(" ")) n && this.dom.classList.remove(n);
        for (let n of t.split(" ")) n && this.dom.classList.add(n);
        this.currentClass = t;
      }
    }
    positioned(e) {
      this.space = e, this.info && this.view.requestMeasure(this.placeInfoReq);
    }
    updateSel() {
      let e = this.view.state.field(this.stateField), t = e.open;
      (t.selected > -1 && t.selected < this.range.from || t.selected >= this.range.to) && (this.range = wd(t.options.length, t.selected, this.view.state.facet(bt).maxRenderedOptions), this.showOptions(t.options, e.id));
      let n = this.updateSelectedOption(t.selected);
      if (n) {
        this.destroyInfo();
        let { completion: r } = t.options[t.selected], { info: a } = r;
        if (!a) return;
        let c = typeof a == "string" ? document.createTextNode(a) : a(r);
        if (!c) return;
        "then" in c ? c.then((f) => {
          f && this.view.state.field(this.stateField, false) == e && this.addInfoPane(f, r);
        }).catch((f) => Jt(this.view.state, f, "completion info")) : (this.addInfoPane(c, r), n.setAttribute("aria-describedby", this.info.id));
      }
    }
    addInfoPane(e, t) {
      this.destroyInfo();
      let n = this.info = document.createElement("div");
      if (n.className = "cm-tooltip cm-completionInfo", n.id = "cm-completionInfo-" + Math.floor(Math.random() * 65535).toString(16), e.nodeType != null) n.appendChild(e), this.infoDestroy = null;
      else {
        let { dom: r, destroy: a } = e;
        n.appendChild(r), this.infoDestroy = a || null;
      }
      this.dom.appendChild(n), this.view.requestMeasure(this.placeInfoReq);
    }
    updateSelectedOption(e) {
      let t = null;
      for (let n = this.list.firstChild, r = this.range.from; n; n = n.nextSibling, r++) n.nodeName != "LI" || !n.id ? r-- : r == e ? n.hasAttribute("aria-selected") || (n.setAttribute("aria-selected", "true"), t = n) : n.hasAttribute("aria-selected") && (n.removeAttribute("aria-selected"), n.removeAttribute("aria-describedby"));
      return t && u5(this.list, t), t;
    }
    measureInfo() {
      let e = this.dom.querySelector("[aria-selected]");
      if (!e || !this.info) return null;
      let t = this.dom.getBoundingClientRect(), n = this.info.getBoundingClientRect(), r = e.getBoundingClientRect(), a = this.space;
      if (!a) {
        let c = this.dom.ownerDocument.documentElement;
        a = {
          left: 0,
          top: 0,
          right: c.clientWidth,
          bottom: c.clientHeight
        };
      }
      return r.top > Math.min(a.bottom, t.bottom) - 10 || r.bottom < Math.max(a.top, t.top) + 10 ? null : this.view.state.facet(bt).positionInfo(this.view, t, r, n, a, this.dom);
    }
    placeInfo(e) {
      this.info && (e ? (e.style && (this.info.style.cssText = e.style), this.info.className = "cm-tooltip cm-completionInfo " + (e.class || "")) : this.info.style.cssText = "top: -1e6px");
    }
    createListBox(e, t, n) {
      const r = document.createElement("ul");
      r.id = t, r.setAttribute("role", "listbox"), r.setAttribute("aria-expanded", "true"), r.setAttribute("aria-label", this.view.state.phrase("Completions")), r.addEventListener("mousedown", (c) => {
        c.target == r && c.preventDefault();
      });
      let a = null;
      for (let c = n.from; c < n.to; c++) {
        let { completion: f, match: h } = e[c], { section: g } = f;
        if (g) {
          let v = typeof g == "string" ? g : g.name;
          if (v != a && (c > n.from || n.from == 0)) if (a = v, typeof g != "string" && g.header) r.appendChild(g.header(g));
          else {
            let S = r.appendChild(document.createElement("completion-section"));
            S.textContent = v;
          }
        }
        const p = r.appendChild(document.createElement("li"));
        p.id = t + "-" + c, p.setAttribute("role", "option");
        let b = this.optionClass(f);
        b && (p.className = b);
        for (let v of this.optionContent) {
          let S = v(f, this.view.state, this.view, h);
          S && p.appendChild(S);
        }
      }
      return n.from && r.classList.add("cm-completionListIncompleteTop"), n.to < e.length && r.classList.add("cm-completionListIncompleteBottom"), r;
    }
    destroyInfo() {
      this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null);
    }
    destroy() {
      this.destroyInfo();
    }
  }
  function c5(l, e) {
    return (t) => new o5(t, l, e);
  }
  function u5(l, e) {
    let t = l.getBoundingClientRect(), n = e.getBoundingClientRect(), r = t.height / l.offsetHeight;
    n.top < t.top ? l.scrollTop -= (t.top - n.top) / r : n.bottom > t.bottom && (l.scrollTop += (n.bottom - t.bottom) / r);
  }
  function K1(l) {
    return (l.boost || 0) * 100 + (l.apply ? 10 : 0) + (l.info ? 5 : 0) + (l.type ? 1 : 0);
  }
  function f5(l, e) {
    let t = [], n = null, r = null, a = (p) => {
      t.push(p);
      let { section: b } = p.completion;
      if (b) {
        n || (n = []);
        let v = typeof b == "string" ? b : b.name;
        n.some((S) => S.name == v) || n.push(typeof b == "string" ? {
          name: v
        } : b);
      }
    }, c = e.facet(bt);
    for (let p of l) if (p.hasResult()) {
      let b = p.result.getMatch;
      if (p.result.filter === false) for (let v of p.result.options) a(new j1(v, p.source, b ? b(v) : [], 1e9 - t.length));
      else {
        let v = e.sliceDoc(p.from, p.to), S, x = c.filterStrict ? new s5(v) : new l5(v);
        for (let _ of p.result.options) if (S = x.match(_.label)) {
          let k = _.displayLabel ? b ? b(_, S.matched) : [] : S.matched, T = S.score + (_.boost || 0);
          if (a(new j1(_, p.source, k, T)), typeof _.section == "object" && _.section.rank === "dynamic") {
            let { name: j } = _.section;
            r || (r = /* @__PURE__ */ Object.create(null)), r[j] = Math.max(T, r[j] || -1e9);
          }
        }
      }
    }
    if (n) {
      let p = /* @__PURE__ */ Object.create(null), b = 0, v = (S, x) => (S.rank === "dynamic" && x.rank === "dynamic" ? r[x.name] - r[S.name] : 0) || (typeof S.rank == "number" ? S.rank : 1e9) - (typeof x.rank == "number" ? x.rank : 1e9) || (S.name < x.name ? -1 : 1);
      for (let S of n.sort(v)) b -= 1e5, p[S.name] = b;
      for (let S of t) {
        let { section: x } = S.completion;
        x && (S.score += p[typeof x == "string" ? x : x.name]);
      }
    }
    let f = [], h = null, g = c.compareCompletions;
    for (let p of t.sort((b, v) => v.score - b.score || g(b.completion, v.completion))) {
      let b = p.completion;
      !h || h.label != b.label || h.detail != b.detail || h.type != null && b.type != null && h.type != b.type || h.apply != b.apply || h.boost != b.boost ? f.push(p) : K1(p.completion) > K1(h) && (f[f.length - 1] = p), h = p.completion;
    }
    return f;
  }
  class Rs {
    constructor(e, t, n, r, a, c) {
      this.options = e, this.attrs = t, this.tooltip = n, this.timestamp = r, this.selected = a, this.disabled = c;
    }
    setSelected(e, t) {
      return e == this.selected || e >= this.options.length ? this : new Rs(this.options, X1(t, e), this.tooltip, this.timestamp, e, this.disabled);
    }
    static build(e, t, n, r, a, c) {
      if (r && !c && e.some((g) => g.isPending)) return r.setDisabled();
      let f = f5(e, t);
      if (!f.length) return r && e.some((g) => g.isPending) ? r.setDisabled() : null;
      let h = t.facet(bt).selectOnOpen ? 0 : -1;
      if (r && r.selected != h && r.selected != -1) {
        let g = r.options[r.selected].completion;
        for (let p = 0; p < f.length; p++) if (f[p].completion == g) {
          h = p;
          break;
        }
      }
      return new Rs(f, X1(n, h), {
        pos: e.reduce((g, p) => p.hasResult() ? Math.min(g, p.from) : g, 1e8),
        create: b5,
        above: a.aboveCursor
      }, r ? r.timestamp : Date.now(), h, false);
    }
    map(e) {
      return new Rs(this.options, this.attrs, {
        ...this.tooltip,
        pos: e.mapPos(this.tooltip.pos)
      }, this.timestamp, this.selected, this.disabled);
    }
    setDisabled() {
      return new Rs(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, true);
    }
  }
  class uu {
    constructor(e, t, n) {
      this.active = e, this.id = t, this.open = n;
    }
    static start() {
      return new uu(g5, "cm-ac-" + Math.floor(Math.random() * 2e6).toString(36), null);
    }
    update(e) {
      let { state: t } = e, n = t.facet(bt), a = (n.override || t.languageDataAt("autocomplete", Hl(t)).map(n5)).map((h) => (this.active.find((p) => p.source == h) || new xi(h, this.active.some((p) => p.state != 0) ? 1 : 0)).update(e, n));
      a.length == this.active.length && a.every((h, g) => h == this.active[g]) && (a = this.active);
      let c = this.open, f = e.effects.some((h) => h.is(Im));
      c && e.docChanged && (c = c.map(e.changes)), e.selection || a.some((h) => h.hasResult() && e.changes.touchesRange(h.from, h.to)) || !h5(a, this.active) || f ? c = Rs.build(a, t, this.id, c, n, f) : c && c.disabled && !a.some((h) => h.isPending) && (c = null), !c && a.every((h) => !h.isPending) && a.some((h) => h.hasResult()) && (a = a.map((h) => h.hasResult() ? new xi(h.source, 0) : h));
      for (let h of e.effects) h.is(ZS) && (c = c && c.setSelected(h.value, this.id));
      return a == this.active && c == this.open ? this : new uu(a, this.id, c);
    }
    get tooltip() {
      return this.open ? this.open.tooltip : null;
    }
    get attrs() {
      return this.open ? this.open.attrs : this.active.length ? d5 : m5;
    }
  }
  function h5(l, e) {
    if (l == e) return true;
    for (let t = 0, n = 0; ; ) {
      for (; t < l.length && !l[t].hasResult(); ) t++;
      for (; n < e.length && !e[n].hasResult(); ) n++;
      let r = t == l.length, a = n == e.length;
      if (r || a) return r == a;
      if (l[t++].result != e[n++].result) return false;
    }
  }
  const d5 = {
    "aria-autocomplete": "list"
  }, m5 = {};
  function X1(l, e) {
    let t = {
      "aria-autocomplete": "list",
      "aria-haspopup": "listbox",
      "aria-controls": l
    };
    return e > -1 && (t["aria-activedescendant"] = l + "-" + e), t;
  }
  const g5 = [];
  function WS(l, e) {
    if (l.isUserEvent("input.complete")) {
      let n = l.annotation(QS);
      if (n && e.activateOnCompletion(n)) return 12;
    }
    let t = l.isUserEvent("input.type");
    return t && e.activateOnTyping ? 5 : t ? 1 : l.isUserEvent("delete.backward") ? 2 : l.selection ? 8 : l.docChanged ? 16 : 0;
  }
  class xi {
    constructor(e, t, n = false) {
      this.source = e, this.state = t, this.explicit = n;
    }
    hasResult() {
      return false;
    }
    get isPending() {
      return this.state == 1;
    }
    update(e, t) {
      let n = WS(e, t), r = this;
      (n & 8 || n & 16 && this.touches(e)) && (r = new xi(r.source, 0)), n & 4 && r.state == 0 && (r = new xi(this.source, 1)), r = r.updateFor(e, n);
      for (let a of e.effects) if (a.is(cu)) r = new xi(r.source, 1, a.value);
      else if (a.is(ka)) r = new xi(r.source, 0);
      else if (a.is(Im)) for (let c of a.value) c.source == r.source && (r = c);
      return r;
    }
    updateFor(e, t) {
      return this.map(e.changes);
    }
    map(e) {
      return this;
    }
    touches(e) {
      return e.changes.touchesRange(Hl(e.state));
    }
  }
  class Vs extends xi {
    constructor(e, t, n, r, a, c) {
      super(e, 3, t), this.limit = n, this.result = r, this.from = a, this.to = c;
    }
    hasResult() {
      return true;
    }
    updateFor(e, t) {
      var n;
      if (!(t & 3)) return this.map(e.changes);
      let r = this.result;
      r.map && !e.changes.empty && (r = r.map(r, e.changes));
      let a = e.changes.mapPos(this.from), c = e.changes.mapPos(this.to, 1), f = Hl(e.state);
      if (f > c || !r || t & 2 && (Hl(e.startState) == this.from || f < this.limit)) return new xi(this.source, t & 4 ? 1 : 0);
      let h = e.changes.mapPos(this.limit);
      return p5(r.validFor, e.state, a, c) ? new Vs(this.source, this.explicit, h, r, a, c) : r.update && (r = r.update(r, a, c, new KS(e.state, f, false))) ? new Vs(this.source, this.explicit, h, r, r.from, (n = r.to) !== null && n !== void 0 ? n : Hl(e.state)) : new xi(this.source, 1, this.explicit);
    }
    map(e) {
      return e.empty ? this : (this.result.map ? this.result.map(this.result, e) : this.result) ? new Vs(this.source, this.explicit, e.mapPos(this.limit), this.result, e.mapPos(this.from), e.mapPos(this.to, 1)) : new xi(this.source, 0);
    }
    touches(e) {
      return e.changes.touchesRange(this.from, this.to);
    }
  }
  function p5(l, e, t, n) {
    if (!l) return false;
    let r = e.sliceDoc(t, n);
    return typeof l == "function" ? l(r, t, n, e) : XS(l, true).test(r);
  }
  const Im = we.define({
    map(l, e) {
      return l.map((t) => t.map(e));
    }
  }), ZS = we.define(), Zt = Mt.define({
    create() {
      return uu.start();
    },
    update(l, e) {
      return l.update(e);
    },
    provide: (l) => [
      Vm.from(l, (e) => e.tooltip),
      P.contentAttributes.from(l, (e) => e.attrs)
    ]
  });
  function $m(l, e) {
    const t = e.completion.apply || e.completion.label;
    let n = l.state.field(Zt).active.find((r) => r.source == e.source);
    return n instanceof Vs ? (typeof t == "string" ? l.dispatch({
      ...i5(l.state, t, n.from, n.to),
      annotations: QS.of(e.completion)
    }) : t(l, e.completion, n.from, n.to), true) : false;
  }
  const b5 = c5(Zt, $m);
  function Mc(l, e = "option") {
    return (t) => {
      let n = t.state.field(Zt, false);
      if (!n || !n.open || n.open.disabled || Date.now() - n.open.timestamp < t.state.facet(bt).interactionDelay) return false;
      let r = 1, a;
      e == "page" && (a = R2(t, n.open.tooltip)) && (r = Math.max(2, Math.floor(a.dom.offsetHeight / a.dom.querySelector("li").offsetHeight) - 1));
      let { length: c } = n.open.options, f = n.open.selected > -1 ? n.open.selected + r * (l ? 1 : -1) : l ? 0 : c - 1;
      return f < 0 ? f = e == "page" ? 0 : c - 1 : f >= c && (f = e == "page" ? c - 1 : 0), t.dispatch({
        effects: ZS.of(f)
      }), true;
    };
  }
  const y5 = (l) => {
    let e = l.state.field(Zt, false);
    return l.state.readOnly || !e || !e.open || e.open.selected < 0 || e.open.disabled || Date.now() - e.open.timestamp < l.state.facet(bt).interactionDelay ? false : $m(l, e.open.options[e.open.selected]);
  }, xd = (l) => l.state.field(Zt, false) ? (l.dispatch({
    effects: cu.of(true)
  }), true) : false, v5 = (l) => {
    let e = l.state.field(Zt, false);
    return !e || !e.active.some((t) => t.state != 0) ? false : (l.dispatch({
      effects: ka.of(null)
    }), true);
  };
  class S5 {
    constructor(e, t) {
      this.active = e, this.context = t, this.time = Date.now(), this.updates = [], this.done = void 0;
    }
  }
  const w5 = 50, x5 = 1e3, _5 = it.fromClass(class {
    constructor(l) {
      this.view = l, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = false, this.composing = 0;
      for (let e of l.state.field(Zt).active) e.isPending && this.startQuery(e);
    }
    update(l) {
      let e = l.state.field(Zt), t = l.state.facet(bt);
      if (!l.selectionSet && !l.docChanged && l.startState.field(Zt) == e) return;
      let n = l.transactions.some((a) => {
        let c = WS(a, t);
        return c & 8 || (a.selection || a.docChanged) && !(c & 3);
      });
      for (let a = 0; a < this.running.length; a++) {
        let c = this.running[a];
        if (n || c.context.abortOnDocChange && l.docChanged || c.updates.length + l.transactions.length > w5 && Date.now() - c.time > x5) {
          for (let f of c.context.abortListeners) try {
            f();
          } catch (h) {
            Jt(this.view.state, h);
          }
          c.context.abortListeners = null, this.running.splice(a--, 1);
        } else c.updates.push(...l.transactions);
      }
      this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), l.transactions.some((a) => a.effects.some((c) => c.is(cu))) && (this.pendingStart = true);
      let r = this.pendingStart ? 50 : t.activateOnTypingDelay;
      if (this.debounceUpdate = e.active.some((a) => a.isPending && !this.running.some((c) => c.active.source == a.source)) ? setTimeout(() => this.startUpdate(), r) : -1, this.composing != 0) for (let a of l.transactions) a.isUserEvent("input.type") ? this.composing = 2 : this.composing == 2 && a.selection && (this.composing = 3);
    }
    startUpdate() {
      this.debounceUpdate = -1, this.pendingStart = false;
      let { state: l } = this.view, e = l.field(Zt);
      for (let t of e.active) t.isPending && !this.running.some((n) => n.active.source == t.source) && this.startQuery(t);
      this.running.length && e.open && e.open.disabled && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(bt).updateSyncTime));
    }
    startQuery(l) {
      let { state: e } = this.view, t = Hl(e), n = new KS(e, t, l.explicit, this.view), r = new S5(l, n);
      this.running.push(r), Promise.resolve(l.source(n)).then((a) => {
        r.context.aborted || (r.done = a || null, this.scheduleAccept());
      }, (a) => {
        this.view.dispatch({
          effects: ka.of(null)
        }), Jt(this.view.state, a);
      });
    }
    scheduleAccept() {
      this.running.every((l) => l.done !== void 0) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(bt).updateSyncTime));
    }
    accept() {
      var l;
      this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
      let e = [], t = this.view.state.facet(bt), n = this.view.state.field(Zt);
      for (let r = 0; r < this.running.length; r++) {
        let a = this.running[r];
        if (a.done === void 0) continue;
        if (this.running.splice(r--, 1), a.done) {
          let f = Hl(a.updates.length ? a.updates[0].startState : this.view.state), h = Math.min(f, a.done.from + (a.active.explicit ? 0 : 1)), g = new Vs(a.active.source, a.active.explicit, h, a.done, a.done.from, (l = a.done.to) !== null && l !== void 0 ? l : f);
          for (let p of a.updates) g = g.update(p, t);
          if (g.hasResult()) {
            e.push(g);
            continue;
          }
        }
        let c = n.active.find((f) => f.source == a.active.source);
        if (c && c.isPending) if (a.done == null) {
          let f = new xi(a.active.source, 0);
          for (let h of a.updates) f = f.update(h, t);
          f.isPending || e.push(f);
        } else this.startQuery(c);
      }
      (e.length || n.open && n.open.disabled) && this.view.dispatch({
        effects: Im.of(e)
      });
    }
  }, {
    eventHandlers: {
      blur(l) {
        let e = this.view.state.field(Zt, false);
        if (e && e.tooltip && this.view.state.facet(bt).closeOnBlur) {
          let t = e.open && R2(this.view, e.open.tooltip);
          (!t || !t.dom.contains(l.relatedTarget)) && setTimeout(() => this.view.dispatch({
            effects: ka.of(null)
          }), 10);
        }
      },
      compositionstart() {
        this.composing = 1;
      },
      compositionend() {
        this.composing == 3 && setTimeout(() => this.view.dispatch({
          effects: cu.of(false)
        }), 20), this.composing = 0;
      }
    }
  }), A5 = typeof navigator == "object" && /Win/.test(navigator.platform), C5 = Gl.highest(P.domEventHandlers({
    keydown(l, e) {
      let t = e.state.field(Zt, false);
      if (!t || !t.open || t.open.disabled || t.open.selected < 0 || l.key.length > 1 || l.ctrlKey && !(A5 && l.altKey) || l.metaKey) return false;
      let n = t.open.options[t.open.selected], r = t.active.find((c) => c.source == n.source), a = n.completion.commitCharacters || r.result.commitCharacters;
      return a && a.indexOf(l.key) > -1 && $m(e, n), false;
    }
  })), k5 = P.baseTheme({
    ".cm-tooltip.cm-tooltip-autocomplete": {
      "& > ul": {
        fontFamily: "monospace",
        whiteSpace: "nowrap",
        overflow: "hidden auto",
        maxWidth_fallback: "700px",
        maxWidth: "min(700px, 95vw)",
        minWidth: "250px",
        maxHeight: "10em",
        height: "100%",
        listStyle: "none",
        margin: 0,
        padding: 0,
        "& > li, & > completion-section": {
          padding: "1px 3px",
          lineHeight: 1.2
        },
        "& > li": {
          overflowX: "hidden",
          textOverflow: "ellipsis",
          cursor: "pointer"
        },
        "& > completion-section": {
          display: "list-item",
          borderBottom: "1px solid silver",
          paddingLeft: "0.5em",
          opacity: 0.7
        }
      }
    },
    "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
      background: "#17c",
      color: "white"
    },
    "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
      background: "#777"
    },
    "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
      background: "#347",
      color: "white"
    },
    "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
      background: "#444"
    },
    ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
      content: '"\xB7\xB7\xB7"',
      opacity: 0.5,
      display: "block",
      textAlign: "center"
    },
    ".cm-tooltip.cm-completionInfo": {
      position: "absolute",
      padding: "3px 9px",
      width: "max-content",
      maxWidth: "400px",
      boxSizing: "border-box",
      whiteSpace: "pre-line"
    },
    ".cm-completionInfo.cm-completionInfo-left": {
      right: "100%"
    },
    ".cm-completionInfo.cm-completionInfo-right": {
      left: "100%"
    },
    ".cm-completionInfo.cm-completionInfo-left-narrow": {
      right: "30px"
    },
    ".cm-completionInfo.cm-completionInfo-right-narrow": {
      left: "30px"
    },
    "&light .cm-snippetField": {
      backgroundColor: "#00000022"
    },
    "&dark .cm-snippetField": {
      backgroundColor: "#ffffff22"
    },
    ".cm-snippetFieldPosition": {
      verticalAlign: "text-top",
      width: 0,
      height: "1.15em",
      display: "inline-block",
      margin: "0 -0.7px -.7em",
      borderLeft: "1.4px dotted #888"
    },
    ".cm-completionMatchedText": {
      textDecoration: "underline"
    },
    ".cm-completionDetail": {
      marginLeft: "0.5em",
      fontStyle: "italic"
    },
    ".cm-completionIcon": {
      fontSize: "90%",
      width: ".8em",
      display: "inline-block",
      textAlign: "center",
      paddingRight: ".6em",
      opacity: "0.6",
      boxSizing: "content-box"
    },
    ".cm-completionIcon-function, .cm-completionIcon-method": {
      "&:after": {
        content: "'\u0192'"
      }
    },
    ".cm-completionIcon-class": {
      "&:after": {
        content: "'\u25CB'"
      }
    },
    ".cm-completionIcon-interface": {
      "&:after": {
        content: "'\u25CC'"
      }
    },
    ".cm-completionIcon-variable": {
      "&:after": {
        content: "'\u{1D465}'"
      }
    },
    ".cm-completionIcon-constant": {
      "&:after": {
        content: "'\u{1D436}'"
      }
    },
    ".cm-completionIcon-type": {
      "&:after": {
        content: "'\u{1D461}'"
      }
    },
    ".cm-completionIcon-enum": {
      "&:after": {
        content: "'\u222A'"
      }
    },
    ".cm-completionIcon-property": {
      "&:after": {
        content: "'\u25A1'"
      }
    },
    ".cm-completionIcon-keyword": {
      "&:after": {
        content: "'\u{1F511}\uFE0E'"
      }
    },
    ".cm-completionIcon-namespace": {
      "&:after": {
        content: "'\u25A2'"
      }
    },
    ".cm-completionIcon-text": {
      "&:after": {
        content: "'abc'",
        fontSize: "50%",
        verticalAlign: "middle"
      }
    }
  }), Ma = {
    brackets: [
      "(",
      "[",
      "{",
      "'",
      '"'
    ],
    before: ")]}:;>",
    stringPrefixes: []
  }, Nl = we.define({
    map(l, e) {
      let t = e.mapPos(l, -1, Ht.TrackAfter);
      return t ?? void 0;
    }
  }), eg = new class extends Ul {
  }();
  eg.startSide = 1;
  eg.endSide = -1;
  const JS = Mt.define({
    create() {
      return Be.empty;
    },
    update(l, e) {
      if (l = l.map(e.changes), e.selection) {
        let t = e.state.doc.lineAt(e.selection.main.head);
        l = l.update({
          filter: (n) => n >= t.from && n <= t.to
        });
      }
      for (let t of e.effects) t.is(Nl) && (l = l.update({
        add: [
          eg.range(t.value, t.value + 1)
        ]
      }));
      return l;
    }
  });
  function M5() {
    return [
      D5,
      JS
    ];
  }
  const _d = "()[]{}<>\xAB\xBB\xBB\xAB\uFF3B\uFF3D\uFF5B\uFF5D";
  function FS(l) {
    for (let e = 0; e < _d.length; e += 2) if (_d.charCodeAt(e) == l) return _d.charAt(e + 1);
    return Cm(l < 128 ? l : l + 1);
  }
  function PS(l, e) {
    return l.languageDataAt("closeBrackets", e)[0] || Ma;
  }
  const T5 = typeof navigator == "object" && /Android\b/.test(navigator.userAgent), D5 = P.inputHandler.of((l, e, t, n) => {
    if ((T5 ? l.composing : l.compositionStarted) || l.state.readOnly) return false;
    let r = l.state.selection.main;
    if (n.length > 2 || n.length == 2 && Ki(Wt(n, 0)) == 1 || e != r.from || t != r.to) return false;
    let a = B5(l.state, n);
    return a ? (l.dispatch(a), true) : false;
  }), E5 = ({ state: l, dispatch: e }) => {
    if (l.readOnly) return false;
    let n = PS(l, l.selection.main.head).brackets || Ma.brackets, r = null, a = l.changeByRange((c) => {
      if (c.empty) {
        let f = R5(l.doc, c.head);
        for (let h of n) if (h == f && Au(l.doc, c.head) == FS(Wt(h, 0))) return {
          changes: {
            from: c.head - h.length,
            to: c.head + h.length
          },
          range: X.cursor(c.head - h.length)
        };
      }
      return {
        range: r = c
      };
    });
    return r || e(l.update(a, {
      scrollIntoView: true,
      userEvent: "delete.backward"
    })), !r;
  }, O5 = [
    {
      key: "Backspace",
      run: E5
    }
  ];
  function B5(l, e) {
    let t = PS(l, l.selection.main.head), n = t.brackets || Ma.brackets;
    for (let r of n) {
      let a = FS(Wt(r, 0));
      if (e == r) return a == r ? L5(l, r, n.indexOf(r + r + r) > -1, t) : z5(l, r, a, t.before || Ma.before);
      if (e == a && IS(l, l.selection.main.from)) return N5(l, r, a);
    }
    return null;
  }
  function IS(l, e) {
    let t = false;
    return l.field(JS).between(0, l.doc.length, (n) => {
      n == e && (t = true);
    }), t;
  }
  function Au(l, e) {
    let t = l.sliceString(e, e + 2);
    return t.slice(0, Ki(Wt(t, 0)));
  }
  function R5(l, e) {
    let t = l.sliceString(e - 2, e);
    return Ki(Wt(t, 0)) == t.length ? t : t.slice(1);
  }
  function z5(l, e, t, n) {
    let r = null, a = l.changeByRange((c) => {
      if (!c.empty) return {
        changes: [
          {
            insert: e,
            from: c.from
          },
          {
            insert: t,
            from: c.to
          }
        ],
        effects: Nl.of(c.to + e.length),
        range: X.range(c.anchor + e.length, c.head + e.length)
      };
      let f = Au(l.doc, c.head);
      return !f || /\s/.test(f) || n.indexOf(f) > -1 ? {
        changes: {
          insert: e + t,
          from: c.head
        },
        effects: Nl.of(c.head + e.length),
        range: X.cursor(c.head + e.length)
      } : {
        range: r = c
      };
    });
    return r ? null : l.update(a, {
      scrollIntoView: true,
      userEvent: "input.type"
    });
  }
  function N5(l, e, t) {
    let n = null, r = l.changeByRange((a) => a.empty && Au(l.doc, a.head) == t ? {
      changes: {
        from: a.head,
        to: a.head + t.length,
        insert: t
      },
      range: X.cursor(a.head + t.length)
    } : n = {
      range: a
    });
    return n ? null : l.update(r, {
      scrollIntoView: true,
      userEvent: "input.type"
    });
  }
  function L5(l, e, t, n) {
    let r = n.stringPrefixes || Ma.stringPrefixes, a = null, c = l.changeByRange((f) => {
      if (!f.empty) return {
        changes: [
          {
            insert: e,
            from: f.from
          },
          {
            insert: e,
            from: f.to
          }
        ],
        effects: Nl.of(f.to + e.length),
        range: X.range(f.anchor + e.length, f.head + e.length)
      };
      let h = f.head, g = Au(l.doc, h), p;
      if (g == e) {
        if (Q1(l, h)) return {
          changes: {
            insert: e + e,
            from: h
          },
          effects: Nl.of(h + e.length),
          range: X.cursor(h + e.length)
        };
        if (IS(l, h)) {
          let v = t && l.sliceDoc(h, h + e.length * 3) == e + e + e ? e + e + e : e;
          return {
            changes: {
              from: h,
              to: h + v.length,
              insert: v
            },
            range: X.cursor(h + v.length)
          };
        }
      } else {
        if (t && l.sliceDoc(h - 2 * e.length, h) == e + e && (p = W1(l, h - 2 * e.length, r)) > -1 && Q1(l, p)) return {
          changes: {
            insert: e + e + e + e,
            from: h
          },
          effects: Nl.of(h + e.length),
          range: X.cursor(h + e.length)
        };
        if (l.charCategorizer(h)(g) != Ie.Word && W1(l, h, r) > -1 && !H5(l, h, e, r)) return {
          changes: {
            insert: e + e,
            from: h
          },
          effects: Nl.of(h + e.length),
          range: X.cursor(h + e.length)
        };
      }
      return {
        range: a = f
      };
    });
    return a ? null : l.update(c, {
      scrollIntoView: true,
      userEvent: "input.type"
    });
  }
  function Q1(l, e) {
    let t = Bt(l).resolveInner(e + 1);
    return t.parent && t.from == e;
  }
  function H5(l, e, t, n) {
    let r = Bt(l).resolveInner(e, -1), a = n.reduce((c, f) => Math.max(c, f.length), 0);
    for (let c = 0; c < 5; c++) {
      let f = l.sliceDoc(r.from, Math.min(r.to, r.from + t.length + a)), h = f.indexOf(t);
      if (!h || h > -1 && n.indexOf(f.slice(0, h)) > -1) {
        let p = r.firstChild;
        for (; p && p.from == r.from && p.to - p.from > t.length + h; ) {
          if (l.sliceDoc(p.to - t.length, p.to) == t) return false;
          p = p.firstChild;
        }
        return true;
      }
      let g = r.to == e && r.parent;
      if (!g) break;
      r = g;
    }
    return false;
  }
  function W1(l, e, t) {
    let n = l.charCategorizer(e);
    if (n(l.sliceDoc(e - 1, e)) != Ie.Word) return e;
    for (let r of t) {
      let a = e - r.length;
      if (l.sliceDoc(a, e) == r && n(l.sliceDoc(a - 1, a)) != Ie.Word) return a;
    }
    return -1;
  }
  function U5(l = {}) {
    return [
      C5,
      Zt,
      bt.of(l),
      _5,
      V5,
      k5
    ];
  }
  const $S = [
    {
      key: "Ctrl-Space",
      run: xd
    },
    {
      mac: "Alt-`",
      run: xd
    },
    {
      mac: "Alt-i",
      run: xd
    },
    {
      key: "Escape",
      run: v5
    },
    {
      key: "ArrowDown",
      run: Mc(true)
    },
    {
      key: "ArrowUp",
      run: Mc(false)
    },
    {
      key: "PageDown",
      run: Mc(true, "page")
    },
    {
      key: "PageUp",
      run: Mc(false, "page")
    },
    {
      key: "Enter",
      run: y5
    }
  ], V5 = Gl.highest(gu.computeN([
    bt
  ], (l) => l.facet(bt).defaultKeymap ? [
    $S
  ] : []));
  class Z1 {
    constructor(e, t, n) {
      this.from = e, this.to = t, this.diagnostic = n;
    }
  }
  class Rl {
    constructor(e, t, n) {
      this.diagnostics = e, this.panel = t, this.selected = n;
    }
    static init(e, t, n) {
      let r = n.facet(Ta).markerFilter;
      r && (e = r(e, n));
      let a = e.slice().sort((S, x) => S.from - x.from || S.to - x.to), c = new xn(), f = [], h = 0, g = n.doc.iter(), p = 0, b = n.doc.length;
      for (let S = 0; ; ) {
        let x = S == a.length ? null : a[S];
        if (!x && !f.length) break;
        let _, k;
        if (f.length) _ = h, k = f.reduce((L, Q) => Math.min(L, Q.to), x && x.from > _ ? x.from : 1e8);
        else {
          if (_ = x.from, _ > b) break;
          k = x.to, f.push(x), S++;
        }
        for (; S < a.length; ) {
          let L = a[S];
          if (L.from == _ && (L.to > L.from || L.to == _)) f.push(L), S++, k = Math.min(L.to, k);
          else {
            k = Math.min(L.from, k);
            break;
          }
        }
        k = Math.min(k, b);
        let T = false;
        if (f.some((L) => L.from == _ && (L.to == k || k == b)) && (T = _ == k, !T && k - _ < 10)) {
          let L = _ - (p + g.value.length);
          L > 0 && (g.next(L), p = _);
          for (let Q = _; ; ) {
            if (Q >= k) {
              T = true;
              break;
            }
            if (!g.lineBreak && p + g.value.length > Q) break;
            Q = p + g.value.length, p += g.value.length, g.next();
          }
        }
        let j = I5(f);
        if (T) c.add(_, _, ce.widget({
          widget: new Z5(j),
          diagnostics: f.slice()
        }));
        else {
          let L = f.reduce((Q, N) => N.markClass ? Q + " " + N.markClass : Q, "");
          c.add(_, k, ce.mark({
            class: "cm-lintRange cm-lintRange-" + j + L,
            diagnostics: f.slice(),
            inclusiveEnd: f.some((Q) => Q.to > k)
          }));
        }
        if (h = k, h == b) break;
        for (let L = 0; L < f.length; L++) f[L].to <= h && f.splice(L--, 1);
      }
      let v = c.finish();
      return new Rl(v, t, Fs(v));
    }
  }
  function Fs(l, e = null, t = 0) {
    let n = null;
    return l.between(t, 1e9, (r, a, { spec: c }) => {
      if (!(e && c.diagnostics.indexOf(e) < 0)) if (!n) n = new Z1(r, a, e || c.diagnostics[0]);
      else {
        if (c.diagnostics.indexOf(n.diagnostic) < 0) return false;
        n = new Z1(n.from, a, n.diagnostic);
      }
    }), n;
  }
  function q5(l, e) {
    let t = e.pos, n = e.end || t, r = l.state.facet(Ta).hideOn(l, t, n);
    if (r != null) return r;
    let a = l.startState.doc.lineAt(e.pos);
    return !!(l.effects.some((c) => c.is(ew)) || l.changes.touchesRange(a.from, Math.max(a.to, n)));
  }
  function j5(l, e) {
    return l.field(ci, false) ? e : e.concat(we.appendConfig.of($5));
  }
  const ew = we.define(), tg = we.define(), tw = we.define(), ci = Mt.define({
    create() {
      return new Rl(ce.none, null, null);
    },
    update(l, e) {
      if (e.docChanged && l.diagnostics.size) {
        let t = l.diagnostics.map(e.changes), n = null, r = l.panel;
        if (l.selected) {
          let a = e.changes.mapPos(l.selected.from, 1);
          n = Fs(t, l.selected.diagnostic, a) || Fs(t, null, a);
        }
        !t.size && r && e.state.facet(Ta).autoPanel && (r = null), l = new Rl(t, r, n);
      }
      for (let t of e.effects) if (t.is(ew)) {
        let n = e.state.facet(Ta).autoPanel ? t.value.length ? Da.open : null : l.panel;
        l = Rl.init(t.value, n, e.state);
      } else t.is(tg) ? l = new Rl(l.diagnostics, t.value ? Da.open : null, l.selected) : t.is(tw) && (l = new Rl(l.diagnostics, l.panel, t.value));
      return l;
    },
    provide: (l) => [
      wa.from(l, (e) => e.panel),
      P.decorations.from(l, (e) => e.diagnostics)
    ]
  }), Y5 = ce.mark({
    class: "cm-lintRange cm-lintRange-active"
  });
  function G5(l, e, t) {
    let { diagnostics: n } = l.state.field(ci), r, a = -1, c = -1;
    n.between(e - (t < 0 ? 1 : 0), e + (t > 0 ? 1 : 0), (h, g, { spec: p }) => {
      if (e >= h && e <= g && (h == g || (e > h || t > 0) && (e < g || t < 0))) return r = p.diagnostics, a = h, c = g, false;
    });
    let f = l.state.facet(Ta).tooltipFilter;
    return r && f && (r = f(r, l.state)), r ? {
      pos: a,
      end: c,
      above: l.state.doc.lineAt(a).to < c,
      create() {
        return {
          dom: K5(l, r)
        };
      }
    } : null;
  }
  function K5(l, e) {
    return Ke("ul", {
      class: "cm-tooltip-lint"
    }, e.map((t) => nw(l, t, false)));
  }
  const X5 = (l) => {
    let e = l.state.field(ci, false);
    (!e || !e.panel) && l.dispatch({
      effects: j5(l.state, [
        tg.of(true)
      ])
    });
    let t = Sa(l, Da.open);
    return t && t.dom.querySelector(".cm-panel-lint ul").focus(), true;
  }, J1 = (l) => {
    let e = l.state.field(ci, false);
    return !e || !e.panel ? false : (l.dispatch({
      effects: tg.of(false)
    }), true);
  }, Q5 = (l) => {
    let e = l.state.field(ci, false);
    if (!e) return false;
    let t = l.state.selection.main, n = e.diagnostics.iter(t.to + 1);
    return !n.value && (n = e.diagnostics.iter(0), !n.value || n.from == t.from && n.to == t.to) ? false : (l.dispatch({
      selection: {
        anchor: n.from,
        head: n.to
      },
      scrollIntoView: true
    }), true);
  }, W5 = [
    {
      key: "Mod-Shift-m",
      run: X5,
      preventDefault: true
    },
    {
      key: "F8",
      run: Q5
    }
  ], Ta = te.define({
    combine(l) {
      return {
        sources: l.map((e) => e.source).filter((e) => e != null),
        ...$i(l.map((e) => e.config), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: F1,
          tooltipFilter: F1,
          needsRefresh: (e, t) => e ? t ? (n) => e(n) || t(n) : e : t,
          hideOn: (e, t) => e ? t ? (n, r, a) => e(n, r, a) || t(n, r, a) : e : t,
          autoPanel: (e, t) => e || t
        })
      };
    }
  });
  function F1(l, e) {
    return l ? e ? (t, n) => e(l(t, n), n) : l : e;
  }
  function iw(l) {
    let e = [];
    if (l) e: for (let { name: t } of l) {
      for (let n = 0; n < t.length; n++) {
        let r = t[n];
        if (/[a-zA-Z]/.test(r) && !e.some((a) => a.toLowerCase() == r.toLowerCase())) {
          e.push(r);
          continue e;
        }
      }
      e.push("");
    }
    return e;
  }
  function nw(l, e, t) {
    var n;
    let r = t ? iw(e.actions) : [];
    return Ke("li", {
      class: "cm-diagnostic cm-diagnostic-" + e.severity
    }, Ke("span", {
      class: "cm-diagnosticText"
    }, e.renderMessage ? e.renderMessage(l) : e.message), (n = e.actions) === null || n === void 0 ? void 0 : n.map((a, c) => {
      let f = false, h = (S) => {
        if (S.preventDefault(), f) return;
        f = true;
        let x = Fs(l.state.field(ci).diagnostics, e);
        x && a.apply(l, x.from, x.to);
      }, { name: g } = a, p = r[c] ? g.indexOf(r[c]) : -1, b = p < 0 ? g : [
        g.slice(0, p),
        Ke("u", g.slice(p, p + 1)),
        g.slice(p + 1)
      ], v = a.markClass ? " " + a.markClass : "";
      return Ke("button", {
        type: "button",
        class: "cm-diagnosticAction" + v,
        onclick: h,
        onmousedown: h,
        "aria-label": ` Action: ${g}${p < 0 ? "" : ` (access key "${r[c]})"`}.`
      }, b);
    }), e.source && Ke("div", {
      class: "cm-diagnosticSource"
    }, e.source));
  }
  class Z5 extends Cn {
    constructor(e) {
      super(), this.sev = e;
    }
    eq(e) {
      return e.sev == this.sev;
    }
    toDOM() {
      return Ke("span", {
        class: "cm-lintPoint cm-lintPoint-" + this.sev
      });
    }
  }
  class P1 {
    constructor(e, t) {
      this.diagnostic = t, this.id = "item_" + Math.floor(Math.random() * 4294967295).toString(16), this.dom = nw(e, t, true), this.dom.id = this.id, this.dom.setAttribute("role", "option");
    }
  }
  class Da {
    constructor(e) {
      this.view = e, this.items = [];
      let t = (r) => {
        if (r.keyCode == 27) J1(this.view), this.view.focus();
        else if (r.keyCode == 38 || r.keyCode == 33) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
        else if (r.keyCode == 40 || r.keyCode == 34) this.moveSelection((this.selectedIndex + 1) % this.items.length);
        else if (r.keyCode == 36) this.moveSelection(0);
        else if (r.keyCode == 35) this.moveSelection(this.items.length - 1);
        else if (r.keyCode == 13) this.view.focus();
        else if (r.keyCode >= 65 && r.keyCode <= 90 && this.selectedIndex >= 0) {
          let { diagnostic: a } = this.items[this.selectedIndex], c = iw(a.actions);
          for (let f = 0; f < c.length; f++) if (c[f].toUpperCase().charCodeAt(0) == r.keyCode) {
            let h = Fs(this.view.state.field(ci).diagnostics, a);
            h && a.actions[f].apply(e, h.from, h.to);
          }
        } else return;
        r.preventDefault();
      }, n = (r) => {
        for (let a = 0; a < this.items.length; a++) this.items[a].dom.contains(r.target) && this.moveSelection(a);
      };
      this.list = Ke("ul", {
        tabIndex: 0,
        role: "listbox",
        "aria-label": this.view.state.phrase("Diagnostics"),
        onkeydown: t,
        onclick: n
      }), this.dom = Ke("div", {
        class: "cm-panel-lint"
      }, this.list, Ke("button", {
        type: "button",
        name: "close",
        "aria-label": this.view.state.phrase("close"),
        onclick: () => J1(this.view)
      }, "\xD7")), this.update();
    }
    get selectedIndex() {
      let e = this.view.state.field(ci).selected;
      if (!e) return -1;
      for (let t = 0; t < this.items.length; t++) if (this.items[t].diagnostic == e.diagnostic) return t;
      return -1;
    }
    update() {
      let { diagnostics: e, selected: t } = this.view.state.field(ci), n = 0, r = false, a = null, c = /* @__PURE__ */ new Set();
      for (e.between(0, this.view.state.doc.length, (f, h, { spec: g }) => {
        for (let p of g.diagnostics) {
          if (c.has(p)) continue;
          c.add(p);
          let b = -1, v;
          for (let S = n; S < this.items.length; S++) if (this.items[S].diagnostic == p) {
            b = S;
            break;
          }
          b < 0 ? (v = new P1(this.view, p), this.items.splice(n, 0, v), r = true) : (v = this.items[b], b > n && (this.items.splice(n, b - n), r = true)), t && v.diagnostic == t.diagnostic ? v.dom.hasAttribute("aria-selected") || (v.dom.setAttribute("aria-selected", "true"), a = v) : v.dom.hasAttribute("aria-selected") && v.dom.removeAttribute("aria-selected"), n++;
        }
      }); n < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0); ) r = true, this.items.pop();
      this.items.length == 0 && (this.items.push(new P1(this.view, {
        from: -1,
        to: -1,
        severity: "info",
        message: this.view.state.phrase("No diagnostics")
      })), r = true), a ? (this.list.setAttribute("aria-activedescendant", a.id), this.view.requestMeasure({
        key: this,
        read: () => ({
          sel: a.dom.getBoundingClientRect(),
          panel: this.list.getBoundingClientRect()
        }),
        write: ({ sel: f, panel: h }) => {
          let g = h.height / this.list.offsetHeight;
          f.top < h.top ? this.list.scrollTop -= (h.top - f.top) / g : f.bottom > h.bottom && (this.list.scrollTop += (f.bottom - h.bottom) / g);
        }
      })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), r && this.sync();
    }
    sync() {
      let e = this.list.firstChild;
      function t() {
        let n = e;
        e = n.nextSibling, n.remove();
      }
      for (let n of this.items) if (n.dom.parentNode == this.list) {
        for (; e != n.dom; ) t();
        e = n.dom.nextSibling;
      } else this.list.insertBefore(n.dom, e);
      for (; e; ) t();
    }
    moveSelection(e) {
      if (this.selectedIndex < 0) return;
      let t = this.view.state.field(ci), n = Fs(t.diagnostics, this.items[e].diagnostic);
      n && this.view.dispatch({
        selection: {
          anchor: n.from,
          head: n.to
        },
        scrollIntoView: true,
        effects: tw.of(n)
      });
    }
    static open(e) {
      return new Da(e);
    }
  }
  function J5(l, e = 'viewBox="0 0 40 40"') {
    return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${e}>${encodeURIComponent(l)}</svg>')`;
  }
  function Tc(l) {
    return J5(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${l}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"');
  }
  const F5 = P.baseTheme({
    ".cm-diagnostic": {
      padding: "3px 6px 3px 8px",
      marginLeft: "-1px",
      display: "block",
      whiteSpace: "pre-wrap"
    },
    ".cm-diagnostic-error": {
      borderLeft: "5px solid #d11"
    },
    ".cm-diagnostic-warning": {
      borderLeft: "5px solid orange"
    },
    ".cm-diagnostic-info": {
      borderLeft: "5px solid #999"
    },
    ".cm-diagnostic-hint": {
      borderLeft: "5px solid #66d"
    },
    ".cm-diagnosticAction": {
      font: "inherit",
      border: "none",
      padding: "2px 4px",
      backgroundColor: "#444",
      color: "white",
      borderRadius: "3px",
      marginLeft: "8px",
      cursor: "pointer"
    },
    ".cm-diagnosticSource": {
      fontSize: "70%",
      opacity: 0.7
    },
    ".cm-lintRange": {
      backgroundPosition: "left bottom",
      backgroundRepeat: "repeat-x",
      paddingBottom: "0.7px"
    },
    ".cm-lintRange-error": {
      backgroundImage: Tc("#d11")
    },
    ".cm-lintRange-warning": {
      backgroundImage: Tc("orange")
    },
    ".cm-lintRange-info": {
      backgroundImage: Tc("#999")
    },
    ".cm-lintRange-hint": {
      backgroundImage: Tc("#66d")
    },
    ".cm-lintRange-active": {
      backgroundColor: "#ffdd9980"
    },
    ".cm-tooltip-lint": {
      padding: 0,
      margin: 0
    },
    ".cm-lintPoint": {
      position: "relative",
      "&:after": {
        content: '""',
        position: "absolute",
        bottom: 0,
        left: "-2px",
        borderLeft: "3px solid transparent",
        borderRight: "3px solid transparent",
        borderBottom: "4px solid #d11"
      }
    },
    ".cm-lintPoint-warning": {
      "&:after": {
        borderBottomColor: "orange"
      }
    },
    ".cm-lintPoint-info": {
      "&:after": {
        borderBottomColor: "#999"
      }
    },
    ".cm-lintPoint-hint": {
      "&:after": {
        borderBottomColor: "#66d"
      }
    },
    ".cm-panel.cm-panel-lint": {
      position: "relative",
      "& ul": {
        maxHeight: "100px",
        overflowY: "auto",
        "& [aria-selected]": {
          backgroundColor: "#ddd",
          "& u": {
            textDecoration: "underline"
          }
        },
        "&:focus [aria-selected]": {
          background_fallback: "#bdf",
          backgroundColor: "Highlight",
          color_fallback: "white",
          color: "HighlightText"
        },
        "& u": {
          textDecoration: "none"
        },
        padding: 0,
        margin: 0
      },
      "& [name=close]": {
        position: "absolute",
        top: "0",
        right: "2px",
        background: "inherit",
        border: "none",
        font: "inherit",
        padding: 0,
        margin: 0
      }
    }
  });
  function P5(l) {
    return l == "error" ? 4 : l == "warning" ? 3 : l == "info" ? 2 : 1;
  }
  function I5(l) {
    let e = "hint", t = 1;
    for (let n of l) {
      let r = P5(n.severity);
      r > t && (t = r, e = n.severity);
    }
    return e;
  }
  const $5 = [
    ci,
    P.decorations.compute([
      ci
    ], (l) => {
      let { selected: e, panel: t } = l.field(ci);
      return !e || !t || e.from == e.to ? ce.none : ce.set([
        Y5.range(e.from, e.to)
      ]);
    }),
    Gk(G5, {
      hideOn: q5
    }),
    F5
  ];
  var I1 = function(e) {
    e === void 0 && (e = {});
    var { crosshairCursor: t = false } = e, n = [];
    e.closeBracketsKeymap !== false && (n = n.concat(O5)), e.defaultKeymap !== false && (n = n.concat(AT)), e.searchKeymap !== false && (n = n.concat(FT)), e.historyKeymap !== false && (n = n.concat(OM)), e.foldKeymap !== false && (n = n.concat(X4)), e.completionKeymap !== false && (n = n.concat($S)), e.lintKeymap !== false && (n = n.concat(W5));
    var r = [];
    return e.lineNumbers !== false && r.push(e4()), e.highlightActiveLineGutter !== false && r.push(n4()), e.highlightSpecialChars !== false && r.push(yk()), e.history !== false && r.push(xM()), e.foldGutter !== false && r.push(J4()), e.drawSelection !== false && r.push(ak()), e.dropCursor !== false && r.push(hk()), e.allowMultipleSelections !== false && r.push(De.allowMultipleSelections.of(true)), e.indentOnInput !== false && r.push(N4()), e.syntaxHighlighting !== false && r.push(I2($4, {
      fallback: true
    })), e.bracketMatching !== false && r.push(rM()), e.closeBrackets !== false && r.push(M5()), e.autocompletion !== false && r.push(U5()), e.rectangularSelection !== false && r.push(Bk()), t !== false && r.push(Nk()), e.highlightActiveLine !== false && r.push(Ak()), e.highlightSelectionMatches !== false && r.push(OT()), e.tabSize && typeof e.tabSize == "number" && r.push(bu.of(" ".repeat(e.tabSize))), r.concat([
      gu.of(n.flat())
    ]).filter(Boolean);
  };
  const eD = "#e5c07b", $1 = "#e06c75", tD = "#56b6c2", iD = "#ffffff", jc = "#abb2bf", _m = "#7d8799", nD = "#61afef", lD = "#98c379", ev = "#d19a66", sD = "#c678dd", rD = "#21252b", tv = "#2c313a", iv = "#282c34", Ad = "#353a42", aD = "#3E4451", nv = "#528bff", oD = P.theme({
    "&": {
      color: jc,
      backgroundColor: iv
    },
    ".cm-content": {
      caretColor: nv
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: nv
    },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: aD
    },
    ".cm-panels": {
      backgroundColor: rD,
      color: jc
    },
    ".cm-panels.cm-panels-top": {
      borderBottom: "2px solid black"
    },
    ".cm-panels.cm-panels-bottom": {
      borderTop: "2px solid black"
    },
    ".cm-searchMatch": {
      backgroundColor: "#72a1ff59",
      outline: "1px solid #457dff"
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: "#6199ff2f"
    },
    ".cm-activeLine": {
      backgroundColor: "#6699ff0b"
    },
    ".cm-selectionMatch": {
      backgroundColor: "#aafe661a"
    },
    "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
      backgroundColor: "#bad0f847"
    },
    ".cm-gutters": {
      backgroundColor: iv,
      color: _m,
      border: "none"
    },
    ".cm-activeLineGutter": {
      backgroundColor: tv
    },
    ".cm-foldPlaceholder": {
      backgroundColor: "transparent",
      border: "none",
      color: "#ddd"
    },
    ".cm-tooltip": {
      border: "none",
      backgroundColor: Ad
    },
    ".cm-tooltip .cm-tooltip-arrow:before": {
      borderTopColor: "transparent",
      borderBottomColor: "transparent"
    },
    ".cm-tooltip .cm-tooltip-arrow:after": {
      borderTopColor: Ad,
      borderBottomColor: Ad
    },
    ".cm-tooltip-autocomplete": {
      "& > ul > li[aria-selected]": {
        backgroundColor: tv,
        color: jc
      }
    }
  }, {
    dark: true
  }), cD = La.define([
    {
      tag: q.keyword,
      color: sD
    },
    {
      tag: [
        q.name,
        q.deleted,
        q.character,
        q.propertyName,
        q.macroName
      ],
      color: $1
    },
    {
      tag: [
        q.function(q.variableName),
        q.labelName
      ],
      color: nD
    },
    {
      tag: [
        q.color,
        q.constant(q.name),
        q.standard(q.name)
      ],
      color: ev
    },
    {
      tag: [
        q.definition(q.name),
        q.separator
      ],
      color: jc
    },
    {
      tag: [
        q.typeName,
        q.className,
        q.number,
        q.changed,
        q.annotation,
        q.modifier,
        q.self,
        q.namespace
      ],
      color: eD
    },
    {
      tag: [
        q.operator,
        q.operatorKeyword,
        q.url,
        q.escape,
        q.regexp,
        q.link,
        q.special(q.string)
      ],
      color: tD
    },
    {
      tag: [
        q.meta,
        q.comment
      ],
      color: _m
    },
    {
      tag: q.strong,
      fontWeight: "bold"
    },
    {
      tag: q.emphasis,
      fontStyle: "italic"
    },
    {
      tag: q.strikethrough,
      textDecoration: "line-through"
    },
    {
      tag: q.link,
      color: _m,
      textDecoration: "underline"
    },
    {
      tag: q.heading,
      fontWeight: "bold",
      color: $1
    },
    {
      tag: [
        q.atom,
        q.bool,
        q.special(q.variableName)
      ],
      color: ev
    },
    {
      tag: [
        q.processingInstruction,
        q.string,
        q.inserted
      ],
      color: lD
    },
    {
      tag: q.invalid,
      color: iD
    }
  ]), uD = [
    oD,
    I2(cD)
  ];
  var fD = P.theme({
    "&": {
      backgroundColor: "#fff"
    }
  }, {
    dark: false
  }), hD = function(e) {
    e === void 0 && (e = {});
    var { indentWithTab: t = true, editable: n = true, readOnly: r = false, theme: a = "light", placeholder: c = "", basicSetup: f = true } = e, h = [];
    switch (t && h.unshift(gu.of([
      CT
    ])), f && (typeof f == "boolean" ? h.unshift(I1()) : h.unshift(I1(f))), c && h.unshift(Tk(c)), a) {
      case "light":
        h.push(fD);
        break;
      case "dark":
        h.push(uD);
        break;
      case "none":
        break;
      default:
        h.push(a);
        break;
    }
    return n === false && h.push(P.editable.of(false)), r && h.push(De.readOnly.of(true)), [
      ...h
    ];
  }, dD = (l) => ({
    line: l.state.doc.lineAt(l.state.selection.main.from),
    lineCount: l.state.doc.lines,
    lineBreak: l.state.lineBreak,
    length: l.state.doc.length,
    readOnly: l.state.readOnly,
    tabSize: l.state.tabSize,
    selection: l.state.selection,
    selectionAsSingle: l.state.selection.asSingle().main,
    ranges: l.state.selection.ranges,
    selectionCode: l.state.sliceDoc(l.state.selection.main.from, l.state.selection.main.to),
    selections: l.state.selection.ranges.map((e) => l.state.sliceDoc(e.from, e.to)),
    selectedText: l.state.selection.ranges.some((e) => !e.empty)
  });
  class mD {
    constructor(e, t) {
      this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = false, this.isTimeExhausted = false, this.callbacks = [], this.timeLeftMS = t, this.timeoutMS = t, this.callbacks.push(e);
    }
    tick() {
      if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
        this.isTimeExhausted = true;
        var e = this.callbacks.slice();
        this.callbacks.length = 0, e.forEach((t) => {
          try {
            t();
          } catch (n) {
            console.error("TimeoutLatch callback error:", n);
          }
        });
      }
    }
    cancel() {
      this.isCancelled = true, this.callbacks.length = 0;
    }
    reset() {
      this.timeLeftMS = this.timeoutMS, this.isCancelled = false, this.isTimeExhausted = false;
    }
    get isDone() {
      return this.isCancelled || this.isTimeExhausted;
    }
  }
  class lv {
    constructor() {
      this.interval = null, this.latches = /* @__PURE__ */ new Set();
    }
    add(e) {
      this.latches.add(e), this.start();
    }
    remove(e) {
      this.latches.delete(e), this.latches.size === 0 && this.stop();
    }
    start() {
      this.interval === null && (this.interval = setInterval(() => {
        this.latches.forEach((e) => {
          e.tick(), e.isDone && this.remove(e);
        });
      }, 1));
    }
    stop() {
      this.interval !== null && (clearInterval(this.interval), this.interval = null);
    }
  }
  var Cd = null, gD = () => typeof window > "u" ? new lv() : (Cd || (Cd = new lv()), Cd), sv = Ii.define(), pD = 200, bD = [];
  function yD(l) {
    var { value: e, selection: t, onChange: n, onStatistics: r, onCreateEditor: a, onUpdate: c, extensions: f = bD, autoFocus: h, theme: g = "light", height: p = null, minHeight: b = null, maxHeight: v = null, width: S = null, minWidth: x = null, maxWidth: _ = null, placeholder: k = "", editable: T = true, readOnly: j = false, indentWithTab: L = true, basicSetup: Q = true, root: N, initialState: G } = l, [V, le] = Pe.useState(), [ee, be] = Pe.useState(), [ae, I] = Pe.useState(), fe = Pe.useState(() => ({
      current: null
    }))[0], he = Pe.useState(() => ({
      current: null
    }))[0], ye = P.theme({
      "&": {
        height: p,
        minHeight: b,
        maxHeight: v,
        width: S,
        minWidth: x,
        maxWidth: _
      },
      "& .cm-scroller": {
        height: "100% !important"
      }
    }), R = P.updateListener.of((re) => {
      if (re.docChanged && typeof n == "function" && !re.transactions.some((H) => H.annotation(sv))) {
        fe.current ? fe.current.reset() : (fe.current = new mD(() => {
          if (he.current) {
            var H = he.current;
            he.current = null, H();
          }
          fe.current = null;
        }, pD), gD().add(fe.current));
        var me = re.state.doc, C = me.toString();
        n(C, re);
      }
      r && r(dD(re));
    }), W = hD({
      theme: g,
      editable: T,
      readOnly: j,
      placeholder: k,
      indentWithTab: L,
      basicSetup: Q
    }), ie = [
      R,
      ye,
      ...W
    ];
    return c && typeof c == "function" && ie.push(P.updateListener.of(c)), ie = ie.concat(f), Pe.useLayoutEffect(() => {
      if (V && !ae) {
        var re = {
          doc: e,
          selection: t,
          extensions: ie
        }, me = G ? De.fromJSON(G.json, re, G.fields) : De.create(re);
        if (I(me), !ee) {
          var C = new P({
            state: me,
            parent: V,
            root: N
          });
          be(C), a && a(C, me);
        }
      }
      return () => {
        ee && (I(void 0), be(void 0));
      };
    }, [
      V,
      ae
    ]), Pe.useEffect(() => {
      l.container && le(l.container);
    }, [
      l.container
    ]), Pe.useEffect(() => () => {
      ee && (ee.destroy(), be(void 0)), fe.current && (fe.current.cancel(), fe.current = null);
    }, [
      ee
    ]), Pe.useEffect(() => {
      h && ee && ee.focus();
    }, [
      h,
      ee
    ]), Pe.useEffect(() => {
      ee && ee.dispatch({
        effects: we.reconfigure.of(ie)
      });
    }, [
      g,
      f,
      p,
      b,
      v,
      S,
      x,
      _,
      k,
      T,
      j,
      L,
      Q,
      n,
      c
    ]), Pe.useEffect(() => {
      if (e !== void 0) {
        var re = ee ? ee.state.doc.toString() : "";
        if (ee && e !== re) {
          var me = fe.current && !fe.current.isDone, C = () => {
            ee && e !== ee.state.doc.toString() && ee.dispatch({
              changes: {
                from: 0,
                to: ee.state.doc.toString().length,
                insert: e || ""
              },
              annotations: [
                sv.of(true)
              ]
            });
          };
          me ? he.current = C : C();
        }
      }
    }, [
      e,
      ee
    ]), {
      state: ae,
      setState: I,
      view: ee,
      setView: be,
      container: V,
      setContainer: le
    };
  }
  var vD = [
    "className",
    "value",
    "selection",
    "extensions",
    "onChange",
    "onStatistics",
    "onCreateEditor",
    "onUpdate",
    "autoFocus",
    "theme",
    "height",
    "minHeight",
    "maxHeight",
    "width",
    "minWidth",
    "maxWidth",
    "basicSetup",
    "placeholder",
    "indentWithTab",
    "editable",
    "readOnly",
    "root",
    "initialState"
  ], lw = Pe.forwardRef((l, e) => {
    var { className: t, value: n = "", selection: r, extensions: a = [], onChange: c, onStatistics: f, onCreateEditor: h, onUpdate: g, autoFocus: p, theme: b = "light", height: v, minHeight: S, maxHeight: x, width: _, minWidth: k, maxWidth: T, basicSetup: j, placeholder: L, indentWithTab: Q, editable: N, readOnly: G, root: V, initialState: le } = l, ee = iC(l, vD), be = Pe.useRef(null), { state: ae, view: I, container: fe, setContainer: he } = yD({
      root: V,
      value: n,
      autoFocus: p,
      theme: b,
      height: v,
      minHeight: S,
      maxHeight: x,
      width: _,
      minWidth: k,
      maxWidth: T,
      basicSetup: j,
      placeholder: L,
      indentWithTab: Q,
      editable: N,
      readOnly: G,
      selection: r,
      onChange: c,
      onStatistics: f,
      onCreateEditor: h,
      onUpdate: g,
      extensions: a,
      initialState: le
    });
    Pe.useImperativeHandle(e, () => ({
      editor: be.current,
      state: ae,
      view: I
    }), [
      be,
      fe,
      ae,
      I
    ]);
    var ye = Pe.useCallback((W) => {
      be.current = W, he(W);
    }, [
      he
    ]);
    if (typeof n != "string") throw new Error("value must be typeof string but got " + typeof n);
    var R = typeof b == "string" ? "cm-theme-" + b : "cm-theme";
    return ge.jsx("div", Md({
      ref: ye,
      className: "" + R + (t ? " " + t : "")
    }, ee));
  });
  lw.displayName = "CodeMirror";
  const SD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Atomic swap: the Bitcoin side
 *
 * Alice swaps her BTC for Bob's coins on another chain.
 *   1. Alice picks a random 32-byte secret and locks her BTC here for 48 hours.
 *   2. Bob locks his coins on the other chain with the same hash, for 24 hours.
 *   3. Alice takes Bob's coins there, which publishes the secret.
 *   4. Bob uses the secret to take the BTC here.
 * If either side stops early, both get their own coins back.
 *
 * Three things keep this safe. Alice, who locks the BTC, picks the secret. The
 * contract on the other chain accepts only 32-byte secrets. The timeout here
 * is the longer one, so Bob has time to use the secret after Alice reveals it.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: Bob redeems with the secret.
(is_redeem: bool, preimage: string, sig_bob: signature)
// Path 2: Alice is refunded after the timeout.
(is_redeem: bool, sig_alice: signature)
{
    if is_redeem {
        verify sha256(sha256(preimage)) == "1a45977ed54d31fbb55dc40e67c2dda94de5e3e5143f300f28adaa21744fda31";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    } else {
        // 288 blocks: about 48 hours.
        older 288;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    }
}
`, wD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Multisig that relaxes over time
 *
 * All three keys are needed at first. Once the coins have sat still for 90
 * days (12,960 blocks), any two are enough, so one lost key does not freeze
 * the money.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: all three keys, at any time.
(all_sign: bool, sig_alice: signature, sig_bob: signature, sig_carol: signature)
// Path 2: any two keys, after 90 days.
(all_sign: bool, sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    if all_sign {
        return checksig[3,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    } else {
        older 12960;
        return checksig[2,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    }
}
`, xD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Escrow with an arbiter
 *
 *   - Buyer and seller together: any time.
 *   - Buyer and arbiter (refund): once the deposit is 30 days old.
 *   - Seller and arbiter (release): any time.
 *
 * The script branches on the signatures themselves instead of a flag. To take
 * the else side of \`if checksig(..)\`, give an empty item in place of that
 * signature.
 *
 * If the arbiter disappears and the other two disagree, the coins are stuck.
 * escrow_timeout.bithoven avoids that.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: buyer and seller.
(sig_buyer: signature, sig_seller: signature)
// Path 2: buyer and arbiter. sig_seller is empty here.
(sig_buyer: signature, sig_seller: signature, sig_arbiter: signature)
// Path 3: seller and arbiter. sig_buyer is empty here.
(sig_buyer: signature, sig_seller: signature, sig_arbiter: signature)
{
    if checksig(sig_buyer, "038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a") {
        if checksig(sig_seller, "02e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053") {
            return true;
        } else {
            // 4,320 blocks: about 30 days.
            older 4320;
            return checksig(sig_arbiter, "02899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4");
        }
    } else {
        verify checksig(sig_seller, "02e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053");
        return checksig(sig_arbiter, "02899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4");
    }
}
`, _D = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * 2-of-3 escrow with a timeout
 *
 * Any two of buyer, seller and arbiter can move the coins at any time. From 90
 * days (12,960 blocks) after the deposit confirms, the buyer can also take them
 * back alone. That covers an arbiter who disappears, but it does not depend on
 * a dispute: the seller must be paid before then.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: any two of the three.
(two_agree: bool, sig_buyer: signature, sig_seller: signature, sig_arbiter: signature)
// Path 2: the buyer alone, after 90 days.
(two_agree: bool, sig_buyer: signature)
{
    if two_agree {
        return checksig[2,
            (sig_buyer, "038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a"),
            (sig_seller, "02e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053"),
            (sig_arbiter, "02899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4")
        ];
    } else {
        older 12960;
        return checksig(sig_buyer, "038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a");
    }
}
`, AD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Hash lock
 *
 * Alice can spend only by revealing a secret that matches the hash. The
 * signature is needed too: once the secret appears in a transaction, everyone
 * can read it, but only Alice can sign.
 *
 * If the secret is lost, the coins are lost. htlc.bithoven adds a refund.
 *
 * Demo key and hash: the private key and the secret are public, so anyone
 * could take coins sent here. Replace both (see example/README.md).
 */

(preimage: string, sig_alice: signature)
{
    verify sha256(sha256(preimage)) == "cae32b004f79ae832634d117c21271a1561d87fcfb709cafc6ea73f9f86463fb";
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
`, CD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * HTLC (hash time-locked contract)
 *
 * Bob can take the coins by revealing a secret. If he does not, Alice can take
 * them back 1,000 blocks (about a week) after the deposit confirms.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: refund to Alice.
(condition: bool, sig_alice: signature)
// Path 2: Bob claims with the secret.
(condition: bool, preimage: string, sig_bob: signature)
{
    if condition {
        older 1000;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        verify sha256(sha256(preimage)) == "c8d0543b82e2e9abab47e07687f5f74bb2e989081c113bc3739c63742a98e666";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
`, kD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Inheritance in three stages
 *
 *   - The owner can spend at any time.
 *   - After about 6 months without a move, the heir can spend with a secret
 *     that the owner left them, for example in a will.
 *   - After about a year, a lawyer and an auditor can spend together, in case
 *     the heir cannot.
 *
 * Both delays count from the owner's last move. An \`older\` delay cannot exceed
 * 65,535 blocks, about 15 months.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: the owner.
(sig_owner: signature)
// Path 2: the heir. sig_owner is empty here.
(sig_owner: signature, secret: string, sig_heir: signature)
// Path 3: lawyer and auditor. sig_owner, secret and sig_heir are empty here.
(sig_owner: signature, secret: string, sig_heir: signature, sig_lawyer: signature, sig_auditor: signature)
{
    if checksig(sig_owner, "03538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982") {
        return true;
    } else {
        older 26280;
        if sha256(secret) == "1306053c4c4e10385f487cbb39698626475b949640eea239c8b332748e5f65c2"
            && checksig(sig_heir, "027bcab206f04628d3afe398262b39dc6d4b3fbca32f87aa72eb74cb74f658e518") {
            return true;
        } else {
            older 52560;
            return checksig[2,
                (sig_lawyer, "025a3dc8f8534694ca65a65d4612678eff30ed60e154da9a41b27fd0518b25c4cf"),
                (sig_auditor, "03aaebee4e750ad0fa04738bb1ce214d5ad737aefc731c19c70bc8b12214ae58f5")
            ];
        }
    }
}
`, MD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Lightning: a node's own balance after it closes a channel alone
 *
 * The node can take its balance after a delay (144 blocks here). If it
 * published an old state of the channel, the other side holds the revocation
 * key for that state and can take everything first.
 *
 * These are the spending rules of BOLT 3's to_local output, not the same
 * bytes. Lightning nodes expect the exact BOLT 3 script, so use this to learn,
 * not to replace it.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: penalty for publishing an old state.
(penalty: bool, sig_revocation: signature)
// Path 2: the node's own balance, after the delay.
(penalty: bool, sig_local_delayed: signature)
{
    if penalty {
        return checksig(sig_revocation, "028c4cf7e5bd4d2559bd3eb74e1f0cd47c84f48f220516df6ad20a9e2dec7706bb");
    } else {
        older 144;
        return checksig(sig_local_delayed, "0389910454151b5b9f68f3ff351fce91c229bb36fdec77cce9a6de94fa48b97366");
    }
}
`, TD = `pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * 2-of-2 multisig (taproot)
 *
 * Alice and Bob must both sign. Taproot has no OP_CHECKMULTISIG, so this
 * compiles to OP_CHECKSIG and OP_CHECKSIGADD. Taproot keys are 32 bytes
 * (x-only), one byte shorter than SegWit keys.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature)
{
    return checksig[2,
        (sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
    ];
}
`, DD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * 2-of-3 multisig (SegWit)
 *
 * Any two of Alice, Bob and Carol can spend. Compiles to OP_CHECKMULTISIG.
 *
 * All three signatures are declared, but the witness carries only the two that
 * exist, after one empty item (OP_CHECKMULTISIG removes one item too many). If
 * Alice and Carol sign, it is [empty, sig_carol, sig_alice, script].
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
        (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
    ];
}
`, ED = `pragma bithoven version 0.1.0;
pragma bithoven target legacy;

/*
 * 2-of-3 multisig (legacy P2SH)
 *
 * The same contract as multisig_2of3.bithoven for an old-style address that
 * starts with 3. Use it only where SegWit is not supported: it costs more to
 * spend, and third parties can change the transaction id before it confirms.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
        (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
    ];
}
`, OD = `pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * 2-of-3 multisig (taproot)
 *
 * Any two of Alice, Bob and Carol can spend. Compiles to OP_CHECKSIG and
 * OP_CHECKSIGADD, because OP_CHECKMULTISIG is disabled in tapscript.
 *
 * The witness has one item per key: a signature, or an empty item for whoever
 * does not sign. If Alice and Carol sign, it is
 * [sig_carol, empty, sig_alice, script, control block].
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
        (sig_carol, "a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
    ];
}
`, BD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Shared fund: two of three after a day, or all three at once
 *
 * Any two of the three parties can spend coins that have been here for at
 * least a day (144 blocks). All three together can spend at any time.
 *
 * The day counts from the deposit, not from the vote. It gives the third party
 * time to notice new coins, not time to object to a payment.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: any two, once the coins are a day old.
(two_approve: bool, sig_a: signature, sig_b: signature, sig_c: signature)
// Path 2: all three, at any time.
(two_approve: bool, sig_a: signature, sig_b: signature, sig_c: signature)
{
    if two_approve {
        older 144;
        return checksig[2,
            (sig_a, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_b, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_c, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    } else {
        return checksig[3,
            (sig_a, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_b, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_c, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    }
}
`, RD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Nested if/else: a company treasury in three tiers
 *
 *   - Two officers together: any time.
 *   - One officer with the recovery key: after 90 days without a move.
 *   - The recovery key alone: after about a year without a move.
 *
 * Two conditionals give three paths, so there are three declarations, in the
 * order the returns appear below. Each path lists only the flags it reads.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: both officers.
(officers: bool, sig_ceo: signature, sig_cfo: signature)
// Path 2: one officer and the recovery key, after 90 days.
(officers: bool, assisted: bool, sig_recovery: signature, sig_ceo: signature, sig_cfo: signature)
// Path 3: the recovery key alone, after a year.
(officers: bool, assisted: bool, sig_recovery: signature)
{
    if officers {
        return checksig[2,
            (sig_ceo, "02da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d"),
            (sig_cfo, "037313415fda585570023bdff3ccc1466f420e4c0264c897f8e6791ba6a63c0094")
        ];
    } else {
        if assisted {
            older 12960;
            verify checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
            return checksig[1,
                (sig_ceo, "02da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d"),
                (sig_cfo, "037313415fda585570023bdff3ccc1466f420e4c0264c897f8e6791ba6a63c0094")
            ];
        } else {
            older 52560;
            return checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
        }
    }
}
`, zD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Business partners with a lawyer as backup (the escrow example from BIP-65)
 *
 * Alice and Bob run a business and must both sign. From 2030-01-01 either of
 * them can also spend together with their lawyer, Lenny, in case the other one
 * is gone. The script cannot check that. Lenny can never spend alone.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: Alice and Bob, at any time.
(both_partners: bool, sig_alice: signature, sig_bob: signature)
// Path 2: Lenny and one partner, from 2030-01-01.
(both_partners: bool, sig_lenny: signature, sig_alice: signature, sig_bob: signature)
{
    if both_partners {
        return checksig[2,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
        ];
    } else {
        after 1893456000;
        verify checksig(sig_lenny, "020c429e6f7617c46adddd05ab2191e183f64e8d5ed471cb9f539f30b4ced45170");
        return checksig[1,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
        ];
    }
}
`, ND = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * One-way payment channel (BIP-65 style)
 *
 * The payer locks coins here, then pays off-chain: each payment is a new
 * version of one transaction that gives the payee a little more, signed by the
 * payer and handed over without broadcasting it. The payee signs and
 * broadcasts the last version before the deadline. After the deadline
 * (2030-01-01) the payer can take back whatever is still here.
 *
 * Payments go in one direction only. Lightning channels add revocation to pay
 * both ways: see lightning_to_local.bithoven.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: payer and payee close the channel, at any time.
(sig_payer: signature, close: bool, sig_payee: signature)
// Path 2: the payer is refunded after the deadline.
(sig_payer: signature, close: bool)
{
    verify checksig(sig_payer, "02df099e4379e8a151f692b677a98e53b476730f0ecbc14c34463dcf1a30be5c56");
    if close {
        return checksig(sig_payee, "03ccfb7e3786292b584cf85af7337159a7b446bd874c1096e6f1fcfa82925b6604");
    } else {
        after 1893456000;
        return true;
    }
}
`, LD = `pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * Bet settled by an oracle
 *
 * Alice bets on outcome A and Bob on outcome B. Before the event, an oracle
 * picks two random secrets, one per outcome, and publishes their hashes. After
 * the event it reveals the secret of the outcome that happened.
 *
 *   - Outcome A: Alice takes the coins with secret A.
 *   - Outcome B: Bob takes the coins with secret B.
 *   - No answer: Alice and Bob together can take the coins back after 30 days.
 *
 * Both of them must trust the oracle: it can reveal the wrong secret, both, or
 * neither. The delays count from the deposit: 1,008 blocks is about 7 days and
 * 4,320 blocks about 30.
 *
 * Demo keys and hashes: the private keys and the secrets are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: outcome A, Alice wins.
(secret_a: string, sig_alice: signature)
// Path 2: outcome B, Bob wins. secret_a is empty here.
(secret_a: string, secret_b: string, sig_bob: signature)
// Path 3: no answer. secret_a and secret_b are empty here.
(secret_a: string, secret_b: string, sig_alice: signature, sig_bob: signature)
{
    older 1008;
    if sha256(secret_a) == "60735c5192fbeec7d80220ae1c3663aabd821d5e4e459971edefcc132ed8c44f" {
        return checksig(sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        if sha256(secret_b) == "0340b49e25c05ebed180621d8d723d8fb8fb5c8ef0e2357337870ae28816167d" {
            return checksig(sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
        } else {
            older 4320;
            verify checksig(sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
            return checksig(sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
        }
    }
}
`, HD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Wallet with a recovery key (dead man's switch)
 *
 * The owner can spend at any time. If the coins sit still for about a year
 * (52,560 blocks), the recovery key can spend them too. Every time the owner
 * moves the coins to a new copy of this contract, the clock starts again.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the owner, at any time.
(sig_owner: signature)
// Path 2: the recovery key, after a year. sig_owner is empty here.
(sig_owner: signature, sig_recovery: signature)
{
    if checksig(sig_owner, "03538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982") {
        return true;
    } else {
        older 52560;
        return checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
    }
}
`, UD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Single signature
 *
 * One key controls the coins. This is the smallest complete contract. For a
 * plain single-key wallet, use an ordinary address instead: any wallet can
 * spend from it, and the key is all you need to back up.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_alice: signature)
{
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
`, VD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Submarine swap: pay a Lightning invoice with on-chain bitcoin
 *
 * The user locks coins here. The provider pays the user's Lightning invoice,
 * learns the payment preimage, and uses it to take the coins. If the invoice
 * is never paid, the user takes the coins back at the timeout height.
 *
 * The hash is HASH160 of the preimage, which is RIPEMD-160 of the invoice's
 * payment hash. Set the timeout to a height that comes after the Lightning
 * payment's own timeout.
 *
 * Do not use this contract for the opposite direction, Lightning to on-chain.
 * There the user picks the secret, and Bithoven 0.1.0 cannot require it to be
 * 32 bytes, the only length Lightning accepts.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: the provider claims with the payment preimage.
(claim: bool, preimage: string, sig_provider: signature)
// Path 2: the user is refunded after the timeout.
(claim: bool, sig_user: signature)
{
    if claim {
        verify ripemd160(sha256(preimage)) == "2c07cb25434c376405007f5e6b1c5b1955e15f76";
        return checksig(sig_provider, "03e52d801d8a244ad50bdc18de85544954c2ed5e5bba0459239da3d98ffca82ff1");
    } else {
        after 1000000;
        return checksig(sig_user, "03c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32");
    }
}
`, qD = `pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * Taproot wallet with a recovery path
 *
 * The everyday key is not written here. It is the internal key of the taproot
 * output, so normal spends need no script and look like any other
 * single-signature payment. This contract is the one script in the tree: it
 * lets a recovery key spend once the coins have sat still for about a year
 * (52,560 blocks). Whoever holds the recovery key also needs this script and
 * the everyday public key, or they cannot spend.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_recovery: signature)
{
    older 52560;
    return checksig(sig_recovery, "5bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
}
`, jD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Lock coins until a block height
 *
 * Nobody, Alice included, can spend before block 1,050,000: the fifth halving,
 * expected in 2028. \`after\` compiles to OP_CHECKLOCKTIMEVERIFY.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_alice: signature)
{
    after 1050000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
`, YD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Lock coins until a date
 *
 * \`after\` reads a number of 500,000,000 or more as a Unix timestamp in
 * seconds. 1893456000 is 2030-01-01 00:00:00 UTC. The network compares it with
 * the median time of the last 11 blocks, which runs about an hour behind the
 * clock.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_alice: signature)
{
    after 1893456000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
`, GD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Two-factor wallet
 *
 * Spending takes the user's key and a co-signing service's key. If the service
 * disappears, the user can spend alone 90 days (12,960 blocks) after the
 * deposit confirms. The service can never spend alone.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the user and the service, at any time.
(sig_user: signature, with_service: bool, sig_service: signature)
// Path 2: the user alone, after 90 days.
(sig_user: signature, with_service: bool)
{
    // Both paths need the user, so check that once, before the branch.
    verify checksig(sig_user, "03c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32");
    if with_service {
        return checksig(sig_service, "027235af831cb737eb362d4c4195d9fb22a1dff5413ffd8f849c7557d0d29cf56a");
    } else {
        older 12960;
        return true;
    }
}
`, KD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Vault: the unvaulting step
 *
 * Coins that arrive here wait a day (144 blocks) before the hot key can move
 * them. During that day the cold key can take them back.
 *
 * The clock starts when the coins arrive, not when someone tries to withdraw.
 * If you deposit straight into this contract, the hot key alone can spend
 * after the first day, and nothing warns you. For a delay on every withdrawal,
 * keep the coins elsewhere under the cold key and send them here with a
 * transaction signed in advance: that transaction is the withdrawal request,
 * and this contract is the waiting room.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the hot key, after a day.
(withdraw: bool, sig_hot: signature)
// Path 2: the cold key, at any time.
(withdraw: bool, sig_cold: signature)
{
    if withdraw {
        older 144;
        return checksig(sig_hot, "03fe72d65cdb3c1ed2e7bec441b734f1e0ec5361aa5c36d4daf8b530905aed58fc");
    } else {
        return checksig(sig_cold, "03c24bcb36771b0684a28f604fe8b7b43586dc46cfa1c3095fc77812256f10ab5d");
    }
}
`, XD = `pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Vesting with clawback
 *
 * The employee can take the coins from 2030-01-01. If they leave before that,
 * the company and an independent trustee can take the coins back together.
 *
 * A timelock opens a path; it never closes one. The clawback still works after
 * 2030-01-01, so the trustee must refuse to sign from then on, and the
 * employee should move the coins soon after the date.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the employee, from 2030-01-01.
(vested: bool, sig_employee: signature)
// Path 2: company and trustee, at any time.
(vested: bool, sig_company: signature, sig_trustee: signature)
{
    if vested {
        after 1893456000;
        return checksig(sig_employee, "028fd013b75e1db04cfe200a29e873bb90e869ab851ee7a783356ab75a3303bf53");
    } else {
        return checksig[2,
            (sig_company, "02a839d8c9f03f666ad0778e829e17e5483d34786807e6a579b591ba2f20a24775"),
            (sig_trustee, "02fbca276963a5971ee0e901ca934da6be4293283c34fbfd8f0cdb28daccbf7e41")
        ];
    }
}
`, QD = JSON.parse(`[{"id":"singlesig","title":"Single signature","summary":"One key controls the coins.","category":"Basics","difficulty":"beginner","icon":"\u270D\uFE0F","page":"single-signature","spends":[{"path":1,"name":"Spend","who":"Alice, at any time","witness":["sig_alice = signature(alice)"]}]},{"id":"hashlock","title":"Hash lock","summary":"Alice spends by revealing a secret and signing.","category":"Basics","difficulty":"beginner","icon":"\u{1F512}","page":"hash-lock","spends":[{"path":1,"name":"Reveal","who":"Alice, with the secret","witness":["preimage = secret(hashlock)","sig_alice = signature(alice)"]}]},{"id":"timelock","title":"Lock until a block height","summary":"Nobody can spend before block 1,050,000.","category":"Basics","difficulty":"beginner","icon":"\u23F0","page":"timelock","spends":[{"path":1,"name":"Spend","who":"Alice, from block 1,050,000","after":1050000,"witness":["sig_alice = signature(alice)"]}]},{"id":"timelock_date","title":"Lock until a date","summary":"Nobody can spend before 1 January 2030.","category":"Basics","difficulty":"beginner","icon":"\u{1F4C5}","page":"timelock","spends":[{"path":1,"name":"Spend","who":"Alice, from 1 January 2030","after":1893456000,"witness":["sig_alice = signature(alice)"]}]},{"id":"htlc","title":"HTLC (hash time-locked contract)","summary":"Bob claims with a secret, or Alice is refunded after 1,000 blocks.","category":"Swaps and payment channels","difficulty":"intermediate","icon":"\u26A1","page":"htlc","spends":[{"path":1,"name":"Refund","who":"Alice, 1,000 blocks after the deposit","older":1000,"witness":["condition = true","sig_alice = signature(alice)"]},{"path":2,"name":"Claim","who":"Bob, with the secret","witness":["condition = false","preimage = secret(htlc)","sig_bob = signature(bob)"]}]},{"id":"atomic_swap","title":"Atomic swap","summary":"Swap BTC for coins on another chain without trusting the other side.","category":"Swaps and payment channels","difficulty":"intermediate","icon":"\u{1F504}","page":"atomic-swap","spends":[{"path":1,"name":"Redeem","who":"Bob, with the secret","witness":["is_redeem = true","preimage = secret(atomic swap)","sig_bob = signature(bob)"]},{"path":2,"name":"Refund","who":"Alice, 288 blocks after the deposit","older":288,"witness":["is_redeem = false","sig_alice = signature(alice)"]}]},{"id":"submarine_swap","title":"Submarine swap","summary":"Pay a Lightning invoice with on-chain bitcoin.","category":"Swaps and payment channels","difficulty":"advanced","icon":"\u{1F30A}","page":"submarine-swap","spends":[{"path":1,"name":"Claim","who":"The provider, with the payment preimage","witness":["claim = true","preimage = secret(submarine swap)","sig_provider = signature(provider)"]},{"path":2,"name":"Refund","who":"The user, from block 1,000,000","after":1000000,"witness":["claim = false","sig_user = signature(user)"]}]},{"id":"payment_channel","title":"One-way payment channel","summary":"Pay many times off-chain, settle once, or get a refund after a deadline.","category":"Swaps and payment channels","difficulty":"advanced","icon":"\u{1F4B8}","page":"payment-channel","spends":[{"path":1,"name":"Close","who":"The payer and the payee, at any time","witness":["sig_payer = signature(payer)","close = true","sig_payee = signature(payee)"]},{"path":2,"name":"Refund","who":"The payer, from 1 January 2030","after":1893456000,"witness":["sig_payer = signature(payer)","close = false"]}]},{"id":"lightning_to_local","title":"Lightning delayed output (to_local)","summary":"A node's own balance after it closes a channel alone.","category":"Swaps and payment channels","difficulty":"advanced","icon":"\u{1F329}\uFE0F","page":"lightning-to-local","spends":[{"path":1,"name":"Penalty","who":"The other side, with the revocation key","witness":["penalty = true","sig_revocation = signature(revocation)"]},{"path":2,"name":"Own balance","who":"The node, 144 blocks after the close","older":144,"witness":["penalty = false","sig_local_delayed = signature(local delayed)"]}]},{"id":"multisig_2of3","title":"2-of-3 multisig (SegWit)","summary":"Any two of three keys can spend.","category":"Multisig","difficulty":"beginner","icon":"\u{1F465}","page":"2-of-3-multisig","spends":[{"path":1,"name":"Alice and Bob","who":"Alice and Bob, at any time","witness":["sig_alice = signature(alice)","sig_bob = signature(bob)","(extra item) = empty"]},{"path":1,"name":"Alice and Carol","who":"Alice and Carol, at any time","witness":["sig_alice = signature(alice)","sig_carol = signature(carol)","(extra item) = empty"]},{"path":1,"name":"Bob and Carol","who":"Bob and Carol, at any time","witness":["sig_bob = signature(bob)","sig_carol = signature(carol)","(extra item) = empty"]}]},{"id":"multisig_2of3_taproot","title":"2-of-3 multisig (taproot)","summary":"Any two of three keys can spend, using OP_CHECKSIGADD.","category":"Multisig","difficulty":"intermediate","icon":"\u{1F465}","page":"2-of-3-multisig","spends":[{"path":1,"name":"Alice and Bob","who":"Alice and Bob, at any time","witness":["sig_alice = signature(alice)","sig_bob = signature(bob)","sig_carol = empty"]},{"path":1,"name":"Alice and Carol","who":"Alice and Carol, at any time","witness":["sig_alice = signature(alice)","sig_bob = empty","sig_carol = signature(carol)"]},{"path":1,"name":"Bob and Carol","who":"Bob and Carol, at any time","witness":["sig_alice = empty","sig_bob = signature(bob)","sig_carol = signature(carol)"]}]},{"id":"multisig_2of3_legacy","title":"2-of-3 multisig (legacy P2SH)","summary":"The same 2-of-3 for an old-style address.","category":"Multisig","difficulty":"beginner","icon":"\u{1F465}","page":"2-of-3-multisig","spends":[{"path":1,"name":"Alice and Bob","who":"Alice and Bob, at any time","witness":["sig_alice = signature(alice)","sig_bob = signature(bob)","(extra item) = empty"]},{"path":1,"name":"Alice and Carol","who":"Alice and Carol, at any time","witness":["sig_alice = signature(alice)","sig_carol = signature(carol)","(extra item) = empty"]},{"path":1,"name":"Bob and Carol","who":"Bob and Carol, at any time","witness":["sig_bob = signature(bob)","sig_carol = signature(carol)","(extra item) = empty"]}]},{"id":"multisig","title":"2-of-2 multisig (taproot)","summary":"Alice and Bob must both sign.","category":"Multisig","difficulty":"beginner","icon":"\u{1F91D}","page":"2-of-3-multisig","spends":[{"path":1,"name":"Spend","who":"Alice and Bob, at any time","witness":["sig_alice = signature(alice)","sig_bob = signature(bob)"]}]},{"id":"decaying_multisig","title":"Multisig that relaxes over time","summary":"Three of three keys at first, any two after 90 days.","category":"Multisig","difficulty":"intermediate","icon":"\u23F3","page":"decaying-multisig","spends":[{"path":1,"name":"All three","who":"Alice, Bob and Carol, at any time","witness":["all_sign = true","sig_alice = signature(alice)","sig_bob = signature(bob)","sig_carol = signature(carol)","(extra item) = empty"]},{"path":2,"name":"Two of three","who":"Any two (here Alice and Carol), 12,960 blocks after the deposit","older":12960,"witness":["all_sign = false","sig_alice = signature(alice)","sig_carol = signature(carol)","(extra item) = empty"]}]},{"id":"multisig_voting","title":"Shared fund with two thresholds","summary":"Two of three keys after a day, or all three at once.","category":"Multisig","difficulty":"intermediate","icon":"\u{1F5F3}\uFE0F","page":"shared-treasury","spends":[{"path":1,"name":"Two of three","who":"Any two (here Alice and Bob), 144 blocks after the deposit","older":144,"witness":["two_approve = true","sig_a = signature(alice)","sig_b = signature(bob)","(extra item) = empty"]},{"path":2,"name":"All three","who":"All three, at any time","witness":["two_approve = false","sig_a = signature(alice)","sig_b = signature(bob)","sig_c = signature(carol)","(extra item) = empty"]}]},{"id":"recovery_wallet","title":"Recovery key (dead man's switch)","summary":"The owner any time, or a recovery key after a year without a move.","category":"Wallets and inheritance","difficulty":"intermediate","icon":"\u{1F6DF}","page":"inheritance","spends":[{"path":1,"name":"Owner","who":"The owner, at any time","witness":["sig_owner = signature(owner)"]},{"path":2,"name":"Recovery","who":"The recovery key, 52,560 blocks after the last move","older":52560,"witness":["sig_owner = empty","sig_recovery = signature(recovery)"]}]},{"id":"inheritance","title":"Inheritance in three stages","summary":"Owner, then heir with a secret, then lawyer and auditor.","category":"Wallets and inheritance","difficulty":"advanced","icon":"\u{1F468}\u200D\u{1F469}\u200D\u{1F467}","page":"inheritance","spends":[{"path":1,"name":"Owner","who":"The owner, at any time","witness":["sig_owner = signature(owner)"]},{"path":2,"name":"Heir","who":"The heir with the secret, 26,280 blocks after the last move","older":26280,"witness":["sig_owner = empty","secret = secret(inheritance)","sig_heir = signature(heir)"]},{"path":3,"name":"Lawyer and auditor","who":"Both together, 52,560 blocks after the last move","older":52560,"witness":["sig_owner = empty","secret = empty","sig_heir = empty","sig_lawyer = signature(lawyer)","sig_auditor = signature(auditor)","(extra item) = empty"]}]},{"id":"taproot_recovery","title":"Taproot wallet with a recovery path","summary":"Everyday spends look like normal payments; recovery waits a year.","category":"Wallets and inheritance","difficulty":"advanced","icon":"\u{1F331}","page":"inheritance","spends":[{"path":1,"name":"Recovery","who":"The recovery key, 52,560 blocks after the last move","older":52560,"witness":["sig_recovery = signature(recovery)"]}]},{"id":"two_factor_wallet","title":"Two-factor wallet","summary":"You and a co-signer, or you alone after 90 days.","category":"Wallets and inheritance","difficulty":"intermediate","icon":"\u{1F510}","page":"two-factor-wallet","spends":[{"path":1,"name":"With the service","who":"The user and the service, at any time","witness":["sig_user = signature(user)","with_service = true","sig_service = signature(service)"]},{"path":2,"name":"Alone","who":"The user, 12,960 blocks after the deposit","older":12960,"witness":["sig_user = signature(user)","with_service = false"]}]},{"id":"vault","title":"Vault (unvaulting step)","summary":"The hot key waits a day; the cold key can step in meanwhile.","category":"Wallets and inheritance","difficulty":"advanced","icon":"\u{1F3E6}","page":"vault","spends":[{"path":1,"name":"Withdraw","who":"The hot key, 144 blocks after the coins arrive","older":144,"witness":["withdraw = true","sig_hot = signature(hot)"]},{"path":2,"name":"Take back","who":"The cold key, at any time","witness":["withdraw = false","sig_cold = signature(cold)"]}]},{"id":"escrow_timeout","title":"2-of-3 escrow with a timeout","summary":"Any two of buyer, seller and arbiter, or the buyer alone after 90 days.","category":"Escrow and business","difficulty":"intermediate","icon":"\u2696\uFE0F","page":"escrow","spends":[{"path":1,"name":"Buyer and seller","who":"Buyer and seller agree, at any time","witness":["two_agree = true","sig_buyer = signature(buyer)","sig_seller = signature(seller)","(extra item) = empty"]},{"path":1,"name":"Buyer and arbiter","who":"The arbiter sides with the buyer, at any time","witness":["two_agree = true","sig_buyer = signature(buyer)","sig_arbiter = signature(arbiter)","(extra item) = empty"]},{"path":1,"name":"Seller and arbiter","who":"The arbiter sides with the seller, at any time","witness":["two_agree = true","sig_seller = signature(seller)","sig_arbiter = signature(arbiter)","(extra item) = empty"]},{"path":2,"name":"Buyer alone","who":"The buyer, 12,960 blocks after the deposit","older":12960,"witness":["two_agree = false","sig_buyer = signature(buyer)"]}]},{"id":"escrow","title":"Escrow with an arbiter","summary":"Release at any time, arbiter refund after 30 days.","category":"Escrow and business","difficulty":"advanced","icon":"\u{1F9D1}\u200D\u2696\uFE0F","page":"escrow","spends":[{"path":1,"name":"Buyer and seller","who":"Buyer and seller agree, at any time","witness":["sig_buyer = signature(buyer)","sig_seller = signature(seller)"]},{"path":2,"name":"Buyer and arbiter","who":"Refund, 4,320 blocks after the deposit","older":4320,"witness":["sig_buyer = signature(buyer)","sig_seller = empty","sig_arbiter = signature(arbiter)"]},{"path":3,"name":"Seller and arbiter","who":"Release, at any time","witness":["sig_buyer = empty","sig_seller = signature(seller)","sig_arbiter = signature(arbiter)"]}]},{"id":"vesting","title":"Vesting with clawback","summary":"The employee from a date, or the company with a trustee at any time.","category":"Escrow and business","difficulty":"intermediate","icon":"\u{1F4C8}","page":"vesting","spends":[{"path":1,"name":"Vested","who":"The employee, from 1 January 2030","after":1893456000,"witness":["vested = true","sig_employee = signature(employee)"]},{"path":2,"name":"Clawback","who":"The company and the trustee, at any time","witness":["vested = false","sig_company = signature(company)","sig_trustee = signature(trustee)","(extra item) = empty"]}]},{"id":"partnership","title":"Business partners with a backup","summary":"Both partners, or one partner with their lawyer from a date.","category":"Escrow and business","difficulty":"intermediate","icon":"\u{1F4BC}","page":"shared-treasury","spends":[{"path":1,"name":"Both partners","who":"Alice and Bob, at any time","witness":["both_partners = true","sig_alice = signature(alice)","sig_bob = signature(bob)","(extra item) = empty"]},{"path":2,"name":"Lenny and Alice","who":"Lenny and either partner (here Alice), from 1 January 2030","after":1893456000,"witness":["both_partners = false","sig_lenny = signature(lenny)","sig_alice = signature(alice)","(extra item) = empty"]}]},{"id":"nestedif","title":"Company treasury in three tiers","summary":"Nested if/else: two officers, then one with a recovery key, then the recovery key.","category":"Escrow and business","difficulty":"advanced","icon":"\u{1F3E2}","page":"shared-treasury","spends":[{"path":1,"name":"Two officers","who":"CEO and CFO, at any time","witness":["officers = true","sig_ceo = signature(ceo)","sig_cfo = signature(cfo)","(extra item) = empty"]},{"path":2,"name":"One officer and recovery key","who":"Either officer (here the CFO) with the recovery key, after 12,960 blocks","older":12960,"witness":["officers = false","assisted = true","sig_recovery = signature(recovery)","sig_cfo = signature(cfo)","(extra item) = empty"]},{"path":3,"name":"Recovery key alone","who":"The recovery key, after 52,560 blocks","older":52560,"witness":["officers = false","assisted = false","sig_recovery = signature(recovery)"]}]},{"id":"prediction_market","title":"Bet settled by an oracle","summary":"The winner claims with a secret the oracle reveals.","category":"Oracles","difficulty":"advanced","icon":"\u{1F3B2}","page":"oracle-bet","spends":[{"path":1,"name":"Outcome A","who":"Alice with secret A, 1,008 blocks after the deposit","older":1008,"witness":["secret_a = secret(outcome a)","sig_alice = signature(alice)"]},{"path":2,"name":"Outcome B","who":"Bob with secret B, 1,008 blocks after the deposit","older":1008,"witness":["secret_a = empty","secret_b = secret(outcome b)","sig_bob = signature(bob)"]},{"path":3,"name":"No answer","who":"Alice and Bob together, 4,320 blocks after the deposit","older":4320,"witness":["secret_a = empty","secret_b = empty","sig_alice = signature(alice)","sig_bob = signature(bob)"]}]}]`), WD = {
    examples: QD
  }, ZD = Object.assign({
    "../../example/atomic_swap.bithoven": SD,
    "../../example/decaying_multisig.bithoven": wD,
    "../../example/escrow.bithoven": xD,
    "../../example/escrow_timeout.bithoven": _D,
    "../../example/hashlock.bithoven": AD,
    "../../example/htlc.bithoven": CD,
    "../../example/inheritance.bithoven": kD,
    "../../example/lightning_to_local.bithoven": MD,
    "../../example/multisig.bithoven": TD,
    "../../example/multisig_2of3.bithoven": DD,
    "../../example/multisig_2of3_legacy.bithoven": ED,
    "../../example/multisig_2of3_taproot.bithoven": OD,
    "../../example/multisig_voting.bithoven": BD,
    "../../example/nestedif.bithoven": RD,
    "../../example/partnership.bithoven": zD,
    "../../example/payment_channel.bithoven": ND,
    "../../example/prediction_market.bithoven": LD,
    "../../example/recovery_wallet.bithoven": HD,
    "../../example/singlesig.bithoven": UD,
    "../../example/submarine_swap.bithoven": VD,
    "../../example/taproot_recovery.bithoven": qD,
    "../../example/timelock.bithoven": jD,
    "../../example/timelock_date.bithoven": YD,
    "../../example/two_factor_wallet.bithoven": GD,
    "../../example/vault.bithoven": KD,
    "../../example/vesting.bithoven": XD
  }), da = WD.examples.map((l) => ({
    ...l,
    code: ZD[`../../example/${l.id}.bithoven`]
  })), JD = [
    ...new Set(da.map((l) => l.category))
  ], FD = it.fromClass(class {
    constructor(l) {
      __publicField(this, "decorations");
      this.decorations = this.getDecorations(l);
    }
    update(l) {
      (l.docChanged || l.viewportChanged) && (this.decorations = this.getDecorations(l.view));
    }
    getDecorations(l) {
      const e = [], t = /(\/\/.*)/.source, n = /(\/\*[\s\S]*?\*\/)/.source, r = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/.source, a = /(\b(?:true|false)\b)/.source, c = /(\b\d+\b)/.source, f = /(\b(?:if|else|return)\b)/.source, h = /(\b(?:signature|bool|string|number)\b)/.source, g = /(\b(?:pragma|bithoven|version|target|legacy|segwit|taproot)\b)/.source, p = /(\b(?:verify|after|older)\b)/.source, b = /(\b(?:checksig|sha256|ripemd160)\b)/.source, v = /(\b(?:len)\b)/.source, S = /(==|!=|>=|<=|>|<)/.source, x = /(\|\||&&)/.source, _ = /(\+\+|--|\bnegate\b|\babs\b|!)/.source, k = /([+|-])/.source, T = /(\b(?:max|min)\b)/.source, j = new RegExp([
        t,
        n,
        r,
        a,
        c,
        f,
        h,
        g,
        p,
        b,
        v,
        S,
        x,
        _,
        k,
        T
      ].join("|"), "g");
      for (const L of l.visibleRanges) {
        const Q = l.state.doc.sliceString(L.from, L.to);
        let N;
        for (; N = j.exec(Q); ) {
          let G = "";
          N[1] || N[2] ? G = "cm-comment" : N[3] ? G = "cm-string" : N[4] ? G = "cm-bool" : N[5] ? G = "cm-number" : N[6] ? G = "cm-control" : N[7] ? G = "cm-type" : N[8] ? G = "cm-pragma" : N[9] ? G = "cm-statement" : N[10] ? G = "cm-crypto" : N[11] ? G = "cm-byte" : G = "cm-operation";
          const V = L.from + N.index, le = V + N[0].length;
          G && e.push(ce.mark({
            class: G
          }).range(V, le));
        }
      }
      return ce.set(e);
    }
  }, {
    decorations: (l) => l.decorations
  }), PD = "400px", rv = "https://bithoven-lang.github.io/bithoven/docs/", Dc = 'Click "Compile" to see the Bitcoin Script.', Ec = da.find((l) => l.id === "htlc");
  function ID() {
    const [l, e] = Pe.useState(Ec), [t, n] = Pe.useState(Ec.code), [r, a] = Pe.useState(Dc), [c, f] = Pe.useState(false), [h, g] = Pe.useState(false);
    Pe.useEffect(() => {
      const x = new URLSearchParams(window.location.search).get("example");
      if (x) {
        const _ = da.find((k) => k.id === x);
        _ ? (e(_), n(_.code)) : (console.warn(`Unknown example ID in URL query parameter: "${x}". Falling back to default example.`), a("The requested example could not be found. Showing the default HTLC example instead."));
      }
    }, []), Pe.useEffect(() => {
      const S = () => {
        const _ = new URLSearchParams(window.location.search).get("example");
        if (_) {
          const k = da.find((T) => T.id === _);
          k && (e(k), n(k.code), a(Dc));
        } else e(Ec), n(Ec.code), a(Dc);
      };
      return window.addEventListener("popstate", S), () => window.removeEventListener("popstate", S);
    }, []);
    const p = (S) => {
      e(S), n(S.code), g(false), a(Dc);
      const x = new URL(window.location.href);
      x.searchParams.set("example", S.id), window.history.pushState({}, "", x);
    }, b = (S) => {
      switch (S) {
        case "beginner":
          return "#10b981";
        case "intermediate":
          return "#f59e0b";
        case "advanced":
          return "#ef4444";
        case "expert":
          return "#8b5cf6";
        default:
          return "#6b7280";
      }
    }, v = Pe.useCallback(async () => {
      f(true), a("Compiling...");
      try {
        const S = q_(t).to_object();
        a(`\u2705 Compilation Successful!

${JSON.stringify(S, null, 2)}`);
      } catch (S) {
        console.error("Execution error:", S);
        const x = S instanceof Error ? S.message : String(S);
        a(`\u274C Compilation Error:

${x}`);
      } finally {
        f(false);
      }
    }, [
      t
    ]);
    return ge.jsxs("div", {
      className: "ideContainer",
      children: [
        ge.jsxs("header", {
          className: "header",
          children: [
            ge.jsx("h1", {
              children: "\u20BFithoven Web IDE \u{1F3BC} \u{1F4BB} "
            }),
            ge.jsxs("div", {
              className: "header-controls",
              children: [
                ge.jsx("span", {
                  className: "onlineBadge",
                  children: "Online"
                }),
                ge.jsxs("a", {
                  href: rv,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "githubLink",
                  "aria-label": "View documentation",
                  children: [
                    ge.jsxs("svg", {
                      viewBox: "0 0 24 24",
                      width: "24",
                      height: "24",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      fill: "none",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: [
                        ge.jsx("path", {
                          d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                        }),
                        ge.jsx("polyline", {
                          points: "14 2 14 8 20 8"
                        }),
                        ge.jsx("line", {
                          x1: "16",
                          y1: "13",
                          x2: "8",
                          y2: "13"
                        }),
                        ge.jsx("line", {
                          x1: "16",
                          y1: "17",
                          x2: "8",
                          y2: "17"
                        }),
                        ge.jsx("polyline", {
                          points: "10 9 9 9 8 9"
                        })
                      ]
                    }),
                    ge.jsx("span", {
                      children: "Docs"
                    })
                  ]
                }),
                ge.jsxs("a", {
                  href: "https://github.com/ChrisCho-H/bithoven",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "githubLink",
                  "aria-label": "View source on GitHub",
                  children: [
                    ge.jsx("svg", {
                      viewBox: "0 0 24 24",
                      width: "24",
                      height: "24",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      fill: "none",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: ge.jsx("path", {
                        d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                      })
                    }),
                    ge.jsx("span", {
                      children: "GitHub"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        ge.jsxs("main", {
          children: [
            ge.jsxs("div", {
              className: "exampleSelectorSection",
              children: [
                ge.jsxs("div", {
                  className: "exampleSelectorHeader",
                  children: [
                    ge.jsxs("div", {
                      children: [
                        l.icon,
                        " ",
                        l.title
                      ]
                    }),
                    ge.jsx("button", {
                      className: "exampleDropdownButton",
                      onClick: () => g(!h),
                      "aria-expanded": h,
                      "aria-label": "Toggle example selector",
                      children: h ? "\u25B2 Hide Examples" : "\u25BC Browse Examples"
                    })
                  ]
                }),
                ge.jsxs("p", {
                  className: "exampleDescription",
                  children: [
                    ge.jsx("span", {
                      className: "difficultyBadge",
                      style: {
                        backgroundColor: b(l.difficulty)
                      },
                      children: l.difficulty.toUpperCase()
                    }),
                    ge.jsxs("span", {
                      children: [
                        l.summary,
                        " ",
                        ge.jsx("a", {
                          href: `${rv}contracts/${l.page}/`,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: "How it works and how to spend it"
                        })
                      ]
                    })
                  ]
                }),
                h && ge.jsx("div", {
                  className: "exampleList",
                  children: JD.map((S) => ge.jsxs("section", {
                    children: [
                      ge.jsx("h2", {
                        className: "exampleCategory",
                        children: S
                      }),
                      ge.jsx("div", {
                        className: "exampleGrid",
                        children: da.filter((x) => x.category === S).map((x) => ge.jsxs("button", {
                          className: `exampleCard ${l.id === x.id ? "selected" : ""}`,
                          onClick: () => p(x),
                          "aria-label": `Select example: ${x.title}`,
                          "aria-pressed": l.id === x.id,
                          children: [
                            ge.jsx("div", {
                              className: "exampleIcon",
                              children: x.icon
                            }),
                            ge.jsxs("div", {
                              className: "exampleInfo",
                              children: [
                                ge.jsx("div", {
                                  className: "exampleName",
                                  children: x.title
                                }),
                                ge.jsx("div", {
                                  className: "exampleDesc",
                                  children: x.summary
                                }),
                                ge.jsx("span", {
                                  className: "difficultyBadgeSmall",
                                  style: {
                                    backgroundColor: b(x.difficulty)
                                  },
                                  children: x.difficulty
                                })
                              ]
                            })
                          ]
                        }, x.id))
                      })
                    ]
                  }, S))
                })
              ]
            }),
            ge.jsxs("div", {
              className: "editorSection",
              children: [
                ge.jsx("label", {
                  htmlFor: "codemirror-editor",
                  children: "Code Editor"
                }),
                ge.jsx(lw, {
                  id: "codemirror-editor",
                  value: t,
                  height: PD,
                  theme: "dark",
                  extensions: [
                    FD
                  ],
                  onChange: (S) => n(S)
                })
              ]
            }),
            ge.jsx("button", {
              className: "compileButton",
              onClick: v,
              disabled: c,
              children: c ? "Compiling..." : "\u25B6 Compile"
            }),
            ge.jsxs("div", {
              className: "outputSection",
              children: [
                ge.jsx("label", {
                  htmlFor: "output",
                  children: "Output"
                }),
                ge.jsx("pre", {
                  id: "output",
                  className: "output",
                  children: r
                })
              ]
            })
          ]
        })
      ]
    });
  }
  H_.createRoot(document.getElementById("root")).render(ge.jsx(Pe.StrictMode, {
    children: ge.jsx(ID, {})
  }));
})();
