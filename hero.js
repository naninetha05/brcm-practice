var Uo = { exports: {} }, yn = {};
var v0;
function Zg() {
  if (v0) return yn;
  v0 = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), _ = /* @__PURE__ */ Symbol.for("react.fragment");
  function T(s, C, U) {
    var H = null;
    if (U !== void 0 && (H = "" + U), C.key !== void 0 && (H = "" + C.key), "key" in C) {
      U = {};
      for (var Z in C)
        Z !== "key" && (U[Z] = C[Z]);
    } else U = C;
    return C = U.ref, {
      $$typeof: f,
      type: s,
      key: H,
      ref: C !== void 0 ? C : null,
      props: U
    };
  }
  return yn.Fragment = _, yn.jsx = T, yn.jsxs = T, yn;
}
var y0;
function Lg() {
  return y0 || (y0 = 1, Uo.exports = Zg()), Uo.exports;
}
var Ul = Lg(), Ho = { exports: {} }, $ = {};
var g0;
function Kg() {
  if (g0) return $;
  g0 = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), _ = /* @__PURE__ */ Symbol.for("react.portal"), T = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), C = /* @__PURE__ */ Symbol.for("react.profiler"), U = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), Z = /* @__PURE__ */ Symbol.for("react.forward_ref"), L = /* @__PURE__ */ Symbol.for("react.suspense"), X = /* @__PURE__ */ Symbol.for("react.memo"), B = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), Q = /* @__PURE__ */ Symbol.for("react.view_transition"), vl = Symbol.iterator;
  function jl(d) {
    return d === null || typeof d != "object" ? null : (d = vl && d[vl] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var Ml = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, I = Object.assign, rl = {};
  function yl(d, E, D) {
    this.props = d, this.context = E, this.refs = rl, this.updater = D || Ml;
  }
  yl.prototype.isReactComponent = {}, yl.prototype.setState = function(d, E) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, E, "setState");
  }, yl.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function ht() {
  }
  ht.prototype = yl.prototype;
  function et(d, E, D) {
    this.props = d, this.context = E, this.refs = rl, this.updater = D || Ml;
  }
  var Vl = et.prototype = new ht();
  Vl.constructor = et, I(Vl, yl.prototype), Vl.isPureReactComponent = !0;
  var Hl = Array.isArray;
  function F() {
  }
  var O = { H: null, A: null, T: null, S: null }, Al = Object.prototype.hasOwnProperty;
  function ut(d, E, D) {
    var j = D.ref;
    return {
      $$typeof: f,
      type: d,
      key: E,
      ref: j !== void 0 ? j : null,
      props: D
    };
  }
  function nt(d, E) {
    return ut(d.type, E, d.props);
  }
  function wl(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function Xt(d) {
    var E = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(D) {
      return E[D];
    });
  }
  var Qt = /\/+/g;
  function Ol(d, E) {
    return typeof d == "object" && d !== null && d.key != null ? Xt("" + d.key) : E.toString(36);
  }
  function A(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(F, F) : (d.status = "pending", d.then(
          function(E) {
            d.status === "pending" && (d.status = "fulfilled", d.value = E);
          },
          function(E) {
            d.status === "pending" && (d.status = "rejected", d.reason = E);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function w(d, E, D, j, nl) {
    var J = typeof d;
    (J === "undefined" || J === "boolean") && (d = null);
    var fl = !1;
    if (d === null) fl = !0;
    else
      switch (J) {
        case "bigint":
        case "string":
        case "number":
          fl = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case f:
            case _:
              fl = !0;
              break;
            case B:
              return fl = d._init, w(
                fl(d._payload),
                E,
                D,
                j,
                nl
              );
          }
      }
    if (fl)
      return nl = nl(d), fl = j === "" ? "." + Ol(d, 0) : j, Hl(nl) ? (D = "", fl != null && (D = fl.replace(Qt, "$&/") + "/"), w(nl, E, D, "", function(bt) {
        return bt;
      })) : nl != null && (wl(nl) && (nl = nt(
        nl,
        D + (nl.key == null || d && d.key === nl.key ? "" : ("" + nl.key).replace(
          Qt,
          "$&/"
        ) + "/") + fl
      )), E.push(nl)), 1;
    fl = 0;
    var Y = j === "" ? "." : j + ":";
    if (Hl(d))
      for (var k = 0; k < d.length; k++)
        j = d[k], J = Y + Ol(j, k), fl += w(
          j,
          E,
          D,
          J,
          nl
        );
    else if (k = jl(d), typeof k == "function")
      for (d = k.call(d), k = 0; !(j = d.next()).done; )
        j = j.value, J = Y + Ol(j, k++), fl += w(
          j,
          E,
          D,
          J,
          nl
        );
    else if (J === "object") {
      if (typeof d.then == "function")
        return w(
          A(d),
          E,
          D,
          j,
          nl
        );
      throw E = String(d), Error(
        "Objects are not valid as a React child (found: " + (E === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : E) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return fl;
  }
  function K(d, E, D) {
    if (d == null) return d;
    var j = [], nl = 0;
    return w(d, j, "", "", function(J) {
      return E.call(D, J, nl++);
    }), j;
  }
  function dl(d) {
    if (d._status === -1) {
      var E = d._result, D = E();
      D.then(
        function(j) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = j, D.status === void 0 && (D.status = "fulfilled", D.value = j));
        },
        function(j) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = j, D.status === void 0 && (D.status = "rejected", D.reason = j));
        }
      ), d._status === -1 && (d._status = 0, d._result = D);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var N = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var E = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(E)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function st(d) {
    var E = O.T, D = {};
    D.types = E !== null ? E.types : null, O.T = D;
    try {
      var j = d(), nl = O.S;
      nl !== null && nl(D, j), typeof j == "object" && j !== null && typeof j.then == "function" && j.then(F, N);
    } catch (J) {
      N(J);
    } finally {
      E !== null && D.types !== null && (E.types = D.types), O.T = E;
    }
  }
  function Dt(d) {
    var E = O.T;
    if (E !== null) {
      var D = E.types;
      D === null ? E.types = [d] : D.indexOf(d) === -1 && D.push(d);
    } else st(Dt.bind(null, d));
  }
  var kt = {
    map: K,
    forEach: function(d, E, D) {
      K(
        d,
        function() {
          E.apply(this, arguments);
        },
        D
      );
    },
    count: function(d) {
      var E = 0;
      return K(d, function() {
        E++;
      }), E;
    },
    toArray: function(d) {
      return K(d, function(E) {
        return E;
      }) || [];
    },
    only: function(d) {
      if (!wl(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return $.Activity = S, $.Children = kt, $.Component = yl, $.Fragment = T, $.Profiler = C, $.PureComponent = et, $.StrictMode = s, $.Suspense = L, $.ViewTransition = Q, $.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = O, $.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return O.H.useMemoCache(d);
    }
  }, $.addTransitionType = Dt, $.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, $.cacheSignal = function() {
    return null;
  }, $.cloneElement = function(d, E, D) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var j = I({}, d.props), nl = d.key;
    if (E != null)
      for (J in E.key !== void 0 && (nl = "" + E.key), E)
        !Al.call(E, J) || J === "key" || J === "__self" || J === "__source" || J === "ref" && E.ref === void 0 || (j[J] = E[J]);
    var J = arguments.length - 2;
    if (J === 1) j.children = D;
    else if (1 < J) {
      for (var fl = Array(J), Y = 0; Y < J; Y++)
        fl[Y] = arguments[Y + 2];
      j.children = fl;
    }
    return ut(d.type, nl, j);
  }, $.createContext = function(d) {
    return d = {
      $$typeof: H,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: U,
      _context: d
    }, d;
  }, $.createElement = function(d, E, D) {
    var j, nl = {}, J = null;
    if (E != null)
      for (j in E.key !== void 0 && (J = "" + E.key), E)
        Al.call(E, j) && j !== "key" && j !== "__self" && j !== "__source" && (nl[j] = E[j]);
    var fl = arguments.length - 2;
    if (fl === 1) nl.children = D;
    else if (1 < fl) {
      for (var Y = Array(fl), k = 0; k < fl; k++)
        Y[k] = arguments[k + 2];
      nl.children = Y;
    }
    if (d && d.defaultProps)
      for (j in fl = d.defaultProps, fl)
        nl[j] === void 0 && (nl[j] = fl[j]);
    return ut(d, J, nl);
  }, $.createRef = function() {
    return { current: null };
  }, $.forwardRef = function(d) {
    return { $$typeof: Z, render: d };
  }, $.isValidElement = wl, $.lazy = function(d) {
    return {
      $$typeof: B,
      _payload: { _status: -1, _result: d },
      _init: dl
    };
  }, $.memo = function(d, E) {
    return {
      $$typeof: X,
      type: d,
      compare: E === void 0 ? null : E
    };
  }, $.startTransition = st, $.unstable_useCacheRefresh = function() {
    return O.H.useCacheRefresh();
  }, $.use = function(d) {
    return O.H.use(d);
  }, $.useActionState = function(d, E, D) {
    return O.H.useActionState(d, E, D);
  }, $.useCallback = function(d, E) {
    return O.H.useCallback(d, E);
  }, $.useContext = function(d) {
    return O.H.useContext(d);
  }, $.useDebugValue = function() {
  }, $.useDeferredValue = function(d, E) {
    return O.H.useDeferredValue(d, E);
  }, $.useEffect = function(d, E) {
    return O.H.useEffect(d, E);
  }, $.useEffectEvent = function(d) {
    return O.H.useEffectEvent(d);
  }, $.useId = function() {
    return O.H.useId();
  }, $.useImperativeHandle = function(d, E, D) {
    return O.H.useImperativeHandle(d, E, D);
  }, $.useInsertionEffect = function(d, E) {
    return O.H.useInsertionEffect(d, E);
  }, $.useLayoutEffect = function(d, E) {
    return O.H.useLayoutEffect(d, E);
  }, $.useMemo = function(d, E) {
    return O.H.useMemo(d, E);
  }, $.useOptimistic = function(d, E) {
    return O.H.useOptimistic(d, E);
  }, $.useReducer = function(d, E, D) {
    return O.H.useReducer(d, E, D);
  }, $.useRef = function(d) {
    return O.H.useRef(d);
  }, $.useState = function(d) {
    return O.H.useState(d);
  }, $.useSyncExternalStore = function(d, E, D) {
    return O.H.useSyncExternalStore(
      d,
      E,
      D
    );
  }, $.useTransition = function() {
    return O.H.useTransition();
  }, $.version = "19.3.1", $;
}
var h0;
function Qo() {
  return h0 || (h0 = 1, Ho.exports = Kg()), Ho.exports;
}
var qo = Qo(), Bo = { exports: {} }, gn = {}, Yo = { exports: {} }, Go = {};
var b0;
function Jg() {
  return b0 || (b0 = 1, (function(f) {
    function _(A, w) {
      var K = A.length;
      A.push(w);
      l: for (; 0 < K; ) {
        var dl = K - 1 >>> 1, N = A[dl];
        if (0 < C(N, w))
          A[dl] = w, A[K] = N, K = dl;
        else break l;
      }
    }
    function T(A) {
      return A.length === 0 ? null : A[0];
    }
    function s(A) {
      if (A.length === 0) return null;
      var w = A[0], K = A.pop();
      if (K !== w) {
        A[0] = K;
        l: for (var dl = 0, N = A.length, st = N >>> 1; dl < st; ) {
          var Dt = 2 * (dl + 1) - 1, kt = A[Dt], d = Dt + 1, E = A[d];
          if (0 > C(kt, K))
            d < N && 0 > C(E, kt) ? (A[dl] = E, A[d] = K, dl = d) : (A[dl] = kt, A[Dt] = K, dl = Dt);
          else if (d < N && 0 > C(E, K))
            A[dl] = E, A[d] = K, dl = d;
          else break l;
        }
      }
      return w;
    }
    function C(A, w) {
      var K = A.sortIndex - w.sortIndex;
      return K !== 0 ? K : A.id - w.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var U = performance;
      f.unstable_now = function() {
        return U.now();
      };
    } else {
      var H = Date, Z = H.now();
      f.unstable_now = function() {
        return H.now() - Z;
      };
    }
    var L = [], X = [], B = 1, S = null, Q = 3, vl = !1, jl = !1, Ml = !1, I = !1, rl = typeof setTimeout == "function" ? setTimeout : null, yl = typeof clearTimeout == "function" ? clearTimeout : null, ht = typeof setImmediate < "u" ? setImmediate : null;
    function et(A) {
      for (var w = T(X); w !== null; ) {
        if (w.callback === null) s(X);
        else if (w.startTime <= A)
          s(X), w.sortIndex = w.expirationTime, _(L, w);
        else break;
        w = T(X);
      }
    }
    function Vl(A) {
      if (Ml = !1, et(A), !jl)
        if (T(L) !== null)
          jl = !0, Hl || (Hl = !0, wl());
        else {
          var w = T(X);
          w !== null && Ol(Vl, w.startTime - A);
        }
    }
    var Hl = !1, F = -1, O = 5, Al = -1;
    function ut() {
      return I ? !0 : !(f.unstable_now() - Al < O);
    }
    function nt() {
      if (I = !1, Hl) {
        var A = f.unstable_now();
        Al = A;
        var w = !0;
        try {
          l: {
            jl = !1, Ml && (Ml = !1, yl(F), F = -1), vl = !0;
            var K = Q;
            try {
              t: {
                for (et(A), S = T(L); S !== null && !(S.expirationTime > A && ut()); ) {
                  var dl = S.callback;
                  if (typeof dl == "function") {
                    S.callback = null, Q = S.priorityLevel;
                    var N = dl(
                      S.expirationTime <= A
                    );
                    if (A = f.unstable_now(), typeof N == "function") {
                      S.callback = N, et(A), w = !0;
                      break t;
                    }
                    S === T(L) && s(L), et(A);
                  } else s(L);
                  S = T(L);
                }
                if (S !== null) w = !0;
                else {
                  var st = T(X);
                  st !== null && Ol(
                    Vl,
                    st.startTime - A
                  ), w = !1;
                }
              }
              break l;
            } finally {
              S = null, Q = K, vl = !1;
            }
            w = void 0;
          }
        } finally {
          w ? wl() : Hl = !1;
        }
      }
    }
    var wl;
    if (typeof ht == "function")
      wl = function() {
        ht(nt);
      };
    else if (typeof MessageChannel < "u") {
      var Xt = new MessageChannel(), Qt = Xt.port2;
      Xt.port1.onmessage = nt, wl = function() {
        Qt.postMessage(null);
      };
    } else
      wl = function() {
        rl(nt, 0);
      };
    function Ol(A, w) {
      F = rl(function() {
        A(f.unstable_now());
      }, w);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, f.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : O = 0 < A ? Math.floor(1e3 / A) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return Q;
    }, f.unstable_next = function(A) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
          var w = 3;
          break;
        default:
          w = Q;
      }
      var K = Q;
      Q = w;
      try {
        return A();
      } finally {
        Q = K;
      }
    }, f.unstable_requestPaint = function() {
      I = !0;
    }, f.unstable_runWithPriority = function(A, w) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var K = Q;
      Q = A;
      try {
        return w();
      } finally {
        Q = K;
      }
    }, f.unstable_scheduleCallback = function(A, w, K) {
      var dl = f.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? dl + K : dl) : K = dl, A) {
        case 1:
          var N = -1;
          break;
        case 2:
          N = 250;
          break;
        case 5:
          N = 1073741823;
          break;
        case 4:
          N = 1e4;
          break;
        default:
          N = 5e3;
      }
      return N = K + N, A = {
        id: B++,
        callback: w,
        priorityLevel: A,
        startTime: K,
        expirationTime: N,
        sortIndex: -1
      }, K > dl ? (A.sortIndex = K, _(X, A), T(L) === null && A === T(X) && (Ml ? (yl(F), F = -1) : Ml = !0, Ol(Vl, K - dl))) : (A.sortIndex = N, _(L, A), jl || vl || (jl = !0, Hl || (Hl = !0, wl()))), A;
    }, f.unstable_shouldYield = ut, f.unstable_wrapCallback = function(A) {
      var w = Q;
      return function() {
        var K = Q;
        Q = w;
        try {
          return A.apply(this, arguments);
        } finally {
          Q = K;
        }
      };
    };
  })(Go)), Go;
}
var S0;
function kg() {
  return S0 || (S0 = 1, Yo.exports = Jg()), Yo.exports;
}
var jo = { exports: {} }, tt = {};
var T0;
function Wg() {
  if (T0) return tt;
  T0 = 1;
  var f = Qo();
  function _(B) {
    var S = "https://react.dev/errors/" + B;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Q = 2; Q < arguments.length; Q++)
        S += "&args[]=" + encodeURIComponent(arguments[Q]);
    }
    return "Minified React error #" + B + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function T() {
  }
  var s = {
    d: {
      f: T,
      r: function() {
        throw Error(_(522));
      },
      D: T,
      C: T,
      L: T,
      m: T,
      X: T,
      S: T,
      M: T
    },
    p: 0,
    findDOMNode: null
  }, C = /* @__PURE__ */ Symbol.for("react.portal"), U = /* @__PURE__ */ Symbol.for("react.recoverable"), H = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Z(B, S, Q) {
    var vl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: C,
      key: vl == null ? null : vl === H ? H : "" + vl,
      children: B,
      containerInfo: S,
      implementation: Q
    };
  }
  var L = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function X(B, S) {
    if (B === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, tt.browser = function(B) {
    return { $$typeof: U, _reason: B };
  }, tt.createPortal = function(B, S) {
    var Q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(_(299));
    return Z(B, S, null, Q);
  }, tt.flushSync = function(B) {
    var S = L.T, Q = s.p;
    try {
      if (L.T = null, s.p = 2, B) return B();
    } finally {
      L.T = S, s.p = Q, s.d.f();
    }
  }, tt.preconnect = function(B, S) {
    typeof B == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, s.d.C(B, S));
  }, tt.prefetchDNS = function(B) {
    typeof B == "string" && s.d.D(B);
  }, tt.preinit = function(B, S) {
    if (typeof B == "string" && S && typeof S.as == "string") {
      var Q = S.as, vl = X(Q, S.crossOrigin), jl = typeof S.integrity == "string" ? S.integrity : void 0, Ml = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      Q === "style" ? s.d.S(
        B,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: vl,
          integrity: jl,
          fetchPriority: Ml
        }
      ) : Q === "script" && s.d.X(B, {
        crossOrigin: vl,
        integrity: jl,
        fetchPriority: Ml,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, tt.preinitModule = function(B, S) {
    if (typeof B == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var Q = X(
            S.as,
            S.crossOrigin
          );
          s.d.M(B, {
            crossOrigin: Q,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && s.d.M(B);
  }, tt.preload = function(B, S) {
    if (typeof B == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var Q = S.as, vl = X(Q, S.crossOrigin);
      s.d.L(B, Q, {
        crossOrigin: vl,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, tt.preloadModule = function(B, S) {
    if (typeof B == "string")
      if (S) {
        var Q = X(S.as, S.crossOrigin);
        s.d.m(B, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: Q,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else s.d.m(B);
  }, tt.requestFormReset = function(B) {
    s.d.r(B);
  }, tt.unstable_batchedUpdates = function(B, S) {
    return B(S);
  }, tt.useFormState = function(B, S, Q) {
    return L.H.useFormState(B, S, Q);
  }, tt.useFormStatus = function() {
    return L.H.useHostTransitionStatus();
  }, tt.version = "19.3.1", tt;
}
var z0;
function Fg() {
  if (z0) return jo.exports;
  z0 = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (_) {
        console.error(_);
      }
  }
  return f(), jo.exports = Wg(), jo.exports;
}
var p0;
function $g() {
  if (p0) return gn;
  p0 = 1;
  var f = kg(), _ = Qo(), T = Fg();
  function s(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function C(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function U(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function H(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Z(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function L(l) {
    if (U(l) !== l)
      throw Error(s(188));
  }
  function X(l) {
    var t = l.alternate;
    if (!t) {
      if (t = U(l), t === null) throw Error(s(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return L(u), l;
          if (n === a) return L(u), t;
          n = n.sibling;
        }
        throw Error(s(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (e.alternate !== a) throw Error(s(190));
    }
    if (e.tag !== 3) throw Error(s(188));
    return e.stateNode.current === e ? l : t;
  }
  function B(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = B(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function Q(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function vl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function jl(l) {
    var t = [null, null], e = Q(l);
    return e === null || Ml(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ml(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Ml(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function I(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var rl = null, yl = null;
  function ht(l, t, e) {
    return l === e ? !0 : l === t ? (rl = l, !0) : !1;
  }
  function et(l, t, e) {
    return l === e ? (yl = l, !1) : l === t ? (yl !== null && (rl = l), !0) : !1;
  }
  function Vl(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Hl(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var F = Object.assign, O = /* @__PURE__ */ Symbol.for("react.element"), Al = /* @__PURE__ */ Symbol.for("react.transitional.element"), ut = /* @__PURE__ */ Symbol.for("react.portal"), nt = /* @__PURE__ */ Symbol.for("react.fragment"), wl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Xt = /* @__PURE__ */ Symbol.for("react.profiler"), Qt = /* @__PURE__ */ Symbol.for("react.consumer"), Ol = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), w = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), dl = /* @__PURE__ */ Symbol.for("react.memo"), N = /* @__PURE__ */ Symbol.for("react.lazy"), st = /* @__PURE__ */ Symbol.for("react.activity"), Dt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), kt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), E = /* @__PURE__ */ Symbol.for("react.recoverable"), D = Symbol.iterator;
  function j(l) {
    return l === null || typeof l != "object" ? null : (l = D && l[D] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var nl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function J(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === nl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case nt:
        return "Fragment";
      case Xt:
        return "Profiler";
      case wl:
        return "StrictMode";
      case w:
        return "Suspense";
      case K:
        return "SuspenseList";
      case st:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ut:
          return "Portal";
        case Ol:
          return l.displayName || "Context";
        case Qt:
          return (l._context.displayName || "Context") + ".Consumer";
        case A:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case dl:
          return t = l.displayName || null, t !== null ? t : J(l.type) || "Memo";
        case N:
          t = l._payload, l = l._init;
          try {
            return J(l(t));
          } catch {
          }
      }
    return null;
  }
  var fl = Array.isArray, Y = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = T.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, bt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ae = [], Ma = -1;
  function Wt(l) {
    return { current: l };
  }
  function kl(l) {
    0 > Ma || (l.current = Ae[Ma], Ae[Ma] = null, Ma--);
  }
  function pl(l, t) {
    Ma++, Ae[Ma] = l.current, l.current = t;
  }
  var Ft = Wt(null), Tu = Wt(null), Ne = Wt(null), bn = Wt(null);
  function Sn(l, t) {
    switch (pl(Ne, t), pl(Tu, l), pl(Ft, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? Em(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = Em(t), l = _m(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    kl(Ft), pl(Ft, l);
  }
  function Ca() {
    kl(Ft), kl(Tu), kl(Ne);
  }
  function $i(l) {
    var t = l.memoizedState;
    t !== null && (gu._currentValue = t.memoizedState, pl(bn, l)), t = Ft.current;
    var e = _m(t, l.type);
    t !== e && (pl(Tu, l), pl(Ft, e));
  }
  function Tn(l) {
    Tu.current === l && (kl(Ft), kl(Tu)), bn.current === l && (kl(bn), gu._currentValue = bt);
  }
  var Ii, Zo;
  function Me(l) {
    if (Ii === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Ii = t && t[1] || "", Zo = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ii + l + Zo;
  }
  var Pi = !1;
  function lc(l, t) {
    if (!l || Pi) return "";
    Pi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var p = function() {
                throw Error();
              };
              if (Object.defineProperty(p.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(p, []);
                } catch (M) {
                  var m = M;
                }
                Reflect.construct(l, [], p);
              } else {
                try {
                  p.call();
                } catch (M) {
                  m = M;
                }
                p = !1;
                try {
                  var h = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), p = !0, new l();
                } finally {
                  p && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (M) {
                m = M;
              }
              (p = l()) && typeof p.catch == "function" && p.catch(function() {
              });
            }
          } catch (M) {
            if (M && m && typeof M.stack == "string")
              return [M.stack, m.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var o = i.split(`
`), y = c.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < y.length && !y[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === y.length)
          for (a = o.length - 1, u = y.length - 1; 1 <= a && 0 <= u && o[a] !== y[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== y[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== y[u]) {
                  var b = `
` + o[a].replace(" at new ", " at ");
                  return l.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", l.displayName)), b;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Pi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Me(e) : "";
  }
  function k0(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Me(l.type);
      case 16:
        return Me("Lazy");
      case 13:
        return l.child !== t && t !== null ? Me("Suspense Fallback") : Me("Suspense");
      case 19:
        return Me("SuspenseList");
      case 0:
      case 15:
        return lc(l.type, !1);
      case 11:
        return lc(l.type.render, !1);
      case 1:
        return lc(l.type, !0);
      case 31:
        return Me("Activity");
      case 30:
        return Me("ViewTransition");
      default:
        return "";
    }
  }
  function Lo(l) {
    try {
      var t = "", e = null;
      do
        t += k0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var tc = Object.prototype.hasOwnProperty, ec = f.unstable_scheduleCallback, ac = f.unstable_cancelCallback, W0 = f.unstable_shouldYield, F0 = f.unstable_requestPaint, St = f.unstable_now, $0 = f.unstable_getCurrentPriorityLevel, Ko = f.unstable_ImmediatePriority, Jo = f.unstable_UserBlockingPriority, zn = f.unstable_NormalPriority, I0 = f.unstable_LowPriority, ko = f.unstable_IdlePriority, P0 = f.log, lv = f.unstable_setDisableYieldValue, zu = null, Tt = null;
  function Ce(l) {
    if (typeof P0 == "function" && lv(l), Tt && typeof Tt.setStrictMode == "function")
      try {
        Tt.setStrictMode(zu, l);
      } catch {
      }
  }
  var zt = Math.clz32 ? Math.clz32 : av, tv = Math.log, ev = Math.LN2;
  function av(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (tv(l) / ev | 0) | 0;
  }
  var pn = 256, En = 262144, _n = 4194304;
  function ua(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function On(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = ua(a) : (i &= c, i !== 0 ? u = ua(i) : e || (e = c & ~l, e !== 0 && (u = ua(e))))) : (c = a & ~n, c !== 0 ? u = ua(c) : i !== 0 ? u = ua(i) : e || (e = a & ~l, e !== 0 && (u = ua(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function pu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Wo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - zt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function uv(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function Fo() {
    var l = _n;
    return _n <<= 1, (_n & 62914560) === 0 && (_n = 4194304), l;
  }
  function uc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function Eu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function nv(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, o = l.expirationTimes, y = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var b = 31 - zt(e), p = 1 << b;
      c[b] = 0, o[b] = -1;
      var m = y[b];
      if (m !== null)
        for (y[b] = null, b = 0; b < m.length; b++) {
          var h = m[b];
          h !== null && (h.lane &= -536870913);
        }
      e &= ~p;
    }
    a !== 0 && $o(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function $o(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - zt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Io(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - zt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Po(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : nc(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function nc(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function ic(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ls() {
    var l = k.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : c0(l.type));
  }
  function ts(l, t) {
    var e = k.p;
    try {
      return k.p = l, t();
    } finally {
      k.p = e;
    }
  }
  var oe = Math.random().toString(36).slice(2), Wl = "__reactFiber$" + oe, rt = "__reactProps$" + oe, Da = "__reactContainer$" + oe, es = "__reactEvents$" + oe, iv = "__reactListeners$" + oe, cv = "__reactHandles$" + oe, as = "__reactResources$" + oe, _u = "__reactMarker$" + oe, An = "__reactLoad$" + oe;
  function Nn(l) {
    delete l[Wl], delete l[rt], delete l[iv], delete l[cv];
  }
  function na(l) {
    var t;
    if (t = l[Wl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Da] || e[Wl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Qm(l); l !== null; ) {
            if (e = l[Wl]) return e;
            l = Qm(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function xa(l) {
    if (l = l[Wl] || l[Da]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Ou(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(s(33));
  }
  function Ra(l) {
    var t = l[as];
    return t || (t = l[as] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Zl(l) {
    l[_u] = !0;
  }
  function us(l) {
    l[An] = void 0;
  }
  var ns = /* @__PURE__ */ new Set(), is = {};
  function ia(l, t) {
    Ua(l, t), Ua(l + "Capture", t);
  }
  function Ua(l, t) {
    for (is[l] = t, l = 0; l < t.length; l++)
      ns.add(t[l]);
  }
  var fv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), cs = {}, fs = {};
  function ov(l) {
    return tc.call(fs, l) ? !0 : tc.call(cs, l) ? !1 : fv.test(l) ? fs[l] = !0 : (cs[l] = !0, !1);
  }
  var sl = !1;
  function os() {
    var l = sl;
    return sl = !1, l;
  }
  function Mn(l, t, e) {
    if (ov(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function Cn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function se(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function pt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function ss(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function sv(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function cc(l) {
    if (!l._valueTracker) {
      var t = ss(l) ? "checked" : "value";
      l._valueTracker = sv(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function rs(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = ss(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var rv = /[\n"\\]/g;
  function xt(l) {
    return l.replace(
      rv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fc(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + pt(t)) : l.value !== "" + pt(t) && (l.value = "" + pt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? oc(l, pt(l.value)) : oc(l, pt(t)) : e != null ? oc(l, pt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + pt(c) : l.removeAttribute("name");
  }
  function ds(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        cc(l);
        return;
      }
      e = e != null ? "" + pt(e) : "", t = t != null ? "" + pt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), cc(l);
  }
  function oc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ha(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + pt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ms(l, t, e) {
    if (t != null && (t = "" + pt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + pt(e) : "";
  }
  function vs(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(s(92));
        if (fl(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = pt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), cc(l);
  }
  function qa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var dv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ys(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || dv.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function gs(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", sl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (ys(l, u, a), sl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && ys(l, n, t[n]);
  }
  function sc(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var mv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), vv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Dn(l) {
    return vv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function $t() {
  }
  var rc = null;
  function dc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ba = null, Ya = null;
  function hs(l) {
    var t = xa(l);
    if (t && (l = t.stateNode)) {
      var e = l[rt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (fc(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + xt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[rt] || null;
                if (!u) throw Error(s(90));
                fc(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && rs(a);
          }
          break l;
        case "textarea":
          ms(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Ha(l, !!e.multiple, t, !1);
      }
    }
  }
  var mc = !1;
  function bs(l, t, e) {
    if (mc) return l(t, e);
    mc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (mc = !1, (Ba !== null || Ya !== null) && (Di(), Ba && (t = Ba, l = Ya, Ya = Ba = null, hs(t), l)))
        for (t = 0; t < l.length; t++) hs(l[t]);
    }
  }
  function Au(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[rt] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        s(231, t, typeof e)
      );
    return e;
  }
  var re = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), vc = !1;
  if (re)
    try {
      var Nu = {};
      Object.defineProperty(Nu, "passive", {
        get: function() {
          vc = !0;
        }
      }), window.addEventListener("test", Nu, Nu), window.removeEventListener("test", Nu, Nu);
    } catch {
      vc = !1;
    }
  var De = null, yc = null, xn = null;
  function Ss() {
    if (xn) return xn;
    var l, t = yc, e = t.length, a, u = "value" in De ? De.value : De.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return xn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Rn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Un() {
    return !0;
  }
  function Ts() {
    return !1;
  }
  function it(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Un : Ts, this.isPropagationStopped = Ts, this;
    }
    return F(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Un);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Un);
      },
      persist: function() {
      },
      isPersistent: Un
    }), t;
  }
  var xe = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Hn = it(xe), Mu = F({}, xe, { view: 0, detail: 0 }), yv = it(Mu), gc, hc, Cu, qn = F({}, Mu, {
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
    getModifierState: Sc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Cu && (Cu && l.type === "mousemove" ? (gc = l.screenX - Cu.screenX, hc = l.screenY - Cu.screenY) : hc = gc = 0, Cu = l), gc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : hc;
    }
  }), zs = it(qn), gv = F({}, qn, { dataTransfer: 0 }), hv = it(gv), bv = F({}, Mu, { relatedTarget: 0 }), bc = it(bv), Sv = F({}, xe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Tv = it(Sv), zv = F({}, xe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), pv = it(zv), Ev = F({}, xe, { data: 0 }), ps = it(Ev), _v = {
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
  }, Ov = {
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
  }, Av = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Nv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Av[l]) ? !!t[l] : !1;
  }
  function Sc() {
    return Nv;
  }
  var Mv = F({}, Mu, {
    key: function(l) {
      if (l.key) {
        var t = _v[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Rn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Ov[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Sc,
    charCode: function(l) {
      return l.type === "keypress" ? Rn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Rn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Cv = it(Mv), Dv = F({}, qn, {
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
  }), Es = it(Dv), xv = F({}, xe, { submitter: 0 }), Rv = it(xv), Uv = F({}, Mu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Sc
  }), Hv = it(Uv), qv = F({}, xe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Bv = it(qv), Yv = F({}, qn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Gv = it(Yv), jv = F({}, xe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Xv = it(jv), Qv = [9, 13, 27, 32], Tc = re && "CompositionEvent" in window, Du = null;
  re && "documentMode" in document && (Du = document.documentMode);
  var Vv = re && "TextEvent" in window && !Du, _s = re && (!Tc || Du && 8 < Du && 11 >= Du), Os = " ", As = !1;
  function Ns(l, t) {
    switch (l) {
      case "keyup":
        return Qv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ms(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ga = !1;
  function wv(l, t) {
    switch (l) {
      case "compositionend":
        return Ms(t);
      case "keypress":
        return t.which !== 32 ? null : (As = !0, Os);
      case "textInput":
        return l = t.data, l === Os && As ? null : l;
      default:
        return null;
    }
  }
  function Zv(l, t) {
    if (Ga)
      return l === "compositionend" || !Tc && Ns(l, t) ? (l = Ss(), xn = yc = De = null, Ga = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return _s && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Lv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Cs(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Lv[l.type] : t === "textarea";
  }
  function Ds(l, t, e, a) {
    Ba ? Ya ? Ya.push(a) : Ya = [a] : Ba = a, t = Bi(t, "onChange"), 0 < t.length && (e = new Hn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var xu = null, Ru = null;
  function Kv(l) {
    hm(l, 0);
  }
  function Bn(l) {
    var t = Ou(l);
    if (rs(t)) return l;
  }
  function xs(l, t) {
    if (l === "change") return t;
  }
  var Rs = !1;
  if (re) {
    var zc;
    if (re) {
      var pc = "oninput" in document;
      if (!pc) {
        var Us = document.createElement("div");
        Us.setAttribute("oninput", "return;"), pc = typeof Us.oninput == "function";
      }
      zc = pc;
    } else zc = !1;
    Rs = zc && (!document.documentMode || 9 < document.documentMode);
  }
  function Hs() {
    xu && (xu.detachEvent("onpropertychange", qs), Ru = xu = null);
  }
  function qs(l) {
    if (l.propertyName === "value" && Bn(Ru)) {
      var t = [];
      Ds(
        t,
        Ru,
        l,
        dc(l)
      ), bs(Kv, t);
    }
  }
  function Jv(l, t, e) {
    l === "focusin" ? (Hs(), xu = t, Ru = e, xu.attachEvent("onpropertychange", qs)) : l === "focusout" && Hs();
  }
  function kv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Bn(Ru);
  }
  function Wv(l, t) {
    if (l === "click") return Bn(t);
  }
  function Fv(l, t) {
    if (l === "input" || l === "change")
      return Bn(t);
  }
  function $v(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Et = typeof Object.is == "function" ? Object.is : $v;
  function Uu(l, t) {
    if (Et(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!tc.call(t, u) || !Et(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Ec(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Bs(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Ys(l, t) {
    var e = Bs(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Bs(e);
    }
  }
  function Gs(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Gs(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function js(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Ec(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = Ec(l.document);
    }
    return t;
  }
  function _c(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Iv = re && "documentMode" in document && 11 >= document.documentMode, ja = null, Oc = null, Hu = null, Ac = !1;
  function Xs(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Ac || ja == null || ja !== Ec(a) || (a = ja, "selectionStart" in a && _c(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Hu && Uu(Hu, a) || (Hu = a, a = Bi(Oc, "onSelect"), 0 < a.length && (t = new Hn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = ja)));
  }
  function ca(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Xa = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, Nc = {}, Qs = {};
  re && (Qs = document.createElement("div").style, "AnimationEvent" in window || (delete Xa.animationend.animation, delete Xa.animationiteration.animation, delete Xa.animationstart.animation), "TransitionEvent" in window || delete Xa.transitionend.transition);
  function fa(l) {
    if (Nc[l]) return Nc[l];
    if (!Xa[l]) return l;
    var t = Xa[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Qs)
        return Nc[l] = t[e];
    return l;
  }
  var Vs = fa("animationend"), ws = fa("animationiteration"), Zs = fa("animationstart"), Pv = fa("transitionrun"), ly = fa("transitionstart"), ty = fa("transitioncancel"), Ls = fa("transitionend"), Ks = /* @__PURE__ */ new Map(), Mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Mc.push("scrollEnd");
  function Vt(l, t) {
    Ks.set(l, t), ia(t, [l]);
  }
  var ey = 0;
  function de(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Kt.identifierPrefix;
    var e = ey++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Js(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = iu;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function me(l, t) {
    return l = Js(l), t = Js(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Yn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Rt = [], Qa = 0, Cc = 0;
  function Gn() {
    for (var l = Qa, t = Cc = Qa = 0; t < l; ) {
      var e = Rt[t];
      Rt[t++] = null;
      var a = Rt[t];
      Rt[t++] = null;
      var u = Rt[t];
      Rt[t++] = null;
      var n = Rt[t];
      if (Rt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && ks(e, u, n);
    }
  }
  function jn(l, t, e, a) {
    Rt[Qa++] = l, Rt[Qa++] = t, Rt[Qa++] = e, Rt[Qa++] = a, Cc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Dc(l, t, e, a) {
    return jn(l, t, e, a), Xn(l);
  }
  function oa(l, t) {
    return jn(l, null, null, t), Xn(l);
  }
  function ks(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - zt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Xn(l) {
    if (50 < en)
      throw en = 0, Ci = null, Error(s(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Va = {};
  function ay(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dt(l, t, e, a) {
    return new ay(l, t, e, a);
  }
  function xc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function ve(l, t) {
    var e = l.alternate;
    return e === null ? (e = dt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Ws(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Qn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") xc(a) && (i = 1);
    else if (typeof a == "string")
      i = xg(
        l,
        e,
        Ft.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case st:
          return l = dt(31, e, t, u), l.elementType = st, l.lanes = n, l;
        case nt:
          return sa(e.children, u, n, t);
        case wl:
          i = 8, u |= 24;
          break;
        case Xt:
          return l = dt(12, e, t, u | 2), l.elementType = Xt, l.lanes = n, l;
        case w:
          return l = dt(13, e, t, u), l.elementType = w, l.lanes = n, l;
        case K:
          return l = dt(19, e, t, u), l.elementType = K, l.lanes = n, l;
        case Dt:
        case d:
          return l = u | 32, l = dt(30, e, t, l), l.elementType = d, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ol:
                i = 10;
                break l;
              case Qt:
                i = 9;
                break l;
              case A:
                i = 11;
                break l;
              case dl:
                i = 14;
                break l;
              case N:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            s(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = dt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function sa(l, t, e, a) {
    return l = dt(7, l, a, t), l.lanes = e, l;
  }
  function Rc(l, t, e) {
    return l = dt(6, l, null, t), l.lanes = e, l;
  }
  function Fs(l) {
    var t = dt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Uc(l, t, e) {
    return t = dt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var $s = /* @__PURE__ */ new WeakMap();
  function Ut(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = $s.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Lo(t)
      }, $s.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Lo(t)
    };
  }
  var wa = [], Za = 0, Vn = null, qu = 0, Ht = [], qt = 0, Re = null, It = 1, Pt = "";
  function ye(l, t) {
    wa[Za++] = qu, wa[Za++] = Vn, Vn = l, qu = t;
  }
  function Is(l, t, e) {
    Ht[qt++] = It, Ht[qt++] = Pt, Ht[qt++] = Re, Re = l;
    var a = It;
    l = Pt;
    var u = 32 - zt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - zt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, It = 1 << 32 - zt(t) + u | e << u | a, Pt = n + l;
    } else
      It = 1 << n | e << u | a, Pt = l;
  }
  function wn(l) {
    l.return !== null && (ye(l, 1), Is(l, 1, 0));
  }
  function Hc(l) {
    for (; l === Vn; )
      Vn = wa[--Za], wa[Za] = null, qu = wa[--Za], wa[Za] = null;
    for (; l === Re; )
      Re = Ht[--qt], Ht[qt] = null, Pt = Ht[--qt], Ht[qt] = null, It = Ht[--qt], Ht[qt] = null;
  }
  function Ps(l, t) {
    Ht[qt++] = It, Ht[qt++] = Pt, Ht[qt++] = Re, It = t.id, Pt = t.overflow, Re = l;
  }
  var Ll = null, El = null, el = !1, Ue = null, Bt = !1, qc = Error(s(519));
  function He(l) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Bu(Ut(t, l)), qc;
  }
  function lr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Wl] = l, t[rt] = a, e) {
      case "dialog":
        ul("cancel", t), ul("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ul("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < un.length; e++)
          ul(un[e], t);
        break;
      case "source":
        ul("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ul("error", t), ul("load", t);
        break;
      case "details":
        ul("toggle", t);
        break;
      case "input":
        ul("invalid", t), ds(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ul("invalid", t);
        break;
      case "textarea":
        ul("invalid", t), vs(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || zm(t.textContent, e) ? (a.popover != null && (ul("beforetoggle", t), ul("toggle", t)), a.onScroll != null && ul("scroll", t), a.onScrollEnd != null && ul("scrollend", t), a.onClick != null && (t.onclick = $t), t = !0) : t = !1, t || He(l, !0);
  }
  function Zn(l) {
    for (Ll = l.return; Ll; )
      switch (Ll.tag) {
        case 5:
        case 31:
        case 13:
          Bt = !1;
          return;
        case 27:
        case 3:
          Bt = !0;
          return;
        default:
          Ll = Ll.return;
      }
  }
  function La(l) {
    if (l !== Ll) return !1;
    if (!el) return Zn(l), el = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || mo(l.type, l.memoizedProps)), e = !e), e && El && He(l), Zn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(317));
      El = Xm(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(317));
      El = Xm(l);
    } else
      t === 27 ? (t = El, Fe(l.type) ? (l = po, po = null, El = l) : El = t) : El = Ll ? Gt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ra() {
    El = Ll = null, el = !1;
  }
  function Bc() {
    var l = Ue;
    return l !== null && (yt === null ? yt = l : yt.push.apply(
      yt,
      l
    ), Ue = null), l;
  }
  function Bu(l) {
    Ue === null ? Ue = [l] : Ue.push(l);
  }
  var Yc = Wt(null), da = null, ge = null;
  function qe(l, t, e) {
    pl(Yc, t._currentValue), t._currentValue = e;
  }
  function he(l) {
    l._currentValue = Yc.current, kl(Yc);
  }
  function Ln(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Gc(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var o = 0; o < t.length; o++)
            if (c.context === t[o]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Ln(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(s(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Ln(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Ln(
          u.return,
          e,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ma(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(s(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          Et(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === bn.current) {
        if (i = u.alternate, i === null) throw Error(s(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(gu) : l = [gu]);
      }
      u = u.return;
    }
    return l !== null && Gc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Kn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!Et(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function va(l) {
    da = l, ge = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Fl(l) {
    return tr(da, l);
  }
  function Jn(l, t) {
    return da === null && va(l), tr(l, t);
  }
  function tr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, ge === null) {
      if (l === null) throw Error(s(308));
      ge = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else ge = ge.next = t;
    return e;
  }
  var uy = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, ny = f.unstable_scheduleCallback, iy = f.unstable_NormalPriority, ql = {
    $$typeof: Ol,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function jc() {
    return {
      controller: new uy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yu(l) {
    l.refCount--, l.refCount === 0 && ny(iy, function() {
      l.controller.abort();
    });
  }
  function er(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Gu = null;
  function cy(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var ju = null, Xc = 0, ya = 0, Ka = null;
  function fy(l, t) {
    if (ju === null) {
      var e = ju = [];
      Xc = 0, ya = ao(), Ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Xc++, t.then(ar, ar), t;
  }
  function ar() {
    if (--Xc === 0 && (Gu = null, ju !== null)) {
      Ka !== null && (Ka.status = "fulfilled");
      var l = ju;
      ju = null, ya = 0, Ka = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function oy(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var ur = Y.S;
  Y.S = function(l, t) {
    if (Fd = St(), typeof t == "object" && t !== null && typeof t.then == "function" && fy(l, t), Gu !== null)
      for (var e = su; e !== null; )
        er(e, Gu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = su; a !== null; )
        er(a, e), a = a.next;
      if (ya !== 0) {
        a = Gu, a === null && (a = Gu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    ur !== null && ur(l, t);
  };
  var ga = Wt(null);
  function Qc() {
    var l = ga.current;
    return l !== null ? l : zl.pooledCache;
  }
  function kn(l, t) {
    t === null ? pl(ga, ga.current) : pl(ga, t.pool);
  }
  function nr() {
    var l = Qc();
    return l === null ? null : { parent: ql._currentValue, pool: l };
  }
  var Ja = Error(s(460)), Vc = Error(s(474)), Wn = Error(s(542)), Fn = { then: function() {
  } };
  function ir(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function cr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then($t, $t), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, or(l), l === void 0 && !("reason" in t) ? Error(s(600)) : l;
      default:
        if (typeof t.status == "string") t.then($t, $t);
        else {
          if (l = zl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(s(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, or(l), l;
        }
        throw ba = t, Ja;
    }
  }
  function ha(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ba = e, Ja) : e;
    }
  }
  var ba = null;
  function fr() {
    if (ba === null) throw Error(s(459));
    var l = ba;
    return ba = null, l;
  }
  function or(l) {
    if (l === Ja || l === Wn)
      throw Error(s(483));
  }
  var ka = null, Xu = 0;
  function $n(l) {
    var t = Xu;
    return Xu += 1, ka === null && (ka = []), cr(ka, l, t);
  }
  function Be(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function In(l, t) {
    throw t.$$typeof === O ? Error(s(525)) : (l = Object.prototype.toString.call(t), Error(
      s(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function sr(l) {
    function t(v, r) {
      if (l) {
        var g = v.deletions;
        g === null ? (v.deletions = [r], v.flags |= 16) : g.push(r);
      }
    }
    function e(v, r) {
      if (!l) return null;
      for (; r !== null; )
        t(v, r), r = r.sibling;
      return null;
    }
    function a(v) {
      for (var r = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? r.set(v.index, v) : r.set(v.key, v), v = v.sibling;
      return r;
    }
    function u(v, r) {
      return v = ve(v, r), v.index = 0, v.sibling = null, v;
    }
    function n(v, r, g) {
      return v.index = g, l ? (g = v.alternate, g !== null ? (g = g.index, g < r ? (v.flags |= 2, r) : g) : (v.flags |= 134217730, r)) : (v.flags |= 1048576, r);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function c(v, r, g, z) {
      return r === null || r.tag !== 6 ? (r = Rc(g, v.mode, z), r.return = v, r) : (r = u(r, g), r.return = v, r);
    }
    function o(v, r, g, z) {
      var q = g.type;
      return q === nt ? (v = b(
        v,
        r,
        g.props.children,
        z,
        g.key
      ), Be(v, g), v) : r !== null && (r.elementType === q || typeof q == "object" && q !== null && q.$$typeof === N && ha(q) === r.type) ? (r = u(r, g.props), Be(r, g), r.return = v, r) : (r = Qn(
        g.type,
        g.key,
        g.props,
        null,
        v.mode,
        z
      ), Be(r, g), r.return = v, r);
    }
    function y(v, r, g, z) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== g.containerInfo || r.stateNode.implementation !== g.implementation ? (r = Uc(g, v.mode, z), r.return = v, r) : (r = u(r, g.children || []), r.return = v, r);
    }
    function b(v, r, g, z, q) {
      return r === null || r.tag !== 7 ? (r = sa(
        g,
        v.mode,
        z,
        q
      ), r.return = v, r) : (r = u(r, g), r.return = v, r);
    }
    function p(v, r, g) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Rc(
          "" + r,
          v.mode,
          g
        ), r.return = v, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Al:
            return g = Qn(
              r.type,
              r.key,
              r.props,
              null,
              v.mode,
              g
            ), Be(g, r), g.return = v, g;
          case ut:
            return r = Uc(
              r,
              v.mode,
              g
            ), r.return = v, r;
          case N:
            return r = ha(r), p(v, r, g);
        }
        if (fl(r) || j(r))
          return r = sa(
            r,
            v.mode,
            g,
            null
          ), r.return = v, r;
        if (typeof r.then == "function")
          return p(v, $n(r), g);
        if (r.$$typeof === Ol)
          return p(
            v,
            Jn(v, r),
            g
          );
        In(v, r);
      }
      return null;
    }
    function m(v, r, g, z) {
      var q = r !== null ? r.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return q !== null ? null : c(v, r, "" + g, z);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Al:
            return g.key === q ? o(v, r, g, z) : null;
          case ut:
            return g.key === q ? y(v, r, g, z) : null;
          case N:
            return g = ha(g), m(v, r, g, z);
        }
        if (fl(g) || j(g))
          return q !== null ? null : b(v, r, g, z, null);
        if (typeof g.then == "function")
          return m(
            v,
            r,
            $n(g),
            z
          );
        if (g.$$typeof === Ol)
          return m(
            v,
            r,
            Jn(v, g),
            z
          );
        In(v, g);
      }
      return null;
    }
    function h(v, r, g, z, q) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return v = v.get(g) || null, c(r, v, "" + z, q);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Al:
            return v = v.get(
              z.key === null ? g : z.key
            ) || null, o(r, v, z, q);
          case ut:
            return v = v.get(
              z.key === null ? g : z.key
            ) || null, y(r, v, z, q);
          case N:
            return z = ha(z), h(
              v,
              r,
              g,
              z,
              q
            );
        }
        if (fl(z) || j(z))
          return v = v.get(g) || null, b(r, v, z, q, null);
        if (typeof z.then == "function")
          return h(
            v,
            r,
            g,
            $n(z),
            q
          );
        if (z.$$typeof === Ol)
          return h(
            v,
            r,
            g,
            Jn(r, z),
            q
          );
        In(r, z);
      }
      return null;
    }
    function M(v, r, g, z) {
      for (var q = null, cl = null, V = r, W = r = 0, Gl = null; V !== null && W < g.length; W++) {
        V.index > W ? (Gl = V, V = null) : Gl = V.sibling;
        var ol = m(
          v,
          V,
          g[W],
          z
        );
        if (ol === null) {
          V === null && (V = Gl);
          break;
        }
        l && V && ol.alternate === null && t(v, V), r = n(ol, r, W), cl === null ? q = ol : cl.sibling = ol, cl = ol, V = Gl;
      }
      if (W === g.length)
        return e(v, V), el && ye(v, W), q;
      if (V === null) {
        for (; W < g.length; W++)
          V = p(v, g[W], z), V !== null && (r = n(
            V,
            r,
            W
          ), cl === null ? q = V : cl.sibling = V, cl = V);
        return el && ye(v, W), q;
      }
      for (V = a(V); W < g.length; W++)
        Gl = h(
          V,
          v,
          W,
          g[W],
          z
        ), Gl !== null && (l && (ol = Gl.alternate, ol !== null && V.delete(ol.key === null ? W : ol.key)), r = n(
          Gl,
          r,
          W
        ), cl === null ? q = Gl : cl.sibling = Gl, cl = Gl);
      return l && V.forEach(function(ta) {
        return t(v, ta);
      }), el && ye(v, W), q;
    }
    function G(v, r, g, z) {
      if (g == null) throw Error(s(151));
      for (var q = null, cl = null, V = r, W = r = 0, Gl = null, ol = g.next(); V !== null && !ol.done; W++, ol = g.next()) {
        V.index > W ? (Gl = V, V = null) : Gl = V.sibling;
        var ta = m(v, V, ol.value, z);
        if (ta === null) {
          V === null && (V = Gl);
          break;
        }
        l && V && ta.alternate === null && t(v, V), r = n(ta, r, W), cl === null ? q = ta : cl.sibling = ta, cl = ta, V = Gl;
      }
      if (ol.done)
        return e(v, V), el && ye(v, W), q;
      if (V === null) {
        for (; !ol.done; W++, ol = g.next())
          ol = p(v, ol.value, z), ol !== null && (r = n(ol, r, W), cl === null ? q = ol : cl.sibling = ol, cl = ol);
        return el && ye(v, W), q;
      }
      for (V = a(V); !ol.done; W++, ol = g.next())
        ol = h(V, v, W, ol.value, z), ol !== null && (l && (Gl = ol.alternate, Gl !== null && V.delete(
          Gl.key === null ? W : Gl.key
        )), r = n(ol, r, W), cl === null ? q = ol : cl.sibling = ol, cl = ol);
      return l && V.forEach(function(wg) {
        return t(v, wg);
      }), el && ye(v, W), q;
    }
    function ll(v, r, g, z) {
      if (typeof g == "object" && g !== null && g.type === nt && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Al:
            l: {
              for (var q = g.key; r !== null; ) {
                if (r.key === q) {
                  if (q = g.type, q === nt) {
                    if (r.tag === 7) {
                      e(
                        v,
                        r.sibling
                      ), z = u(
                        r,
                        g.props.children
                      ), Be(z, g), z.return = v, v = z;
                      break l;
                    }
                  } else if (r.elementType === q || typeof q == "object" && q !== null && q.$$typeof === N && ha(q) === r.type) {
                    e(
                      v,
                      r.sibling
                    ), z = u(r, g.props), Be(z, g), z.return = v, v = z;
                    break l;
                  }
                  e(v, r);
                  break;
                } else t(v, r);
                r = r.sibling;
              }
              g.type === nt ? (z = sa(
                g.props.children,
                v.mode,
                z,
                g.key
              ), Be(z, g), z.return = v, v = z) : (z = Qn(
                g.type,
                g.key,
                g.props,
                null,
                v.mode,
                z
              ), Be(z, g), z.return = v, v = z);
            }
            return i(v);
          case ut:
            l: {
              for (q = g.key; r !== null; ) {
                if (r.key === q)
                  if (r.tag === 4 && r.stateNode.containerInfo === g.containerInfo && r.stateNode.implementation === g.implementation) {
                    e(
                      v,
                      r.sibling
                    ), z = u(r, g.children || []), z.return = v, v = z;
                    break l;
                  } else {
                    e(v, r);
                    break;
                  }
                else t(v, r);
                r = r.sibling;
              }
              z = Uc(g, v.mode, z), z.return = v, v = z;
            }
            return i(v);
          case N:
            return g = ha(g), ll(
              v,
              r,
              g,
              z
            );
        }
        if (fl(g))
          return M(
            v,
            r,
            g,
            z
          );
        if (j(g)) {
          if (q = j(g), typeof q != "function") throw Error(s(150));
          return g = q.call(g), G(
            v,
            r,
            g,
            z
          );
        }
        if (typeof g.then == "function")
          return ll(
            v,
            r,
            $n(g),
            z
          );
        if (g.$$typeof === Ol)
          return ll(
            v,
            r,
            Jn(v, g),
            z
          );
        In(v, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, r !== null && r.tag === 6 ? (e(v, r.sibling), z = u(r, g), z.return = v, v = z) : (e(v, r), z = Rc(g, v.mode, z), z.return = v, v = z), i(v)) : e(v, r);
    }
    return function(v, r, g, z) {
      try {
        Xu = 0;
        var q = ll(
          v,
          r,
          g,
          z
        );
        return ka = null, q;
      } catch (V) {
        if (V === Ja || V === Wn) throw V;
        var cl = dt(29, V, null, v.mode);
        return cl.lanes = z, cl.return = v, cl;
      }
    };
  }
  var Sa = sr(!0), rr = sr(!1), Ye = !1;
  function wc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Zc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ge(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function je(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ml & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Xn(l), ks(l, null, e), t;
    }
    return jn(l, a, t, e), Xn(l);
  }
  function Qu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Io(l, e);
    }
  }
  function Lc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Kc = !1;
  function Vu() {
    if (Kc) {
      var l = Ka;
      if (l !== null) throw l;
    }
  }
  function wu(l, t, e, a) {
    Kc = !1;
    var u = l.updateQueue;
    Ye = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var o = c, y = o.next;
      o.next = null, i === null ? n = y : i.next = y, i = o;
      var b = l.alternate;
      b !== null && (b = b.updateQueue, c = b.lastBaseUpdate, c !== i && (c === null ? b.firstBaseUpdate = y : c.next = y, b.lastBaseUpdate = o));
    }
    if (n !== null) {
      var p = u.baseState;
      i = 0, b = y = o = null, c = n;
      do {
        var m = c.lane & -536870913, h = m !== c.lane;
        if (h ? (il & m) === m : (a & m) === m) {
          m !== 0 && m === ya && (Kc = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var M = l, G = c;
            m = t;
            var ll = e;
            switch (G.tag) {
              case 1:
                if (M = G.payload, typeof M == "function") {
                  p = M.call(ll, p, m);
                  break l;
                }
                p = M;
                break l;
              case 3:
                M.flags = M.flags & -65537 | 128;
              case 0:
                if (M = G.payload, m = typeof M == "function" ? M.call(ll, p, m) : M, m == null) break l;
                p = F({}, p, m);
                break l;
              case 2:
                Ye = !0;
            }
          }
          m = c.callback, m !== null && (l.flags |= 64, h && (l.flags |= 8192), h = u.callbacks, h === null ? u.callbacks = [m] : h.push(m));
        } else
          h = {
            lane: m,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, b === null ? (y = b = h, o = p) : b = b.next = h, i |= m;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          h = c, c = h.next, h.next = null, u.lastBaseUpdate = h, u.shared.pending = null;
        }
      } while (!0);
      b === null && (o = p), u.baseState = o, u.firstBaseUpdate = y, u.lastBaseUpdate = b, n === null && (u.shared.lanes = 0), Ke |= i, l.lanes = i, l.memoizedState = p;
    }
  }
  function dr(l, t) {
    if (typeof l != "function")
      throw Error(s(191, l));
    l.call(t);
  }
  function mr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        dr(e[l], t);
  }
  var Xe = Wt(null), Pn = Wt(0);
  function vr(l, t) {
    l = pe, pl(Pn, l), pl(Xe, t), pe = l | t.baseLanes;
  }
  function Jc() {
    pl(Pn, pe), pl(Xe, Xe.current);
  }
  function kc() {
    pe = Pn.current, kl(Xe), kl(Pn);
  }
  var $l = Wt(null), at = null;
  function Qe(l) {
    var t = l.alternate;
    pl(Il, Il.current & 1), pl($l, l), at === null && (t === null || Xe.current !== null || t.memoizedState !== null) && (at = l);
  }
  function Wc(l) {
    pl(Il, Il.current), pl($l, l), at === null && (at = l);
  }
  function yr(l) {
    l.tag === 22 ? (pl(Il, Il.current), pl($l, l), at === null && (at = l)) : Ve();
  }
  function Ve() {
    pl(Il, Il.current), pl($l, $l.current);
  }
  function _t(l) {
    kl($l), at === l && (at = null), kl(Il);
  }
  var Il = Wt(0);
  function Zu(l, t) {
    pl($l, $l.current), pl(Il, t);
  }
  function Fc(l) {
    kl(Il), kl($l), at === l && (at = null);
  }
  function li(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || To(e) || zo(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var be = 0, P = null, Tl = null, Bl = null, ti = !1, Wa = !1, Ta = !1, ei = 0, Lu = 0, Fa = null, sy = 0;
  function Dl() {
    throw Error(s(321));
  }
  function $c(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Et(l[e], t[e])) return !1;
    return !0;
  }
  function Ic(l, t, e, a, u, n) {
    return be = n, P = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Y.H = l === null || l.memoizedState === null ? Ir : Pr, Ta = !1, n = e(a, u), Ta = !1, Wa && (n = hr(
      t,
      e,
      a,
      u
    )), gr(l), n;
  }
  function gr(l) {
    Y.H = oi;
    var t = Tl !== null && Tl.next !== null;
    if (be = 0, Bl = Tl = P = null, ti = !1, Lu = 0, Fa = null, t) throw Error(s(300));
    l === null || Yl || (l = l.dependencies, l !== null && Kn(l) && (Yl = !0));
  }
  function hr(l, t, e, a) {
    P = l;
    var u = 0;
    do {
      if (Wa && (Fa = null), Lu = 0, Wa = !1, 25 <= u) throw Error(s(301));
      if (u += 1, Bl = Tl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      Y.H = by, n = t(e, a);
    } while (Wa);
    return n;
  }
  function ry() {
    var l = Y.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ku(t) : t, l = l.useState()[0], (Tl !== null ? Tl.memoizedState : null) !== l && (P.flags |= 1024), t;
  }
  function Pc() {
    var l = ei !== 0;
    return ei = 0, l;
  }
  function lf(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function tf(l) {
    if (ti) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      ti = !1;
    }
    be = 0, Bl = Tl = P = null, Wa = !1, Lu = ei = 0, Fa = null;
  }
  function ct() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Bl === null ? P.memoizedState = Bl = l : Bl = Bl.next = l, Bl;
  }
  function Rl() {
    if (Tl === null) {
      var l = P.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Tl.next;
    var t = Bl === null ? P.memoizedState : Bl.next;
    if (t !== null)
      Bl = t, Tl = l;
    else {
      if (l === null)
        throw P.alternate === null ? Error(s(467)) : Error(s(310));
      Tl = l, l = {
        memoizedState: Tl.memoizedState,
        baseState: Tl.baseState,
        baseQueue: Tl.baseQueue,
        queue: Tl.queue,
        next: null
      }, Bl === null ? P.memoizedState = Bl = l : Bl = Bl.next = l;
    }
    return Bl;
  }
  function ai() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ku(l) {
    var t = Lu;
    return Lu += 1, Fa === null && (Fa = []), l = cr(Fa, l, t), t = P, (Bl === null ? t.memoizedState : Bl.next) === null && (t = t.alternate, Y.H = t === null || t.memoizedState === null ? Ir : Pr), l;
  }
  function ui(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ku(l);
      if (l.$$typeof === E) return;
      if (l.$$typeof === Ol) return Fl(l);
    }
    throw Error(s(438, String(l)));
  }
  function ef(l) {
    var t = null, e = P.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = P.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = ai(), P.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = kt;
    return t.index++, e;
  }
  function Se(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function ni(l) {
    var t = Rl();
    return af(t, Tl, l);
  }
  function af(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, o = null, y = t, b = !1;
      do {
        var p = y.lane & -536870913;
        if (p !== y.lane ? (il & p) === p : (be & p) === p) {
          var m = y.revertLane;
          if (m === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), p === ya && (b = !0);
          else if ((be & m) === m) {
            y = y.next, m === ya && (b = !0);
            continue;
          } else
            p = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, o === null ? (c = o = p, i = n) : o = o.next = p, P.lanes |= m, Ke |= m;
          p = y.action, Ta && e(n, p), n = y.hasEagerState ? y.eagerState : e(n, p);
        } else
          m = {
            lane: p,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, o === null ? (c = o = m, i = n) : o = o.next = m, P.lanes |= p, Ke |= p;
        y = y.next;
      } while (y !== null && y !== t);
      if (o === null ? i = n : o.next = c, !Et(n, l.memoizedState) && (Yl = !0, b && (e = Ka, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function uf(l) {
    var t = Rl(), e = t.queue;
    if (e === null) throw Error(s(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      Et(n, t.memoizedState) || (Yl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function br(l, t, e) {
    var a = P, u = Rl(), n = el;
    if (n) {
      if (e === void 0) throw Error(s(407));
      e = e();
    } else e = t();
    var i = !Et(
      (Tl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Yl = !0), u = u.queue, ff(zr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Bl !== null && (Bl.memoizedState.tag & 1) !== 0, $a(
      l ? 9 : 8,
      { destroy: void 0 },
      Tr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, zl === null) throw Error(s(349));
      n || (be & 127) !== 0 || Sr(a, t, e);
    }
    return e;
  }
  function Sr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = P.updateQueue, t === null ? (t = ai(), P.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function Tr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, pr(t) && Er(l);
  }
  function zr(l, t, e) {
    return e(function() {
      pr(t) && Er(l);
    });
  }
  function pr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Et(l, e);
    } catch {
      return !0;
    }
  }
  function Er(l) {
    var t = oa(l, 2);
    t !== null && gt(t, l, 2);
  }
  function nf(l) {
    var t = ct();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), Ta) {
        Ce(!0);
        try {
          e();
        } finally {
          Ce(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Se,
      lastRenderedState: l
    }, t;
  }
  function _r(l, t, e, a) {
    return l.baseState = e, af(
      l,
      Tl,
      typeof a == "function" ? a : Se
    );
  }
  function dy(l, t, e, a, u) {
    if (fi(l)) throw Error(s(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      Y.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, Or(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function Or(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = Y.T, i = {};
      i.types = n !== null ? n.types : null, Y.T = i;
      try {
        var c = e(u, a), o = Y.S;
        o !== null && o(i, c), Ar(l, t, c);
      } catch (y) {
        cf(l, t, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), Y.T = n;
      }
    } else
      try {
        n = e(u, a), Ar(l, t, n);
      } catch (y) {
        cf(l, t, y);
      }
  }
  function Ar(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        Nr(l, t, a);
      },
      function(a) {
        return cf(l, t, a);
      }
    ) : Nr(l, t, e);
  }
  function Nr(l, t, e) {
    t.status = "fulfilled", t.value = e, Mr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, Or(l, e)));
  }
  function cf(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, Mr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function Mr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function Cr(l, t) {
    return t;
  }
  function Dr(l, t) {
    if (el) {
      var e = zl.formState;
      if (e !== null) {
        l: {
          var a = P;
          if (el) {
            if (El) {
              t: {
                for (var u = El, n = Bt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Gt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                El = Gt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            He(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = ct(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cr,
      lastRenderedState: t
    }, e.queue = a, e = Wr.bind(
      null,
      P,
      a
    ), a.dispatch = e, a = nf(!1), n = mf.bind(
      null,
      P,
      !1,
      a.queue
    ), a = ct(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = dy.bind(
      null,
      P,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function xr(l) {
    var t = Rl();
    return Rr(t, Tl, l);
  }
  function Rr(l, t, e) {
    if (t = af(
      l,
      t,
      Cr
    )[0], l = ni(Se)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ku(t);
      } catch (i) {
        throw i === Ja ? Wn : i;
      }
    else a = t;
    t = Rl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (P.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      my.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function my(l, t) {
    l.action = t;
  }
  function Ur(l) {
    var t = Rl(), e = Tl;
    if (e !== null)
      return Rr(t, e, l);
    Rl(), t = t.memoizedState, e = Rl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function $a(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = P.updateQueue, t === null && (t = ai(), P.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Hr() {
    return Rl().memoizedState;
  }
  function ii(l, t, e, a) {
    var u = ct();
    P.flags |= l, u.memoizedState = $a(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function ci(l, t, e, a) {
    var u = Rl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    Tl !== null && a !== null && $c(a, Tl.memoizedState.deps) ? u.memoizedState = $a(t, n, e, a) : (P.flags |= l, u.memoizedState = $a(
      1 | t,
      n,
      e,
      a
    ));
  }
  function qr(l, t) {
    ii(8390656, 8, l, t);
  }
  function ff(l, t) {
    ci(2048, 8, l, t);
  }
  function vy(l) {
    P.flags |= 4;
    var t = P.updateQueue;
    if (t === null)
      t = ai(), P.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Br(l) {
    var t = Rl().memoizedState;
    return vy({ ref: t, nextImpl: l }), function() {
      if ((ml & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Yr(l, t) {
    return ci(4, 2, l, t);
  }
  function Gr(l, t) {
    return ci(4, 4, l, t);
  }
  function jr(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Xr(l, t, e) {
    e = e != null ? e.concat([l]) : null, ci(4, 4, jr.bind(null, t, l), e);
  }
  function of() {
  }
  function Qr(l, t) {
    var e = Rl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && $c(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Vr(l, t) {
    var e = Rl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && $c(t, a[1]))
      return a[0];
    if (a = l(), Ta) {
      Ce(!0);
      try {
        l();
      } finally {
        Ce(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function sf(l, t, e) {
    return e === void 0 || (be & 1073741824) !== 0 && (il & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Id(), P.lanes |= l, Ke |= l, e);
  }
  function wr(l, t, e, a) {
    return Et(e, t) ? e : Xe.current !== null ? (l = sf(l, e, a), Et(l, t) || (Yl = !0), l) : (be & 106) === 0 || (be & 1073741824) !== 0 && (il & 261930) === 0 ? (Yl = !0, l.memoizedState = e) : (l = Id(), P.lanes |= l, Ke |= l, t);
  }
  function Zr(l, t, e, a, u) {
    var n = k.p;
    k.p = n !== 0 && 8 > n ? n : 8;
    var i = Y.T, c = {};
    c.types = i !== null ? i.types : null, Y.T = c, mf(l, !1, t, e);
    try {
      var o = u(), y = Y.S;
      if (y !== null && y(c, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var b = oy(
          o,
          a
        );
        Ju(
          l,
          t,
          b,
          Mt(l)
        );
      } else
        Ju(
          l,
          t,
          a,
          Mt(l)
        );
    } catch (p) {
      Ju(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: p },
        Mt()
      );
    } finally {
      k.p = n, i !== null && c.types !== null && (i.types = c.types), Y.T = i;
    }
  }
  function yy() {
  }
  function rf(l, t, e, a) {
    if (l.tag !== 5) throw Error(s(476));
    var u = Lr(l).queue;
    Zr(
      l,
      u,
      t,
      bt,
      e === null ? yy : function() {
        return Kr(l), e(a);
      }
    );
  }
  function Lr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: bt,
      baseState: bt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Se,
        lastRenderedState: bt
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Se,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Kr(l) {
    var t = Lr(l);
    t.next === null && (t = l.alternate.memoizedState), Ju(
      l,
      t.next.queue,
      {},
      Mt()
    );
  }
  function df() {
    return Fl(gu);
  }
  function Jr() {
    return Rl().memoizedState;
  }
  function kr() {
    return Rl().memoizedState;
  }
  function gy(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Mt();
          l = Ge(e);
          var a = je(t, l, e);
          a !== null && (gt(a, t, e), Qu(a, t, e)), t = { cache: jc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function hy(l, t, e) {
    var a = Mt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fi(l) ? Fr(t, e) : (e = Dc(l, t, e, a), e !== null && (gt(e, l, a), $r(e, t, a)));
  }
  function Wr(l, t, e) {
    var a = Mt();
    Ju(l, t, e, a);
  }
  function Ju(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fi(l)) Fr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, Et(c, i))
            return jn(l, t, u, 0), zl === null && Gn(), !1;
        } catch {
        }
      if (e = Dc(l, t, u, a), e !== null)
        return gt(e, l, a), $r(e, t, a), !0;
    }
    return !1;
  }
  function mf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: ao(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fi(l)) {
      if (t) throw Error(s(479));
    } else
      t = Dc(
        l,
        e,
        a,
        2
      ), t !== null && gt(t, l, 2);
  }
  function fi(l) {
    var t = l.alternate;
    return l === P || t !== null && t === P;
  }
  function Fr(l, t) {
    Wa = ti = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function $r(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Io(l, e);
    }
  }
  var oi = {
    readContext: Fl,
    use: ui,
    useCallback: Dl,
    useContext: Dl,
    useEffect: Dl,
    useImperativeHandle: Dl,
    useLayoutEffect: Dl,
    useInsertionEffect: Dl,
    useMemo: Dl,
    useReducer: Dl,
    useRef: Dl,
    useState: Dl,
    useDebugValue: Dl,
    useDeferredValue: Dl,
    useTransition: Dl,
    useSyncExternalStore: Dl,
    useId: Dl,
    useHostTransitionStatus: Dl,
    useFormState: Dl,
    useActionState: Dl,
    useOptimistic: Dl,
    useMemoCache: Dl,
    useCacheRefresh: Dl,
    useEffectEvent: Dl
  }, Ir = {
    readContext: Fl,
    use: ui,
    useCallback: function(l, t) {
      return ct().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Fl,
    useEffect: qr,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, ii(
        4194308,
        4,
        jr.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return ii(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      ii(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = ct();
      t = t === void 0 ? null : t;
      var a = l();
      if (Ta) {
        Ce(!0);
        try {
          l();
        } finally {
          Ce(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = ct();
      if (e !== void 0) {
        var u = e(t);
        if (Ta) {
          Ce(!0);
          try {
            e(t);
          } finally {
            Ce(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = hy.bind(
        null,
        P,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = ct();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = nf(l);
      var t = l.queue, e = Wr.bind(null, P, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: of,
    useDeferredValue: function(l, t) {
      var e = ct();
      return sf(e, l, t);
    },
    useTransition: function() {
      var l = nf(!1);
      return l = Zr.bind(
        null,
        P,
        l.queue,
        !0,
        !1
      ), ct().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = P, u = ct();
      if (el) {
        if (e === void 0)
          throw Error(s(407));
        e = e();
      } else {
        if (e = t(), zl === null)
          throw Error(s(349));
        (il & 127) !== 0 || Sr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, qr(zr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        Tr.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = ct(), t = zl.identifierPrefix;
      if (el) {
        var e = Pt, a = It;
        e = (a & ~(1 << 32 - zt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = ei++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = sy++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: df,
    useFormState: Dr,
    useActionState: Dr,
    useOptimistic: function(l) {
      var t = ct();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = mf.bind(
        null,
        P,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: ef,
    useCacheRefresh: function() {
      return ct().memoizedState = gy.bind(
        null,
        P
      );
    },
    useEffectEvent: function(l) {
      var t = ct(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((ml & 2) !== 0)
          throw Error(s(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Pr = {
    readContext: Fl,
    use: ui,
    useCallback: Qr,
    useContext: Fl,
    useEffect: ff,
    useImperativeHandle: Xr,
    useInsertionEffect: Yr,
    useLayoutEffect: Gr,
    useMemo: Vr,
    useReducer: ni,
    useRef: Hr,
    useState: function() {
      return ni(Se);
    },
    useDebugValue: of,
    useDeferredValue: function(l, t) {
      var e = Rl();
      return wr(
        e,
        Tl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = ni(Se)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ku(l),
        t
      ];
    },
    useSyncExternalStore: br,
    useId: Jr,
    useHostTransitionStatus: df,
    useFormState: xr,
    useActionState: xr,
    useOptimistic: function(l, t) {
      var e = Rl();
      return _r(e, Tl, l, t);
    },
    useMemoCache: ef,
    useCacheRefresh: kr,
    useEffectEvent: Br
  }, by = {
    readContext: Fl,
    use: ui,
    useCallback: Qr,
    useContext: Fl,
    useEffect: ff,
    useImperativeHandle: Xr,
    useInsertionEffect: Yr,
    useLayoutEffect: Gr,
    useMemo: Vr,
    useReducer: uf,
    useRef: Hr,
    useState: function() {
      return uf(Se);
    },
    useDebugValue: of,
    useDeferredValue: function(l, t) {
      var e = Rl();
      return Tl === null ? sf(e, l, t) : wr(
        e,
        Tl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = uf(Se)[0], t = Rl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ku(l),
        t
      ];
    },
    useSyncExternalStore: br,
    useId: Jr,
    useHostTransitionStatus: df,
    useFormState: Ur,
    useActionState: Ur,
    useOptimistic: function(l, t) {
      var e = Rl();
      return Tl !== null ? _r(e, Tl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: ef,
    useCacheRefresh: kr,
    useEffectEvent: Br
  };
  function vf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : F({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var yf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Mt(), u = Ge(a);
      u.payload = t, e != null && (u.callback = e), t = je(l, u, a), t !== null && (gt(t, l, a), Qu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Mt(), u = Ge(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = je(l, u, a), t !== null && (gt(t, l, a), Qu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Mt(), a = Ge(e);
      a.tag = 2, t != null && (a.callback = t), t = je(l, a, e), t !== null && (gt(t, l, e), Qu(t, l, e));
    }
  };
  function ld(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Uu(e, a) || !Uu(u, n) : !0;
  }
  function td(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && yf.enqueueReplaceState(t, t.state, null);
  }
  function za(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = F({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function ed(l) {
    Yn(l);
  }
  function ad(l) {
    console.error(l);
  }
  function ud(l) {
    Yn(l);
  }
  function si(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function nd(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function gf(l, t, e) {
    return e = Ge(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      si(l, t);
    }, e;
  }
  function id(l) {
    return l = Ge(l), l.tag = 3, l;
  }
  function cd(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        nd(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      nd(t, e, a), typeof u != "function" && (Je === null ? Je = /* @__PURE__ */ new Set([this]) : Je.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Sy(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ma(
        t,
        e,
        u,
        !0
      ), e = $l.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return at === null ? xi() : e.alternate === null && xl === 0 && (xl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Fn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), lo(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Fn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), lo(l, a, u)), !1;
        }
        throw Error(s(435, e.tag));
      }
      return lo(l, a, u), xi(), !1;
    }
    if (el)
      return t = $l.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== qc && (l = Error(s(422), { cause: a }), Bu(Ut(l, e)))) : (a !== qc && (t = Error(s(423), {
        cause: a
      }), Bu(
        Ut(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Ut(a, e), u = gf(
        l.stateNode,
        a,
        u
      ), Lc(l, u), xl !== 4 && (xl = 2)), !1;
    var n = Error(s(520), { cause: a });
    if (n = Ut(n, e), tn === null ? tn = [n] : tn.push(n), xl !== 4 && (xl = 2), t === null) return !0;
    a = Ut(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = gf(e.stateNode, a, l), Lc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Je === null || !Je.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = id(u), cd(
              u,
              l,
              e,
              a
            ), Lc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var hf = Error(s(461)), Yl = !1;
  function Xl(l, t, e, a) {
    t.child = l === null ? rr(t, null, e, a) : Sa(
      t,
      l.child,
      e,
      a
    );
  }
  function fd(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return va(t), a = Ic(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Pc(), l !== null && !Yl ? (lf(l, t, u), Te(l, t, u)) : (el && c && wn(t), t.flags |= 1, Xl(l, t, a, u), t.child);
  }
  function od(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !xc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, sd(
        l,
        t,
        n,
        a,
        u
      )) : (l = Qn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !Of(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Uu, e(i, a) && l.ref === t.ref)
        return Te(l, t, u);
    }
    return t.flags |= 1, l = ve(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function sd(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Uu(n, a) && l.ref === t.ref)
        if (Yl = !1, t.pendingProps = a = n, Of(l, u))
          (l.flags & 131072) !== 0 && (Yl = !0);
        else
          return t.lanes = l.lanes, Te(l, t, u);
    }
    return bf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function rd(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return dd(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && kn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? vr(t, n) : Jc(), yr(t);
      else
        return a = t.lanes = 536870912, dd(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (kn(t, n.cachePool), vr(t, n), Ve(), t.memoizedState = null) : (l !== null && kn(t, null), Jc(), Ve());
    return Xl(l, t, u, e), t.child;
  }
  function ku(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function dd(l, t, e, a, u) {
    var n = Qc();
    return n = n === null ? null : { parent: ql._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && kn(t, null), Jc(), yr(t), l !== null && ma(l, t, a, !0), t.childLanes = u, null;
  }
  function ri(l, t) {
    return t = di(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function md(l, t, e) {
    return Sa(t, l.child, null, e), l = ri(t, t.pendingProps), l.flags |= 2, _t(t), t.memoizedState = null, l;
  }
  function Ty(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (el) {
        if (a.mode === "hidden")
          return l = ri(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, ku(null, l);
        if (Wc(t), (l = El) ? (l = jm(
          l,
          Bt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Re !== null ? { id: It, overflow: Pt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Fs(l), e.return = t, t.child = e, Ll = t, El = null)) : l = null, l === null) throw He(t);
        return t.lanes = 536870912, null;
      }
      return ri(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Wc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = md(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (Yl || ma(l, t, e, !1), u = (e & l.childLanes) !== 0, Yl || u) {
        if (Xe.current === null) {
          if (a = zl, a !== null && (i = Po(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, oa(l, i), gt(a, l, i), hf;
          xi();
        }
        t = md(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, El = Gt(i.nextSibling), Ll = t, el = !0, Ue = null, Bt = !1, l !== null && Ps(t, l), t = ri(t, a), t.flags |= 134221824;
      return t;
    }
    return l = ve(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ia(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(s(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function bf(l, t, e, a, u) {
    return va(t), e = Ic(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Pc(), l !== null && !Yl ? (lf(l, t, u), Te(l, t, u)) : (el && a && wn(t), t.flags |= 1, Xl(l, t, e, u), t.child);
  }
  function vd(l, t, e, a, u, n) {
    return va(t), t.updateQueue = null, e = hr(
      t,
      a,
      e,
      u
    ), gr(l), a = Pc(), l !== null && !Yl ? (lf(l, t, n), Te(l, t, n)) : (el && a && wn(t), t.flags |= 1, Xl(l, t, e, n), t.child);
  }
  function yd(l, t, e, a, u) {
    if (va(t), t.stateNode === null) {
      var n = Va, i = e.contextType;
      typeof i == "object" && i !== null && (n = Fl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = yf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, wc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Fl(i) : Va, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (vf(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && yf.enqueueReplaceState(n, n.state, null), wu(t, a, n, u), Vu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, o = za(e, c);
      n.props = o;
      var y = n.context, b = e.contextType;
      i = Va, typeof b == "object" && b !== null && (i = Fl(b));
      var p = e.getDerivedStateFromProps;
      b = typeof p == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, b || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || y !== i) && td(
        t,
        n,
        a,
        i
      ), Ye = !1;
      var m = t.memoizedState;
      n.state = m, wu(t, a, n, u), Vu(), y = t.memoizedState, c || m !== y || Ye ? (typeof p == "function" && (vf(
        t,
        e,
        p,
        a
      ), y = t.memoizedState), (o = Ye || ld(
        t,
        e,
        o,
        a,
        m,
        y,
        i
      )) ? (b || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = i, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Zc(l, t), i = t.memoizedProps, b = za(e, i), n.props = b, p = t.pendingProps, m = n.context, y = e.contextType, o = Va, typeof y == "object" && y !== null && (o = Fl(y)), c = e.getDerivedStateFromProps, (y = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== p || m !== o) && td(
        t,
        n,
        a,
        o
      ), Ye = !1, m = t.memoizedState, n.state = m, wu(t, a, n, u), Vu();
      var h = t.memoizedState;
      i !== p || m !== h || Ye || l !== null && l.dependencies !== null && Kn(l.dependencies) ? (typeof c == "function" && (vf(
        t,
        e,
        c,
        a
      ), h = t.memoizedState), (b = Ye || ld(
        t,
        e,
        b,
        a,
        m,
        h,
        o
      ) || l !== null && l.dependencies !== null && Kn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = o, a = b) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Ia(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = Sa(
      t,
      l.child,
      null,
      u
    ), t.child = Sa(
      t,
      null,
      e,
      u
    )) : Xl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = Te(
      l,
      t,
      u
    ), l;
  }
  function gd(l, t, e, a) {
    return ra(), t.flags |= 256, Xl(l, t, e, a), t.child;
  }
  var Sf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Tf(l) {
    return { baseLanes: l, cachePool: nr() };
  }
  function zf(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Nt), l;
  }
  function hd(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Il.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (el) {
        if (u ? Qe(t) : Ve(), (l = El) ? (l = jm(
          l,
          Bt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Re !== null ? { id: It, overflow: Pt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Fs(l), e.return = t, t.child = e, Ll = t, El = null)) : l = null, l === null) throw He(t);
        return zo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ve(), u = t.mode, n = di(
        { mode: "hidden", children: n },
        u
      ), a = sa(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = Tf(e), a.childLanes = zf(
        l,
        i,
        e
      ), t.memoizedState = Sf, ku(null, a)) : (Qe(t), pf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var o = c.dehydrated;
      if (o !== null)
        return zy(
          l,
          t,
          n,
          i,
          a,
          o,
          c,
          e
        );
    }
    return u ? (Ve(), u = a.fallback, n = t.mode, c = l.child, o = c.sibling, a = ve(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, o !== null ? u = ve(o, u) : (u = sa(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, ku(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = Tf(e) : (n = u.cachePool, n !== null ? (c = ql._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = nr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = zf(
      l,
      i,
      e
    ), t.memoizedState = Sf, ku(l.child, a)) : (Qe(t), e = l.child, l = e.sibling, e = ve(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function pf(l, t) {
    return t = di(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function di(l, t) {
    return l = dt(22, l, null, t), l.lanes = 0, l;
  }
  function mi(l, t, e) {
    return Sa(t, l.child, null, e), l = pf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function zy(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Qe(t), t.flags &= -257, mi(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Ve(), t.child = l.child, t.flags |= 128, null) : (Ve(), n = u.fallback, i = t.mode, u = di(
        { mode: "visible", children: u.children },
        i
      ), n = sa(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, Sa(t, l.child, null, c), u = t.child, u.memoizedState = Tf(c), u.childLanes = zf(
        l,
        a,
        c
      ), t.memoizedState = Sf, ku(null, u));
    if (Qe(t), zo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(s(419)), u.stack = "", u.digest = a, Bu({ value: u, source: null, stack: null })), mi(
        l,
        t,
        c
      );
    }
    if (Yl || ma(l, t, c, !1), a = (c & l.childLanes) !== 0, Yl || a) {
      if (Xe.current !== null)
        return mi(
          l,
          t,
          c
        );
      if (a = zl, a !== null && (u = Po(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, oa(l, u), gt(a, l, u), hf;
      return To(n) || xi(), mi(
        l,
        t,
        c
      );
    }
    return To(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, El = Gt(n.nextSibling), Ll = t, el = !0, Ue = null, Bt = !1, l !== null && Ps(t, l), t = pf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function bd(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Ln(l.return, t, e);
  }
  function Sd(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && li(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function vi(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function Ef(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function _f(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Il.current;
    if (t.flags & 128)
      return Zu(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Zu(t, i), u === "backwards" && l !== null ? (Ef(l), Xl(l, t, a, e), Ef(l)) : Xl(l, t, a, e), a = el ? qu : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && bd(l, e, t);
        else if (l.tag === 19)
          bd(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = Sd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, Ef(t)), vi(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && li(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        vi(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        vi(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = Sd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), vi(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function Td(l, t, e) {
    var a = t.pendingProps;
    return qe(t, t.type, a.value), Xl(l, t, a.children, e), t.child;
  }
  function Te(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ke |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (ma(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(s(153));
    if (t.child !== null) {
      for (l = t.child, e = ve(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = ve(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function Of(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Kn(l)));
  }
  function py(l, t, e) {
    switch (t.tag) {
      case 3:
        Sn(t, t.stateNode.containerInfo), qe(t, ql, l.memoizedState.cache), ra();
        break;
      case 27:
      case 5:
        $i(t);
        break;
      case 4:
        Sn(t, t.stateNode.containerInfo);
        break;
      case 10:
        qe(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Wc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Qe(t), t.flags |= 128, null;
          a = ma(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? hd(l, t, e) : (Qe(t), l = Te(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Qe(t);
        break;
      case 19:
        if (t.flags & 128)
          return _f(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (ma(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return _f(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Zu(t, Il.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, rd(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        qe(t, ql, l.memoizedState.cache);
    }
    return Te(l, t, e);
  }
  function zd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Yl = !0;
      else {
        if (!Of(l, e) && (t.flags & 128) === 0)
          return Yl = !1, py(
            l,
            t,
            e
          );
        Yl = (l.flags & 131072) !== 0;
      }
    else
      Yl = !1, el && (t.flags & 1048576) !== 0 && Is(t, qu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ha(t.elementType), t.type = l, typeof l == "function")
            xc(l) ? (a = za(l, a), t.tag = 1, t = yd(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = bf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === A) {
                t.tag = 11, t = fd(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === dl) {
                t.tag = 14, t = od(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Ol) {
                t.tag = 10, t.type = l, t = Td(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = J(l) || l, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return bf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = za(
          a,
          t.pendingProps
        ), yd(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (Sn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(s(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Zc(l, t), wu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, qe(t, ql, a), a !== n.cache && Gc(
            t,
            [ql],
            e,
            !0
          ), Vu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = gd(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Ut(
                Error(s(424)),
                t
              ), Bu(u), t = gd(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, El = Gt(l.firstChild), Ll = t, el = !0, Ue = null, Bt = !0, e = rr(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ra(), a === u) {
              t = Te(
                l,
                t,
                e
              );
              break l;
            }
            Xl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ia(l, t), l === null ? (e = Km(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : el || (t.stateNode = Om(
          t.type,
          t.pendingProps,
          Ne.current,
          t
        )) : t.memoizedState = Km(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return $i(t), l === null && el && (a = t.stateNode = Vm(
          t.type,
          t.pendingProps,
          Ne.current
        ), Ll = t, Bt = !0, u = El, Fe(t.type) ? (po = u, El = Gt(a.firstChild)) : El = u), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Ia(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && el && ((u = a = El) && (a = gg(
          a,
          t.type,
          t.pendingProps,
          Bt
        ), a !== null ? (t.stateNode = a, Ll = t, El = Gt(a.firstChild), Bt = !1, u = !0) : u = !1), u || He(t)), $i(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, mo(u, n) ? a = null : i !== null && mo(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Ic(
          l,
          t,
          ry,
          null,
          null,
          e
        ), gu._currentValue = u), Ia(l, t), Xl(l, t, a, e), t.child;
      case 6:
        return l === null && el && ((l = e = El) && (e = hg(
          e,
          t.pendingProps,
          Bt
        ), e !== null ? (t.stateNode = e, Ll = t, El = null, l = !0) : l = !1), l || He(t)), null;
      case 13:
        return hd(l, t, e);
      case 4:
        return Sn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = Sa(
          t,
          null,
          a,
          e
        ) : Xl(l, t, a, e), t.child;
      case 11:
        return fd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Ia(l, t), Xl(l, t, a, e), t.child;
      case 8:
        return Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return Td(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, va(t), u = Fl(u), a = a(u), t.flags |= 1, Xl(l, t, a, e), t.child;
      case 14:
        return od(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return sd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return _f(l, t, e);
      case 31:
        return Ty(l, t, e);
      case 22:
        return rd(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return va(t), a = Fl(ql), l === null ? (u = Qc(), u === null && (u = zl, n = jc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, wc(t), qe(t, ql, u)) : ((l.lanes & e) !== 0 && (Zc(l, t), wu(t, null, null, e), Vu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), qe(t, ql, a)) : (a = n.cache, qe(t, ql, a), a !== u.cache && Gc(
          t,
          [ql],
          e,
          !0
        ))), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : el && wn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ia(l, t), Xl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ze(l) {
    l.flags |= 4;
  }
  function Af(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Fm(t, a) : Fm(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (em()) l.flags |= 8192;
        else
          throw ba = Fn, Vc;
    } else l.flags &= -16777217;
  }
  function pd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !$m(t))
      if (em()) l.flags |= 8192;
      else
        throw ba = Fn, Vc;
  }
  function yi(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Fo() : 536870912, l.lanes |= t, au |= t);
  }
  function Wu(l, t) {
    if (!el)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function _l(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Ey(l, t, e) {
    var a = t.pendingProps;
    switch (Hc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return _l(t), null;
      case 1:
        return _l(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), he(ql), Ca(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (La(t) ? ze(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Bc())), _l(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ze(t), n !== null ? (_l(t), pd(t, n)) : (_l(t), Af(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ze(t), _l(t), pd(t, n)) : (_l(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ze(t), _l(t), Af(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (Tn(t), e = Ne.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ze(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return _l(t), t.subtreeFlags &= -33554433, null;
          }
          l = Ft.current, La(t) ? lr(t) : (l = Vm(u, a, e), t.stateNode = l, ze(t));
        }
        return _l(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Tn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ze(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return _l(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Ft.current, La(t))
            lr(t);
          else {
            var i = cn(
              Ne.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Wl] = t, n[rt] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (lt(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && ze(t);
          }
        }
        return _l(t), t.subtreeFlags &= -33554433, Af(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && ze(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(s(166));
          if (l = Ne.current, La(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Ll, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Wl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || zm(l.nodeValue, e)), l || He(t, !0);
          } else
            l = cn(l).createTextNode(
              a
            ), l[Wl] = t, t.stateNode = l;
        }
        return _l(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = La(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(s(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(557));
              l[Wl] = t;
            } else
              ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            _l(t), l = !1;
          } else
            e = Bc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (_t(t), t) : (_t(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return _l(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = La(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(s(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(s(317));
              u[Wl] = t;
            } else
              ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            _l(t), u = !1;
          } else
            u = Bc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (_t(t), t) : (_t(t), null);
        }
        return _t(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), yi(t, t.updateQueue), _l(t), null);
      case 4:
        return Ca(), l === null && co(t.stateNode.containerInfo), t.flags |= 67108864, _l(t), null;
      case 10:
        return he(t.type), _l(t), null;
      case 19:
        if (Fc(t), a = t.memoizedState, a === null) return _l(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Wu(a, !1);
          else {
            if (xl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = li(l), n !== null) {
                  for (t.flags |= 128, Wu(a, !1), l = n.updateQueue, t.updateQueue = l, yi(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Ws(e, l), e = e.sibling;
                  return Zu(
                    t,
                    Il.current & 1 | 2
                  ), el && ye(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && St() > Ni && (t.flags |= 128, u = !0, Wu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = li(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, yi(t, l), Wu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !el)
                return _l(t), null;
            } else
              2 * St() - a.renderingStartTime > Ni && e !== 536870912 && (t.flags |= 128, u = !0, Wu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = St(), l.sibling = null, n = Il.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || el ? Zu(t, n) : (e = n, pl($l, t), pl(Il, e), at === null && (at = t)), el && ye(t, a.treeForkCount), l;
        }
        return _l(t), null;
      case 22:
      case 23:
        return _t(t), kc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (_l(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _l(t), e = t.updateQueue, e !== null && yi(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && kl(ga), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), he(ql), _l(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, _l(t), null;
    }
    throw Error(s(156, t.tag));
  }
  function _y(l, t) {
    switch (Hc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return he(ql), Ca(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Tn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (_t(t), t.alternate === null)
            throw Error(s(340));
          ra();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (_t(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          ra();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Fc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ca(), null;
      case 10:
        return he(t.type), null;
      case 22:
      case 23:
        return _t(t), kc(), l !== null && kl(ga), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return he(ql), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ed(l, t) {
    switch (Hc(t), t.tag) {
      case 3:
        he(ql), Ca();
        break;
      case 26:
      case 27:
      case 5:
        Tn(t);
        break;
      case 4:
        Ca();
        break;
      case 31:
        t.memoizedState !== null && _t(t);
        break;
      case 13:
        _t(t);
        break;
      case 19:
        Fc(t);
        break;
      case 10:
        he(t.type);
        break;
      case 22:
      case 23:
        _t(t), kc(), l !== null && kl(ga);
        break;
      case 24:
        he(ql);
    }
  }
  function Fu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      bl(t, t.return, c);
    }
  }
  function we(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var o = e, y = c;
              try {
                y();
              } catch (b) {
                bl(
                  u,
                  o,
                  b
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (b) {
      bl(t, t.return, b);
    }
  }
  function _d(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        mr(t, e);
      } catch (a) {
        bl(l, l.return, a);
      }
    }
  }
  function Od(l, t, e) {
    e.props = za(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      bl(l, t, a);
    }
  }
  function le(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = de(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Rm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Ct(l);
              S(
                l.child,
                !1,
                vg,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (c) {
      bl(l, t, c);
    }
  }
  function Pl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          bl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          bl(l, t, u);
        }
      else e.current = null;
  }
  function gi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Gm(
          l.stateNode,
          t[e]
        );
  }
  function Ad(l) {
    for (var t = l.return; t !== null && (Mf(t) && Gm(l.stateNode, t.stateNode), !Nf(t)); )
      t = t.return;
  }
  function $u(l) {
    for (var t = l.return; t !== null && (Mf(t) && yg(l.stateNode, t.stateNode), !Nf(t)); )
      t = t.return;
  }
  function Nf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Mf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Cf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      bl(l, l.return, u);
    }
  }
  function Df(l, t, e) {
    try {
      var a = l.stateNode;
      Fy(a, l.type, e, t), a[rt] = t;
    } catch (u) {
      bl(l, l.return, u);
    }
  }
  function Nd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Fe(l.type) || l.tag === 4;
  }
  function xf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || Nd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Fe(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Rf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = $t)), gi(l, a), sl = !0;
    else if (u !== 4 && (u === 27 && (gi(l, a), a = null, Fe(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Rf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Rf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function hi(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), gi(l, a), sl = !0;
    else if (u !== 4 && (u === 27 && (gi(l, a), a = null, Fe(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (hi(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        hi(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function Md(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      lt(t, a, e), t[Wl] = l, t[rt] = e;
    } catch (n) {
      bl(l, l.return, n);
    }
  }
  var bi = !1, Ot = null;
  function Cd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (bi = !0);
  }
  var te = null;
  function Dd() {
    var l = te;
    return te = null, l;
  }
  var mt = 0;
  function Pa(l, t, e, a, u) {
    return mt = 0, xd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function xd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = go(i);
          a.push(c), c.view && (n = !0);
        } else
          n || go(i).view && (n = !0);
        bi = !0, Dm(
          i,
          mt === 0 ? t : t + "_" + mt,
          e
        ), mt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || xd(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function ee(l, t) {
    for (; l !== null; )
      l.tag === 5 ? xm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || ee(
        l.child,
        t
      )), l = l.sibling;
  }
  function Si(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (Si(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(s(544));
          var e = t.name;
          t = me(t.default, t.share), t !== "none" && (Pa(
            l,
            e,
            t,
            null,
            !1
          ) || ee(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Uf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = de(a, e), n = me(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Pa(l, u, n, null, !1) ? (Si(l), e.paired || t || cu(l, a.onEnter)) : ee(l.child, !1) : Si(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Uf(l, t), l = l.sibling;
    else Si(l);
  }
  function Hf(l) {
    if (Ot !== null && Ot.size !== 0) {
      var t = Ot;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = me(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Pa(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, cu(l, e.onShare)) : ee(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Hf(l);
          }
          l = l.sibling;
        }
    }
  }
  function qf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = de(t, l.stateNode), a = Ot !== null ? Ot.get(e) : void 0, u = me(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Pa(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, Ot.delete(e), cu(l, t.onShare)) : cu(l, t.onExit) : ee(l.child, !1)), Ot !== null && Hf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        qf(l), l = l.sibling;
    else
      Ot !== null && Hf(l);
  }
  function Rd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = de(t, l.stateNode);
        t = me(t.default, t.update), l.flags &= -5, t !== "none" && Pa(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Rd(l);
      l = l.sibling;
    }
  }
  function Bf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, ee(l.child, !1));
          }
          Bf(l);
        }
        l = l.sibling;
      }
  }
  function Ti(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, ee(l.child, !1), Bf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ti(l), l = l.sibling;
    else Bf(l);
  }
  function Ud(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? ee(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Ud(l), l = l.sibling;
  }
  function Yf(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && mt < n.length) {
          var y = n[mt], b = go(o);
          (y.view || b.view) && (c = !0);
          var p;
          if (p = (l.flags & 4) === 0)
            if (b.clip) p = !0;
            else {
              p = y.rect;
              var m = b.rect;
              p = p.y !== m.y || p.x !== m.x || p.height !== m.height || p.width !== m.width;
            }
          p && (l.flags |= 4), b.abs ? b = !y.abs : (y = y.rect, b = b.rect, b = y.height !== b.height || y.width !== b.width), b && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Dm(
          o,
          mt === 0 ? e : e + "_" + mt,
          u
        ), c && (l.flags & 4) !== 0 || (te === null && (te = []), te.push(
          o,
          mt === 0 ? a : a + "_" + mt,
          t.memoizedProps
        )), mt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Yf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Hd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = de(e, a), n = me(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        mt = 0, u = Yf(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && cu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Hd(l);
      l = l.sibling;
    }
  }
  var Kl = !1, gl = !1, ae = !1, Gf = !1, qd = typeof WeakSet == "function" ? WeakSet : Set, Jl = null, ue = !1, Iu = !1, zi = !1, jf = !1;
  function Oy(l, t, e) {
    if (l = l.containerInfo, so = hu, l = js(l), _c(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, o = -1, y = -1, b = 0, p = 0, m = l, h = null;
            t: for (; ; ) {
              for (var M; m !== a || n !== 0 && m.nodeType !== 3 || (o = c + n), m !== i || u !== 0 && m.nodeType !== 3 || (y = c + u), m.nodeType === 3 && (c += m.nodeValue.length), (M = m.firstChild) !== null; )
                h = m, m = M;
              for (; ; ) {
                if (m === l) break t;
                if (h === a && ++b === n && (o = c), h === i && ++p === u && (y = c), (M = m.nextSibling) !== null) break;
                m = h, h = m.parentNode;
              }
              m = M;
            }
            a = o === -1 || y === -1 ? null : { start: o, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ro = { focusedElem: l, selectionRange: a }, hu = !1, e = (e & 335544064) === e, Jl = t, t = e ? 9270 : 1024; Jl !== null; ) {
      if (l = Jl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && qf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && Cd(l), pi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && qf(a), pi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Cd(l), pi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Jl = a) : (e && Rd(l), pi(e));
      }
    }
    Ot = null;
  }
  function pi(l) {
    for (; Jl !== null; ) {
      var t = Jl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var i = za(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              bl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              So(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  So(a);
                  break;
                default:
                  a.textContent = "";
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
        case 30:
          e && a !== null && (e = de(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = me(u.default, u.update), u !== "none" && Pa(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(s(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Jl = a;
        break;
      }
      Jl = t.return;
    }
  }
  function Bd(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ne(l, e), a & 4 && Fu(5, e);
        break;
      case 1:
        if (ne(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              bl(e, e.return, i);
            }
          else {
            var u = za(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              bl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && _d(e), a & 512 && le(e, e.return);
        break;
      case 3:
        if (ne(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            mr(l, t);
          } catch (i) {
            bl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Md(e);
      case 26:
      case 5:
        ne(l, e), t === null && a & 4 && Cf(e), a & 512 && le(e, e.return);
        break;
      case 12:
        ne(l, e);
        break;
      case 31:
        ne(l, e), a & 4 && Xd(l, e);
        break;
      case 13:
        ne(l, e), a & 4 && Qd(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Yy.bind(
          null,
          e
        ), bg(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Kl, !a) {
          var n = t !== null && t.memoizedState !== null || gl;
          t = Kl, u = gl, Kl = a, (gl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Lt(
            l,
            e,
            a
          )) : ne(l, e), Kl = t, gl = u;
        }
        break;
      case 30:
        ne(l, e), a & 512 && le(e, e.return);
        break;
      case 7:
        a & 512 && le(e, e.return);
      default:
        ne(l, e);
    }
  }
  function Xf(l, t) {
    for (l = l.child; l !== null; )
      Yd(l, t), l = l.sibling;
  }
  function Yd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (o) {
          bl(l, l.return, o);
        }
        Qf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, sl = !0;
        } catch (o) {
          bl(l, l.return, o);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? Cm(c, !0) : Cm(l.stateNode, !1);
        } catch (o) {
          bl(l, l.return, o);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Xf(l, t);
        break;
      default:
        Xf(l, t);
    }
  }
  function Qf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Yd(e, a);
              break l;
            case 22:
              e.memoizedState === null && Qf(e, a);
              break l;
            default:
              Qf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Gd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Gd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Nn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Nl = null, vt = !1;
  function wt(l, t, e) {
    for (e = e.child; e !== null; )
      jd(l, t, e), e = e.sibling;
  }
  function jd(l, t, e) {
    if (Tt && typeof Tt.onCommitFiberUnmount == "function")
      try {
        Tt.onCommitFiberUnmount(zu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        gl || Pl(e, t), wt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !gl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        gl || Pl(e, t), $u(e);
        var a = Nl, u = vt;
        Fe(e.type) && (Nl = e.stateNode, vt = !1), wt(
          l,
          t,
          e
        ), wm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Nl = a, vt = u;
        break;
      case 5:
        gl || Pl(e, t), $u(e);
      case 6:
        if (e.tag === 6 && $u(e), a = Nl, u = vt, Nl = null, wt(
          l,
          t,
          e
        ), Nl = a, vt = u, Nl !== null)
          if (vt)
            try {
              (Nl.nodeType === 9 ? Nl.body : Nl.nodeName === "HTML" ? Nl.ownerDocument.body : Nl).removeChild(e.stateNode), sl = !0;
            } catch (n) {
              bl(
                e,
                t,
                n
              );
            }
          else
            try {
              Nl.removeChild(e.stateNode), sl = !0;
            } catch (n) {
              bl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Nl !== null && (vt ? (l = Nl, Mm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), bu(l)) : Mm(Nl, e.stateNode));
        break;
      case 4:
        a = Nl, u = vt, Nl = e.stateNode.containerInfo, vt = !0, wt(
          l,
          t,
          e
        ), Nl = a, vt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        we(2, e, t), gl || we(4, e, t), wt(
          l,
          t,
          e
        );
        break;
      case 1:
        gl || (Pl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && Od(
          e,
          t,
          a
        )), wt(
          l,
          t,
          e
        );
        break;
      case 21:
        wt(
          l,
          t,
          e
        );
        break;
      case 22:
        gl = (a = gl) || e.memoizedState !== null, wt(
          l,
          t,
          e
        ), gl = a;
        break;
      case 30:
        Pl(e, t), wt(
          l,
          t,
          e
        );
        break;
      case 7:
        gl || Pl(e, t), wt(
          l,
          t,
          e
        );
        break;
      default:
        wt(
          l,
          t,
          e
        );
    }
  }
  function Xd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        bu(l);
      } catch (e) {
        bl(t, t.return, e);
      }
    }
  }
  function Qd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        bu(l);
      } catch (e) {
        bl(t, t.return, e);
      }
  }
  function Ay(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new qd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new qd()), t;
      default:
        throw Error(s(435, l.tag));
    }
  }
  function Ei(l, t) {
    var e = Ay(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = Gy.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function ft(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, o = c;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Fe(o.type)) {
                Nl = o.stateNode, vt = !1;
                break l;
              }
              break;
            case 5:
              Nl = o.stateNode, vt = !1;
              break l;
            case 3:
            case 4:
              Nl = o.stateNode.containerInfo, vt = !0;
              break l;
          }
          o = o.return;
        }
        if (Nl === null) throw Error(s(160));
        jd(i, c, n), Nl = null, vt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Vd(t, l, e), t = t.sibling;
  }
  var Zt = null;
  function Vd(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        ft(t, l, e), ot(l), u & 4 && (we(3, l, l.return), Fu(3, l), we(5, l, l.return));
        break;
      case 1:
        ft(t, l, e), ot(l), u & 512 && (gl || a === null || Pl(a, a.return)), u & 64 && Kl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Zt, ft(t, l, e), ot(l), u & 512 && (gl || a === null || Pl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Kl)
                  l.stateNode = Om(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[_u] || a[Wl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), lt(a, t, e), a[Wl] = l, Zl(a), t = a;
                        break l;
                      case "link":
                        if (n = Wm(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), lt(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Wm(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), lt(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, t));
                    }
                    a[Wl] = l, Zl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Kl || Ao(n, l.type, l.stateNode);
            else
              l.stateNode = km(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || gl || t.parentNode.removeChild(t)) : u.count--, e === null ? Kl || Ao(n, l.type, l.stateNode) : km(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Df(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ft(t, l, e), ot(l), u & 512 && (gl || a === null || Pl(a, a.return)), a !== null && u & 4 && Df(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = ae, ae = !1, ft(t, l, e), ae = n, ot(l), u & 512 && (gl || a === null || Pl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            qa(t, ""), sl = !0;
          } catch (b) {
            bl(l, l.return, b);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Df(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Gf = !0);
        break;
      case 6:
        if (ft(t, l, e), ot(l), u & 4) {
          if (l.stateNode === null)
            throw Error(s(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, sl = !0;
          } catch (b) {
            bl(l, l.return, b);
          }
        }
        break;
      case 3:
        if (sl = !1, Gi = null, n = Zt, Zt = fn(t.containerInfo), ft(t, l, e), Zt = n, ot(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bu(t.containerInfo);
          } catch (b) {
            bl(l, l.return, b);
          }
        Gf && (Gf = !1, wd(l)), sl = !1;
        break;
      case 4:
        u = ae, ae = Kl, a = os(), n = Zt, Zt = fn(
          l.stateNode.containerInfo
        ), ft(t, l, e), ot(l), Zt = n, sl && Iu && (zi = !0), sl = a, ae = u;
        break;
      case 12:
        ft(t, l, e), ot(l);
        break;
      case 31:
        ft(t, l, e), ot(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, Ei(l, t)));
        break;
      case 13:
        ft(t, l, e), ot(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ai = St()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, Ei(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Kl, o = gl, y = ae;
        Kl = c || n, ae = y || n, gl = o || i, ft(t, l, e), gl = o, ae = y, Kl = c, ot(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Kl || gl || (t = i || gl, e = Kl, a = gl, Kl = n || Kl, gl = t, Ze(l, 2), Kl = e, gl = a), !n && ae || Xf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, Ei(l, e))));
        break;
      case 19:
        ft(t, l, e), ot(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, Ei(l, t)));
        break;
      case 30:
        u & 512 && (gl || a === null || Pl(a, a.return)), u = os(), n = Iu, i = (e & 335544064) === e, c = l.memoizedProps, Iu = i && me(
          c.default,
          c.update
        ) !== "none", ft(t, l, e), ot(l), i && a !== null && sl && (l.flags |= 4), Iu = n, sl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (gl || a === null || Pl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ft(t, l, e), ot(l);
    }
  }
  function ot(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (Nd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (Mf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Nf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(s(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, o = xf(l);
            hi(
              l,
              o,
              c,
              i
            );
            break;
          case 5:
            var y = e.stateNode;
            e.flags & 32 && (qa(y, ""), e.flags &= -33);
            var b = xf(l);
            hi(
              l,
              b,
              y,
              i
            );
            break;
          case 3:
          case 4:
            var p = e.stateNode.containerInfo, m = xf(l);
            Rf(
              l,
              m,
              p,
              i
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (h) {
        bl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function wd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        wd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, hu = !0, t.reset(), hu = !1), l = l.sibling;
      }
  }
  function lu(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Zd(t, l), t = t.sibling;
    else Hd(t);
  }
  function Zd(l, t) {
    var e = l.alternate;
    if (e === null) Uf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (jf = ue = !1, Dd(), lu(t, l), !ue && !zi) {
            if (l = te, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                xm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), jf = !0;
          }
          te = null;
          break;
        case 5:
          lu(t, l);
          break;
        case 4:
          a = ue, ue = !1, lu(t, l), ue && (zi = !0), ue = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Uf(l, !1) : lu(t, l));
          break;
        case 30:
          a = ue, u = Dd(), ue = !1, lu(t, l), ue && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = de(n, i), i = de(e.memoizedProps, i);
          var c = me(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, mt = 0, t = Yf(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), mt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (cu(
            l,
            l.memoizedProps.onUpdate
          ), te = u) : u !== null && (u.push.apply(u, te), te = u), ue = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          lu(t, l);
      }
  }
  function ne(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Bd(l, t.alternate, t), t = t.sibling;
  }
  function Ze(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          we(4, e, e.return), Ze(
            e,
            a
          );
          break;
        case 1:
          Pl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && Od(
            e,
            e.return,
            u
          ), Ze(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && wm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Pl(e, e.return), e.tag !== 5 && e.tag !== 27 || $u(e), Ze(
            e,
            a
          );
          break;
        case 6:
          $u(e);
          break;
        case 26:
          Pl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || gl || u.parentNode.removeChild(u), Ze(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ze(
            e,
            a
          );
          break;
        case 30:
          Pl(e, e.return), Ze(
            e,
            a
          );
          break;
        case 7:
          Pl(e, e.return);
        default:
          Ze(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Lt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Lt(
            u,
            n,
            e
          ), Fu(4, n);
          break;
        case 1:
          if (Lt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (b) {
              bl(a, a.return, b);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var y = u.shared.hiddenCallbacks;
              if (y !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < y.length; u++)
                  dr(y[u], o);
            } catch (b) {
              bl(a, a.return, b);
            }
          }
          c && i & 64 && _d(n), le(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Md(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Ad(n), Lt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Cf(n), le(n, n.return);
          break;
        case 6:
          Ad(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Kl || Ao(
            fn(o.ownerDocument),
            n.type,
            o
          ), Lt(
            u,
            n,
            e
          ), c && a === null && i & 4 && Cf(n), le(n, n.return);
          break;
        case 12:
          Lt(
            u,
            n,
            e
          );
          break;
        case 31:
          Lt(
            u,
            n,
            e
          ), c && i & 4 && Xd(u, n);
          break;
        case 13:
          Lt(
            u,
            n,
            e
          ), c && i & 4 && Qd(u, n);
          break;
        case 22:
          n.memoizedState === null && Lt(
            u,
            n,
            e
          ), le(n, n.return);
          break;
        case 30:
          Lt(
            u,
            n,
            e
          ), le(n, n.return);
          break;
        case 7:
          le(n, n.return);
        default:
          Lt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Vf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Yu(e));
  }
  function wf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Yu(l));
  }
  function Yt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Ld(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Ud(t);
  }
  function Ld(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && Ti(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Yt(
          l,
          t,
          e,
          a
        ), n & 2048 && Fu(9, t);
        break;
      case 1:
        Yt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Yt(
          l,
          t,
          e,
          a
        ), u && jf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Yu(n)));
        break;
      case 12:
        if (n & 2048) {
          Yt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, o = i.onPostCommit;
            typeof o == "function" && o(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            bl(t, t.return, y);
          }
        } else
          Yt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Yt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Yt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && Ti(c), i._visibility & 2 ? Yt(
          l,
          t,
          e,
          a
        ) : Pu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && Ti(t), i._visibility & 2 ? Yt(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, tu(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Vf(c, t);
        break;
      case 24:
        Yt(
          l,
          t,
          e,
          a
        ), n & 2048 && wf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (ee(n.child, !0), ee(t.child, !0))), Yt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Yt(
          l,
          t,
          e,
          a
        );
    }
  }
  function tu(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, o = a, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          tu(
            n,
            i,
            c,
            o,
            u
          ), Fu(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? tu(
            n,
            i,
            c,
            o,
            u
          ) : Pu(
            n,
            i
          ) : (b._visibility |= 2, tu(
            n,
            i,
            c,
            o,
            u
          )), u && y & 2048 && Vf(
            i.alternate,
            i
          );
          break;
        case 24:
          tu(
            n,
            i,
            c,
            o,
            u
          ), u && y & 2048 && wf(i.alternate, i);
          break;
        default:
          tu(
            n,
            i,
            c,
            o,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Pu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Pu(e, a), u & 2048 && Vf(
              a.alternate,
              a
            );
            break;
          case 24:
            Pu(e, a), u & 2048 && wf(a.alternate, a);
            break;
          default:
            Pu(e, a);
        }
        t = t.sibling;
      }
  }
  var pa = 8192;
  function Ea(l, t, e) {
    if (l.subtreeFlags & pa)
      for (l = l.child; l !== null; )
        Kd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Kd(l, t, e) {
    switch (l.tag) {
      case 26:
        Ea(
          l,
          t,
          e
        ), l.flags & pa && (l.memoizedState !== null ? Rg(
          e,
          Zt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Pm(e, l)));
        break;
      case 5:
        Ea(
          l,
          t,
          e
        ), l.flags & pa && (l = l.stateNode, (t & 335544128) === t && Pm(e, l));
        break;
      case 3:
      case 4:
        var a = Zt;
        Zt = fn(l.stateNode.containerInfo), Ea(
          l,
          t,
          e
        ), Zt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = pa, pa = 16777216, Ea(
          l,
          t,
          e
        ), pa = a) : Ea(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & pa) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, Ot === null && (Ot = /* @__PURE__ */ new Map()), Ot.set(a, u);
        }
        Ea(
          l,
          t,
          e
        );
        break;
      default:
        Ea(
          l,
          t,
          e
        );
    }
  }
  function Jd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function ln(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Jl = a, Wd(
            a,
            l
          );
        }
      Jd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        kd(l), l = l.sibling;
  }
  function kd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ln(l), l.flags & 2048 && we(9, l, l.return);
        break;
      case 3:
        ln(l);
        break;
      case 12:
        ln(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, _i(l)) : ln(l);
        break;
      default:
        ln(l);
    }
  }
  function _i(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Jl = a, Wd(
            a,
            l
          );
        }
      Jd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          we(8, t, t.return), _i(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, _i(t));
          break;
        default:
          _i(t);
      }
      l = l.sibling;
    }
  }
  function Wd(l, t) {
    for (; Jl !== null; ) {
      var e = Jl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          we(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Yu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Jl = a;
      else
        l: for (e = l; Jl !== null; ) {
          a = Jl;
          var u = a.sibling, n = a.return;
          if (Gd(a), a === e) {
            Jl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Jl = u;
            break l;
          }
          Jl = n;
        }
    }
  }
  var Ny = {
    getCacheForType: function(l) {
      var t = Fl(ql), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Fl(ql).controller.signal;
    }
  }, My = typeof WeakMap == "function" ? WeakMap : Map, ml = 0, zl = null, al = null, il = 0, hl = 0, At = null, Le = !1, eu = !1, Zf = !1, pe = 0, xl = 0, Ke = 0, _a = 0, Oi = 0, Nt = 0, au = 0, tn = null, yt = null, Lf = !1, Ai = 0, Fd = 0, Ni = 1 / 0, Mi = null, Je = null, Cl = 0, Kt = null, Oa = null, ie = 0, Kf = 0, Jf = null, $d = null, uu = null, nu = null, iu = null, en = 0, Ci = null;
  function Mt() {
    return (ml & 2) !== 0 && il !== 0 ? il & -il : Y.T !== null ? ao() : ls();
  }
  function Id() {
    if (Nt === 0)
      if ((il & 536870912) === 0 || el) {
        var l = En;
        En <<= 1, (En & 3932160) === 0 && (En = 262144), Nt = l;
      } else Nt = 536870912;
    return l = $l.current, l !== null && (l.flags |= 32), Nt;
  }
  function cu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Rm(
        de(l.memoizedProps, e)
      )), nu === null && (nu = []), nu.push(t.bind(null, a));
    }
  }
  function gt(l, t, e) {
    (l === zl && (hl === 2 || hl === 9) || l.cancelPendingCommit !== null) && (fu(l, 0), ke(
      l,
      il,
      Nt,
      !1
    )), Eu(l, e), ((ml & 2) === 0 || l !== zl) && (l === zl && ((ml & 2) === 0 && (_a |= e), xl === 4 && ke(
      l,
      il,
      Nt,
      !1
    )), ce(l));
  }
  function Pd(l, t, e) {
    if ((ml & 6) !== 0) throw Error(s(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || pu(l, t), u = a ? xy(l, t) : Wf(l, t, !0), n = a;
    do {
      if (u === 0) {
        eu && !a && ke(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Cy(e)) {
          u = Wf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = tn;
              var o = c.current.memoizedState.isDehydrated;
              if (o && (fu(c, i).flags |= 256), i = Wf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Zf && !o) {
                  c.errorRecoveryDisabledLanes |= n, _a |= n, u = 4;
                  break l;
                }
                n = yt, yt = u, n !== null && (yt === null ? yt = n : yt.push.apply(
                  yt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          fu(l, 0), ke(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ke(
                a,
                t,
                Nt,
                !Le
              );
              break l;
            case 2:
              yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (u = Ai + 300 - St(), 10 < u)) {
            if (ke(
              a,
              t,
              Nt,
              !Le
            ), On(a, 0, !0) !== 0) break l;
            ie = t, a.timeoutHandle = yo(
              lm.bind(
                null,
                a,
                e,
                yt,
                Mi,
                Lf,
                t,
                Nt,
                _a,
                au,
                Le,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          lm(
            a,
            e,
            yt,
            Mi,
            Lf,
            t,
            Nt,
            _a,
            au,
            Le,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ce(l);
  }
  function lm(l, t, e, a, u, n, i, c, o, y, b, p, m, h) {
    l.timeoutHandle = -1;
    var M = t.subtreeFlags, G = (n & 335544064) === n;
    if (p = null, (G || M & 8192 || (M & 16785408) === 16785408) && (p = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $t
    }, Ot = null, Kd(
      t,
      n,
      p
    ), G && (M = p, G = l.containerInfo, G = (G.nodeType === 9 ? G : G.ownerDocument).__reactViewTransition, G != null && (M.count++, M.waitingForViewTransition = !0, M = rn.bind(M), G.finished.then(M, M))), M = (n & 62914560) === n ? Ai - St() : (n & 4194048) === n ? Fd - St() : 0, M = Ug(
      p,
      M
    ), M !== null)) {
      ie = n, l.cancelPendingCommit = M(
        fm.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          c,
          o,
          y,
          b,
          p,
          null,
          m,
          h
        )
      ), ke(l, n, i, !y);
      return;
    }
    fm(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      o,
      y,
      b,
      p
    );
  }
  function Cy(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Et(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ke(l, t, e, a) {
    t = Wo(l, t), t &= ~Oi, t &= ~_a, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - zt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && $o(l, e, t);
  }
  function Di() {
    return (ml & 6) === 0 ? (an(0), !1) : !0;
  }
  function kf() {
    if (al !== null) {
      if (hl === 0)
        var l = al.return;
      else
        l = al, ge = da = null, tf(l), ka = null, Xu = 0, l = al;
      for (; l !== null; )
        Ed(l.alternate, l), l = l.return;
      al = null;
    }
  }
  function fu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Py(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), ie = 0, kf(), zl = l, al = e = ve(l.current, null), il = t, hl = 0, At = null, Le = !1, eu = pu(l, t), Zf = !1, au = Nt = Oi = _a = Ke = xl = 0, yt = tn = null, Lf = !1, pe = Wo(l, t), Gn(), e;
  }
  function tm(l, t) {
    P = null, Y.H = oi, t === Ja || t === Wn ? (t = fr(), hl = 3) : t === Vc ? (t = fr(), hl = 4) : hl = t === hf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, At = t, al === null && (xl = 1, si(
      l,
      Ut(t, l.current)
    ));
  }
  function em() {
    var l = $l.current;
    return l === null ? !0 : (il & 4194048) === il ? at === null : (il & 62914560) === il || (il & 536870912) !== 0 ? l === at : !1;
  }
  function am() {
    var l = Y.H;
    return Y.H = oi, l === null ? oi : l;
  }
  function um() {
    var l = Y.A;
    return Y.A = Ny, l;
  }
  function xi() {
    xl = 4, Le || (il & 4194048) !== il && $l.current !== null || (eu = !0), (Ke & 134217727) === 0 && (_a & 134217727) === 0 || zl === null || ke(
      zl,
      il,
      Nt,
      !1
    );
  }
  function Wf(l, t, e) {
    var a = ml;
    ml |= 2;
    var u = am(), n = um();
    (zl !== l || il !== t) && (Mi = null, fu(l, t)), t = !1;
    var i = xl;
    l: do
      try {
        if (hl !== 0 && al !== null) {
          var c = al, o = At;
          switch (hl) {
            case 8:
              kf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              $l.current === null && (t = !0);
              var y = hl;
              if (hl = 0, At = null, ou(l, c, o, y), e && eu) {
                i = 0;
                break l;
              }
              break;
            default:
              y = hl, hl = 0, At = null, ou(l, c, o, y);
          }
        }
        Dy(), i = xl;
        break;
      } catch (b) {
        tm(l, b);
      }
    while (!0);
    return t && l.shellSuspendCounter++, ge = da = null, ml = a, Y.H = u, Y.A = n, al === null && (zl = null, il = 0, Gn()), i;
  }
  function Dy() {
    for (; al !== null; ) nm(al);
  }
  function xy(l, t) {
    var e = ml;
    ml |= 2;
    var a = am(), u = um();
    zl !== l || il !== t ? (Mi = null, Ni = St() + 500, fu(l, t)) : eu = pu(
      l,
      t
    );
    l: do
      try {
        if (hl !== 0 && al !== null) {
          t = al;
          var n = At;
          t: switch (hl) {
            case 1:
              hl = 0, At = null, ou(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (ir(n)) {
                hl = 0, At = null, im(t);
                break;
              }
              t = function() {
                hl !== 2 && hl !== 9 || zl !== l || (hl = 7), ce(l);
              }, n.then(t, t);
              break l;
            case 3:
              hl = 7;
              break l;
            case 4:
              hl = 5;
              break l;
            case 7:
              ir(n) ? (hl = 0, At = null, im(t)) : (hl = 0, At = null, ou(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (al.tag) {
                case 26:
                  i = al.memoizedState;
                case 5:
                case 27:
                  var c = al;
                  if (i ? $m(i) : c.stateNode.complete) {
                    hl = 0, At = null;
                    var o = c.sibling;
                    if (o !== null) al = o;
                    else {
                      var y = c.return;
                      y !== null ? (al = y, Ri(y)) : al = null;
                    }
                    break t;
                  }
              }
              hl = 0, At = null, ou(l, t, n, 5);
              break;
            case 6:
              hl = 0, At = null, ou(l, t, n, 6);
              break;
            case 8:
              kf(), xl = 6;
              break l;
            default:
              throw Error(s(462));
          }
        }
        Ry();
        break;
      } catch (b) {
        tm(l, b);
      }
    while (!0);
    return ge = da = null, Y.H = a, Y.A = u, ml = e, al !== null ? 0 : (zl = null, il = 0, Gn(), xl);
  }
  function Ry() {
    for (; al !== null && !W0(); )
      nm(al);
  }
  function nm(l) {
    var t = zd(l.alternate, l, pe);
    l.memoizedProps = l.pendingProps, t === null ? Ri(l) : al = t;
  }
  function im(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = vd(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          il
        );
        break;
      case 11:
        t = vd(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          il
        );
        break;
      case 5:
        tf(t);
        var a = t;
        a === Ll && (el ? (Zn(a), a.tag === 5 && a.stateNode != null && (El = a.stateNode)) : (Zn(a), el = !0));
      default:
        Ed(e, t), t = al = Ws(t, pe), t = zd(e, t, pe);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ri(l) : al = t;
  }
  function ou(l, t, e, a) {
    ge = da = null, tf(t), ka = null, Xu = 0;
    var u = t.return;
    try {
      if (Sy(
        l,
        u,
        t,
        e,
        il
      )) {
        xl = 1, si(
          l,
          Ut(e, l.current)
        ), al = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw al = u, n;
      xl = 1, si(
        l,
        Ut(e, l.current)
      ), al = null;
      return;
    }
    t.flags & 32768 ? (el || a === 1 ? l = !0 : eu || (il & 536870912) !== 0 ? l = !1 : (Le = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = $l.current, a !== null && a.tag === 13 && (a.flags |= 16384))), cm(t, l)) : Ri(t);
  }
  function Ri(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        cm(
          t,
          Le
        );
        return;
      }
      l = t.return;
      var e = Ey(
        t.alternate,
        t,
        pe
      );
      if (e !== null) {
        al = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        al = t;
        return;
      }
      al = t = l;
    } while (t !== null);
    xl === 0 && (xl = 5);
  }
  function cm(l, t) {
    do {
      var e = _y(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, al = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        al = l;
        return;
      }
      al = l = e;
    } while (l !== null);
    xl = 6, al = null;
  }
  function fm(l, t, e, a, u, n, i, c, o, y, b, p) {
    l.cancelPendingCommit = null;
    do
      Ui();
    while (Cl !== 0);
    if ((ml & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === l.current) throw Error(s(177));
      l === zl && (al = zl = null, il = 0), Oa = t, Kt = l, ie = e, Jf = u, $d = a, Uy(
        l,
        t,
        e,
        i,
        c,
        o,
        p
      );
    }
  }
  function Uy(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Kf = c, c |= Cc, nv(
      l,
      e,
      c,
      a,
      u,
      n
    ), nu = null, (e & 335544064) === e ? (iu = cy(l), a = 10262) : (iu = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, jy(zn, function() {
      return Pf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), bi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = Y.T, Y.T = null, u = k.p, k.p = 2, n = ml, ml |= 4;
      try {
        Oy(l, t, e);
      } finally {
        ml = n, k.p = u, Y.T = a;
      }
    }
    Cl = 1, bi ? uu = ng(
      i,
      l.containerInfo,
      iu,
      Ff,
      $f,
      qy,
      If,
      Pf,
      Hy
    ) : (Ff(), $f(), If());
  }
  function Hy(l) {
    if (Cl !== 0) {
      var t = Kt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function qy() {
    Cl === 3 && (Cl = 0, Zd(Oa, Kt), Cl = 4);
  }
  function Ff() {
    if (Cl === 1) {
      Cl = 0;
      var l = Kt, t = Oa, e = ie, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = Y.T, Y.T = null;
        var u = k.p;
        k.p = 2;
        var n = ml;
        ml |= 4;
        try {
          Iu = zi = !1, Vd(t, l, e), e = ro;
          var i = js(l.containerInfo), c = e.focusedElem, o = e.selectionRange;
          if (i !== c && c && c.ownerDocument && Gs(
            c.ownerDocument.documentElement,
            c
          )) {
            if (o !== null && _c(c)) {
              var y = o.start, b = o.end;
              if (b === void 0 && (b = y), "selectionStart" in c)
                c.selectionStart = y, c.selectionEnd = Math.min(
                  b,
                  c.value.length
                );
              else {
                var p = c.ownerDocument || document, m = p && p.defaultView || window;
                if (m.getSelection) {
                  var h = m.getSelection(), M = c.textContent.length, G = Math.min(o.start, M), ll = o.end === void 0 ? G : Math.min(o.end, M);
                  !h.extend && G > ll && (i = ll, ll = G, G = i);
                  var v = Ys(
                    c,
                    G
                  ), r = Ys(
                    c,
                    ll
                  );
                  if (v && r && (h.rangeCount !== 1 || h.anchorNode !== v.node || h.anchorOffset !== v.offset || h.focusNode !== r.node || h.focusOffset !== r.offset)) {
                    var g = p.createRange();
                    g.setStart(v.node, v.offset), h.removeAllRanges(), G > ll ? (h.addRange(g), h.extend(r.node, r.offset)) : (g.setEnd(r.node, r.offset), h.addRange(g));
                  }
                }
              }
            }
            for (p = [], h = c; h = h.parentNode; )
              h.nodeType === 1 && p.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < p.length; c++) {
              var z = p[c];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          hu = !!so, ro = so = null;
        } finally {
          ml = n, k.p = u, Y.T = a;
        }
      }
      l.current = t, Cl = 2;
    }
  }
  function $f() {
    if (Cl === 2) {
      Cl = 0;
      var l = Kt, t = Oa, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = Y.T, Y.T = null;
        var a = k.p;
        k.p = 2;
        var u = ml;
        ml |= 4;
        try {
          Bd(l, t.alternate, t);
        } finally {
          ml = u, k.p = a, Y.T = e;
        }
      }
      Cl = 3;
    }
  }
  function If() {
    if (Cl === 4 || Cl === 3) {
      Cl = 0;
      var l = uu;
      uu = null, F0();
      var t = Kt, e = Oa, a = ie, u = $d, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Cl = 5 : (Cl = 0, Oa = Kt = null, om(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Je = null), ic(a), e = e.stateNode, Tt && typeof Tt.onCommitFiberRoot == "function")
        try {
          Tt.onCommitFiberRoot(
            zu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = Y.T, n = k.p, k.p = 2, Y.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var o = u[c];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          Y.T = e, k.p = n;
        }
      }
      if (u = nu, i = iu, iu = null, u !== null && (nu = null, i === null && (i = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (ie & 3) !== 0 && Ui(), ce(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ci ? en++ : (en = 0, Ci = t) : (en = 0, Ci = null), an(0);
    }
  }
  function om(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Yu(t)));
  }
  function Ui() {
    return uu !== null && (uu.skipTransition(), uu = null), Ff(), $f(), If(), Pf();
  }
  function Pf() {
    if (Cl !== 5) return !1;
    var l = Kt, t = Kf;
    Kf = 0;
    var e = ic(ie), a = Y.T, u = k.p;
    try {
      k.p = 32 > e ? 32 : e, Y.T = null, e = Jf, Jf = null;
      var n = Kt, i = ie;
      if (Cl = 0, Oa = Kt = null, ie = 0, (ml & 6) !== 0) throw Error(s(331));
      var c = ml;
      if (ml |= 4, kd(n.current), Ld(
        n,
        n.current,
        i,
        e
      ), ml = c, an(0, !1), Tt && typeof Tt.onPostCommitFiberRoot == "function")
        try {
          Tt.onPostCommitFiberRoot(zu, n);
        } catch {
        }
      return !0;
    } finally {
      k.p = u, Y.T = a, om(l, t);
    }
  }
  function sm(l, t, e) {
    t = Ut(e, t), t = gf(l.stateNode, t, 2), l = je(l, t, 2), l !== null && (Eu(l, 2), ce(l));
  }
  function bl(l, t, e) {
    if (l.tag === 3)
      sm(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          sm(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Je === null || !Je.has(a))) {
            l = Ut(e, l), e = id(2), a = je(t, e, 2), a !== null && (cd(
              e,
              a,
              t,
              l
            ), Eu(a, 2), ce(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function lo(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new My();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Zf = !0, u.add(e), l = By.bind(null, l, t, e), t.then(l, l));
  }
  function By(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, zl === l && (il & e) === e && ((xl === 4 || xl === 3 && (il & 62914560) === il && 300 > St() - Ai) && (ml & 2) === 0 ? fu(l, 0) : Oi |= e, au === il && (au = 0)), ce(l);
  }
  function rm(l, t) {
    t === 0 && (t = Fo()), l = oa(l, t), l !== null && (Eu(l, t), ce(l));
  }
  function Yy(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), rm(l, e);
  }
  function Gy(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    a !== null && a.delete(t), rm(l, e);
  }
  function jy(l, t) {
    return ec(l, t);
  }
  var su = null, ru = null, to = !1, Hi = !1, eo = !1, We = 0;
  function ce(l) {
    l !== ru && l.next === null && (ru === null ? su = ru = l : ru = ru.next = l), Hi = !0, to || (to = !0, Qy());
  }
  function an(l, t) {
    if (!eo && Hi) {
      eo = !0;
      do
        for (var e = !1, a = su; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - zt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, ym(a, n));
          } else
            n = il, n = On(
              a,
              a === zl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || pu(a, n) || (e = !0, ym(a, n));
          a = a.next;
        }
      while (e);
      eo = !1;
    }
  }
  function Xy() {
    dm();
  }
  function dm() {
    Hi = to = !1;
    var l = 0;
    We !== 0 && Iy() && (l = We);
    for (var t = St(), e = null, a = su; a !== null; ) {
      var u = a.next, n = mm(a, t);
      n === 0 ? (a.next = null, e === null ? su = u : e.next = u, u === null && (ru = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Hi = !0)), a = u;
    }
    Cl !== 0 && Cl !== 5 || an(l), We !== 0 && (We = 0);
  }
  function mm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - zt(n), c = 1 << i, o = u[i];
      o === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = uv(c, t)) : o <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = zl, e = il, e = On(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (hl === 2 || hl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && ac(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || pu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && ac(a), ic(e)) {
        case 2:
        case 8:
          e = Jo;
          break;
        case 32:
          e = zn;
          break;
        case 268435456:
          e = ko;
          break;
        default:
          e = zn;
      }
      return a = vm.bind(null, l), e = ec(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && ac(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function vm(l, t) {
    if (Cl !== 0 && Cl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ui() && l.callbackNode !== e)
      return null;
    var a = il;
    return a = On(
      l,
      l === zl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Pd(l, a, t), mm(l, St()), l.callbackNode != null && l.callbackNode === e ? vm.bind(null, l) : null);
  }
  function ym(l, t) {
    if (Ui()) return null;
    Pd(l, t, !0);
  }
  function Qy() {
    lg(function() {
      (ml & 6) !== 0 ? ec(
        Ko,
        Xy
      ) : dm();
    });
  }
  function ao() {
    if (We === 0) {
      var l = ya;
      l === 0 && (l = pn, pn <<= 1, (pn & 261888) === 0 && (pn = 256)), We = l;
    }
    return We;
  }
  function gm(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Dn(l);
  }
  function Vy(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = gm(
        (u[rt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[rt] || null) ? gm(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new Hn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (We !== 0) {
                  var o = new FormData(u, i);
                  rf(
                    e,
                    {
                      pending: !0,
                      data: o,
                      method: u.method,
                      action: n
                    },
                    null,
                    o
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), o = new FormData(u, i), rf(
                  e,
                  {
                    pending: !0,
                    data: o,
                    method: u.method,
                    action: n
                  },
                  n,
                  o
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var uo = 0; uo < Mc.length; uo++) {
    var no = Mc[uo], wy = no.toLowerCase(), Zy = no[0].toUpperCase() + no.slice(1);
    Vt(
      wy,
      "on" + Zy
    );
  }
  Vt(Vs, "onAnimationEnd"), Vt(ws, "onAnimationIteration"), Vt(Zs, "onAnimationStart"), Vt("dblclick", "onDoubleClick"), Vt("focusin", "onFocus"), Vt("focusout", "onBlur"), Vt(Pv, "onTransitionRun"), Vt(ly, "onTransitionStart"), Vt(ty, "onTransitionCancel"), Vt(Ls, "onTransitionEnd"), Ua("onMouseEnter", ["mouseout", "mouseover"]), Ua("onMouseLeave", ["mouseout", "mouseover"]), Ua("onPointerEnter", ["pointerout", "pointerover"]), Ua("onPointerLeave", ["pointerout", "pointerover"]), ia(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ia(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ia("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ia(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var un = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ly = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(un)
  );
  function hm(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], o = c.instance, y = c.currentTarget;
            if (c = c.listener, o !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = y;
            try {
              n(u);
            } catch (b) {
              Yn(b);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], o = c.instance, y = c.currentTarget, c = c.listener, o !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = y;
            try {
              n(u);
            } catch (b) {
              Yn(b);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function ul(l, t) {
    var e = t[es];
    e === void 0 && (e = t[es] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (bm(t, l, 2, !1), e.add(a));
  }
  function io(l, t, e) {
    var a = 0;
    t && (a |= 4), bm(
      e,
      l,
      a,
      t
    );
  }
  var qi = "_reactListening" + Math.random().toString(36).slice(2);
  function co(l) {
    if (!l[qi]) {
      l[qi] = !0, ns.forEach(function(e) {
        e !== "selectionchange" && (Ly.has(e) || io(e, !1, l), io(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[qi] || (t[qi] = !0, io("selectionchange", !1, t));
    }
  }
  function bm(l, t, e, a) {
    switch (c0(t)) {
      case 2:
        var u = Yg;
        break;
      case 8:
        u = Gg;
        break;
      default:
        u = Mo;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !vc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function fo(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = na(c), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    bs(function() {
      var y = n, b = dc(e), p = [];
      l: {
        var m = Ks.get(l);
        if (m !== void 0) {
          var h = Hn, M = l;
          switch (l) {
            case "keypress":
              if (Rn(e) === 0) break l;
            case "keydown":
            case "keyup":
              h = Cv;
              break;
            case "focusin":
              M = "focus", h = bc;
              break;
            case "focusout":
              M = "blur", h = bc;
              break;
            case "beforeblur":
            case "afterblur":
              h = bc;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = zs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = hv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = Hv;
              break;
            case Vs:
            case ws:
            case Zs:
              h = Tv;
              break;
            case Ls:
              h = Bv;
              break;
            case "scroll":
            case "scrollend":
              h = yv;
              break;
            case "wheel":
              h = Gv;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = pv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = Es;
              break;
            case "submit":
              h = Rv;
              break;
            case "toggle":
            case "beforetoggle":
              h = Xv;
          }
          var G = (t & 4) !== 0, ll = !G && (l === "scroll" || l === "scrollend"), v = G ? m !== null ? m + "Capture" : null : m;
          G = [];
          for (var r = y, g; r !== null; ) {
            var z = r;
            if (g = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || g === null || v === null || (z = Au(r, v), z != null && G.push(
              nn(r, z, g)
            )), ll) break;
            r = r.return;
          }
          0 < G.length && (m = new h(
            m,
            M,
            null,
            e,
            b
          ), p.push({ event: m, listeners: G }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", h && e !== rc && (M = e.relatedTarget || e.fromElement) && (na(M) || M[Da]))
            break l;
          (m || h) && (M = b.window === b ? b : (h = b.ownerDocument) ? h.defaultView || h.parentWindow : window, m ? (h = e.relatedTarget || e.toElement, m = y, h = h ? na(h) : null, h !== null && (ll = U(h), G = h.tag, h !== ll || G !== 5 && G !== 27 && G !== 6) && (h = null)) : (m = null, h = y), m !== h && (G = zs, z = "onMouseLeave", v = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (G = Es, z = "onPointerLeave", v = "onPointerEnter", r = "pointer"), ll = m == null ? M : Ou(m), g = h == null ? M : Ou(h), M = new G(
            z,
            r + "leave",
            m,
            e,
            b
          ), M.target = ll, M.relatedTarget = g, z = null, na(b) === y && (G = new G(
            v,
            r + "enter",
            h,
            e,
            b
          ), G.target = g, G.relatedTarget = ll, z = G), ll = z, G = m && h ? Hl(
            m,
            h,
            Ky
          ) : null, m !== null && Sm(
            p,
            M,
            m,
            G,
            !1
          ), h !== null && ll !== null && Sm(
            p,
            ll,
            h,
            G,
            !0
          )));
        }
        l: {
          if (m = y ? Ou(y) : window, h = m.nodeName && m.nodeName.toLowerCase(), h === "select" || h === "input" && m.type === "file")
            var q = xs;
          else if (Cs(m))
            if (Rs)
              q = Fv;
            else {
              q = kv;
              var cl = Jv;
            }
          else
            h = m.nodeName, !h || h.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && sc(y.elementType) && (q = xs) : q = Wv;
          if (q && (q = q(l, y))) {
            Ds(
              p,
              q,
              e,
              b
            );
            break l;
          }
          cl && cl(l, m, y);
        }
        switch (cl = y ? Ou(y) : window, l) {
          case "focusin":
            (Cs(cl) || cl.contentEditable === "true") && (ja = cl, Oc = y, Hu = null);
            break;
          case "focusout":
            Hu = Oc = ja = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, Xs(p, e, b);
            break;
          case "selectionchange":
            if (Iv) break;
          case "keydown":
          case "keyup":
            Xs(p, e, b);
        }
        var V;
        if (Tc)
          l: {
            switch (l) {
              case "compositionstart":
                var W = "onCompositionStart";
                break l;
              case "compositionend":
                W = "onCompositionEnd";
                break l;
              case "compositionupdate":
                W = "onCompositionUpdate";
                break l;
            }
            W = void 0;
          }
        else
          Ga ? Ns(l, e) && (W = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (W = "onCompositionStart");
        W && (_s && e.locale !== "ko" && (Ga || W !== "onCompositionStart" ? W === "onCompositionEnd" && Ga && (V = Ss()) : (De = b, yc = "value" in De ? De.value : De.textContent, Ga = !0)), cl = Bi(y, W), 0 < cl.length && (W = new ps(
          W,
          l,
          null,
          e,
          b
        ), p.push({ event: W, listeners: cl }), V ? W.data = V : (V = Ms(e), V !== null && (W.data = V)))), (V = Vv ? wv(l, e) : Zv(l, e)) && (W = Bi(y, "onBeforeInput"), 0 < W.length && (cl = new ps(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          b
        ), p.push({
          event: cl,
          listeners: W
        }), cl.data = V)), Vy(
          p,
          l,
          y,
          e,
          b
        );
      }
      hm(p, t);
    });
  }
  function nn(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Bi(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Au(l, e), u != null && a.unshift(
        nn(l, u, n)
      ), u = Au(l, t), u != null && a.push(
        nn(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function Ky(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function Sm(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, o = c.alternate, y = c.stateNode;
      if (c = c.tag, o !== null && o === a) break;
      c !== 5 && c !== 26 && c !== 27 || y === null || (o = y, u ? (y = Au(e, n), y != null && i.unshift(
        nn(e, y, o)
      )) : u || (y = Au(e, n), y != null && i.push(
        nn(e, y, o)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var Jy = /\r\n?/g, ky = /\u0000|\uFFFD/g;
  function Tm(l) {
    return (typeof l == "string" ? l : "" + l).replace(Jy, `
`).replace(ky, "");
  }
  function zm(l, t) {
    return t = Tm(t), Tm(l) === t;
  }
  function Sl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || qa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && qa(l, "" + a);
        else return;
        break;
      case "className":
        Cn(l, "class", a);
        break;
      case "tabIndex":
        Cn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Cn(l, e, a);
        break;
      case "style":
        gs(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Cn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Dn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && Sl(l, t, "name", u.name, u, null), Sl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Sl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Sl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Sl(l, t, "encType", u.encType, u, null), Sl(l, t, "method", u.method, u, null), Sl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Dn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = $t);
        return;
      case "onScroll":
        a != null && ul("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ul("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(s(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Dn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        ul("beforetoggle", l), ul("toggle", l), Mn(l, "popover", a);
        break;
      case "xlinkActuate":
        se(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        se(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        se(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        se(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        se(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        se(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        se(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        se(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        se(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Mn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = mv.get(e) || e, Mn(l, e, a);
        else return;
    }
    sl = !0;
  }
  function oo(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        gs(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(s(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") qa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          qa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ul("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ul("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = $t);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!is.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[rt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            sl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : Mn(l, e, a);
          }
        return;
    }
    sl = !0;
  }
  function lt(l, t, e) {
    switch (t) {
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
        ul("error", l), ul("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  Sl(l, t, n, i, e, null);
              }
          }
        u && Sl(l, t, "srcSet", e.srcSet, e, null), a && Sl(l, t, "src", e.src, e, null);
        return;
      case "input":
        ul("invalid", l);
        var c = n = i = u = null, o = null, y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var b = e[a];
            if (b != null)
              switch (a) {
                case "name":
                  u = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  o = b;
                  break;
                case "defaultChecked":
                  y = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(s(137, t));
                  break;
                default:
                  Sl(l, t, a, b, e, null);
              }
          }
        ds(
          l,
          n,
          c,
          o,
          y,
          i,
          u,
          !1
        );
        return;
      case "select":
        ul("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                Sl(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? Ha(l, !!a, t, !1) : e != null && Ha(l, !!a, e, !0);
        return;
      case "textarea":
        ul("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(s(91));
                break;
              default:
                Sl(l, t, i, c, e, null);
            }
        vs(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : Sl(l, t, o, a, e, null));
        return;
      case "dialog":
        ul("beforetoggle", l), ul("toggle", l), ul("cancel", l), ul("close", l);
        break;
      case "iframe":
      case "object":
        ul("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < un.length; a++)
          ul(un[a], l);
        break;
      case "image":
        ul("error", l), ul("load", l);
        break;
      case "details":
        ul("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        ul("error", l), ul("load", l);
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
        for (y in e)
          if (e.hasOwnProperty(y) && (a = e[y], a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                Sl(l, t, y, a, e, null);
            }
        return;
      default:
        if (sc(t)) {
          for (b in e)
            e.hasOwnProperty(b) && (a = e[b], a !== void 0 && oo(
              l,
              t,
              b,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && Sl(l, t, c, a, e, null));
  }
  var Wy = {};
  function Fy(l, t, e, a) {
    switch (t) {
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
        var u = null, n = null, i = null, c = null, o = null, y = null, b = null;
        for (h in e) {
          var p = e[h];
          if (e.hasOwnProperty(h) && p != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = p;
              default:
                a.hasOwnProperty(h) || Sl(l, t, h, null, a, p);
            }
        }
        for (var m in a) {
          var h = a[m];
          if (p = e[m], a.hasOwnProperty(m) && (h != null || p != null))
            switch (m) {
              case "type":
                h !== p && (sl = !0), n = h;
                break;
              case "name":
                h !== p && (sl = !0), u = h;
                break;
              case "checked":
                h !== p && (sl = !0), y = h;
                break;
              case "defaultChecked":
                h !== p && (sl = !0), b = h;
                break;
              case "value":
                h !== p && (sl = !0), i = h;
                break;
              case "defaultValue":
                h !== p && (sl = !0), c = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(s(137, t));
                break;
              default:
                h !== p && Sl(
                  l,
                  t,
                  m,
                  h,
                  a,
                  p
                );
            }
        }
        fc(
          l,
          i,
          c,
          o,
          y,
          b,
          n,
          u
        );
        return;
      case "select":
        h = i = c = m = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = o;
              default:
                a.hasOwnProperty(n) || Sl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  o
                );
            }
        for (u in a)
          if (n = a[u], o = e[u], a.hasOwnProperty(u) && (n != null || o != null))
            switch (u) {
              case "value":
                n !== o && (sl = !0), m = n;
                break;
              case "defaultValue":
                n !== o && (sl = !0), c = n;
                break;
              case "multiple":
                n !== o && (sl = !0), i = n;
              default:
                n !== o && Sl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = c, e = i, a = h, m != null ? Ha(l, !!e, m, !1) : !!a != !!e && (t != null ? Ha(l, !!e, t, !0) : Ha(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        h = m = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Sl(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (sl = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (sl = !0), h = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(s(91));
                break;
              default:
                u !== n && Sl(l, t, i, u, a, n);
            }
        ms(l, m, h);
        return;
      case "option":
        for (var M in e)
          m = e[M], e.hasOwnProperty(M) && m != null && !a.hasOwnProperty(M) && (M === "selected" ? l.selected = !1 : Sl(
            l,
            t,
            M,
            null,
            a,
            m
          ));
        for (o in a)
          m = a[o], h = e[o], a.hasOwnProperty(o) && m !== h && (m != null || h != null) && (o === "selected" ? (m !== h && (sl = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : Sl(
            l,
            t,
            o,
            m,
            a,
            h
          ));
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
        for (var G in e)
          m = e[G], e.hasOwnProperty(G) && m != null && !a.hasOwnProperty(G) && Sl(l, t, G, null, a, m);
        for (y in a)
          if (m = a[y], h = e[y], a.hasOwnProperty(y) && m !== h && (m != null || h != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(s(137, t));
                break;
              default:
                Sl(
                  l,
                  t,
                  y,
                  m,
                  a,
                  h
                );
            }
        return;
      default:
        if (sc(t)) {
          for (var ll in e)
            m = e[ll], e.hasOwnProperty(ll) && m !== void 0 && !a.hasOwnProperty(ll) && oo(
              l,
              t,
              ll,
              void 0,
              a,
              m
            );
          for (b in a)
            m = a[b], h = e[b], !a.hasOwnProperty(b) || m === h || m === void 0 && h === void 0 || oo(
              l,
              t,
              b,
              m,
              a,
              h
            );
          return;
        }
    }
    for (var v in e)
      m = e[v], e.hasOwnProperty(v) && m != null && !a.hasOwnProperty(v) && Sl(l, t, v, null, a, m);
    for (p in a)
      m = a[p], h = e[p], !a.hasOwnProperty(p) || m === h || m == null && h == null || Sl(l, t, p, m, a, h);
  }
  function pm(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function $y() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && pm(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], y = o.startTime;
            if (y > c) break;
            var b = o.transferSize, p = o.initiatorType;
            b && pm(p) && (o = o.responseEnd, i += b * (o < c ? 1 : (c - y) / (o - y)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var so = null, ro = null;
  function cn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function Em(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _m(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function Om(l, t, e, a) {
    return e = cn(
      e
    ).createElement(l), e[Wl] = a, e[rt] = t, lt(e, l, t), Zl(e), e;
  }
  function mo(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var vo = null;
  function Iy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === vo ? !1 : (vo = l, !0) : (vo = null, !1);
  }
  var yo = typeof setTimeout == "function" ? setTimeout : void 0, Py = typeof clearTimeout == "function" ? clearTimeout : void 0, Am = typeof Promise == "function" ? Promise : void 0, Nm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : yo, lg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Am < "u" ? function(l) {
    return Am.resolve(null).then(l).catch(tg);
  } : yo;
  function tg(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Fe(l) {
    return l === "head";
  }
  function Mm(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), bu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          Eo(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, Eo(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[_u] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && Eo(l.ownerDocument.body);
      e = u;
    } while (e);
    bu(t);
  }
  function Cm(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function Dm(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function xm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function eg(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function go(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return eg(t, e, l);
  }
  function ag(l) {
    return l.documentElement.clientHeight;
  }
  function ug(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function ng(l, t, e, a, u, n, i, c, o) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var b = y.startViewTransition({
        update: function() {
          var m = y.defaultView, h = m.navigation && m.navigation.transition, M = y.fonts.status;
          a();
          var G = [];
          if (M === "loaded" && (ag(y), y.fonts.status === "loading" && G.push(y.fonts.ready)), M = G.length, l !== null)
            for (var ll = l.suspenseyImages, v = 0, r = 0; r < ll.length; r++) {
              var g = ll[r];
              if (!g.complete) {
                var z = g.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < m.innerHeight && z.left < m.innerWidth) {
                  if (v += Im(g), v > ji) {
                    G.length = M;
                    break;
                  }
                  g = new Promise(
                    ug.bind(g)
                  ), G.push(g);
                }
              }
            }
          if (0 < G.length)
            return m = Promise.race([
              Promise.all(G),
              new Promise(function(q) {
                return setTimeout(q, 500);
              })
            ]).then(u, u), (h ? Promise.allSettled([h.finished, m]) : m).then(n, n);
          if (u(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      y.__reactViewTransition = b;
      var p = [];
      return b.ready.then(
        function() {
          for (var m = y.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < m.length; h++) {
            var M = m[h], G = M.effect, ll = G.pseudoElement;
            if (ll != null && ll.startsWith("::view-transition")) {
              p.push(M), M = G.getKeyframes();
              for (var v = ll = void 0, r = !0, g = 0; g < M.length; g++) {
                var z = M[g], q = z.width;
                if (ll === void 0) ll = q;
                else if (ll !== q) {
                  r = !1;
                  break;
                }
                if (q = z.height, v === void 0) v = q;
                else if (v !== q) {
                  r = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              r && ll !== void 0 && v !== void 0 && (G.setKeyframes(M), r = getComputedStyle(
                G.target,
                G.pseudoElement
              ), r.width !== ll || r.height !== v) && (r = M[0], r.width = ll, r.height = v, r = M[M.length - 1], r.width = ll, r.height = v, G.setKeyframes(M));
            }
          }
          i();
        },
        function(m) {
          y.__reactViewTransition === b && (y.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && o(m);
          } finally {
            a(), u(), i();
          }
        }
      ), b.finished.finally(function() {
        for (var m = 0; m < p.length; m++)
          p[m].cancel();
        y.__reactViewTransition === b && (y.__reactViewTransition = null), c();
      }), b;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function Aa(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Aa.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : F({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Aa.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Aa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Rm(l) {
    return {
      name: l,
      group: new Aa("group", l),
      imagePair: new Aa("image-pair", l),
      old: new Aa("old", l),
      new: new Aa("new", l)
    };
  }
  function Ct(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ct.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Hm(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(o) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, o) : t.handleEvent(o);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = du(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          ig,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function ig(l, t, e, a) {
    return I(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  Ct.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Hm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = du(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        cg,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function cg(l, t, e, a) {
    return I(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function du(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Um(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Hm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Um(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Um(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Ct.prototype.dispatchEvent = function(l) {
    var t = Q(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = I(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            du(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            du(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Ct.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      qm,
      l,
      void 0,
      void 0
    );
  };
  function qm(l, t) {
    return l.tag === 6 ? !1 : (l = I(l), Sg(l, t));
  }
  Ct.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      ho,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !qm(t[e], l); e--) ;
  };
  function ho(l, t) {
    return t.push(l), !1;
  }
  Ct.prototype.blur = function() {
    var l = Q(
      this._fragmentFiber
    );
    l !== null && (l = I(l), l = cn(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      fg,
      l,
      void 0,
      void 0
    ));
  };
  function fg(l, t) {
    return l.tag === 6 ? !1 : (l = I(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ct.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      og,
      l,
      void 0,
      void 0
    );
  };
  function og(l, t) {
    return l.tag === 6 || (l = I(l), t.observe(l)), !1;
  }
  Ct.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        sg,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Jt.length; e++) {
        var a = Jt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Jt[t++] = a;
      }
      Jt.length = t;
    }
  };
  function sg(l, t) {
    return l.tag === 6 || (l = I(l), t.unobserve(l)), !1;
  }
  var Jt = [], bo = !1;
  function rg(l, t, e) {
    Jt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), bo || (bo = !0, Tg(function() {
      bo = !1;
      var a = Jt;
      Jt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Ct.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      dg,
      l,
      void 0,
      void 0
    ), l;
  };
  function dg(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = I(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ct.prototype.getRootNode = function(l) {
    var t = Q(
      this._fragmentFiber
    );
    return t === null ? this : I(t).getRootNode(l);
  }, Ct.prototype.compareDocumentPosition = function(l) {
    var t = Q(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      ho,
      e,
      void 0,
      void 0
    );
    var a = I(t);
    if (e.length === 0) {
      if (e = a, vl(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = jl(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = I(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = I(e[0]), u = I(e[e.length - 1]);
    var n = vl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || mg(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function mg(l, t, e, a, u) {
    var n = na(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = Q(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = Hl(
      e,
      n,
      Vl
    ), t === null ? t = !1 : (S(
      t,
      !0,
      ht,
      n,
      e
    ), n = rl, rl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Hl(
      a,
      n,
      Vl
    ), t === null ? t = !1 : (S(
      t,
      !0,
      et,
      n,
      a
    ), n = rl, yl = rl = null, t = n !== null)), t) : !1;
  }
  function Bm(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Ct.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(s(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      ho,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = jl(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || Q(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = I(a), Bm(l, e);
        return;
      }
      if (a = I(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = I(u), Bm(u, e)) : I(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function vg(l, t) {
    return l = I(l), Ym(l, t), !1;
  }
  function Ym(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Gm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          du(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, c = 0; c < Jt.length; c++) {
        var o = Jt[c];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (Jt[i++] = o);
      }
      Jt.length = i, n.observe(l);
    }), Ym(l, t));
  }
  function yg(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          du(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? rg(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function So(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          So(e), Nn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function gg(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[_u])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Gt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function hg(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Gt(l.nextSibling), l === null)) return null;
    return l;
  }
  function jm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Gt(l.nextSibling), l === null)) return null;
    return l;
  }
  function To(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function zo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function bg(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Gt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var po = null;
  function Xm(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Gt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Qm(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Sg(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Tg(l) {
    Nm(function() {
      Nm(function(t) {
        return l(t);
      });
    });
  }
  function Vm(l, t, e) {
    switch (t = cn(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(s(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(s(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(s(454));
        return l;
      default:
        throw Error(s(451));
    }
  }
  function wm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && Sl(l, t, a, null, Wy, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === $t && (l.onclick = null), Nn(l);
  }
  function Eo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Nn(l);
  }
  var jt = /* @__PURE__ */ new Map(), Zm = /* @__PURE__ */ new Set();
  function fn(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = k.d;
  k.d = {
    f: zg,
    r: pg,
    D: Eg,
    C: _g,
    L: Og,
    m: Ag,
    X: Mg,
    S: Ng,
    M: Cg
  };
  function zg() {
    var l = Ee.f(), t = Di();
    return l || t;
  }
  function pg(l) {
    var t = xa(l);
    t !== null && t.tag === 5 && t.type === "form" ? Kr(t) : Ee.r(l);
  }
  var mu = typeof document > "u" ? null : document;
  function Lm(l, t, e) {
    var a = mu;
    if (a && typeof t == "string" && t) {
      var u = xt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Zm.has(u) || (Zm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), lt(t, "link", l), Zl(t), a.head.appendChild(t)));
    }
  }
  function Eg(l) {
    Ee.D(l), Lm("dns-prefetch", l, null);
  }
  function _g(l, t) {
    Ee.C(l, t), Lm("preconnect", l, t);
  }
  function Og(l, t, e) {
    Ee.L(l, t, e);
    var a = mu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + xt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + xt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + xt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + xt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = vu(l);
          break;
        case "script":
          n = yu(l);
      }
      if (!(jt.has(n) || (l = F(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), jt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(on(n)) || t === "script" && a.querySelector(sn(n))))) {
        var i = a.createElement("link");
        lt(i, "link", l), t === "style" && (i[An] = !0, i.onload = i.onerror = function() {
          us(i);
        }), Zl(i), a.head.appendChild(i);
      }
    }
  }
  function Ag(l, t) {
    Ee.m(l, t);
    var e = mu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + xt(a) + '"][href="' + xt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = yu(l);
      }
      if (!jt.has(n) && (l = F({ rel: "modulepreload", href: l }, t), jt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(sn(n)))
              return;
        }
        a = e.createElement("link"), lt(a, "link", l), Zl(a), e.head.appendChild(a);
      }
    }
  }
  function Ng(l, t, e) {
    Ee.S(l, t, e);
    var a = mu;
    if (a && l) {
      var u = Ra(a).hoistableStyles, n = vu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          on(n)
        ))
          c.loading = 5;
        else {
          l = F(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = jt.get(n)) && _o(l, e);
          var o = i = a.createElement("link");
          Zl(o), lt(o, "link", l), o._p = new Promise(function(y, b) {
            o.onload = y, o.onerror = b;
          }), o.addEventListener("load", function() {
            c.loading |= 1;
          }), o.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Yi(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function Mg(l, t) {
    Ee.X(l, t);
    var e = mu;
    if (e && l) {
      var a = Ra(e).hoistableScripts, u = yu(l), n = a.get(u);
      n || (n = e.querySelector(sn(u)), n || (l = F({ src: l, async: !0 }, t), (t = jt.get(u)) && Oo(l, t), n = e.createElement("script"), Zl(n), lt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Cg(l, t) {
    Ee.M(l, t);
    var e = mu;
    if (e && l) {
      var a = Ra(e).hoistableScripts, u = yu(l), n = a.get(u);
      n || (n = e.querySelector(sn(u)), n || (l = F({ src: l, async: !0, type: "module" }, t), (t = jt.get(u)) && Oo(l, t), n = e.createElement("script"), Zl(n), lt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Km(l, t, e, a) {
    var u = (u = Ne.current) ? fn(u) : null;
    if (!u) throw Error(s(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = vu(e.href), t = Ra(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = vu(e.href);
          var n = Ra(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            on(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = jt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, jt.set(l, n)), Dg(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(s(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = yu(e), t = Ra(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, l));
    }
  }
  function vu(l) {
    return 'href="' + xt(l) + '"';
  }
  function on(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Jm(l) {
    return F({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Dg(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[An] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[An] = !0, t.onload = t.onerror = us.bind(null, t), lt(t, "link", e), Zl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function yu(l) {
    return '[src="' + xt(l) + '"]';
  }
  function sn(l) {
    return "script[async]" + l;
  }
  function km(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + xt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Zl(a), a;
          var u = F({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Zl(a), lt(a, "style", u), Yi(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = vu(e.href);
          var n = l.querySelector(
            on(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Zl(n), n;
          a = Jm(e), (u = jt.get(u)) && _o(a, u), n = (l.ownerDocument || l).createElement("link"), Zl(n);
          var i = n;
          return i._p = new Promise(function(c, o) {
            i.onload = c, i.onerror = o;
          }), lt(n, "link", a), t.state.loading |= 4, Yi(n, e.precedence, l), t.instance = n;
        case "script":
          return n = yu(e.src), (u = l.querySelector(
            sn(n)
          )) ? (t.instance = u, Zl(u), u) : (a = e, (u = jt.get(n)) && (a = F({}, e), Oo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Zl(u), lt(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Yi(a, e.precedence, l));
    return t.instance;
  }
  function Yi(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function _o(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function Oo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Gi = null;
  function Wm(l, t, e) {
    if (Gi === null) {
      var a = /* @__PURE__ */ new Map(), u = Gi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Gi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[_u] || n[Wl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function Ao(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function xg(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Fm(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function $m(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Im(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Pm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Im(t), l.suspenseyImages.push(t)), l = Hg.bind(l), t.decode().then(l, l));
  }
  function Rg(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = vu(a.href), n = t.querySelector(
          on(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = rn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Zl(n);
          return;
        }
        n = t.ownerDocument || t, a = Jm(a), (u = jt.get(u)) && _o(a, u), n = n.createElement("link"), Zl(n);
        var i = n;
        i._p = new Promise(function(c, o) {
          i.onload = c, i.onerror = o;
        }), lt(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = rn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var ji = 0;
  function Ug(l, t) {
    return l.stylesheets && l.count === 0 && Qi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Qi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && ji === 0 && (ji = 62500 * $y());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Qi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > ji ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function l0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Qi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function rn() {
    this.count--, l0(this);
  }
  function Hg() {
    this.imgCount--, l0(this);
  }
  var Xi = null;
  function Qi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Xi = /* @__PURE__ */ new Map(), t.forEach(qg, l), Xi = null, rn.call(l));
  }
  function qg(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Xi.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Xi.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = rn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var gu = {
    $$typeof: Ol,
    Provider: null,
    Consumer: null,
    _currentValue: bt,
    _currentValue2: bt,
    _threadCount: 0
  };
  function Bg(l, t, e, a, u, n, i, c, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = uc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = uc(0), this.hiddenUpdates = uc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function t0(l, t, e, a, u, n, i, c, o, y, b, p) {
    return l = new Bg(
      l,
      t,
      e,
      i,
      o,
      y,
      b,
      p,
      c
    ), t = 1, n === !0 && (t |= 24), n = dt(3, null, null, t), l.current = n, n.stateNode = l, t = jc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, wc(n), l;
  }
  function e0(l) {
    return l ? (l = Va, l) : Va;
  }
  function a0(l, t, e, a, u, n) {
    u = e0(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ge(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = je(l, a, t), e !== null && (gt(e, l, t), Qu(e, l, t));
  }
  function u0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function No(l, t) {
    u0(l, t), (l = l.alternate) && u0(l, t);
  }
  function n0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = oa(l, 67108864);
      t !== null && gt(t, l, 67108864), No(l, 67108864);
    }
  }
  function i0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Mt();
      t = nc(t);
      var e = oa(l, t);
      e !== null && gt(e, l, t), No(l, t);
    }
  }
  var hu = !0;
  function Yg(l, t, e, a) {
    var u = Y.T;
    Y.T = null;
    var n = k.p;
    try {
      k.p = 2, Mo(l, t, e, a);
    } finally {
      k.p = n, Y.T = u;
    }
  }
  function Gg(l, t, e, a) {
    var u = Y.T;
    Y.T = null;
    var n = k.p;
    try {
      k.p = 8, Mo(l, t, e, a);
    } finally {
      k.p = n, Y.T = u;
    }
  }
  function Mo(l, t, e, a) {
    if (hu) {
      var u = Co(a);
      if (u === null)
        fo(
          l,
          t,
          a,
          Vi,
          e
        ), f0(l, a);
      else if (Xg(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (f0(l, a), t & 4 && -1 < jg.indexOf(l)) {
        for (; u !== null; ) {
          var n = xa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = ua(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - zt(i);
                      c.entanglements[1] |= o, i &= ~o;
                    }
                    ce(n), (ml & 6) === 0 && (Ni = St() + 500, an(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = oa(n, 2), c !== null && gt(c, n, 2), Di(), No(n, 2);
            }
          if (n = Co(a), n === null && fo(
            l,
            t,
            a,
            Vi,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        fo(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function Co(l) {
    return l = dc(l), Do(l);
  }
  var Vi = null;
  function Do(l) {
    if (Vi = null, l = na(l), l !== null) {
      var t = U(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = H(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = Z(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Vi = l, null;
  }
  function c0(l) {
    switch (l) {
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
      case "fullscreenerror":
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch ($0()) {
          case Ko:
            return 2;
          case Jo:
            return 8;
          case zn:
          case I0:
            return 32;
          case ko:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var xo = !1, $e = null, Ie = null, Pe = null, dn = /* @__PURE__ */ new Map(), mn = /* @__PURE__ */ new Map(), la = [], jg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function f0(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        $e = null;
        break;
      case "dragenter":
      case "dragleave":
        Ie = null;
        break;
      case "mouseover":
      case "mouseout":
        Pe = null;
        break;
      case "pointerover":
      case "pointerout":
        dn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mn.delete(t.pointerId);
    }
  }
  function vn(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = xa(t), t !== null && n0(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function Xg(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return $e = vn(
          $e,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ie = vn(
          Ie,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Pe = vn(
          Pe,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return dn.set(
          n,
          vn(
            dn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, mn.set(
          n,
          vn(
            mn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function o0(l) {
    var t = na(l.target);
    if (t !== null) {
      var e = U(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = H(e), t !== null) {
            l.blockedOn = t, ts(l.priority, function() {
              i0(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Z(e), t !== null) {
            l.blockedOn = t, ts(l.priority, function() {
              i0(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function wi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = Co(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        rc = a, e.target.dispatchEvent(a), rc = null;
      } else
        return t = xa(e), t !== null && n0(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function s0(l, t, e) {
    wi(l) && e.delete(t);
  }
  function Qg() {
    xo = !1, $e !== null && wi($e) && ($e = null), Ie !== null && wi(Ie) && (Ie = null), Pe !== null && wi(Pe) && (Pe = null), dn.forEach(s0), mn.forEach(s0);
  }
  function Zi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, xo || (xo = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Qg
    )));
  }
  var Li = null;
  function r0(l) {
    Li !== l && (Li = l, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Li === l && (Li = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Do(a || e) === null)
              continue;
            break;
          }
          var n = xa(e);
          n !== null && (l.splice(t, 3), t -= 3, rf(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function bu(l) {
    function t(o) {
      return Zi(o, l);
    }
    $e !== null && Zi($e, l), Ie !== null && Zi(Ie, l), Pe !== null && Zi(Pe, l), dn.forEach(t), mn.forEach(t);
    for (var e = 0; e < la.length; e++) {
      var a = la[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < la.length && (e = la[0], e.blockedOn === null); )
      o0(e), e.blockedOn === null && la.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[rt] || null;
        if (typeof n == "function")
          i || r0(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[rt] || null)
              c = i.formAction;
            else if (Do(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), r0(e);
        }
      }
  }
  function d0() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Ro(l) {
    this._internalRoot = l;
  }
  Ki.prototype.render = Ro.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var e = t.current, a = Mt();
    a0(e, a, l, t, null, null);
  }, Ki.prototype.unmount = Ro.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      a0(l.current, 2, null, l, null, null), Di(), t[Da] = null;
    }
  };
  function Ki(l) {
    this._internalRoot = l;
  }
  Ki.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = ls();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < la.length && t !== 0 && t < la[e].priority; e++) ;
      la.splice(e, 0, l), e === 0 && o0(l);
    }
  };
  var m0 = _.version;
  if (m0 !== "19.3.1")
    throw Error(
      s(
        527,
        m0,
        "19.3.1"
      )
    );
  k.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(s(188)) : (l = Object.keys(l).join(","), Error(s(268, l)));
    return l = X(t), l = l !== null ? B(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Vg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ji = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ji.isDisabled && Ji.supportsFiber)
      try {
        zu = Ji.inject(
          Vg
        ), Tt = Ji;
      } catch {
      }
  }
  return gn.createRoot = function(l, t) {
    if (!C(l)) throw Error(s(299));
    var e = !1, a = "", u = ed, n = ad, i = ud;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = t0(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      d0
    ), l[Da] = t.current, co(l), new Ro(t);
  }, gn.hydrateRoot = function(l, t, e) {
    if (!C(l)) throw Error(s(299));
    var a = !1, u = "", n = ed, i = ad, c = ud, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = t0(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      o,
      n,
      i,
      c,
      d0
    ), t.context = e0(null), e = t.current, a = Mt(), a = nc(a), u = Ge(a), u.callback = null, je(e, u, a), e = a, t.current.lanes = e, Eu(t, e), ce(t), l[Da] = t.current, co(l), new Ki(t);
  }, gn.version = "19.3.1", gn;
}
var E0;
function Ig() {
  if (E0) return Bo.exports;
  E0 = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (_) {
        console.error(_);
      }
  }
  return f(), Bo.exports = $g(), Bo.exports;
}
var Pg = Ig();
function C0(f) {
  var _, T, s = "";
  if (typeof f == "string" || typeof f == "number") s += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var C = f.length;
    for (_ = 0; _ < C; _++) f[_] && (T = C0(f[_])) && (s && (s += " "), s += T);
  } else for (T in f) f[T] && (s && (s += " "), s += T);
  return s;
}
function lh() {
  for (var f, _, T = 0, s = "", C = arguments.length; T < C; T++) (f = arguments[T]) && (_ = C0(f)) && (s && (s += " "), s += _);
  return s;
}
const th = lh, eh = (f, _) => (T) => th(f, T?.class, T?.className), ah = (f, _) => {
  const T = new Array(f.length + _.length);
  for (let s = 0; s < f.length; s++)
    T[s] = f[s];
  for (let s = 0; s < _.length; s++)
    T[f.length + s] = _[s];
  return T;
}, uh = (f, _) => ({
  classGroupId: f,
  validator: _
}), D0 = (f = /* @__PURE__ */ new Map(), _ = null, T) => ({
  nextPart: f,
  validators: _,
  classGroupId: T
}), Fi = "-", _0 = [], nh = "arbitrary..", ih = (f) => {
  const _ = fh(f), {
    conflictingClassGroups: T,
    conflictingClassGroupModifiers: s
  } = f;
  return {
    getClassGroupId: (H) => {
      if (H.startsWith("[") && H.endsWith("]"))
        return ch(H);
      const Z = H.split(Fi), L = Z[0] === "" && Z.length > 1 ? 1 : 0;
      return x0(Z, L, _);
    },
    getConflictingClassGroupIds: (H, Z) => {
      if (Z) {
        const L = s[H], X = T[H];
        return L ? X ? ah(X, L) : L : X || _0;
      }
      return T[H] || _0;
    }
  };
}, x0 = (f, _, T) => {
  if (f.length - _ === 0)
    return T.classGroupId;
  const C = f[_], U = T.nextPart.get(C);
  if (U) {
    const X = x0(f, _ + 1, U);
    if (X) return X;
  }
  const H = T.validators;
  if (H === null)
    return;
  const Z = _ === 0 ? f.join(Fi) : f.slice(_).join(Fi), L = H.length;
  for (let X = 0; X < L; X++) {
    const B = H[X];
    if (B.validator(Z))
      return B.classGroupId;
  }
}, ch = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const _ = f.slice(1, -1), T = _.indexOf(":"), s = _.slice(0, T);
  return s ? nh + s : void 0;
})(), fh = (f) => {
  const {
    theme: _,
    classGroups: T
  } = f;
  return oh(T, _);
}, oh = (f, _) => {
  const T = D0();
  for (const s in f) {
    const C = f[s];
    Vo(C, T, s, _);
  }
  return T;
}, Vo = (f, _, T, s) => {
  const C = f.length;
  for (let U = 0; U < C; U++) {
    const H = f[U];
    sh(H, _, T, s);
  }
}, sh = (f, _, T, s) => {
  if (typeof f == "string") {
    rh(f, _, T);
    return;
  }
  if (typeof f == "function") {
    dh(f, _, T, s);
    return;
  }
  mh(f, _, T, s);
}, rh = (f, _, T) => {
  const s = f === "" ? _ : R0(_, f);
  s.classGroupId = T;
}, dh = (f, _, T, s) => {
  if (vh(f)) {
    Vo(f(s), _, T, s);
    return;
  }
  _.validators === null && (_.validators = []), _.validators.push(uh(T, f));
}, mh = (f, _, T, s) => {
  const C = Object.entries(f), U = C.length;
  for (let H = 0; H < U; H++) {
    const [Z, L] = C[H];
    Vo(L, R0(_, Z), T, s);
  }
}, R0 = (f, _) => {
  let T = f;
  const s = _.split(Fi), C = s.length;
  for (let U = 0; U < C; U++) {
    const H = s[U];
    let Z = T.nextPart.get(H);
    Z || (Z = D0(), T.nextPart.set(H, Z)), T = Z;
  }
  return T;
}, vh = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, yh = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let _ = 0, T = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  const C = (U, H) => {
    T[U] = H, _++, _ > f && (_ = 0, s = T, T = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(U) {
      let H = T[U];
      if (H !== void 0)
        return H;
      if ((H = s[U]) !== void 0)
        return C(U, H), H;
    },
    set(U, H) {
      U in T ? T[U] = H : C(U, H);
    }
  };
}, hn = "!", O0 = ":", gh = [], A0 = (f, _, T, s, C) => ({
  modifiers: f,
  hasImportantModifier: _,
  baseClassName: T,
  maybePostfixModifierPosition: s,
  isExternal: C
}), hh = (f) => {
  const {
    prefix: _,
    experimentalParseClassName: T
  } = f;
  let s = (C) => {
    const U = [];
    let H = 0, Z = 0, L = 0, X;
    const B = C.length;
    for (let I = 0; I < B; I++) {
      const rl = C[I];
      if (H === 0 && Z === 0) {
        if (rl === O0) {
          U.push(C.slice(L, I)), L = I + 1;
          continue;
        }
        if (rl === "/") {
          X = I;
          continue;
        }
      }
      if (rl === "[") H++;
      else if (rl === "]") H--;
      else if (rl === "(") Z++;
      else if (rl === ")") Z--;
      else if (rl === "\\") I++;
      else if (rl === '"' || rl === "'")
        for (; ++I < B; ) {
          const yl = C[I];
          if (yl === "\\") I++;
          else if (yl === rl) break;
        }
    }
    const S = U.length === 0 ? C : C.slice(L);
    let Q = S, vl = !1;
    S.endsWith(hn) ? (Q = S.slice(0, -1), vl = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      S.startsWith(hn) && (Q = S.slice(1), vl = !0)
    );
    const jl = vl && S.startsWith(hn) ? hn.length : 0, Ml = X && X > L ? X - L - jl : void 0;
    return A0(U, vl, Q, Ml);
  };
  if (_) {
    const C = _ + O0, U = s;
    s = (H) => H.startsWith(C) ? U(H.slice(C.length)) : A0(gh, !1, H, void 0, !0);
  }
  if (T) {
    const C = s;
    s = (U) => T({
      className: U,
      parseClassName: C
    });
  }
  return s;
}, bh = (f) => {
  const _ = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((T, s) => {
    _.set(T, 1e6 + s);
  }), (T) => {
    const s = [];
    let C = [];
    for (let U = 0; U < T.length; U++) {
      const H = T[U], Z = H[0] === "[", L = _.has(H);
      Z || L ? (C.length > 0 && (C.sort(), s.push(...C), C = []), s.push(H)) : C.push(H);
    }
    return C.length > 0 && (C.sort(), s.push(...C)), s;
  };
}, Sh = (f) => ({
  cache: yh(f.cacheSize),
  parseClassName: hh(f),
  sortModifiers: bh(f),
  postfixLookupClassGroupIds: Th(f),
  ...ih(f)
}), Th = (f) => {
  const _ = /* @__PURE__ */ Object.create(null), T = f.postfixLookupClassGroups;
  if (T)
    for (let s = 0; s < T.length; s++)
      _[T[s]] = !0;
  return _;
}, zh = /\s+/, ph = (f, _) => {
  const {
    parseClassName: T,
    getClassGroupId: s,
    getConflictingClassGroupIds: C,
    sortModifiers: U,
    postfixLookupClassGroupIds: H
  } = _, Z = [], L = f.trim().split(zh);
  let X = "";
  for (let B = L.length - 1; B >= 0; B -= 1) {
    const S = L[B], {
      isExternal: Q,
      modifiers: vl,
      hasImportantModifier: jl,
      baseClassName: Ml,
      maybePostfixModifierPosition: I
    } = T(S);
    if (Q) {
      X = S + (X.length > 0 ? " " + X : X);
      continue;
    }
    let rl = !!I, yl;
    if (rl) {
      const F = Ml.substring(0, I);
      yl = s(F);
      const O = yl && H[yl] ? s(Ml) : void 0;
      O && O !== yl && (yl = O, rl = !1);
    } else
      yl = s(Ml);
    if (!yl) {
      if (!rl) {
        X = S + (X.length > 0 ? " " + X : X);
        continue;
      }
      if (yl = s(Ml), !yl) {
        X = S + (X.length > 0 ? " " + X : X);
        continue;
      }
      rl = !1;
    }
    const ht = vl.length === 0 ? "" : vl.length === 1 ? vl[0] : U(vl).join(":"), et = jl ? ht + hn : ht, Vl = et + yl;
    if (Z.indexOf(Vl) > -1)
      continue;
    Z.push(Vl);
    const Hl = C(yl, rl);
    for (let F = 0; F < Hl.length; ++F) {
      const O = Hl[F];
      Z.push(et + O);
    }
    X = S + (X.length > 0 ? " " + X : X);
  }
  return X;
}, Eh = (...f) => {
  let _ = 0, T, s, C = "";
  for (; _ < f.length; )
    (T = f[_++]) && (s = U0(T)) && (C && (C += " "), C += s);
  return C;
}, U0 = (f) => {
  if (typeof f == "string")
    return f;
  let _, T = "";
  for (let s = 0; s < f.length; s++)
    f[s] && (_ = U0(f[s])) && (T && (T += " "), T += _);
  return T;
}, _h = (f, ..._) => {
  let T, s, C, U;
  const H = (L) => {
    const X = _.reduce((B, S) => S(B), f());
    return T = Sh(X), s = T.cache.get, C = T.cache.set, U = Z, Z(L);
  }, Z = (L) => {
    const X = s(L);
    if (X)
      return X;
    const B = ph(L, T);
    return C(L, B), B;
  };
  return U = H, (...L) => U(Eh(...L));
}, Oh = [], Ql = (f) => {
  const _ = (T) => T[f] || Oh;
  return _.isThemeGetter = !0, _.themeKey = f, _;
}, H0 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, q0 = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ah = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Nh = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Mh = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Ch = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, B0 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Dh = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, xh = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Rh = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ea = (f) => Ah.test(f), tl = (f) => !!f && !Number.isNaN(Number(f)), fe = (f) => !!f && Number.isInteger(Number(f)), Xo = (f) => f.endsWith("%") && tl(f.slice(0, -1)), _e = (f) => Nh.test(f), Y0 = () => !0, Uh = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (Mh.test(f) || Ch.test(f)) && !B0.test(f)
), Hh = (f) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  Dh.test(f) && !B0.test(f)
), wo = () => !1, qh = (f) => xh.test(f), Bh = (f) => Rh.test(f), Yh = (f) => !x(f) && !R(f), Gh = (f) => f.startsWith("@container") && (f[10] === "/" && f[11] !== void 0 || f[11] === "s" && f[16] !== void 0 && f.startsWith("-size/", 10) || f[11] === "n" && f[18] !== void 0 && f.startsWith("-normal/", 10)), jh = (f) => Oe(f, X0, wo), x = (f) => H0.test(f), Na = (f) => Oe(f, Q0, Uh), Xh = (f) => Oe(f, V0, Hh), Qh = (f) => Oe(f, $h, tl), Vh = (f) => Oe(f, Z0, Y0), wh = (f) => Oe(f, w0, wo), Zh = (f) => Oe(f, G0, wo), Lh = (f) => Oe(f, j0, Bh), ki = (f) => Oe(f, L0, qh), R = (f) => q0.test(f), Su = (f) => aa(f, Q0), Kh = (f) => aa(f, V0, !0), Jh = (f) => aa(f, w0), N0 = (f) => aa(f, G0), kh = (f) => aa(f, X0), Wh = (f) => aa(f, j0), Wi = (f) => aa(f, L0, !0), Fh = (f) => aa(f, Z0, !0), Oe = (f, _, T) => {
  const s = H0.exec(f);
  return s ? s[1] ? _(s[1]) : T(s[2]) : !1;
}, aa = (f, _, T = !1) => {
  const s = q0.exec(f);
  return s ? s[1] ? _(s[1]) : T : !1;
}, G0 = (f) => f === "position" || f === "percentage", j0 = (f) => f === "image" || f === "url", X0 = (f) => f === "length" || f === "size" || f === "bg-size", Q0 = (f) => f === "length", V0 = (f) => f !== "color", $h = (f) => f === "number", w0 = (f) => f === "family-name", Z0 = (f) => f === "number" || f === "weight", L0 = (f) => f === "shadow", Ih = () => {
  const f = Ql("color"), _ = Ql("font"), T = Ql("text"), s = Ql("font-weight"), C = Ql("tracking"), U = Ql("leading"), H = Ql("breakpoint"), Z = Ql("container"), L = Ql("spacing"), X = Ql("radius"), B = Ql("shadow"), S = Ql("inset-shadow"), Q = Ql("text-shadow"), vl = Ql("drop-shadow"), jl = Ql("blur"), Ml = Ql("perspective"), I = Ql("aspect"), rl = Ql("ease"), yl = Ql("animate"), ht = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], et = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], Vl = () => [...et(), R, x], Hl = () => ["auto", "hidden", "clip", "visible", "scroll"], F = () => ["auto", "contain", "none"], O = () => [R, x, L], Al = () => [ea, "full", "auto", ...O()], ut = () => [fe, "none", "subgrid", R, x], nt = () => ["auto", {
    span: ["full", fe, R, x]
  }, fe, R, x], wl = () => [fe, "auto", R, x], Xt = () => ["auto", "min", "max", "fr", tl, R, x], Qt = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Ol = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], A = () => ["auto", ...O()], w = () => [ea, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...O()], K = () => [Z, ea, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...O()], dl = () => [ea, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...O()], N = () => [f, R, x], st = () => [...et(), N0, Zh, {
    position: [R, x]
  }], Dt = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], kt = () => ["auto", "cover", "contain", kh, jh, {
    size: [R, x]
  }], d = () => [Xo, Su, Na], E = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    X,
    R,
    x
  ], D = () => ["", tl, Su, Na], j = () => ["solid", "dashed", "dotted", "double"], nl = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], J = () => [tl, Xo, Kh, Xh], fl = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    jl,
    R,
    x
  ], Y = () => ["none", tl, R, x], k = () => ["none", tl, R, x], bt = () => [tl, R, x], Ae = () => [ea, "full", ...O()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [_e],
      breakpoint: [_e],
      color: [Y0],
      container: [_e],
      "drop-shadow": [_e],
      ease: ["in", "out", "in-out"],
      font: [Yh],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [_e],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [_e],
      shadow: [_e],
      spacing: ["px", tl],
      text: [_e],
      "text-shadow": [_e],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", ea, x, R, I]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", R, x]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [Gh],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [tl, "auto", x, R, Z]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": ht()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": ht()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", R, x]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: Vl()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: Hl()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": Hl()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": Hl()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: F()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": F()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": F()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: Al()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": Al()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": Al()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": Al(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: Al()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": Al(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: Al()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": Al()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": Al()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: Al()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: Al()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: Al()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: Al()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [fe, "auto", R, x]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [ea, "full", "auto", Z, ...O()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [tl, ea, "auto", "initial", "none", R, x]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", tl, R, x]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", tl, R, x]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [fe, "first", "last", "none", R, x]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ut()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: nt()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": wl()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": wl()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ut()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: nt()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": wl()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": wl()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": Xt()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Xt()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: O()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": O()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": O()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Qt(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...Ol(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...Ol()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Qt()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...Ol(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...Ol(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Qt()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...Ol(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...Ol()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: O()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: O()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: O()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: O()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: O()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: O()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: O()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: O()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: O()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: O()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: O()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: A()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: A()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: A()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: A()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: A()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: A()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: A()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: A()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: A()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: A()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: A()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": O()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": O()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: w()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...K()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...K()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...K()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...dl()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...dl()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...dl()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [Z, "screen", ...w()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          Z,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...w()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          Z,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [H]
          },
          ...w()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...w()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...w()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...w()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", T, Su, Na]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [s, Fh, Vh]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Xo, R, x]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Jh, wh, _]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [R, x]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [C, R, x]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [tl, "none", R, x]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          U,
          ...O()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", R, x]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", R, x]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: N()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: N()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...j(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [tl, "from-font", "auto", Su, N0, Na]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: N()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [tl, "auto", R, x]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: O()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [fe, R, x]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", R, x]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", R, x]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: st()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: Dt()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: kt()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, fe, R, x],
          radial: ["", R, x],
          conic: ["", fe, R, x]
        }, Wh, Lh]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: N()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: d()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: d()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: d()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: N()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: N()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: N()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: E()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": E()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": E()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": E()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": E()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": E()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": E()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": E()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": E()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": E()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": E()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": E()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": E()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": E()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": E()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: D()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": D()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": D()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": D()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": D()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": D()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": D()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": D()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": D()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": D()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": D()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": D()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": D()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...j(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...j(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: N()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": N()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": N()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": N()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": N()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": N()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": N()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": N()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": N()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": N()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": N()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: N()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...j(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [tl, R, x]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", tl, Su, Na]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: N()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          B,
          Wi,
          ki
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: N()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", S, Wi, ki]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": N()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: D()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: N()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [tl, Na]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": N()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": D()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": N()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", Q, Wi, ki]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": N()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [tl, R, x]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...nl(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": nl()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [tl, R, x]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": J()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": J()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": N()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": N()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": J()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": J()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": N()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": N()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": J()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": J()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": N()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": N()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": J()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": J()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": N()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": N()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": J()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": J()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": N()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": N()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": J()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": J()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": N()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": N()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": J()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": J()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": N()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": N()
      }],
      "mask-image-radial": [{
        "mask-radial": [R, x]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": J()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": J()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": N()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": N()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": Vl()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [tl, R, x]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": J()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": J()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": N()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": N()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: st()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: Dt()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: kt()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", R, x]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          R,
          x
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: fl()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [tl, R, x]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [tl, R, x]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          vl,
          Wi,
          ki
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": N()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", tl, R, x]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [tl, R, x]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", tl, R, x]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [tl, R, x]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", tl, R, x]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          R,
          x
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": fl()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [tl, R, x]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [tl, R, x]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", tl, R, x]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [tl, R, x]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", tl, R, x]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [tl, R, x]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [tl, R, x]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", tl, R, x]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": O()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": O()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": O()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", R, x]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [tl, "initial", R, x]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", rl, R, x]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [tl, R, x]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", yl, R, x]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [Ml, R, x]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": Vl()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Y()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Y()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Y()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Y()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: k()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": k()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": k()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": k()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: bt()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": bt()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": bt()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [R, x, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: Vl()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Ae()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Ae()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Ae()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Ae()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [fe, R, x]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: N()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: N()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", R, x]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": N()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": N()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": O()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": O()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": O()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": O()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": O()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": O()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": O()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": O()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": O()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": O()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": O()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": O()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": O()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": O()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": O()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": O()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": O()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": O()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": O()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": O()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": O()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": O()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", R, x]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...N()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [tl, Su, Na, Qh]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...N()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, K0 = /* @__PURE__ */ _h(Ih), Ph = eh("inline-flex items-center justify-center rounded-full text-base font-medium transition-transform hover:scale-[1.03] active:scale-95 focus-visible:outline-2 disabled:pointer-events-none");
function l1({ className: f, ..._ }) {
  return /* @__PURE__ */ Ul.jsx("button", { "data-slot": "button", className: K0(Ph(), f), ..._ });
}
function M0({ className: f, ..._ }) {
  return /* @__PURE__ */ Ul.jsx("input", { "data-slot": "input", className: K0("flex w-full min-w-0 rounded-full bg-transparent text-base outline-none disabled:opacity-50", f), ..._ });
}
const J0 = Pg.createRoot(document.getElementById("intro"));
function t1() {
  const [f, _] = qo.useState("login"), [T, s] = qo.useState(!1), [C, U] = qo.useState("");
  async function H(Z) {
    if (Z.preventDefault(), !!document.getElementById("nickname").value.trim() && !T) {
      s(!0), U("");
      try {
        const L = await enter(f, document.getElementById("nickname").value, document.getElementById("password").value);
        if (L) {
          U(L), s(!1);
          return;
        }
      } catch {
        U("Could not connect. Please try again."), s(!1);
        return;
      }
      document.body.classList.remove("entering"), J0.unmount();
    }
  }
  return /* @__PURE__ */ Ul.jsxs("div", { className: "room relative flex flex-col items-center justify-center overflow-hidden text-center", children: [
    /* @__PURE__ */ Ul.jsx("video", { autoPlay: !0, loop: !0, muted: !0, playsInline: !0, className: "absolute inset-0 w-full h-full object-cover z-0", "aria-hidden": "true", src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" }),
    /* @__PURE__ */ Ul.jsxs("div", { className: "relative z-10 flex flex-col items-center px-6", children: [
      /* @__PURE__ */ Ul.jsx("div", { className: "animate-fade-rise text-xs tracking-[0.24em] font-medium", children: "BRCM PRACTICE ROOM" }),
      /* @__PURE__ */ Ul.jsxs("h1", { style: { fontFamily: "'Instrument Serif', serif" }, className: "animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] font-normal", children: [
        "Ready for",
        /* @__PURE__ */ Ul.jsx("br", {}),
        "your ",
        /* @__PURE__ */ Ul.jsx("em", { children: "quiz?" })
      ] }),
      /* @__PURE__ */ Ul.jsxs("form", { onSubmit: H, children: [
        /* @__PURE__ */ Ul.jsx("div", { className: "modes liquid-glass", children: ["login", "signup"].map((Z) => /* @__PURE__ */ Ul.jsx("button", { type: "button", disabled: T, "aria-pressed": f === Z, onClick: () => {
          _(Z), U("");
        }, children: Z === "login" ? "Log in" : "Sign up" }, Z)) }),
        /* @__PURE__ */ Ul.jsx("div", { className: "liquid-glass animate-fade-rise-delay rounded-full", children: /* @__PURE__ */ Ul.jsx(M0, { id: "nickname", readOnly: T, onChange: () => U(""), required: !0, maxLength: 28, pattern: ".*\\S.*", autoComplete: "username", "aria-label": "Username", placeholder: "Enter your username", className: "text-center" }) }),
        /* @__PURE__ */ Ul.jsx("div", { className: "liquid-glass animate-fade-rise-delay rounded-full", children: /* @__PURE__ */ Ul.jsx(M0, { id: "password", type: "password", readOnly: T, onChange: () => U(""), required: !0, minLength: 4, maxLength: 256, autoComplete: f === "login" ? "current-password" : "new-password", "aria-label": "Password", placeholder: f === "login" ? "Password" : "Password · 4+ characters", className: "text-center" }) }),
        f === "signup" && /* @__PURE__ */ Ul.jsx("p", { className: "legacy", children: "Already practiced? Use your original browser and username to keep your progress." }),
        /* @__PURE__ */ Ul.jsx("div", { className: "animate-fade-rise-delay-2", children: /* @__PURE__ */ Ul.jsx(l1, { disabled: T, className: "liquid-glass cursor-pointer px-14 py-5", type: "submit", children: T ? "Please wait…" : f === "login" ? "Log in" : "Sign up" }) }),
        C && /* @__PURE__ */ Ul.jsx("div", { role: "alert", style: { marginTop: 14, textShadow: "0 1px 4px #001", background: "#001d32dc", padding: 10, borderRadius: 14 }, children: C })
      ] })
    ] })
  ] });
}
J0.render(/* @__PURE__ */ Ul.jsx(t1, {}));
