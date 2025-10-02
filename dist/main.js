var ve = { exports: {} }, ie = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ye;
function Fe() {
  if (Ye) return ie;
  Ye = 1;
  var b = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function j(I, O, w) {
    var Y = null;
    if (w !== void 0 && (Y = "" + w), O.key !== void 0 && (Y = "" + O.key), "key" in O) {
      w = {};
      for (var P in O)
        P !== "key" && (w[P] = O[P]);
    } else w = O;
    return O = w.ref, {
      $$typeof: b,
      type: I,
      key: Y,
      ref: O !== void 0 ? O : null,
      props: w
    };
  }
  return ie.Fragment = i, ie.jsx = j, ie.jsxs = j, ie;
}
var fe = {}, Ee = { exports: {} }, l = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Le;
function Be() {
  if (Le) return l;
  Le = 1;
  var b = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), I = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), w = Symbol.for("react.consumer"), Y = Symbol.for("react.context"), P = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), ue = Symbol.for("react.memo"), L = Symbol.for("react.lazy"), U = Symbol.for("react.activity"), z = Symbol.iterator;
  function H(t) {
    return t === null || typeof t != "object" ? null : (t = z && t[z] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var G = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ee = Object.assign, Z = {};
  function D(t, n, s) {
    this.props = t, this.context = n, this.refs = Z, this.updater = s || G;
  }
  D.prototype.isReactComponent = {}, D.prototype.setState = function(t, n) {
    if (typeof t != "object" && typeof t != "function" && t != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, t, n, "setState");
  }, D.prototype.forceUpdate = function(t) {
    this.updater.enqueueForceUpdate(this, t, "forceUpdate");
  };
  function F() {
  }
  F.prototype = D.prototype;
  function te(t, n, s) {
    this.props = t, this.context = n, this.refs = Z, this.updater = s || G;
  }
  var B = te.prototype = new F();
  B.constructor = te, ee(B, D.prototype), B.isPureReactComponent = !0;
  var N = Array.isArray;
  function re() {
  }
  var y = { H: null, A: null, T: null, S: null }, se = Object.prototype.hasOwnProperty;
  function k(t, n, s) {
    var a = s.ref;
    return {
      $$typeof: b,
      type: t,
      key: n,
      ref: a !== void 0 ? a : null,
      props: s
    };
  }
  function Q(t, n) {
    return k(t.type, n, t.props);
  }
  function ne(t) {
    return typeof t == "object" && t !== null && t.$$typeof === b;
  }
  function h(t) {
    var n = { "=": "=0", ":": "=2" };
    return "$" + t.replace(/[=:]/g, function(s) {
      return n[s];
    });
  }
  var V = /\/+/g;
  function x(t, n) {
    return typeof t == "object" && t !== null && t.key != null ? h("" + t.key) : n.toString(36);
  }
  function M(t) {
    switch (t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw t.reason;
      default:
        switch (typeof t.status == "string" ? t.then(re, re) : (t.status = "pending", t.then(
          function(n) {
            t.status === "pending" && (t.status = "fulfilled", t.value = n);
          },
          function(n) {
            t.status === "pending" && (t.status = "rejected", t.reason = n);
          }
        )), t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw t.reason;
        }
    }
    throw t;
  }
  function A(t, n, s, a, d) {
    var E = typeof t;
    (E === "undefined" || E === "boolean") && (t = null);
    var f = !1;
    if (t === null) f = !0;
    else
      switch (E) {
        case "bigint":
        case "string":
        case "number":
          f = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case b:
            case i:
              f = !0;
              break;
            case L:
              return f = t._init, A(
                f(t._payload),
                n,
                s,
                a,
                d
              );
          }
      }
    if (f)
      return d = d(t), f = a === "" ? "." + x(t, 0) : a, N(d) ? (s = "", f != null && (s = f.replace(V, "$&/") + "/"), A(d, n, s, "", function(W) {
        return W;
      })) : d != null && (ne(d) && (d = Q(
        d,
        s + (d.key == null || t && t.key === d.key ? "" : ("" + d.key).replace(
          V,
          "$&/"
        ) + "/") + f
      )), n.push(d)), 1;
    f = 0;
    var T = a === "" ? "." : a + ":";
    if (N(t))
      for (var R = 0; R < t.length; R++)
        a = t[R], E = T + x(a, R), f += A(
          a,
          n,
          s,
          E,
          d
        );
    else if (R = H(t), typeof R == "function")
      for (t = R.call(t), R = 0; !(a = t.next()).done; )
        a = a.value, E = T + x(a, R++), f += A(
          a,
          n,
          s,
          E,
          d
        );
    else if (E === "object") {
      if (typeof t.then == "function")
        return A(
          M(t),
          n,
          s,
          a,
          d
        );
      throw n = String(t), Error(
        "Objects are not valid as a React child (found: " + (n === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : n) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return f;
  }
  function $(t, n, s) {
    if (t == null) return t;
    var a = [], d = 0;
    return A(t, a, "", "", function(E) {
      return n.call(s, E, d++);
    }), a;
  }
  function X(t) {
    if (t._status === -1) {
      var n = t._result;
      n = n(), n.then(
        function(s) {
          (t._status === 0 || t._status === -1) && (t._status = 1, t._result = s);
        },
        function(s) {
          (t._status === 0 || t._status === -1) && (t._status = 2, t._result = s);
        }
      ), t._status === -1 && (t._status = 0, t._result = n);
    }
    if (t._status === 1) return t._result.default;
    throw t._result;
  }
  var q = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, oe = {
    map: $,
    forEach: function(t, n, s) {
      $(
        t,
        function() {
          n.apply(this, arguments);
        },
        s
      );
    },
    count: function(t) {
      var n = 0;
      return $(t, function() {
        n++;
      }), n;
    },
    toArray: function(t) {
      return $(t, function(n) {
        return n;
      }) || [];
    },
    only: function(t) {
      if (!ne(t))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return t;
    }
  };
  return l.Activity = U, l.Children = oe, l.Component = D, l.Fragment = j, l.Profiler = O, l.PureComponent = te, l.StrictMode = I, l.Suspense = J, l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = y, l.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(t) {
      return y.H.useMemoCache(t);
    }
  }, l.cache = function(t) {
    return function() {
      return t.apply(null, arguments);
    };
  }, l.cacheSignal = function() {
    return null;
  }, l.cloneElement = function(t, n, s) {
    if (t == null)
      throw Error(
        "The argument must be a React element, but you passed " + t + "."
      );
    var a = ee({}, t.props), d = t.key;
    if (n != null)
      for (E in n.key !== void 0 && (d = "" + n.key), n)
        !se.call(n, E) || E === "key" || E === "__self" || E === "__source" || E === "ref" && n.ref === void 0 || (a[E] = n[E]);
    var E = arguments.length - 2;
    if (E === 1) a.children = s;
    else if (1 < E) {
      for (var f = Array(E), T = 0; T < E; T++)
        f[T] = arguments[T + 2];
      a.children = f;
    }
    return k(t.type, d, a);
  }, l.createContext = function(t) {
    return t = {
      $$typeof: Y,
      _currentValue: t,
      _currentValue2: t,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, t.Provider = t, t.Consumer = {
      $$typeof: w,
      _context: t
    }, t;
  }, l.createElement = function(t, n, s) {
    var a, d = {}, E = null;
    if (n != null)
      for (a in n.key !== void 0 && (E = "" + n.key), n)
        se.call(n, a) && a !== "key" && a !== "__self" && a !== "__source" && (d[a] = n[a]);
    var f = arguments.length - 2;
    if (f === 1) d.children = s;
    else if (1 < f) {
      for (var T = Array(f), R = 0; R < f; R++)
        T[R] = arguments[R + 2];
      d.children = T;
    }
    if (t && t.defaultProps)
      for (a in f = t.defaultProps, f)
        d[a] === void 0 && (d[a] = f[a]);
    return k(t, E, d);
  }, l.createRef = function() {
    return { current: null };
  }, l.forwardRef = function(t) {
    return { $$typeof: P, render: t };
  }, l.isValidElement = ne, l.lazy = function(t) {
    return {
      $$typeof: L,
      _payload: { _status: -1, _result: t },
      _init: X
    };
  }, l.memo = function(t, n) {
    return {
      $$typeof: ue,
      type: t,
      compare: n === void 0 ? null : n
    };
  }, l.startTransition = function(t) {
    var n = y.T, s = {};
    y.T = s;
    try {
      var a = t(), d = y.S;
      d !== null && d(s, a), typeof a == "object" && a !== null && typeof a.then == "function" && a.then(re, q);
    } catch (E) {
      q(E);
    } finally {
      n !== null && s.types !== null && (n.types = s.types), y.T = n;
    }
  }, l.unstable_useCacheRefresh = function() {
    return y.H.useCacheRefresh();
  }, l.use = function(t) {
    return y.H.use(t);
  }, l.useActionState = function(t, n, s) {
    return y.H.useActionState(t, n, s);
  }, l.useCallback = function(t, n) {
    return y.H.useCallback(t, n);
  }, l.useContext = function(t) {
    return y.H.useContext(t);
  }, l.useDebugValue = function() {
  }, l.useDeferredValue = function(t, n) {
    return y.H.useDeferredValue(t, n);
  }, l.useEffect = function(t, n) {
    return y.H.useEffect(t, n);
  }, l.useEffectEvent = function(t) {
    return y.H.useEffectEvent(t);
  }, l.useId = function() {
    return y.H.useId();
  }, l.useImperativeHandle = function(t, n, s) {
    return y.H.useImperativeHandle(t, n, s);
  }, l.useInsertionEffect = function(t, n) {
    return y.H.useInsertionEffect(t, n);
  }, l.useLayoutEffect = function(t, n) {
    return y.H.useLayoutEffect(t, n);
  }, l.useMemo = function(t, n) {
    return y.H.useMemo(t, n);
  }, l.useOptimistic = function(t, n) {
    return y.H.useOptimistic(t, n);
  }, l.useReducer = function(t, n, s) {
    return y.H.useReducer(t, n, s);
  }, l.useRef = function(t) {
    return y.H.useRef(t);
  }, l.useState = function(t) {
    return y.H.useState(t);
  }, l.useSyncExternalStore = function(t, n, s) {
    return y.H.useSyncExternalStore(
      t,
      n,
      s
    );
  }, l.useTransition = function() {
    return y.H.useTransition();
  }, l.version = "19.2.0", l;
}
var le = { exports: {} };
/**
 * @license React
 * react.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
le.exports;
var De;
function Qe() {
  return De || (De = 1, (function(b, i) {
    process.env.NODE_ENV !== "production" && (function() {
      function j(e, r) {
        Object.defineProperty(w.prototype, e, {
          get: function() {
            console.warn(
              "%s(...) is deprecated in plain JavaScript React classes. %s",
              r[0],
              r[1]
            );
          }
        });
      }
      function I(e) {
        return e === null || typeof e != "object" ? null : (e = Re && e[Re] || e["@@iterator"], typeof e == "function" ? e : null);
      }
      function O(e, r) {
        e = (e = e.constructor) && (e.displayName || e.name) || "ReactClass";
        var o = e + "." + r;
        we[o] || (console.error(
          "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
          r,
          e
        ), we[o] = !0);
      }
      function w(e, r, o) {
        this.props = e, this.context = r, this.refs = ye, this.updater = o || Te;
      }
      function Y() {
      }
      function P(e, r, o) {
        this.props = e, this.context = r, this.refs = ye, this.updater = o || Te;
      }
      function J() {
      }
      function ue(e) {
        return "" + e;
      }
      function L(e) {
        try {
          ue(e);
          var r = !1;
        } catch {
          r = !0;
        }
        if (r) {
          r = console;
          var o = r.error, u = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
          return o.call(
            r,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            u
          ), ue(e);
        }
      }
      function U(e) {
        if (e == null) return null;
        if (typeof e == "function")
          return e.$$typeof === qe ? null : e.displayName || e.name || null;
        if (typeof e == "string") return e;
        switch (e) {
          case t:
            return "Fragment";
          case s:
            return "Profiler";
          case n:
            return "StrictMode";
          case f:
            return "Suspense";
          case T:
            return "SuspenseList";
          case ge:
            return "Activity";
        }
        if (typeof e == "object")
          switch (typeof e.tag == "number" && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), e.$$typeof) {
            case oe:
              return "Portal";
            case d:
              return e.displayName || "Context";
            case a:
              return (e._context.displayName || "Context") + ".Consumer";
            case E:
              var r = e.render;
              return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
            case R:
              return r = e.displayName || null, r !== null ? r : U(e.type) || "Memo";
            case W:
              r = e._payload, e = e._init;
              try {
                return U(e(r));
              } catch {
              }
          }
        return null;
      }
      function z(e) {
        if (e === t) return "<>";
        if (typeof e == "object" && e !== null && e.$$typeof === W)
          return "<...>";
        try {
          var r = U(e);
          return r ? "<" + r + ">" : "<...>";
        } catch {
          return "<...>";
        }
      }
      function H() {
        var e = _.A;
        return e === null ? null : e.getOwner();
      }
      function G() {
        return Error("react-stack-top-frame");
      }
      function ee(e) {
        if (pe.call(e, "key")) {
          var r = Object.getOwnPropertyDescriptor(e, "key").get;
          if (r && r.isReactWarning) return !1;
        }
        return e.key !== void 0;
      }
      function Z(e, r) {
        function o() {
          Ae || (Ae = !0, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            r
          ));
        }
        o.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: o,
          configurable: !0
        });
      }
      function D() {
        var e = U(this.type);
        return Ce[e] || (Ce[e] = !0, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        )), e = this.props.ref, e !== void 0 ? e : null;
      }
      function F(e, r, o, u, c, m) {
        var p = o.ref;
        return e = {
          $$typeof: q,
          type: e,
          key: r,
          props: o,
          _owner: u
        }, (p !== void 0 ? p : null) !== null ? Object.defineProperty(e, "ref", {
          enumerable: !1,
          get: D
        }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: 0
        }), Object.defineProperty(e, "_debugInfo", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: null
        }), Object.defineProperty(e, "_debugStack", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: c
        }), Object.defineProperty(e, "_debugTask", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: m
        }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
      }
      function te(e, r) {
        return r = F(
          e.type,
          r,
          e.props,
          e._owner,
          e._debugStack,
          e._debugTask
        ), e._store && (r._store.validated = e._store.validated), r;
      }
      function B(e) {
        N(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e !== null && e.$$typeof === W && (e._payload.status === "fulfilled" ? N(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
      }
      function N(e) {
        return typeof e == "object" && e !== null && e.$$typeof === q;
      }
      function re(e) {
        var r = { "=": "=0", ":": "=2" };
        return "$" + e.replace(/[=:]/g, function(o) {
          return r[o];
        });
      }
      function y(e, r) {
        return typeof e == "object" && e !== null && e.key != null ? (L(e.key), re("" + e.key)) : r.toString(36);
      }
      function se(e) {
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw e.reason;
          default:
            switch (typeof e.status == "string" ? e.then(J, J) : (e.status = "pending", e.then(
              function(r) {
                e.status === "pending" && (e.status = "fulfilled", e.value = r);
              },
              function(r) {
                e.status === "pending" && (e.status = "rejected", e.reason = r);
              }
            )), e.status) {
              case "fulfilled":
                return e.value;
              case "rejected":
                throw e.reason;
            }
        }
        throw e;
      }
      function k(e, r, o, u, c) {
        var m = typeof e;
        (m === "undefined" || m === "boolean") && (e = null);
        var p = !1;
        if (e === null) p = !0;
        else
          switch (m) {
            case "bigint":
            case "string":
            case "number":
              p = !0;
              break;
            case "object":
              switch (e.$$typeof) {
                case q:
                case oe:
                  p = !0;
                  break;
                case W:
                  return p = e._init, k(
                    p(e._payload),
                    r,
                    o,
                    u,
                    c
                  );
              }
          }
        if (p) {
          p = e, c = c(p);
          var g = u === "" ? "." + y(p, 0) : u;
          return Oe(c) ? (o = "", g != null && (o = g.replace(Pe, "$&/") + "/"), k(c, r, o, "", function(K) {
            return K;
          })) : c != null && (N(c) && (c.key != null && (p && p.key === c.key || L(c.key)), o = te(
            c,
            o + (c.key == null || p && p.key === c.key ? "" : ("" + c.key).replace(
              Pe,
              "$&/"
            ) + "/") + g
          ), u !== "" && p != null && N(p) && p.key == null && p._store && !p._store.validated && (o._store.validated = 2), c = o), r.push(c)), 1;
        }
        if (p = 0, g = u === "" ? "." : u + ":", Oe(e))
          for (var v = 0; v < e.length; v++)
            u = e[v], m = g + y(u, v), p += k(
              u,
              r,
              o,
              m,
              c
            );
        else if (v = I(e), typeof v == "function")
          for (v === e.entries && (je || console.warn(
            "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
          ), je = !0), e = v.call(e), v = 0; !(u = e.next()).done; )
            u = u.value, m = g + y(u, v++), p += k(
              u,
              r,
              o,
              m,
              c
            );
        else if (m === "object") {
          if (typeof e.then == "function")
            return k(
              se(e),
              r,
              o,
              u,
              c
            );
          throw r = String(e), Error(
            "Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return p;
      }
      function Q(e, r, o) {
        if (e == null) return e;
        var u = [], c = 0;
        return k(e, u, "", "", function(m) {
          return r.call(o, m, c++);
        }), u;
      }
      function ne(e) {
        if (e._status === -1) {
          var r = e._ioInfo;
          r != null && (r.start = r.end = performance.now()), r = e._result;
          var o = r();
          if (o.then(
            function(c) {
              if (e._status === 0 || e._status === -1) {
                e._status = 1, e._result = c;
                var m = e._ioInfo;
                m != null && (m.end = performance.now()), o.status === void 0 && (o.status = "fulfilled", o.value = c);
              }
            },
            function(c) {
              if (e._status === 0 || e._status === -1) {
                e._status = 2, e._result = c;
                var m = e._ioInfo;
                m != null && (m.end = performance.now()), o.status === void 0 && (o.status = "rejected", o.reason = c);
              }
            }
          ), r = e._ioInfo, r != null) {
            r.value = o;
            var u = o.displayName;
            typeof u == "string" && (r.name = u);
          }
          e._status === -1 && (e._status = 0, e._result = o);
        }
        if (e._status === 1)
          return r = e._result, r === void 0 && console.error(
            `lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,
            r
          ), "default" in r || console.error(
            `lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,
            r
          ), r.default;
        throw e._result;
      }
      function h() {
        var e = _.H;
        return e === null && console.error(
          `Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`
        ), e;
      }
      function V() {
        _.asyncTransitions--;
      }
      function x(e) {
        if (de === null)
          try {
            var r = ("require" + Math.random()).slice(0, 7);
            de = (b && b[r]).call(
              b,
              "timers"
            ).setImmediate;
          } catch {
            de = function(u) {
              Me === !1 && (Me = !0, typeof MessageChannel > "u" && console.error(
                "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
              ));
              var c = new MessageChannel();
              c.port1.onmessage = u, c.port2.postMessage(void 0);
            };
          }
        return de(e);
      }
      function M(e) {
        return 1 < e.length && typeof AggregateError == "function" ? new AggregateError(e) : e[0];
      }
      function A(e, r) {
        r !== _e - 1 && console.error(
          "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
        ), _e = r;
      }
      function $(e, r, o) {
        var u = _.actQueue;
        if (u !== null)
          if (u.length !== 0)
            try {
              X(u), x(function() {
                return $(e, r, o);
              });
              return;
            } catch (c) {
              _.thrownErrors.push(c);
            }
          else _.actQueue = null;
        0 < _.thrownErrors.length ? (u = M(_.thrownErrors), _.thrownErrors.length = 0, o(u)) : r(e);
      }
      function X(e) {
        if (!he) {
          he = !0;
          var r = 0;
          try {
            for (; r < e.length; r++) {
              var o = e[r];
              do {
                _.didUsePromise = !1;
                var u = o(!1);
                if (u !== null) {
                  if (_.didUsePromise) {
                    e[r] = o, e.splice(0, r);
                    return;
                  }
                  o = u;
                } else break;
              } while (!0);
            }
            e.length = 0;
          } catch (c) {
            e.splice(0, r + 1), _.thrownErrors.push(c);
          } finally {
            he = !1;
          }
        }
      }
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var q = Symbol.for("react.transitional.element"), oe = Symbol.for("react.portal"), t = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.consumer"), d = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), f = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), R = Symbol.for("react.memo"), W = Symbol.for("react.lazy"), ge = Symbol.for("react.activity"), Re = Symbol.iterator, we = {}, Te = {
        isMounted: function() {
          return !1;
        },
        enqueueForceUpdate: function(e) {
          O(e, "forceUpdate");
        },
        enqueueReplaceState: function(e) {
          O(e, "replaceState");
        },
        enqueueSetState: function(e) {
          O(e, "setState");
        }
      }, be = Object.assign, ye = {};
      Object.freeze(ye), w.prototype.isReactComponent = {}, w.prototype.setState = function(e, r) {
        if (typeof e != "object" && typeof e != "function" && e != null)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, e, r, "setState");
      }, w.prototype.forceUpdate = function(e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
      };
      var C = {
        isMounted: [
          "isMounted",
          "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
        ],
        replaceState: [
          "replaceState",
          "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
        ]
      };
      for (ce in C)
        C.hasOwnProperty(ce) && j(ce, C[ce]);
      Y.prototype = w.prototype, C = P.prototype = new Y(), C.constructor = P, be(C, w.prototype), C.isPureReactComponent = !0;
      var Oe = Array.isArray, qe = Symbol.for("react.client.reference"), _ = {
        H: null,
        A: null,
        T: null,
        S: null,
        actQueue: null,
        asyncTransitions: 0,
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1,
        didUsePromise: !1,
        thrownErrors: [],
        getCurrentStack: null,
        recentlyCreatedOwnerStacks: 0
      }, pe = Object.prototype.hasOwnProperty, ke = console.createTask ? console.createTask : function() {
        return null;
      };
      C = {
        react_stack_bottom_frame: function(e) {
          return e();
        }
      };
      var Ae, Se, Ce = {}, We = C.react_stack_bottom_frame.bind(
        C,
        G
      )(), ze = ke(z(G)), je = !1, Pe = /\/+/g, Ne = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
          var r = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
            error: e
          });
          if (!window.dispatchEvent(r)) return;
        } else if (typeof process == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", e);
          return;
        }
        console.error(e);
      }, Me = !1, de = null, _e = 0, me = !1, he = !1, $e = typeof queueMicrotask == "function" ? function(e) {
        queueMicrotask(function() {
          return queueMicrotask(e);
        });
      } : x;
      C = Object.freeze({
        __proto__: null,
        c: function(e) {
          return h().useMemoCache(e);
        }
      });
      var ce = {
        map: Q,
        forEach: function(e, r, o) {
          Q(
            e,
            function() {
              r.apply(this, arguments);
            },
            o
          );
        },
        count: function(e) {
          var r = 0;
          return Q(e, function() {
            r++;
          }), r;
        },
        toArray: function(e) {
          return Q(e, function(r) {
            return r;
          }) || [];
        },
        only: function(e) {
          if (!N(e))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return e;
        }
      };
      i.Activity = ge, i.Children = ce, i.Component = w, i.Fragment = t, i.Profiler = s, i.PureComponent = P, i.StrictMode = n, i.Suspense = f, i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = _, i.__COMPILER_RUNTIME = C, i.act = function(e) {
        var r = _.actQueue, o = _e;
        _e++;
        var u = _.actQueue = r !== null ? r : [], c = !1;
        try {
          var m = e();
        } catch (v) {
          _.thrownErrors.push(v);
        }
        if (0 < _.thrownErrors.length)
          throw A(r, o), e = M(_.thrownErrors), _.thrownErrors.length = 0, e;
        if (m !== null && typeof m == "object" && typeof m.then == "function") {
          var p = m;
          return $e(function() {
            c || me || (me = !0, console.error(
              "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
            ));
          }), {
            then: function(v, K) {
              c = !0, p.then(
                function(ae) {
                  if (A(r, o), o === 0) {
                    try {
                      X(u), x(function() {
                        return $(
                          ae,
                          v,
                          K
                        );
                      });
                    } catch (Ze) {
                      _.thrownErrors.push(Ze);
                    }
                    if (0 < _.thrownErrors.length) {
                      var Ge = M(
                        _.thrownErrors
                      );
                      _.thrownErrors.length = 0, K(Ge);
                    }
                  } else v(ae);
                },
                function(ae) {
                  A(r, o), 0 < _.thrownErrors.length && (ae = M(
                    _.thrownErrors
                  ), _.thrownErrors.length = 0), K(ae);
                }
              );
            }
          };
        }
        var g = m;
        if (A(r, o), o === 0 && (X(u), u.length !== 0 && $e(function() {
          c || me || (me = !0, console.error(
            "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
          ));
        }), _.actQueue = null), 0 < _.thrownErrors.length)
          throw e = M(_.thrownErrors), _.thrownErrors.length = 0, e;
        return {
          then: function(v, K) {
            c = !0, o === 0 ? (_.actQueue = u, x(function() {
              return $(
                g,
                v,
                K
              );
            })) : v(g);
          }
        };
      }, i.cache = function(e) {
        return function() {
          return e.apply(null, arguments);
        };
      }, i.cacheSignal = function() {
        return null;
      }, i.captureOwnerStack = function() {
        var e = _.getCurrentStack;
        return e === null ? null : e();
      }, i.cloneElement = function(e, r, o) {
        if (e == null)
          throw Error(
            "The argument must be a React element, but you passed " + e + "."
          );
        var u = be({}, e.props), c = e.key, m = e._owner;
        if (r != null) {
          var p;
          e: {
            if (pe.call(r, "ref") && (p = Object.getOwnPropertyDescriptor(
              r,
              "ref"
            ).get) && p.isReactWarning) {
              p = !1;
              break e;
            }
            p = r.ref !== void 0;
          }
          p && (m = H()), ee(r) && (L(r.key), c = "" + r.key);
          for (g in r)
            !pe.call(r, g) || g === "key" || g === "__self" || g === "__source" || g === "ref" && r.ref === void 0 || (u[g] = r[g]);
        }
        var g = arguments.length - 2;
        if (g === 1) u.children = o;
        else if (1 < g) {
          p = Array(g);
          for (var v = 0; v < g; v++)
            p[v] = arguments[v + 2];
          u.children = p;
        }
        for (u = F(
          e.type,
          c,
          u,
          m,
          e._debugStack,
          e._debugTask
        ), c = 2; c < arguments.length; c++)
          B(arguments[c]);
        return u;
      }, i.createContext = function(e) {
        return e = {
          $$typeof: d,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        }, e.Provider = e, e.Consumer = {
          $$typeof: a,
          _context: e
        }, e._currentRenderer = null, e._currentRenderer2 = null, e;
      }, i.createElement = function(e, r, o) {
        for (var u = 2; u < arguments.length; u++)
          B(arguments[u]);
        u = {};
        var c = null;
        if (r != null)
          for (v in Se || !("__self" in r) || "key" in r || (Se = !0, console.warn(
            "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
          )), ee(r) && (L(r.key), c = "" + r.key), r)
            pe.call(r, v) && v !== "key" && v !== "__self" && v !== "__source" && (u[v] = r[v]);
        var m = arguments.length - 2;
        if (m === 1) u.children = o;
        else if (1 < m) {
          for (var p = Array(m), g = 0; g < m; g++)
            p[g] = arguments[g + 2];
          Object.freeze && Object.freeze(p), u.children = p;
        }
        if (e && e.defaultProps)
          for (v in m = e.defaultProps, m)
            u[v] === void 0 && (u[v] = m[v]);
        c && Z(
          u,
          typeof e == "function" ? e.displayName || e.name || "Unknown" : e
        );
        var v = 1e4 > _.recentlyCreatedOwnerStacks++;
        return F(
          e,
          c,
          u,
          H(),
          v ? Error("react-stack-top-frame") : We,
          v ? ke(z(e)) : ze
        );
      }, i.createRef = function() {
        var e = { current: null };
        return Object.seal(e), e;
      }, i.forwardRef = function(e) {
        e != null && e.$$typeof === R ? console.error(
          "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
        ) : typeof e != "function" ? console.error(
          "forwardRef requires a render function but was given %s.",
          e === null ? "null" : typeof e
        ) : e.length !== 0 && e.length !== 2 && console.error(
          "forwardRef render functions accept exactly two parameters: props and ref. %s",
          e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
        ), e != null && e.defaultProps != null && console.error(
          "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
        );
        var r = { $$typeof: E, render: e }, o;
        return Object.defineProperty(r, "displayName", {
          enumerable: !1,
          configurable: !0,
          get: function() {
            return o;
          },
          set: function(u) {
            o = u, e.name || e.displayName || (Object.defineProperty(e, "name", { value: u }), e.displayName = u);
          }
        }), r;
      }, i.isValidElement = N, i.lazy = function(e) {
        e = { _status: -1, _result: e };
        var r = {
          $$typeof: W,
          _payload: e,
          _init: ne
        }, o = {
          name: "lazy",
          start: -1,
          end: -1,
          value: null,
          owner: null,
          debugStack: Error("react-stack-top-frame"),
          debugTask: console.createTask ? console.createTask("lazy()") : null
        };
        return e._ioInfo = o, r._debugInfo = [{ awaited: o }], r;
      }, i.memo = function(e, r) {
        e == null && console.error(
          "memo: The first argument must be a component. Instead received: %s",
          e === null ? "null" : typeof e
        ), r = {
          $$typeof: R,
          type: e,
          compare: r === void 0 ? null : r
        };
        var o;
        return Object.defineProperty(r, "displayName", {
          enumerable: !1,
          configurable: !0,
          get: function() {
            return o;
          },
          set: function(u) {
            o = u, e.name || e.displayName || (Object.defineProperty(e, "name", { value: u }), e.displayName = u);
          }
        }), r;
      }, i.startTransition = function(e) {
        var r = _.T, o = {};
        o._updatedFibers = /* @__PURE__ */ new Set(), _.T = o;
        try {
          var u = e(), c = _.S;
          c !== null && c(o, u), typeof u == "object" && u !== null && typeof u.then == "function" && (_.asyncTransitions++, u.then(V, V), u.then(J, Ne));
        } catch (m) {
          Ne(m);
        } finally {
          r === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          )), r !== null && o.types !== null && (r.types !== null && r.types !== o.types && console.error(
            "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
          ), r.types = o.types), _.T = r;
        }
      }, i.unstable_useCacheRefresh = function() {
        return h().useCacheRefresh();
      }, i.use = function(e) {
        return h().use(e);
      }, i.useActionState = function(e, r, o) {
        return h().useActionState(
          e,
          r,
          o
        );
      }, i.useCallback = function(e, r) {
        return h().useCallback(e, r);
      }, i.useContext = function(e) {
        var r = h();
        return e.$$typeof === a && console.error(
          "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
        ), r.useContext(e);
      }, i.useDebugValue = function(e, r) {
        return h().useDebugValue(e, r);
      }, i.useDeferredValue = function(e, r) {
        return h().useDeferredValue(e, r);
      }, i.useEffect = function(e, r) {
        return e == null && console.warn(
          "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        ), h().useEffect(e, r);
      }, i.useEffectEvent = function(e) {
        return h().useEffectEvent(e);
      }, i.useId = function() {
        return h().useId();
      }, i.useImperativeHandle = function(e, r, o) {
        return h().useImperativeHandle(e, r, o);
      }, i.useInsertionEffect = function(e, r) {
        return e == null && console.warn(
          "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        ), h().useInsertionEffect(e, r);
      }, i.useLayoutEffect = function(e, r) {
        return e == null && console.warn(
          "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        ), h().useLayoutEffect(e, r);
      }, i.useMemo = function(e, r) {
        return h().useMemo(e, r);
      }, i.useOptimistic = function(e, r) {
        return h().useOptimistic(e, r);
      }, i.useReducer = function(e, r, o) {
        return h().useReducer(e, r, o);
      }, i.useRef = function(e) {
        return h().useRef(e);
      }, i.useState = function(e) {
        return h().useState(e);
      }, i.useSyncExternalStore = function(e, r, o) {
        return h().useSyncExternalStore(
          e,
          r,
          o
        );
      }, i.useTransition = function() {
        return h().useTransition();
      }, i.version = "19.2.0", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  })(le, le.exports)), le.exports;
}
var xe;
function He() {
  return xe || (xe = 1, process.env.NODE_ENV === "production" ? Ee.exports = Be() : Ee.exports = Qe()), Ee.exports;
}
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ie;
function Ve() {
  return Ie || (Ie = 1, process.env.NODE_ENV !== "production" && (function() {
    function b(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === ne ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Z:
          return "Fragment";
        case F:
          return "Profiler";
        case D:
          return "StrictMode";
        case re:
          return "Suspense";
        case y:
          return "SuspenseList";
        case Q:
          return "Activity";
      }
      if (typeof t == "object")
        switch (typeof t.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), t.$$typeof) {
          case ee:
            return "Portal";
          case B:
            return t.displayName || "Context";
          case te:
            return (t._context.displayName || "Context") + ".Consumer";
          case N:
            var n = t.render;
            return t = t.displayName, t || (t = n.displayName || n.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
          case se:
            return n = t.displayName || null, n !== null ? n : b(t.type) || "Memo";
          case k:
            n = t._payload, t = t._init;
            try {
              return b(t(n));
            } catch {
            }
        }
      return null;
    }
    function i(t) {
      return "" + t;
    }
    function j(t) {
      try {
        i(t);
        var n = !1;
      } catch {
        n = !0;
      }
      if (n) {
        n = console;
        var s = n.error, a = typeof Symbol == "function" && Symbol.toStringTag && t[Symbol.toStringTag] || t.constructor.name || "Object";
        return s.call(
          n,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          a
        ), i(t);
      }
    }
    function I(t) {
      if (t === Z) return "<>";
      if (typeof t == "object" && t !== null && t.$$typeof === k)
        return "<...>";
      try {
        var n = b(t);
        return n ? "<" + n + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function O() {
      var t = h.A;
      return t === null ? null : t.getOwner();
    }
    function w() {
      return Error("react-stack-top-frame");
    }
    function Y(t) {
      if (V.call(t, "key")) {
        var n = Object.getOwnPropertyDescriptor(t, "key").get;
        if (n && n.isReactWarning) return !1;
      }
      return t.key !== void 0;
    }
    function P(t, n) {
      function s() {
        A || (A = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          n
        ));
      }
      s.isReactWarning = !0, Object.defineProperty(t, "key", {
        get: s,
        configurable: !0
      });
    }
    function J() {
      var t = b(this.type);
      return $[t] || ($[t] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), t = this.props.ref, t !== void 0 ? t : null;
    }
    function ue(t, n, s, a, d, E) {
      var f = s.ref;
      return t = {
        $$typeof: G,
        type: t,
        key: n,
        props: s,
        _owner: a
      }, (f !== void 0 ? f : null) !== null ? Object.defineProperty(t, "ref", {
        enumerable: !1,
        get: J
      }) : Object.defineProperty(t, "ref", { enumerable: !1, value: null }), t._store = {}, Object.defineProperty(t._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(t, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(t, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: d
      }), Object.defineProperty(t, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: E
      }), Object.freeze && (Object.freeze(t.props), Object.freeze(t)), t;
    }
    function L(t, n, s, a, d, E) {
      var f = n.children;
      if (f !== void 0)
        if (a)
          if (x(f)) {
            for (a = 0; a < f.length; a++)
              U(f[a]);
            Object.freeze && Object.freeze(f);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else U(f);
      if (V.call(n, "key")) {
        f = b(t);
        var T = Object.keys(n).filter(function(W) {
          return W !== "key";
        });
        a = 0 < T.length ? "{key: someKey, " + T.join(": ..., ") + ": ...}" : "{key: someKey}", oe[f + a] || (T = 0 < T.length ? "{" + T.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          a,
          f,
          T,
          f
        ), oe[f + a] = !0);
      }
      if (f = null, s !== void 0 && (j(s), f = "" + s), Y(n) && (j(n.key), f = "" + n.key), "key" in n) {
        s = {};
        for (var R in n)
          R !== "key" && (s[R] = n[R]);
      } else s = n;
      return f && P(
        s,
        typeof t == "function" ? t.displayName || t.name || "Unknown" : t
      ), ue(
        t,
        f,
        s,
        O(),
        d,
        E
      );
    }
    function U(t) {
      z(t) ? t._store && (t._store.validated = 1) : typeof t == "object" && t !== null && t.$$typeof === k && (t._payload.status === "fulfilled" ? z(t._payload.value) && t._payload.value._store && (t._payload.value._store.validated = 1) : t._store && (t._store.validated = 1));
    }
    function z(t) {
      return typeof t == "object" && t !== null && t.$$typeof === G;
    }
    var H = He(), G = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), Z = Symbol.for("react.fragment"), D = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), te = Symbol.for("react.consumer"), B = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), y = Symbol.for("react.suspense_list"), se = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), Q = Symbol.for("react.activity"), ne = Symbol.for("react.client.reference"), h = H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = Object.prototype.hasOwnProperty, x = Array.isArray, M = console.createTask ? console.createTask : function() {
      return null;
    };
    H = {
      react_stack_bottom_frame: function(t) {
        return t();
      }
    };
    var A, $ = {}, X = H.react_stack_bottom_frame.bind(
      H,
      w
    )(), q = M(I(w)), oe = {};
    fe.Fragment = Z, fe.jsx = function(t, n, s) {
      var a = 1e4 > h.recentlyCreatedOwnerStacks++;
      return L(
        t,
        n,
        s,
        !1,
        a ? Error("react-stack-top-frame") : X,
        a ? M(I(t)) : q
      );
    }, fe.jsxs = function(t, n, s) {
      var a = 1e4 > h.recentlyCreatedOwnerStacks++;
      return L(
        t,
        n,
        s,
        !0,
        a ? Error("react-stack-top-frame") : X,
        a ? M(I(t)) : q
      );
    };
  })()), fe;
}
var Ue;
function Xe() {
  return Ue || (Ue = 1, process.env.NODE_ENV === "production" ? ve.exports = Fe() : ve.exports = Ve()), ve.exports;
}
var S = Xe(), Ke = He();
const Je = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20aria-hidden='true'%20role='img'%20class='iconify%20iconify--logos'%20width='35.93'%20height='32'%20preserveAspectRatio='xMidYMid%20meet'%20viewBox='0%200%20256%20228'%3e%3cpath%20fill='%2300D8FF'%20d='M210.483%2073.824a171.49%20171.49%200%200%200-8.24-2.597c.465-1.9.893-3.777%201.273-5.621c6.238-30.281%202.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254%2019.526a171.23%20171.23%200%200%200-6.375%205.848a155.866%20155.866%200%200%200-4.241-3.917C100.759%203.829%2077.587-4.822%2063.673%203.233C50.33%2010.957%2046.379%2033.89%2051.995%2062.588a170.974%20170.974%200%200%200%201.892%208.48c-3.28.932-6.445%201.924-9.474%202.98C17.309%2083.498%200%2098.307%200%20113.668c0%2015.865%2018.582%2031.778%2046.812%2041.427a145.52%20145.52%200%200%200%206.921%202.165a167.467%20167.467%200%200%200-2.01%209.138c-5.354%2028.2-1.173%2050.591%2012.134%2058.266c13.744%207.926%2036.812-.22%2059.273-19.855a145.567%20145.567%200%200%200%205.342-4.923a168.064%20168.064%200%200%200%206.92%206.314c21.758%2018.722%2043.246%2026.282%2056.54%2018.586c13.731-7.949%2018.194-32.003%2012.4-61.268a145.016%20145.016%200%200%200-1.535-6.842c1.62-.48%203.21-.974%204.76-1.488c29.348-9.723%2048.443-25.443%2048.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365%2070.984c-1.4.463-2.836.91-4.3%201.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11%209.31-21.767%2012.459-31.957c2.619.758%205.16%201.557%207.61%202.4c23.69%208.156%2038.14%2020.213%2038.14%2029.504c0%209.896-15.606%2022.743-40.946%2031.14Zm-10.514%2020.834c2.562%2012.94%202.927%2024.64%201.23%2033.787c-1.524%208.219-4.59%2013.698-8.382%2015.893c-8.067%204.67-25.32-1.4-43.927-17.412a156.726%20156.726%200%200%201-6.437-5.87c7.214-7.889%2014.423-17.06%2021.459-27.246c12.376-1.098%2024.068-2.894%2034.671-5.345a134.17%20134.17%200%200%201%201.386%206.193ZM87.276%20214.515c-7.882%202.783-14.16%202.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923%20156.923%200%200%201%201.869-8.499c10.486%202.32%2022.093%203.988%2034.498%204.994c7.084%209.967%2014.501%2019.128%2021.976%2027.15a134.668%20134.668%200%200%201-4.877%204.492c-9.933%208.682-19.886%2014.842-28.658%2017.94ZM50.35%20144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322%2013.897-21.212%2037.076-29.293c2.813-.98%205.757-1.905%208.812-2.773c3.204%2010.42%207.406%2021.315%2012.477%2032.332c-5.137%2011.18-9.399%2022.249-12.634%2032.792a134.718%20134.718%200%200%201-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134%206.425-47.789c8.564-4.958%2027.502%202.111%2047.463%2019.835a144.318%20144.318%200%200%201%203.841%203.545c-7.438%207.987-14.787%2017.08-21.808%2026.988c-12.04%201.116-23.565%202.908-34.161%205.309a160.342%20160.342%200%200%201-1.76-7.887Zm110.427%2027.268a347.8%20347.8%200%200%200-7.785-12.803c8.168%201.033%2015.994%202.404%2023.343%204.08c-2.206%207.072-4.956%2014.465-8.193%2022.045a381.151%20381.151%200%200%200-7.365-13.322Zm-45.032-43.861c5.044%205.465%2010.096%2011.566%2015.065%2018.186a322.04%20322.04%200%200%200-30.257-.006c4.974-6.559%2010.069-12.652%2015.192-18.18ZM82.802%2087.83a323.167%20323.167%200%200%200-7.227%2013.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634%2015.093-2.97%2023.209-3.984a321.524%20321.524%200%200%200-7.848%2012.897Zm8.081%2065.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3%205.045-14.885%208.298-22.6a321.187%20321.187%200%200%200%207.257%2013.246c2.594%204.48%205.28%208.868%208.038%2013.147Zm37.542%2031.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192%209.899.29%2014.978.29c5.218%200%2010.376-.117%2015.453-.343c-4.985%206.774-10.018%2012.97-15.028%2018.486Zm52.198-57.817c3.422%207.8%206.306%2015.345%208.596%2022.52c-7.422%201.694-15.436%203.058-23.88%204.071a382.417%20382.417%200%200%200%207.859-13.026a347.403%20347.403%200%200%200%207.425-13.565Zm-16.898%208.101a358.557%20358.557%200%200%201-12.281%2019.815a329.4%20329.4%200%200%201-23.444.823c-7.967%200-15.716-.248-23.178-.732a310.202%20310.202%200%200%201-12.513-19.846h.001a307.41%20307.41%200%200%201-10.923-20.627a310.278%20310.278%200%200%201%2010.89-20.637l-.001.001a307.318%20307.318%200%200%201%2012.413-19.761c7.613-.576%2015.42-.876%2023.31-.876H128c7.926%200%2015.743.303%2023.354.883a329.357%20329.357%200%200%201%2012.335%2019.695a358.489%20358.489%200%200%201%2011.036%2020.54a329.472%20329.472%200%200%201-11%2020.722Zm22.56-122.124c8.572%204.944%2011.906%2024.881%206.52%2051.026c-.344%201.668-.73%203.367-1.15%205.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789%20160.789%200%200%201%205.888-5.4c18.9-16.447%2036.564-22.941%2044.612-18.3ZM128%2090.808c12.625%200%2022.86%2010.235%2022.86%2022.86s-10.235%2022.86-22.86%2022.86s-22.86-10.235-22.86-22.86s10.235-22.86%2022.86-22.86Z'%3e%3c/path%3e%3c/svg%3e", et = "/vite.svg";
function tt() {
  const [b, i] = Ke.useState(0);
  return /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
    /* @__PURE__ */ S.jsxs("div", { children: [
      /* @__PURE__ */ S.jsx("a", { href: "https://vite.dev", target: "_blank", children: /* @__PURE__ */ S.jsx("img", { src: et, className: "logo", alt: "Vite logo" }) }),
      /* @__PURE__ */ S.jsx("a", { href: "https://react.dev", target: "_blank", children: /* @__PURE__ */ S.jsx("img", { src: Je, className: "logo react", alt: "React logo" }) })
    ] }),
    /* @__PURE__ */ S.jsx("h1", { children: "Vite + React" }),
    /* @__PURE__ */ S.jsxs("div", { className: "card", children: [
      /* @__PURE__ */ S.jsxs("button", { onClick: () => i((j) => j + 1), children: [
        "count is ",
        b
      ] }),
      /* @__PURE__ */ S.jsxs("p", { children: [
        "Edit ",
        /* @__PURE__ */ S.jsx("code", { children: "src/App.jsx" }),
        " and save to test HMR"
      ] })
    ] }),
    /* @__PURE__ */ S.jsx("p", { className: "read-the-docs", children: "Click on the Vite and React logos to learn more" })
  ] });
}
export {
  tt as default
};
