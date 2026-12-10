var oo = Object.defineProperty;
var ao = (e, t, n) => t in e ? oo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ue = (e, t, n) => ao(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as r, jsxs as p, Fragment as Ne } from "react/jsx-runtime";
import lo, { createContext as Dn, useState as M, useCallback as ve, useEffect as fe, useContext as jn, useMemo as ie, useRef as Te, useId as Fr } from "react";
const hn = ["light", "light-gray", "dark", "crystal", "slate-dark", "clamui-dark"], Pn = "eg_theme", Hn = Dn(void 0), lc = ({
  children: e,
  defaultTheme: t = "light-gray",
  storageKey: n = Pn,
  allowedThemes: i = hn
}) => {
  const [o, a] = M(() => {
    if (typeof window > "u") return t;
    try {
      const h = localStorage.getItem(n);
      if (h && i.includes(h))
        return h;
    } catch {
    }
    return t;
  }), l = (h) => h === "dark" || h === "clamui-dark" || h === "slate-dark" || h === "crystal", s = ve((h) => {
    if (typeof document > "u") return;
    document.documentElement.setAttribute("data-theme", h);
    const m = l(h);
    document.body && (document.body.setAttribute("data-theme", h), m ? (document.body.classList.add("dark-theme"), document.body.classList.remove("light-theme")) : (document.body.classList.add("light-theme"), document.body.classList.remove("dark-theme")));
    try {
      localStorage.setItem(n, h), (n === "mchess_theme" || h === "dark" || h === "light") && localStorage.setItem("mchess_theme", m ? "dark" : "light");
    } catch {
    }
  }, [n]);
  fe(() => {
    s(o);
  }, [o, s]);
  const d = ve((h) => {
    a(h), s(h);
  }, [s]), c = ve(() => {
    a((h) => {
      let m;
      if (i && i.length === 2)
        m = h === i[0] ? i[1] : i[0];
      else {
        const f = l(h);
        i.includes("dark") && i.includes("light") ? m = f ? "light" : "dark" : m = f ? "light-gray" : "dark";
      }
      return s(m), m;
    });
  }, [i, s]), g = ve(() => {
    a((h) => {
      const m = i && i.length > 0 ? i : hn, f = m.indexOf(h), x = m[(f + 1) % m.length];
      return s(x), x;
    });
  }, [i, s]), u = l(o);
  return /* @__PURE__ */ r(Hn.Provider, { value: { theme: o, setTheme: d, toggleTheme: c, cycleTheme: g, isDark: u, allowedThemes: i }, children: e });
}, vr = () => {
  const e = jn(Hn);
  if (!e)
    throw new Error("useTheme must be used within a ThemeProvider");
  return e;
}, sc = (e = Pn, t = "light-gray") => `
(function() {
  try {
    var saved = localStorage.getItem('${e}') || '${t}';
    document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', '${t}');
  }
})();
`.trim(), jt = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
};
let St = null;
function so() {
  return typeof window > "u" ? Promise.resolve(null) : window.firebase && window.firebase.firestore ? Promise.resolve(window.firebase) : St || (St = new Promise((e, t) => {
    function n(i) {
      return new Promise((o, a) => {
        if (document.querySelector(`script[src="${i}"]`)) {
          o();
          return;
        }
        const s = document.createElement("script");
        s.src = i, s.async = !0, s.crossOrigin = "anonymous", s.onload = () => o(), s.onerror = (d) => a(d), document.head.appendChild(s);
      });
    }
    n("https://www.gstatic.com/firebasejs/10.5.0/firebase-app-compat.js").then(() => n("https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore-compat.js")).then(() => e(window.firebase)).catch((i) => {
      St = null, t(i);
    });
  }), St);
}
let Ct = null;
function co() {
  return typeof window > "u" ? Promise.resolve(null) : window.firebase && window.firebase.auth && window.firebase.firestore ? Promise.resolve(window.firebase) : Ct || (Ct = new Promise((e, t) => {
    function n(i) {
      return new Promise((o, a) => {
        if (document.querySelector(`script[src="${i}"]`)) {
          o();
          return;
        }
        const s = document.createElement("script");
        s.src = i, s.async = !0, s.crossOrigin = "anonymous", s.onload = () => o(), s.onerror = (d) => a(d), document.head.appendChild(s);
      });
    }
    n("https://www.gstatic.com/firebasejs/10.5.0/firebase-app-compat.js").then(() => n("https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore-compat.js")).then(() => n("https://www.gstatic.com/firebasejs/10.5.0/firebase-auth-compat.js")).then(() => e(window.firebase)).catch((i) => {
      Ct = null, t(i);
    });
  }), Ct);
}
async function ut(e = jt, t, n = {}) {
  if (typeof window > "u")
    return { app: null, db: null, auth: null };
  n.includeAuth ? await co() : await so();
  const i = window.firebase;
  if (!i)
    throw new Error("[eg-web-core] Firebase SDK could not be loaded.");
  let o = null;
  if (t) {
    const s = i.apps && i.apps.find((d) => d && d.name === t);
    if (s)
      o = s;
    else if (e && e.apiKey)
      o = i.initializeApp(e, t);
    else
      throw new Error(`[eg-web-core] Cannot initialize Firebase app "${t}": valid apiKey is required.`);
  } else {
    const s = i.apps && i.apps.find((d) => d && d.name === "[DEFAULT]");
    if (s)
      o = s;
    else if (e && e.apiKey)
      o = i.initializeApp(e);
    else if (i.apps && i.apps.length > 0)
      o = i.apps[0];
    else
      throw new Error("[eg-web-core] Cannot initialize default Firebase app: valid apiKey is required.");
  }
  const a = o.firestore ? o.firestore() : null, l = n.includeAuth && o.auth || o.auth ? o.auth() : null;
  return window.firebaseApp = o, a && (window.db = a), { app: o, db: a, auth: l };
}
async function po(e = jt, t) {
  const { db: n } = await ut(e, t);
  return n;
}
async function Or(e = jt, t) {
  const { auth: n } = await ut(e, t, { includeAuth: !0 });
  return n;
}
const Fn = {
  messages: "messages",
  analytics: "visitor_analytics",
  adminLockout: "admin_lockout",
  adminAuditLog: "admin_login_log"
}, On = Dn({
  config: jt,
  appName: "web-app",
  collections: Fn,
  db: null,
  isReady: !1,
  error: null
}), cc = ({
  children: e,
  config: t = jt,
  appName: n = "web-app",
  collections: i,
  autoInit: o = !0
}) => {
  const [a, l] = M(null), [s, d] = M(!1), [c, g] = M(null), u = ie(() => ({
    ...Fn,
    ...i || {}
  }), [i]);
  fe(() => {
    if (!o || !t.apiKey) return;
    let m = !0;
    return ut(t, n === "web-app" ? void 0 : n).then(({ db: f }) => {
      m && (l(f), d(!0));
    }).catch((f) => {
      m && (console.warn("[FirebaseProvider] Firebase auto-init warning:", f), g(f instanceof Error ? f : new Error(String(f))));
    }), () => {
      m = !1;
    };
  }, [t, n, o]);
  const h = ie(() => ({
    config: t,
    appName: n,
    collections: u,
    db: a,
    isReady: s,
    error: c
  }), [t, n, u, a, s, c]);
  return /* @__PURE__ */ r(On.Provider, { value: h, children: e });
}, wr = () => jn(On), Br = ({
  variant: e = "primary",
  size: t = "md",
  icon: n,
  children: i,
  className: o = "",
  style: a,
  disabled: l,
  ...s
}) => /* @__PURE__ */ p(
  "button",
  {
    type: "button",
    className: `eg-button eg-button--${e} eg-button--${t} eg-button-${e} eg-button-${t} ${o}`,
    disabled: l,
    style: a,
    ...s,
    children: [
      n && /* @__PURE__ */ r("span", { className: "eg-button__icon", style: { display: "inline-flex" }, children: n }),
      i
    ]
  }
), Je = ({
  children: e,
  variant: t = "neutral",
  size: n = "md",
  className: i = "",
  style: o
}) => /* @__PURE__ */ r(
  "span",
  {
    className: `eg-badge eg-badge--${t} eg-badge--${n} eg-badge-${t} eg-badge-${n} ${i}`,
    style: o,
    children: e
  }
), cr = ({
  isOpen: e,
  onClose: t,
  title: n,
  children: i,
  maxWidth: o = "560px",
  footer: a
}) => (fe(() => {
  const l = (s) => {
    s.key === "Escape" && t();
  };
  return e && (document.body.style.overflow = "hidden", window.addEventListener("keydown", l)), () => {
    document.body.style.overflow = "", window.removeEventListener("keydown", l);
  };
}, [e, t]), e ? /* @__PURE__ */ r(
  "div",
  {
    role: "dialog",
    "aria-modal": "true",
    className: "eg-modal-backdrop",
    onClick: (l) => {
      l.target === l.currentTarget && t();
    },
    children: /* @__PURE__ */ p("div", { className: "eg-modal-container", style: { maxWidth: o }, children: [
      n && /* @__PURE__ */ p("div", { className: "eg-modal-header", children: [
        /* @__PURE__ */ r("h3", { className: "eg-modal-header__title", children: n }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: t,
            "aria-label": "Close modal",
            className: "eg-modal-header__close",
            children: /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
              /* @__PURE__ */ r("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
              /* @__PURE__ */ r("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "eg-modal-body", children: i }),
      a && /* @__PURE__ */ r("div", { className: "eg-modal-footer", children: a })
    ] })
  }
) : null), Vn = ({
  id: e = "themeToggleBtn",
  className: t = "",
  size: n = "md",
  showLabel: i = !1,
  mode: o = "auto"
}) => {
  const { theme: a, toggleTheme: l, cycleTheme: s, isDark: d, allowedThemes: c } = vr(), g = o === "toggle" || o === "auto" && c && c.length <= 2, u = g ? l : s, h = n === "sm" ? 18 : n === "lg" ? 24 : 20;
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      id: e,
      onClick: u,
      className: `eg-theme-toggle eg-theme-toggle--${n} ${t}`,
      title: g ? d ? "Switch to Light Theme" : "Switch to Dark Theme" : `Current theme: ${a}. Click to switch theme.`,
      "aria-label": g ? d ? "Switch to Light Theme" : "Switch to Dark Theme" : `Current theme: ${a}. Click to cycle themes.`,
      children: [
        a === "crystal" ? (
          // Crystal / Gem SVG
          /* @__PURE__ */ p(
            "svg",
            {
              width: h,
              height: h,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              style: { color: "#a855f7" },
              children: [
                /* @__PURE__ */ r("path", { d: "M6 3h12l4 6-10 12L2 9z" }),
                /* @__PURE__ */ r("path", { d: "M11 3v18" }),
                /* @__PURE__ */ r("path", { d: "M2 9h20" })
              ]
            }
          )
        ) : d ? (
          // Moon SVG
          /* @__PURE__ */ r(
            "svg",
            {
              width: h,
              height: h,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              style: { color: "#38bdf8" },
              children: /* @__PURE__ */ r("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
            }
          )
        ) : (
          // Sun SVG
          /* @__PURE__ */ p(
            "svg",
            {
              width: h,
              height: h,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              style: { color: "#f59e0b" },
              children: [
                /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "5" }),
                /* @__PURE__ */ r("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
                /* @__PURE__ */ r("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
                /* @__PURE__ */ r("line", { x1: "4.22", y1: "4.22", x2: "5.64", y2: "5.64" }),
                /* @__PURE__ */ r("line", { x1: "18.36", y1: "18.36", x2: "19.78", y2: "19.78" }),
                /* @__PURE__ */ r("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
                /* @__PURE__ */ r("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
                /* @__PURE__ */ r("line", { x1: "4.22", y1: "19.78", x2: "5.64", y2: "18.36" }),
                /* @__PURE__ */ r("line", { x1: "18.36", y1: "5.64", x2: "19.78", y2: "4.22" })
              ]
            }
          )
        ),
        i && /* @__PURE__ */ r("span", { style: { fontSize: "13px", textTransform: "capitalize", fontWeight: 500 }, children: a })
      ]
    }
  );
}, go = ({
  storageKey: e = "notifications_seen_v1",
  initialItems: t = [],
  fetchUrl: n,
  maxItems: i = 5
} = {}) => {
  const [o, a] = M(t), [l, s] = M(() => {
    if (typeof window > "u") return [];
    try {
      const m = localStorage.getItem(e);
      return m ? JSON.parse(m) : [];
    } catch {
      return [];
    }
  }), d = ve(
    (m) => {
      if (s(m), !(typeof window > "u"))
        try {
          localStorage.setItem(e, JSON.stringify(m));
        } catch (f) {
          console.warn("[useNotifications] Could not persist read notification IDs:", f);
        }
    },
    [e]
  );
  fe(() => {
    if (!n) return;
    let m = !0;
    return fetch(n).then((f) => f.ok ? f.json() : null).then((f) => {
      if (!m || !f) return;
      const x = Array.isArray(f) ? f : Array.isArray(f.news) ? f.news : Array.isArray(f.updates) ? f.updates : [];
      a(x);
    }).catch((f) => {
      console.warn("[useNotifications] Failed to fetch notification feed:", f);
    }), () => {
      m = !1;
    };
  }, [n]);
  const c = ie(() => o.slice(0, i).map((m) => {
    const f = m;
    return {
      id: m.id || String(f.version || Math.random()),
      title: m.title || String(f.title || "Update"),
      description: m.description || f.message || "",
      date: m.date || f.date || "",
      link: m.link || f.link || "",
      category: m.category || f.badge || "",
      read: l.includes(m.id)
    };
  }), [o, l, i]), g = ie(() => c.filter((m) => !m.read).length, [c]), u = ve(
    (m) => {
      l.includes(m) || d([...l, m]);
    },
    [l, d]
  ), h = ve(() => {
    const m = Array.from(/* @__PURE__ */ new Set([...l, ...o.map((f) => f.id)]));
    d(m);
  }, [o, l, d]);
  return {
    notifications: c,
    unreadCount: g,
    hasUnread: g > 0,
    markAsRead: u,
    markAllAsRead: h,
    setItems: a
  };
}, ho = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "tel:"]), Le = (e, t = "#") => {
  if (typeof e != "string" || !e.trim()) return t;
  const n = e.trim(), i = n.replace(/[\x00-\x1F\x7F-\x9F]+/g, "").trim();
  if (!i) return t;
  if (/^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,[a-zA-Z0-9+/=]+$/i.test(i))
    return n;
  if (/^(javascript|vbscript|data|blob|file):/i.test(i))
    return t;
  const o = i.indexOf(":");
  if (o !== -1) {
    const a = i.slice(0, o + 1).toLowerCase();
    if (/^[a-z][a-z0-9+.-]*:$/i.test(a) && !ho.has(a))
      return t;
  }
  return n;
}, uo = /* @__PURE__ */ new Set([
  "SCRIPT",
  "STYLE",
  "IFRAME",
  "OBJECT",
  "EMBED",
  "APPLET",
  "BASE",
  "META",
  "LINK",
  "FORM"
]), gt = (e) => {
  if (!e || typeof e != "string") return "";
  let t = e.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "").replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "").replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "").replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, "").replace(/<embed\b[^>]*>/gi, "").replace(/<applet\b[^<]*(?:(?!<\/applet>)<[^<]*)*<\/applet>/gi, "").replace(/<base\b[^>]*>/gi, "").replace(/<meta\b[^>]*>/gi, "").replace(/<link\b[^>]*>/gi, "").replace(/(?:[\s/]|&[\w#]+;)+on[a-zA-Z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, "").replace(/(href|action|formaction)\s*=\s*(['"])\s*(?:javascript|vbscript|data|blob):.*?\2/gi, '$1="#"').replace(/(src|xlink:href)\s*=\s*(['"])\s*(?:javascript|vbscript|data:(?!image\/(?:png|jpe?g|gif|webp|svg\+xml);base64,)|blob):.*?\2/gi, '$1="#"');
  if (typeof window < "u" && typeof DOMParser < "u")
    try {
      const i = new DOMParser().parseFromString(t, "text/html"), o = (a) => {
        if (a.nodeType === Node.ELEMENT_NODE) {
          const s = a, d = s.tagName.toUpperCase();
          if (uo.has(d)) {
            s.remove();
            return;
          }
          const c = Array.from(s.attributes);
          for (const g of c) {
            const u = g.name.toLowerCase(), h = g.value;
            if (u.startsWith("on")) {
              s.removeAttribute(g.name);
              continue;
            }
            ["href", "src", "action", "formaction", "xlink:href"].includes(u) && Le(h, "#") === "#" && s.setAttribute(g.name, "#"), u === "style" && /(expression|javascript:|url\(["']?data:)/i.test(h) && s.removeAttribute("style");
          }
        }
        let l = a.firstChild;
        for (; l; ) {
          const s = l.nextSibling;
          o(l), l = s;
        }
      };
      return o(i.body), i.body.innerHTML;
    } catch {
      return t;
    }
  return t;
}, fo = ({
  storageKey: e = "eg_seen_updates",
  fetchUrl: t = "data/updates.json",
  items: n,
  allUpdatesUrl: i = "updates",
  onNavigate: o
}) => {
  const [a, l] = M(!1), [s, d] = M({}), c = Te(null), { isDark: g } = vr(), u = go({
    storageKey: e,
    fetchUrl: t
  }), h = n || u.notifications, m = n ? n.filter((y) => !y.read).length : u.unreadCount, f = u.markAsRead, x = u.markAllAsRead, k = () => {
    if (!c.current) return {};
    const y = c.current.getBoundingClientRect(), b = typeof window < "u" ? window.innerWidth : 1024, C = Math.min(360, b - 24);
    if (b <= 768 || y.right - 320 < 12) {
      const $ = y.bottom + 8, _ = Math.max(12, Math.min(b - C - 12, y.right - C));
      return {
        position: "fixed",
        top: `${$}px`,
        left: `${_}px`,
        right: "auto",
        width: `${C}px`,
        maxWidth: "calc(100vw - 24px)",
        zIndex: 9999
      };
    } else
      return {
        position: "absolute",
        top: "calc(100% + 10px)",
        right: 0,
        left: "auto",
        width: "320px",
        maxWidth: "90vw",
        zIndex: 1e3
      };
  }, v = () => {
    a ? l(!1) : (d(k()), l(!0));
  };
  return fe(() => {
    if (!a) return;
    const y = () => {
      d(k());
    };
    return y(), window.addEventListener("resize", y), window.addEventListener("scroll", y, !0), () => {
      window.removeEventListener("resize", y), window.removeEventListener("scroll", y, !0);
    };
  }, [a]), fe(() => {
    const y = (b) => {
      c.current && !c.current.contains(b.target) && l(!1);
    };
    return a && document.addEventListener("mousedown", y), () => {
      document.removeEventListener("mousedown", y);
    };
  }, [a]), /* @__PURE__ */ p("div", { ref: c, className: "header-notify-wrapper eg-notify-wrapper", style: { position: "relative", display: "inline-block" }, children: [
    /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        id: "headerNotifyBtn",
        className: "header-cta-btn cta-notify eg-notify-bell-btn",
        onClick: v,
        "aria-label": "View notifications",
        "aria-expanded": a,
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px",
          background: "transparent",
          border: "1px solid var(--eg-border-subtle, rgba(255, 255, 255, 0.12))",
          borderRadius: "var(--eg-radius-md, 8px)",
          color: "var(--eg-text-primary, inherit)",
          cursor: "pointer",
          transition: "all var(--eg-transition-fast, 150ms)"
        },
        onMouseEnter: (y) => {
          y.currentTarget.style.borderColor = "var(--eg-border-hover, #10b981)", y.currentTarget.style.backgroundColor = "var(--eg-bg-surface-hover, rgba(255, 255, 255, 0.05))";
        },
        onMouseLeave: (y) => {
          y.currentTarget.style.borderColor = "var(--eg-border-subtle, rgba(255, 255, 255, 0.12))", y.currentTarget.style.backgroundColor = "transparent";
        },
        children: [
          /* @__PURE__ */ p(
            "svg",
            {
              width: "20",
              height: "20",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                /* @__PURE__ */ r("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
                /* @__PURE__ */ r("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
              ]
            }
          ),
          m > 0 && /* @__PURE__ */ r(
            "span",
            {
              id: "headerNotifyBadge",
              className: "notify-badge unread-pulse",
              style: {
                position: "absolute",
                top: "-4px",
                right: "-4px",
                background: "#ef4444",
                color: "#ffffff",
                fontSize: "11px",
                fontWeight: 700,
                minWidth: "18px",
                height: "18px",
                lineHeight: "18px",
                borderRadius: "9999px",
                textAlign: "center",
                padding: "0 4px",
                boxShadow: "0 0 8px rgba(239, 68, 68, 0.6)"
              },
              children: m > 9 ? "9+" : m
            }
          )
        ]
      }
    ),
    a && /* @__PURE__ */ p(
      "div",
      {
        id: "headerNotifyDropdown",
        className: "notify-dropdown eg-notify-dropdown",
        role: "region",
        "aria-label": "Recent notifications",
        style: {
          position: "absolute",
          right: 0,
          top: "calc(100% + 10px)",
          width: "320px",
          maxWidth: "90vw",
          ...s,
          background: "var(--eg-bg-surface-elevated, #ffffff)",
          border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
          borderRadius: "var(--eg-radius-lg, 12px)",
          boxShadow: "var(--eg-shadow-lg, 0 12px 32px rgba(0, 0, 0, 0.15))",
          overflow: "hidden",
          fontFamily: "var(--eg-font-sans, sans-serif)"
        },
        children: [
          /* @__PURE__ */ p(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
                background: "var(--eg-bg-subtle, #f1f5f9)"
              },
              children: [
                /* @__PURE__ */ r("span", { style: { fontWeight: 600, fontSize: "14px", color: "var(--eg-text-primary, #0f172a)" }, children: "What's New" }),
                m > 0 && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: x,
                    style: {
                      background: "none",
                      border: "none",
                      color: "var(--eg-color-sky, #0284c7)",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                      padding: 0
                    },
                    children: "Mark all read"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ r("div", { style: { maxHeight: "340px", overflowY: "auto" }, children: h.length === 0 ? /* @__PURE__ */ r(
            "div",
            {
              style: {
                padding: "24px 16px",
                textAlign: "center",
                color: "var(--eg-text-muted, #94a3b8)",
                fontSize: "13px"
              },
              children: "No new announcements"
            }
          ) : h.map((y) => /* @__PURE__ */ p(
            "div",
            {
              onClick: () => {
                f(y.id), o && (o(i), l(!1));
              },
              style: {
                padding: "12px 16px",
                borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.06))",
                background: y.read ? "transparent" : g ? "rgba(56, 189, 248, 0.08)" : "rgba(14, 165, 233, 0.08)",
                cursor: "pointer",
                transition: "background 0.15s ease"
              },
              onMouseEnter: (b) => {
                b.currentTarget.style.backgroundColor = "var(--eg-bg-surface-hover, rgba(0, 0, 0, 0.04))";
              },
              onMouseLeave: (b) => {
                b.currentTarget.style.backgroundColor = y.read ? "transparent" : g ? "rgba(56, 189, 248, 0.08)" : "rgba(14, 165, 233, 0.08)";
              },
              children: [
                /* @__PURE__ */ p(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "4px",
                      gap: "8px"
                    },
                    children: [
                      /* @__PURE__ */ r(
                        "span",
                        {
                          style: {
                            fontWeight: y.read ? 500 : 700,
                            fontSize: "13px",
                            color: "var(--eg-text-primary, #0f172a)",
                            flex: 1
                          },
                          children: y.title
                        }
                      ),
                      y.category && /* @__PURE__ */ r(
                        "span",
                        {
                          style: {
                            fontSize: "10px",
                            fontWeight: 700,
                            padding: "2px 6px",
                            borderRadius: "4px",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            background: y.category.includes("ENHANC") ? g ? "rgba(168, 85, 247, 0.2)" : "rgba(168, 85, 247, 0.14)" : y.category.includes("FEAT") ? g ? "rgba(56, 189, 248, 0.2)" : "rgba(14, 165, 233, 0.14)" : y.category.includes("BUG") ? g ? "rgba(239, 68, 68, 0.2)" : "rgba(239, 68, 68, 0.14)" : y.category.includes("OPT") ? g ? "rgba(245, 158, 11, 0.2)" : "rgba(245, 158, 11, 0.14)" : g ? "rgba(16, 185, 129, 0.2)" : "rgba(16, 185, 129, 0.14)",
                            color: y.category.includes("ENHANC") ? g ? "#c084fc" : "#7e22ce" : y.category.includes("FEAT") ? g ? "#38bdf8" : "#0369a1" : y.category.includes("BUG") ? g ? "#f87171" : "#b91c1c" : y.category.includes("OPT") ? g ? "#fbbf24" : "#b45309" : g ? "#34d399" : "#047857"
                          },
                          children: y.category
                        }
                      ),
                      !y.read && /* @__PURE__ */ r(
                        "span",
                        {
                          style: {
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            backgroundColor: "var(--eg-color-sky, #0284c7)",
                            flexShrink: 0
                          }
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ r(
                  "p",
                  {
                    style: {
                      margin: 0,
                      fontSize: "12px",
                      color: "var(--eg-text-secondary, #475569)",
                      lineHeight: 1.4,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    },
                    children: y.description
                  }
                ),
                y.date && /* @__PURE__ */ r(
                  "span",
                  {
                    style: {
                      display: "block",
                      marginTop: "4px",
                      fontSize: "11px",
                      color: "var(--eg-text-muted, #94a3b8)"
                    },
                    children: y.date
                  }
                )
              ]
            },
            y.id
          )) }),
          /* @__PURE__ */ r(
            "div",
            {
              style: {
                padding: "10px 16px",
                textAlign: "center",
                borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
                background: "var(--eg-bg-subtle, #f1f5f9)"
              },
              children: /* @__PURE__ */ r(
                "a",
                {
                  href: Le(i),
                  onClick: (y) => {
                    o && (y.preventDefault(), o(i), l(!1));
                  },
                  style: {
                    color: "var(--eg-color-primary, #10b981)",
                    fontSize: "12px",
                    fontWeight: 600,
                    textDecoration: "none"
                  },
                  children: "View all updates →"
                }
              )
            }
          )
        ]
      }
    )
  ] });
};
function Vr() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var ft = Vr();
function Un(e) {
  ft = e;
}
var _t = { exec: () => null };
function we(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const i = {
    replace: (o, a) => {
      let l = typeof a == "string" ? a : a.source;
      return l = l.replace(je.caret, "$1"), n = n.replace(o, l), i;
    },
    getRegex: () => new RegExp(n, t)
  };
  return i;
}
var je = {
  codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
  outputLinkReplace: /\\([\[\]])/g,
  indentCodeCompensation: /^(\s+)(?:```)/,
  beginningSpace: /^\s+/,
  endingHash: /#$/,
  startingSpaceChar: /^ /,
  endingSpaceChar: / $/,
  nonSpaceChar: /[^ ]/,
  newLineCharGlobal: /\n/g,
  tabCharGlobal: /\t/g,
  multipleSpaceGlobal: /\s+/g,
  blankLine: /^[ \t]*$/,
  doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
  blockquoteStart: /^ {0,3}>/,
  blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
  blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
  listReplaceTabs: /^\t+/,
  listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
  listIsTask: /^\[[ xX]\] /,
  listReplaceTask: /^\[[ xX]\] +/,
  anyLine: /\n.*\n/,
  hrefBrackets: /^<(.*)>$/,
  tableDelimiter: /[:|]/,
  tableAlignChars: /^\||\| *$/g,
  tableRowBlankLine: /\n[ \t]*$/,
  tableAlignRight: /^ *-+: *$/,
  tableAlignCenter: /^ *:-+: *$/,
  tableAlignLeft: /^ *:-+ *$/,
  startATag: /^<a /i,
  endATag: /^<\/a>/i,
  startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
  endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
  startAngleBracket: /^</,
  endAngleBracket: />$/,
  pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
  unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
  escapeTest: /[&<>"']/,
  escapeReplace: /[&<>"']/g,
  escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
  unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
  caret: /(^|[^\[])\^/g,
  percentDecode: /%25/g,
  findPipe: /\|/g,
  splitPipe: / \|/,
  slashPipe: /\\\|/g,
  carriageReturn: /\r\n|\r/g,
  spaceLine: /^ +$/gm,
  notSpaceStart: /^\S*/,
  endingNewline: /\n$/,
  listItemRegex: (e) => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
  nextBulletRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
  hrRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
  fencesBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
  headingBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
  htmlBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, mo = /^(?:[ \t]*(?:\n|$))+/, xo = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, yo = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Pt = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, bo = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Ur = /(?:[*+-]|\d{1,9}[.)])/, Gn = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, qn = we(Gn).replace(/bull/g, Ur).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), vo = we(Gn).replace(/bull/g, Ur).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Gr = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, wo = /^[^\n]+/, qr = /(?!\s*\])(?:\\.|[^\[\]\\])+/, ko = we(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", qr).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), So = we(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Ur).getRegex(), kr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Yr = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Co = we(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Yr).replace("tag", kr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Yn = we(Gr).replace("hr", Pt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", kr).getRegex(), Ao = we(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Yn).getRegex(), Kr = {
  blockquote: Ao,
  code: xo,
  def: ko,
  fences: yo,
  heading: bo,
  hr: Pt,
  html: Co,
  lheading: qn,
  list: So,
  newline: mo,
  paragraph: Yn,
  table: _t,
  text: wo
}, un = we(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", Pt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", kr).getRegex(), Io = {
  ...Kr,
  lheading: vo,
  table: un,
  paragraph: we(Gr).replace("hr", Pt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", un).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", kr).getRegex()
}, Lo = {
  ...Kr,
  html: we(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Yr).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: _t,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: we(Gr).replace("hr", Pt).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", qn).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, $o = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, _o = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Kn = /^( {2,}|\\)\n(?!\s*$)/, No = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Sr = /[\p{P}\p{S}]/u, Zr = /[\s\p{P}\p{S}]/u, Zn = /[^\s\p{P}\p{S}]/u, Mo = we(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Zr).getRegex(), Xn = /(?!~)[\p{P}\p{S}]/u, To = /(?!~)[\s\p{P}\p{S}]/u, Wo = /(?:[^\s\p{P}\p{S}]|~)/u, Bo = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Jn = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Ro = we(Jn, "u").replace(/punct/g, Sr).getRegex(), Eo = we(Jn, "u").replace(/punct/g, Xn).getRegex(), Qn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", zo = we(Qn, "gu").replace(/notPunctSpace/g, Zn).replace(/punctSpace/g, Zr).replace(/punct/g, Sr).getRegex(), Do = we(Qn, "gu").replace(/notPunctSpace/g, Wo).replace(/punctSpace/g, To).replace(/punct/g, Xn).getRegex(), jo = we(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Zn).replace(/punctSpace/g, Zr).replace(/punct/g, Sr).getRegex(), Po = we(/\\(punct)/, "gu").replace(/punct/g, Sr).getRegex(), Ho = we(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Fo = we(Yr).replace("(?:-->|$)", "-->").getRegex(), Oo = we(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Fo).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), dr = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Vo = we(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", dr).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), ei = we(/^!?\[(label)\]\[(ref)\]/).replace("label", dr).replace("ref", qr).getRegex(), ti = we(/^!?\[(ref)\](?:\[\])?/).replace("ref", qr).getRegex(), Uo = we("reflink|nolink(?!\\()", "g").replace("reflink", ei).replace("nolink", ti).getRegex(), Xr = {
  _backpedal: _t,
  // only used for GFM url
  anyPunctuation: Po,
  autolink: Ho,
  blockSkip: Bo,
  br: Kn,
  code: _o,
  del: _t,
  emStrongLDelim: Ro,
  emStrongRDelimAst: zo,
  emStrongRDelimUnd: jo,
  escape: $o,
  link: Vo,
  nolink: ti,
  punctuation: Mo,
  reflink: ei,
  reflinkSearch: Uo,
  tag: Oo,
  text: No,
  url: _t
}, Go = {
  ...Xr,
  link: we(/^!?\[(label)\]\((.*?)\)/).replace("label", dr).getRegex(),
  reflink: we(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", dr).getRegex()
}, Rr = {
  ...Xr,
  emStrongRDelimAst: Do,
  emStrongLDelim: Eo,
  url: we(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, qo = {
  ...Rr,
  br: we(Kn).replace("{2,}", "*").getRegex(),
  text: we(Rr.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Jt = {
  normal: Kr,
  gfm: Io,
  pedantic: Lo
}, At = {
  normal: Xr,
  gfm: Rr,
  breaks: qo,
  pedantic: Go
}, Yo = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, fn = (e) => Yo[e];
function Ze(e, t) {
  if (t) {
    if (je.escapeTest.test(e))
      return e.replace(je.escapeReplace, fn);
  } else if (je.escapeTestNoEncode.test(e))
    return e.replace(je.escapeReplaceNoEncode, fn);
  return e;
}
function mn(e) {
  try {
    e = encodeURI(e).replace(je.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function xn(e, t) {
  var a;
  const n = e.replace(je.findPipe, (l, s, d) => {
    let c = !1, g = s;
    for (; --g >= 0 && d[g] === "\\"; ) c = !c;
    return c ? "|" : " |";
  }), i = n.split(je.splitPipe);
  let o = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !((a = i.at(-1)) != null && a.trim()) && i.pop(), t)
    if (i.length > t)
      i.splice(t);
    else
      for (; i.length < t; ) i.push("");
  for (; o < i.length; o++)
    i[o] = i[o].trim().replace(je.slashPipe, "|");
  return i;
}
function It(e, t, n) {
  const i = e.length;
  if (i === 0)
    return "";
  let o = 0;
  for (; o < i && e.charAt(i - o - 1) === t; )
    o++;
  return e.slice(0, i - o);
}
function Ko(e, t) {
  if (e.indexOf(t[1]) === -1)
    return -1;
  let n = 0;
  for (let i = 0; i < e.length; i++)
    if (e[i] === "\\")
      i++;
    else if (e[i] === t[0])
      n++;
    else if (e[i] === t[1] && (n--, n < 0))
      return i;
  return n > 0 ? -2 : -1;
}
function yn(e, t, n, i, o) {
  const a = t.href, l = t.title || null, s = e[1].replace(o.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  const d = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: a,
    title: l,
    text: s,
    tokens: i.inlineTokens(s)
  };
  return i.state.inLink = !1, d;
}
function Zo(e, t, n) {
  const i = e.match(n.other.indentCodeCompensation);
  if (i === null)
    return t;
  const o = i[1];
  return t.split(`
`).map((a) => {
    const l = a.match(n.other.beginningSpace);
    if (l === null)
      return a;
    const [s] = l;
    return s.length >= o.length ? a.slice(o.length) : a;
  }).join(`
`);
}
var pr = class {
  // set by the lexer
  constructor(e) {
    ue(this, "options");
    ue(this, "rules");
    // set by the lexer
    ue(this, "lexer");
    this.options = e || ft;
  }
  space(e) {
    const t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0)
      return {
        type: "space",
        raw: t[0]
      };
  }
  code(e) {
    const t = this.rules.block.code.exec(e);
    if (t) {
      const n = t[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: t[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? n : It(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], i = Zo(n, t[3] || "", this.rules);
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: i
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        const i = It(n, "#");
        (this.options.pedantic || !i || this.rules.other.endingSpaceChar.test(i)) && (n = i.trim());
      }
      return {
        type: "heading",
        raw: t[0],
        depth: t[1].length,
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  hr(e) {
    const t = this.rules.block.hr.exec(e);
    if (t)
      return {
        type: "hr",
        raw: It(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = It(t[0], `
`).split(`
`), i = "", o = "";
      const a = [];
      for (; n.length > 0; ) {
        let l = !1;
        const s = [];
        let d;
        for (d = 0; d < n.length; d++)
          if (this.rules.other.blockquoteStart.test(n[d]))
            s.push(n[d]), l = !0;
          else if (!l)
            s.push(n[d]);
          else
            break;
        n = n.slice(d);
        const c = s.join(`
`), g = c.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        i = i ? `${i}
${c}` : c, o = o ? `${o}
${g}` : g;
        const u = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(g, a, !0), this.lexer.state.top = u, n.length === 0)
          break;
        const h = a.at(-1);
        if ((h == null ? void 0 : h.type) === "code")
          break;
        if ((h == null ? void 0 : h.type) === "blockquote") {
          const m = h, f = m.raw + `
` + n.join(`
`), x = this.blockquote(f);
          a[a.length - 1] = x, i = i.substring(0, i.length - m.raw.length) + x.raw, o = o.substring(0, o.length - m.text.length) + x.text;
          break;
        } else if ((h == null ? void 0 : h.type) === "list") {
          const m = h, f = m.raw + `
` + n.join(`
`), x = this.list(f);
          a[a.length - 1] = x, i = i.substring(0, i.length - h.raw.length) + x.raw, o = o.substring(0, o.length - m.raw.length) + x.raw, n = f.substring(a.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: i,
        tokens: a,
        text: o
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const i = n.length > 1, o = {
        type: "list",
        raw: "",
        ordered: i,
        start: i ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = i ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = i ? n : "[*+-]");
      const a = this.rules.other.listItemRegex(n);
      let l = !1;
      for (; e; ) {
        let d = !1, c = "", g = "";
        if (!(t = a.exec(e)) || this.rules.block.hr.test(e))
          break;
        c = t[0], e = e.substring(c.length);
        let u = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (v) => " ".repeat(3 * v.length)), h = e.split(`
`, 1)[0], m = !u.trim(), f = 0;
        if (this.options.pedantic ? (f = 2, g = u.trimStart()) : m ? f = t[1].length + 1 : (f = t[2].search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, g = u.slice(f), f += t[1].length), m && this.rules.other.blankLine.test(h) && (c += h + `
`, e = e.substring(h.length + 1), d = !0), !d) {
          const v = this.rules.other.nextBulletRegex(f), y = this.rules.other.hrRegex(f), b = this.rules.other.fencesBeginRegex(f), C = this.rules.other.headingBeginRegex(f), $ = this.rules.other.htmlBeginRegex(f);
          for (; e; ) {
            const _ = e.split(`
`, 1)[0];
            let S;
            if (h = _, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), S = h) : S = h.replace(this.rules.other.tabCharGlobal, "    "), b.test(h) || C.test(h) || $.test(h) || v.test(h) || y.test(h))
              break;
            if (S.search(this.rules.other.nonSpaceChar) >= f || !h.trim())
              g += `
` + S.slice(f);
            else {
              if (m || u.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || b.test(u) || C.test(u) || y.test(u))
                break;
              g += `
` + h;
            }
            !m && !h.trim() && (m = !0), c += _ + `
`, e = e.substring(_.length + 1), u = S.slice(f);
          }
        }
        o.loose || (l ? o.loose = !0 : this.rules.other.doubleBlankLine.test(c) && (l = !0));
        let x = null, k;
        this.options.gfm && (x = this.rules.other.listIsTask.exec(g), x && (k = x[0] !== "[ ] ", g = g.replace(this.rules.other.listReplaceTask, ""))), o.items.push({
          type: "list_item",
          raw: c,
          task: !!x,
          checked: k,
          loose: !1,
          text: g,
          tokens: []
        }), o.raw += c;
      }
      const s = o.items.at(-1);
      if (s)
        s.raw = s.raw.trimEnd(), s.text = s.text.trimEnd();
      else
        return;
      o.raw = o.raw.trimEnd();
      for (let d = 0; d < o.items.length; d++)
        if (this.lexer.state.top = !1, o.items[d].tokens = this.lexer.blockTokens(o.items[d].text, []), !o.loose) {
          const c = o.items[d].tokens.filter((u) => u.type === "space"), g = c.length > 0 && c.some((u) => this.rules.other.anyLine.test(u.raw));
          o.loose = g;
        }
      if (o.loose)
        for (let d = 0; d < o.items.length; d++)
          o.items[d].loose = !0;
      return o;
    }
  }
  html(e) {
    const t = this.rules.block.html.exec(e);
    if (t)
      return {
        type: "html",
        block: !0,
        raw: t[0],
        pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
        text: t[0]
      };
  }
  def(e) {
    const t = this.rules.block.def.exec(e);
    if (t) {
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), i = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", o = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: i,
        title: o
      };
    }
  }
  table(e) {
    var l;
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = xn(t[1]), i = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), o = (l = t[3]) != null && l.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], a = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === i.length) {
      for (const s of i)
        this.rules.other.tableAlignRight.test(s) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(s) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(s) ? a.align.push("left") : a.align.push(null);
      for (let s = 0; s < n.length; s++)
        a.header.push({
          text: n[s],
          tokens: this.lexer.inline(n[s]),
          header: !0,
          align: a.align[s]
        });
      for (const s of o)
        a.rows.push(xn(s, a.header.length).map((d, c) => ({
          text: d,
          tokens: this.lexer.inline(d),
          header: !1,
          align: a.align[c]
        })));
      return a;
    }
  }
  lheading(e) {
    const t = this.rules.block.lheading.exec(e);
    if (t)
      return {
        type: "heading",
        raw: t[0],
        depth: t[2].charAt(0) === "=" ? 1 : 2,
        text: t[1],
        tokens: this.lexer.inline(t[1])
      };
  }
  paragraph(e) {
    const t = this.rules.block.paragraph.exec(e);
    if (t) {
      const n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return {
        type: "paragraph",
        raw: t[0],
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  text(e) {
    const t = this.rules.block.text.exec(e);
    if (t)
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        tokens: this.lexer.inline(t[0])
      };
  }
  escape(e) {
    const t = this.rules.inline.escape.exec(e);
    if (t)
      return {
        type: "escape",
        raw: t[0],
        text: t[1]
      };
  }
  tag(e) {
    const t = this.rules.inline.tag.exec(e);
    if (t)
      return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: t[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: t[0]
      };
  }
  link(e) {
    const t = this.rules.inline.link.exec(e);
    if (t) {
      const n = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
        if (!this.rules.other.endAngleBracket.test(n))
          return;
        const a = It(n.slice(0, -1), "\\");
        if ((n.length - a.length) % 2 === 0)
          return;
      } else {
        const a = Ko(t[2], "()");
        if (a === -2)
          return;
        if (a > -1) {
          const s = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + a;
          t[2] = t[2].substring(0, a), t[0] = t[0].substring(0, s).trim(), t[3] = "";
        }
      }
      let i = t[2], o = "";
      if (this.options.pedantic) {
        const a = this.rules.other.pedanticHrefTitle.exec(i);
        a && (i = a[1], o = a[3]);
      } else
        o = t[3] ? t[3].slice(1, -1) : "";
      return i = i.trim(), this.rules.other.startAngleBracket.test(i) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), yn(t, {
        href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
        title: o && o.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const i = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), o = t[i.toLowerCase()];
      if (!o) {
        const a = n[0].charAt(0);
        return {
          type: "text",
          raw: a,
          text: a
        };
      }
      return yn(n, o, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let i = this.rules.inline.emStrongLDelim.exec(e);
    if (!i || i[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(i[1] || i[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const a = [...i[0]].length - 1;
      let l, s, d = a, c = 0;
      const g = i[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (g.lastIndex = 0, t = t.slice(-1 * e.length + a); (i = g.exec(t)) != null; ) {
        if (l = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !l) continue;
        if (s = [...l].length, i[3] || i[4]) {
          d += s;
          continue;
        } else if ((i[5] || i[6]) && a % 3 && !((a + s) % 3)) {
          c += s;
          continue;
        }
        if (d -= s, d > 0) continue;
        s = Math.min(s, s + d + c);
        const u = [...i[0]][0].length, h = e.slice(0, a + i.index + u + s);
        if (Math.min(a, s) % 2) {
          const f = h.slice(1, -1);
          return {
            type: "em",
            raw: h,
            text: f,
            tokens: this.lexer.inlineTokens(f)
          };
        }
        const m = h.slice(2, -2);
        return {
          type: "strong",
          raw: h,
          text: m,
          tokens: this.lexer.inlineTokens(m)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
      const i = this.rules.other.nonSpaceChar.test(n), o = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return i && o && (n = n.substring(1, n.length - 1)), {
        type: "codespan",
        raw: t[0],
        text: n
      };
    }
  }
  br(e) {
    const t = this.rules.inline.br.exec(e);
    if (t)
      return {
        type: "br",
        raw: t[0]
      };
  }
  del(e) {
    const t = this.rules.inline.del.exec(e);
    if (t)
      return {
        type: "del",
        raw: t[0],
        text: t[2],
        tokens: this.lexer.inlineTokens(t[2])
      };
  }
  autolink(e) {
    const t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, i;
      return t[2] === "@" ? (n = t[1], i = "mailto:" + n) : (n = t[1], i = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: i,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  url(e) {
    var n;
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let i, o;
      if (t[2] === "@")
        i = t[0], o = "mailto:" + i;
      else {
        let a;
        do
          a = t[0], t[0] = ((n = this.rules.inline._backpedal.exec(t[0])) == null ? void 0 : n[0]) ?? "";
        while (a !== t[0]);
        i = t[0], t[1] === "www." ? o = "http://" + t[0] : o = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: i,
        href: o,
        tokens: [
          {
            type: "text",
            raw: i,
            text: i
          }
        ]
      };
    }
  }
  inlineText(e) {
    const t = this.rules.inline.text.exec(e);
    if (t) {
      const n = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        escaped: n
      };
    }
  }
}, rt = class Er {
  constructor(t) {
    ue(this, "tokens");
    ue(this, "options");
    ue(this, "state");
    ue(this, "tokenizer");
    ue(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || ft, this.options.tokenizer = this.options.tokenizer || new pr(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: je,
      block: Jt.normal,
      inline: At.normal
    };
    this.options.pedantic ? (n.block = Jt.pedantic, n.inline = At.pedantic) : this.options.gfm && (n.block = Jt.gfm, this.options.breaks ? n.inline = At.breaks : n.inline = At.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Jt,
      inline: At
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new Er(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new Er(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(je.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const i = this.inlineQueue[n];
      this.inlineTokens(i.src, i.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], i = !1) {
    var o, a, l;
    for (this.options.pedantic && (t = t.replace(je.tabCharGlobal, "    ").replace(je.spaceLine, "")); t; ) {
      let s;
      if ((a = (o = this.options.extensions) == null ? void 0 : o.block) != null && a.some((c) => (s = c.call({ lexer: this }, t, n)) ? (t = t.substring(s.raw.length), n.push(s), !0) : !1))
        continue;
      if (s = this.tokenizer.space(t)) {
        t = t.substring(s.raw.length);
        const c = n.at(-1);
        s.raw.length === 1 && c !== void 0 ? c.raw += `
` : n.push(s);
        continue;
      }
      if (s = this.tokenizer.code(t)) {
        t = t.substring(s.raw.length);
        const c = n.at(-1);
        (c == null ? void 0 : c.type) === "paragraph" || (c == null ? void 0 : c.type) === "text" ? (c.raw += `
` + s.raw, c.text += `
` + s.text, this.inlineQueue.at(-1).src = c.text) : n.push(s);
        continue;
      }
      if (s = this.tokenizer.fences(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.heading(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.hr(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.blockquote(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.list(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.html(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.def(t)) {
        t = t.substring(s.raw.length);
        const c = n.at(-1);
        (c == null ? void 0 : c.type) === "paragraph" || (c == null ? void 0 : c.type) === "text" ? (c.raw += `
` + s.raw, c.text += `
` + s.raw, this.inlineQueue.at(-1).src = c.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
          href: s.href,
          title: s.title
        });
        continue;
      }
      if (s = this.tokenizer.table(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.lheading(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      let d = t;
      if ((l = this.options.extensions) != null && l.startBlock) {
        let c = 1 / 0;
        const g = t.slice(1);
        let u;
        this.options.extensions.startBlock.forEach((h) => {
          u = h.call({ lexer: this }, g), typeof u == "number" && u >= 0 && (c = Math.min(c, u));
        }), c < 1 / 0 && c >= 0 && (d = t.substring(0, c + 1));
      }
      if (this.state.top && (s = this.tokenizer.paragraph(d))) {
        const c = n.at(-1);
        i && (c == null ? void 0 : c.type) === "paragraph" ? (c.raw += `
` + s.raw, c.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = c.text) : n.push(s), i = d.length !== t.length, t = t.substring(s.raw.length);
        continue;
      }
      if (s = this.tokenizer.text(t)) {
        t = t.substring(s.raw.length);
        const c = n.at(-1);
        (c == null ? void 0 : c.type) === "text" ? (c.raw += `
` + s.raw, c.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = c.text) : n.push(s);
        continue;
      }
      if (t) {
        const c = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(c);
          break;
        } else
          throw new Error(c);
      }
    }
    return this.state.top = !0, n;
  }
  inline(t, n = []) {
    return this.inlineQueue.push({ src: t, tokens: n }), n;
  }
  /**
   * Lexing/Compiling
   */
  inlineTokens(t, n = []) {
    var s, d, c;
    let i = t, o = null;
    if (this.tokens.links) {
      const g = Object.keys(this.tokens.links);
      if (g.length > 0)
        for (; (o = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null; )
          g.includes(o[0].slice(o[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, o.index) + "[" + "a".repeat(o[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (o = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null; )
      i = i.slice(0, o.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (o = this.tokenizer.rules.inline.blockSkip.exec(i)) != null; )
      i = i.slice(0, o.index) + "[" + "a".repeat(o[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let a = !1, l = "";
    for (; t; ) {
      a || (l = ""), a = !1;
      let g;
      if ((d = (s = this.options.extensions) == null ? void 0 : s.inline) != null && d.some((h) => (g = h.call({ lexer: this }, t, n)) ? (t = t.substring(g.raw.length), n.push(g), !0) : !1))
        continue;
      if (g = this.tokenizer.escape(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.tag(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.link(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(g.raw.length);
        const h = n.at(-1);
        g.type === "text" && (h == null ? void 0 : h.type) === "text" ? (h.raw += g.raw, h.text += g.text) : n.push(g);
        continue;
      }
      if (g = this.tokenizer.emStrong(t, i, l)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.codespan(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.br(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.del(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (g = this.tokenizer.autolink(t)) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      if (!this.state.inLink && (g = this.tokenizer.url(t))) {
        t = t.substring(g.raw.length), n.push(g);
        continue;
      }
      let u = t;
      if ((c = this.options.extensions) != null && c.startInline) {
        let h = 1 / 0;
        const m = t.slice(1);
        let f;
        this.options.extensions.startInline.forEach((x) => {
          f = x.call({ lexer: this }, m), typeof f == "number" && f >= 0 && (h = Math.min(h, f));
        }), h < 1 / 0 && h >= 0 && (u = t.substring(0, h + 1));
      }
      if (g = this.tokenizer.inlineText(u)) {
        t = t.substring(g.raw.length), g.raw.slice(-1) !== "_" && (l = g.raw.slice(-1)), a = !0;
        const h = n.at(-1);
        (h == null ? void 0 : h.type) === "text" ? (h.raw += g.raw, h.text += g.text) : n.push(g);
        continue;
      }
      if (t) {
        const h = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(h);
          break;
        } else
          throw new Error(h);
      }
    }
    return n;
  }
}, gr = class {
  // set by the parser
  constructor(e) {
    ue(this, "options");
    ue(this, "parser");
    this.options = e || ft;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    var a;
    const i = (a = (t || "").match(je.notSpaceStart)) == null ? void 0 : a[0], o = e.replace(je.endingNewline, "") + `
`;
    return i ? '<pre><code class="language-' + Ze(i) + '">' + (n ? o : Ze(o, !0)) + `</code></pre>
` : "<pre><code>" + (n ? o : Ze(o, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  heading({ tokens: e, depth: t }) {
    return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    const t = e.ordered, n = e.start;
    let i = "";
    for (let l = 0; l < e.items.length; l++) {
      const s = e.items[l];
      i += this.listitem(s);
    }
    const o = t ? "ol" : "ul", a = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + o + a + `>
` + i + "</" + o + `>
`;
  }
  listitem(e) {
    var n;
    let t = "";
    if (e.task) {
      const i = this.checkbox({ checked: !!e.checked });
      e.loose ? ((n = e.tokens[0]) == null ? void 0 : n.type) === "paragraph" ? (e.tokens[0].text = i + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = i + " " + Ze(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
        type: "text",
        raw: i + " ",
        text: i + " ",
        escaped: !0
      }) : t += i + " ";
    }
    return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t = "", n = "";
    for (let o = 0; o < e.header.length; o++)
      n += this.tablecell(e.header[o]);
    t += this.tablerow({ text: n });
    let i = "";
    for (let o = 0; o < e.rows.length; o++) {
      const a = e.rows[o];
      n = "";
      for (let l = 0; l < a.length; l++)
        n += this.tablecell(a[l]);
      i += this.tablerow({ text: n });
    }
    return i && (i = `<tbody>${i}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + i + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    const t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
  }
  /**
   * span level renderer
   */
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${Ze(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const i = this.parser.parseInline(n), o = mn(e);
    if (o === null)
      return i;
    e = o;
    let a = '<a href="' + e + '"';
    return t && (a += ' title="' + Ze(t) + '"'), a += ">" + i + "</a>", a;
  }
  image({ href: e, title: t, text: n, tokens: i }) {
    i && (n = this.parser.parseInline(i, this.parser.textRenderer));
    const o = mn(e);
    if (o === null)
      return Ze(n);
    e = o;
    let a = `<img src="${e}" alt="${n}"`;
    return t && (a += ` title="${Ze(t)}"`), a += ">", a;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : Ze(e.text);
  }
}, Jr = class {
  // no need for block level renderers
  strong({ text: e }) {
    return e;
  }
  em({ text: e }) {
    return e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e }) {
    return e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e }) {
    return "" + e;
  }
  image({ text: e }) {
    return "" + e;
  }
  br() {
    return "";
  }
}, nt = class zr {
  constructor(t) {
    ue(this, "options");
    ue(this, "renderer");
    ue(this, "textRenderer");
    this.options = t || ft, this.options.renderer = this.options.renderer || new gr(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Jr();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new zr(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new zr(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    var o, a;
    let i = "";
    for (let l = 0; l < t.length; l++) {
      const s = t[l];
      if ((a = (o = this.options.extensions) == null ? void 0 : o.renderers) != null && a[s.type]) {
        const c = s, g = this.options.extensions.renderers[c.type].call({ parser: this }, c);
        if (g !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(c.type)) {
          i += g || "";
          continue;
        }
      }
      const d = s;
      switch (d.type) {
        case "space": {
          i += this.renderer.space(d);
          continue;
        }
        case "hr": {
          i += this.renderer.hr(d);
          continue;
        }
        case "heading": {
          i += this.renderer.heading(d);
          continue;
        }
        case "code": {
          i += this.renderer.code(d);
          continue;
        }
        case "table": {
          i += this.renderer.table(d);
          continue;
        }
        case "blockquote": {
          i += this.renderer.blockquote(d);
          continue;
        }
        case "list": {
          i += this.renderer.list(d);
          continue;
        }
        case "html": {
          i += this.renderer.html(d);
          continue;
        }
        case "paragraph": {
          i += this.renderer.paragraph(d);
          continue;
        }
        case "text": {
          let c = d, g = this.renderer.text(c);
          for (; l + 1 < t.length && t[l + 1].type === "text"; )
            c = t[++l], g += `
` + this.renderer.text(c);
          n ? i += this.renderer.paragraph({
            type: "paragraph",
            raw: g,
            text: g,
            tokens: [{ type: "text", raw: g, text: g, escaped: !0 }]
          }) : i += g;
          continue;
        }
        default: {
          const c = 'Token with "' + d.type + '" type was not found.';
          if (this.options.silent)
            return console.error(c), "";
          throw new Error(c);
        }
      }
    }
    return i;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(t, n = this.renderer) {
    var o, a;
    let i = "";
    for (let l = 0; l < t.length; l++) {
      const s = t[l];
      if ((a = (o = this.options.extensions) == null ? void 0 : o.renderers) != null && a[s.type]) {
        const c = this.options.extensions.renderers[s.type].call({ parser: this }, s);
        if (c !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
          i += c || "";
          continue;
        }
      }
      const d = s;
      switch (d.type) {
        case "escape": {
          i += n.text(d);
          break;
        }
        case "html": {
          i += n.html(d);
          break;
        }
        case "link": {
          i += n.link(d);
          break;
        }
        case "image": {
          i += n.image(d);
          break;
        }
        case "strong": {
          i += n.strong(d);
          break;
        }
        case "em": {
          i += n.em(d);
          break;
        }
        case "codespan": {
          i += n.codespan(d);
          break;
        }
        case "br": {
          i += n.br(d);
          break;
        }
        case "del": {
          i += n.del(d);
          break;
        }
        case "text": {
          i += n.text(d);
          break;
        }
        default: {
          const c = 'Token with "' + d.type + '" type was not found.';
          if (this.options.silent)
            return console.error(c), "";
          throw new Error(c);
        }
      }
    }
    return i;
  }
}, Wr, sr = (Wr = class {
  constructor(e) {
    ue(this, "options");
    ue(this, "block");
    this.options = e || ft;
  }
  /**
   * Process markdown before marked
   */
  preprocess(e) {
    return e;
  }
  /**
   * Process HTML after marked is finished
   */
  postprocess(e) {
    return e;
  }
  /**
   * Process all tokens before walk tokens
   */
  processAllTokens(e) {
    return e;
  }
  /**
   * Provide function to tokenize markdown
   */
  provideLexer() {
    return this.block ? rt.lex : rt.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? nt.parse : nt.parseInline;
  }
}, ue(Wr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), Wr), Xo = class {
  constructor(...e) {
    ue(this, "defaults", Vr());
    ue(this, "options", this.setOptions);
    ue(this, "parse", this.parseMarkdown(!0));
    ue(this, "parseInline", this.parseMarkdown(!1));
    ue(this, "Parser", nt);
    ue(this, "Renderer", gr);
    ue(this, "TextRenderer", Jr);
    ue(this, "Lexer", rt);
    ue(this, "Tokenizer", pr);
    ue(this, "Hooks", sr);
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    var i, o;
    let n = [];
    for (const a of e)
      switch (n = n.concat(t.call(this, a)), a.type) {
        case "table": {
          const l = a;
          for (const s of l.header)
            n = n.concat(this.walkTokens(s.tokens, t));
          for (const s of l.rows)
            for (const d of s)
              n = n.concat(this.walkTokens(d.tokens, t));
          break;
        }
        case "list": {
          const l = a;
          n = n.concat(this.walkTokens(l.items, t));
          break;
        }
        default: {
          const l = a;
          (o = (i = this.defaults.extensions) == null ? void 0 : i.childTokens) != null && o[l.type] ? this.defaults.extensions.childTokens[l.type].forEach((s) => {
            const d = l[s].flat(1 / 0);
            n = n.concat(this.walkTokens(d, t));
          }) : l.tokens && (n = n.concat(this.walkTokens(l.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const i = { ...n };
      if (i.async = this.defaults.async || i.async || !1, n.extensions && (n.extensions.forEach((o) => {
        if (!o.name)
          throw new Error("extension name required");
        if ("renderer" in o) {
          const a = t.renderers[o.name];
          a ? t.renderers[o.name] = function(...l) {
            let s = o.renderer.apply(this, l);
            return s === !1 && (s = a.apply(this, l)), s;
          } : t.renderers[o.name] = o.renderer;
        }
        if ("tokenizer" in o) {
          if (!o.level || o.level !== "block" && o.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const a = t[o.level];
          a ? a.unshift(o.tokenizer) : t[o.level] = [o.tokenizer], o.start && (o.level === "block" ? t.startBlock ? t.startBlock.push(o.start) : t.startBlock = [o.start] : o.level === "inline" && (t.startInline ? t.startInline.push(o.start) : t.startInline = [o.start]));
        }
        "childTokens" in o && o.childTokens && (t.childTokens[o.name] = o.childTokens);
      }), i.extensions = t), n.renderer) {
        const o = this.defaults.renderer || new gr(this.defaults);
        for (const a in n.renderer) {
          if (!(a in o))
            throw new Error(`renderer '${a}' does not exist`);
          if (["options", "parser"].includes(a))
            continue;
          const l = a, s = n.renderer[l], d = o[l];
          o[l] = (...c) => {
            let g = s.apply(o, c);
            return g === !1 && (g = d.apply(o, c)), g || "";
          };
        }
        i.renderer = o;
      }
      if (n.tokenizer) {
        const o = this.defaults.tokenizer || new pr(this.defaults);
        for (const a in n.tokenizer) {
          if (!(a in o))
            throw new Error(`tokenizer '${a}' does not exist`);
          if (["options", "rules", "lexer"].includes(a))
            continue;
          const l = a, s = n.tokenizer[l], d = o[l];
          o[l] = (...c) => {
            let g = s.apply(o, c);
            return g === !1 && (g = d.apply(o, c)), g;
          };
        }
        i.tokenizer = o;
      }
      if (n.hooks) {
        const o = this.defaults.hooks || new sr();
        for (const a in n.hooks) {
          if (!(a in o))
            throw new Error(`hook '${a}' does not exist`);
          if (["options", "block"].includes(a))
            continue;
          const l = a, s = n.hooks[l], d = o[l];
          sr.passThroughHooks.has(a) ? o[l] = (c) => {
            if (this.defaults.async)
              return Promise.resolve(s.call(o, c)).then((u) => d.call(o, u));
            const g = s.call(o, c);
            return d.call(o, g);
          } : o[l] = (...c) => {
            let g = s.apply(o, c);
            return g === !1 && (g = d.apply(o, c)), g;
          };
        }
        i.hooks = o;
      }
      if (n.walkTokens) {
        const o = this.defaults.walkTokens, a = n.walkTokens;
        i.walkTokens = function(l) {
          let s = [];
          return s.push(a.call(this, l)), o && (s = s.concat(o.call(this, l))), s;
        };
      }
      this.defaults = { ...this.defaults, ...i };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return rt.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return nt.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, i) => {
      const o = { ...i }, a = { ...this.defaults, ...o }, l = this.onError(!!a.silent, !!a.async);
      if (this.defaults.async === !0 && o.async === !1)
        return l(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return l(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return l(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      a.hooks && (a.hooks.options = a, a.hooks.block = e);
      const s = a.hooks ? a.hooks.provideLexer() : e ? rt.lex : rt.lexInline, d = a.hooks ? a.hooks.provideParser() : e ? nt.parse : nt.parseInline;
      if (a.async)
        return Promise.resolve(a.hooks ? a.hooks.preprocess(n) : n).then((c) => s(c, a)).then((c) => a.hooks ? a.hooks.processAllTokens(c) : c).then((c) => a.walkTokens ? Promise.all(this.walkTokens(c, a.walkTokens)).then(() => c) : c).then((c) => d(c, a)).then((c) => a.hooks ? a.hooks.postprocess(c) : c).catch(l);
      try {
        a.hooks && (n = a.hooks.preprocess(n));
        let c = s(n, a);
        a.hooks && (c = a.hooks.processAllTokens(c)), a.walkTokens && this.walkTokens(c, a.walkTokens);
        let g = d(c, a);
        return a.hooks && (g = a.hooks.postprocess(g)), g;
      } catch (c) {
        return l(c);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const i = "<p>An error occurred:</p><pre>" + Ze(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(i) : i;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, ht = new Xo();
function xe(e, t) {
  return ht.parse(e, t);
}
xe.options = xe.setOptions = function(e) {
  return ht.setOptions(e), xe.defaults = ht.defaults, Un(xe.defaults), xe;
};
xe.getDefaults = Vr;
xe.defaults = ft;
xe.use = function(...e) {
  return ht.use(...e), xe.defaults = ht.defaults, Un(xe.defaults), xe;
};
xe.walkTokens = function(e, t) {
  return ht.walkTokens(e, t);
};
xe.parseInline = ht.parseInline;
xe.Parser = nt;
xe.parser = nt.parse;
xe.Renderer = gr;
xe.TextRenderer = Jr;
xe.Lexer = rt;
xe.lexer = rt.lex;
xe.Tokenizer = pr;
xe.Hooks = sr;
xe.parse = xe;
xe.options;
xe.setOptions;
xe.use;
xe.walkTokens;
xe.parseInline;
nt.parse;
rt.lex;
class Jo {
  constructor() {
    ue(this, "products", null);
    ue(this, "blogs", null);
    ue(this, "news", null);
    ue(this, "pages", null);
    ue(this, "registeredPrefixes", /* @__PURE__ */ new Set(["cache_", "gh_version_", "analytics_"]));
    ue(this, "registeredKeys", /* @__PURE__ */ new Set(["analytics_consent", "analytics_optout", "analytics_session"]));
    ue(this, "CACHE_TTL_DEV", 6e4);
    // 60s
    ue(this, "CACHE_TTL_PROD", 36e5);
    ue(this, "KNOWN_APP_SLUGS", []);
    ue(this, "KNOWN_BLOG_IDS", []);
  }
  // 1 hour
  /**
   * Registers a storage key prefix for local persistence and cache purging.
   * Consumers (e.g. eg1.in, mchess.eg1.in, av.eg1.in) register their own application prefixes.
   */
  registerStoragePrefix(t) {
    t && typeof t == "string" && this.registeredPrefixes.add(t);
  }
  /**
   * Registers a specific storage key for cache management and purging.
   */
  registerStorageKey(t) {
    t && typeof t == "string" && this.registeredKeys.add(t);
  }
  isDev() {
    if (typeof window > "u") return !1;
    const t = window.location.hostname;
    return t === "localhost" || t === "127.0.0.1" || window.location.protocol === "file:";
  }
  getTTL() {
    return this.isDev() ? this.CACHE_TTL_DEV : this.CACHE_TTL_PROD;
  }
  getPersistent(t) {
    if (typeof window > "u") return null;
    try {
      if (window.location.search.includes("nocache") || window.location.search.includes("refresh"))
        return null;
      const n = localStorage.getItem(t), i = localStorage.getItem(`${t}_time`);
      if (n && i && Date.now() - parseInt(i, 10) < this.getTTL())
        return JSON.parse(n);
    } catch (n) {
      console.warn(`[DataCache] Persistent cache read error for ${t}:`, n);
    }
    return null;
  }
  setPersistent(t, n) {
    if (!(typeof window > "u"))
      try {
        localStorage.setItem(t, JSON.stringify(n)), localStorage.setItem(`${t}_time`, Date.now().toString());
      } catch (i) {
        console.warn(`[DataCache] Persistent cache write error for ${t}:`, i);
      }
  }
  clearCache(t) {
    if (!(typeof window > "u") && (!t || t === "ALL")) {
      this.products = null, this.news = null, this.pages = null, this.blogs = null;
      try {
        const n = Array.from(this.registeredPrefixes), i = this.registeredKeys;
        Object.keys(localStorage).filter(
          (a) => i.has(a) || n.some((l) => a.startsWith(l))
        ).forEach((a) => localStorage.removeItem(a));
      } catch (n) {
        console.warn("[DataCache] Error clearing localStorage:", n);
      }
    }
  }
  /**
   * Fetches website content JSON (news, page intros, copy)
   */
  async getWebsiteContent(t = "data/website_content.json") {
    const n = `eg_website_content_v2_${encodeURIComponent(t)}`, i = this.getPersistent(n);
    if (i) return i;
    try {
      const o = await fetch(t);
      if (!o.ok) throw new Error(`HTTP error ${o.status}`);
      const a = await o.json();
      return this.setPersistent(n, a), a;
    } catch (o) {
      return console.warn("[DataCache] Failed to fetch website_content.json:", o), null;
    }
  }
  /**
   * Fetches news items
   */
  async getNews(t = "data/website_content.json") {
    if (this.news && this.news.length > 0) return this.news;
    const n = await this.getWebsiteContent(t);
    return n && Array.isArray(n.news) ? (this.news = n.news, this.news) : [];
  }
  /**
   * Fetches static page content snippet by key (e.g., 'about', 'contact', 'apps')
   */
  async getPageContent(t, n = "data/website_content.json") {
    const i = await this.getWebsiteContent(n);
    if (!i) return null;
    const o = i.pages || i;
    return o && o[t] ? o[t] : i[t] ? i[t] : null;
  }
  /**
   * Registers application slugs for Markdown fallback ingestion.
   */
  registerAppSlugs(t) {
    this.KNOWN_APP_SLUGS = Array.from(/* @__PURE__ */ new Set([...this.KNOWN_APP_SLUGS, ...t]));
  }
  /**
   * Helper to parse YAML frontmatter and Markdown body of an application file.
   */
  parseAppMarkdown(t, n) {
    if (!t) return null;
    const i = t.match(/^---\s*[\r\n]+([\s\S]*?)[\r\n]+---\s*[\r\n]*([\s\S]*)$/);
    if (!i) return null;
    const o = i[1], a = (i[2] || "").trim(), l = {}, s = o.split(/\r?\n/);
    let d = null;
    for (let x = 0; x < s.length; x++) {
      const k = s[x], v = k.trim();
      if (!v || v.startsWith("#")) continue;
      const y = /^(\s{2,}|\t)/.test(k), b = k.indexOf(":");
      if (b === -1) continue;
      const C = k.slice(0, b).trim();
      let $ = k.slice(b + 1).trim();
      const _ = $.startsWith('"') && $.endsWith('"') || $.startsWith("'") && $.endsWith("'");
      _ && ($ = $.slice(1, -1)), y && d ? ((!l[d] || typeof l[d] != "object") && (l[d] = {}), l[d][C] = $) : $ === "" && !_ ? (d = C, l[d] = {}) : (d = null, l[C] = $);
    }
    const c = (a || "").replace(/\.\.\/\.\.\/assets\//g, "/assets/").replace(/\.\/assets\//g, "/assets/");
    let g = "";
    try {
      g = gt(xe.parse(c));
    } catch {
      g = gt("<p>" + c.replace(/\n\n+/g, "</p><p>") + "</p>");
    }
    const u = l.name || l.product_name || l.title || n || "Unknown App", h = l.slug || n || u.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-"), m = l.id || h;
    let f = "1.0.0";
    return l.version && typeof l.version == "object" ? f = l.version["version-string"] || l.version.versionString || l.version.version || "1.0.0" : typeof l.version == "string" && (f = l.version), {
      id: m,
      title: u,
      name: u,
      slug: h,
      category: l.category || l.categories || "General",
      categories: l.categories || l.category || "General",
      product_type: l.product_type || "Desktop App",
      version: f,
      rawVersion: l.version,
      active: l.active !== void 0 ? l.active : "1",
      icon: typeof l.icon == "string" && l.icon.trim() || typeof l.imageUrl == "string" && l.imageUrl.trim() || "",
      imageUrl: typeof l.imageUrl == "string" && l.imageUrl.trim() || typeof l.icon == "string" && l.icon.trim() || "",
      short_description: l.short_description || l.description || "",
      description: l.description || l.short_description || "",
      full_description: g || l.description || l.short_description || "",
      markdownBody: a,
      webapp_link: l.webapp_link || "",
      attach_upload_file_1: l.attach_upload_file_1 || "",
      button1: l.button1 || (l.product_type === "WebApp" && l.webapp_link ? { LAUNCH: l.webapp_link, sameTab: "false" } : { "VIEW DETAILS": `apps?title=${h}`, sameTab: "true" }),
      button2: l.button2 || (l.attach_upload_file_1 ? { DOWNLOAD: l.attach_upload_file_1, sameTab: "true" } : void 0),
      createdAt: l.createdAt || "",
      updatedAt: l.updatedAt || ""
    };
  }
  getRequestedAppSlug() {
    if (typeof window > "u" || !window.location || !window.location.search) return null;
    try {
      const t = new URLSearchParams(window.location.search), n = t.get("title") || t.get("id");
      if (n)
        return n.trim().toLowerCase().replace(/_/g, "-");
    } catch {
    }
    return null;
  }
  /**
   * Fetches applications/products catalog with dynamic markdown ingestion,
   * chronological sorting, and static JSON fallback.
   */
  async getProducts(t = "data/apps.json") {
    const n = typeof t == "string" ? { productsUrl: t } : t, i = n.productsUrl || "data/apps.json", o = n.mdDir ? n.mdDir.endsWith("/") ? n.mdDir : `${n.mdDir}/` : "data/apps/", a = n.filterActive !== !1;
    if (this.products && this.products.length > 0)
      return a ? this.products.filter((g) => g.active === "1" || g.active === 1 || g.active === !0 || g.active === void 0) : this.products;
    const l = (n.slugs && n.slugs.length > 0 ? n.slugs : this.KNOWN_APP_SLUGS).slice(), s = this.getRequestedAppSlug();
    s && !l.includes(s) && l.unshift(s);
    const d = n.mdDir ? `eg_apps_cache_v6_md_${encodeURIComponent(o)}_${l.join("_")}` : `eg_apps_cache_v6_${encodeURIComponent(i)}`, c = this.getPersistent(d);
    if (c && Array.isArray(c) && c.length > 0)
      return this.products = c, a ? c.filter((g) => g.active === "1" || g.active === 1 || g.active === !0 || g.active === void 0) : c;
    try {
      const g = o.startsWith("/") || o.startsWith("http") ? o : `/${o}`, u = o.replace(/^\/+/, ""), h = l.map(async (x) => {
        try {
          const k = x.trim(), v = Array.from(
            /* @__PURE__ */ new Set([
              `${g}${k.toLowerCase()}.md`,
              `${g}${k}.md`,
              `${u}${k.toLowerCase()}.md`,
              `${u}${k}.md`
            ])
          );
          let y = null;
          for (const b of v)
            try {
              const C = await fetch(b);
              if (C.ok) {
                y = await C.text();
                break;
              }
            } catch {
            }
          return y ? this.parseAppMarkdown(y, k) : null;
        } catch {
          return null;
        }
      }), f = (await Promise.all(h)).filter((x) => x !== null);
      if (f.length > 0)
        return f.sort((x, k) => {
          const v = new Date(x.createdAt || x.updatedAt || 0).getTime(), y = new Date(k.createdAt || k.updatedAt || 0).getTime();
          return !isNaN(v) && !isNaN(y) && v !== y ? y - v : String(k.id || "").localeCompare(String(x.id || ""));
        }), this.products = f, this.setPersistent(d, f), a ? f.filter((x) => x.active === "1" || x.active === 1 || x.active === !0 || x.active === void 0) : f;
    } catch (g) {
      console.warn("[DataCache] Failed loading markdown apps:", g);
    }
    try {
      const g = await fetch(i);
      if (!g.ok) throw new Error(`HTTP error ${g.status}`);
      const u = await g.json();
      return u.sort((h, m) => {
        const f = new Date(h.createdAt || h.updatedAt || 0).getTime(), x = new Date(m.createdAt || m.updatedAt || 0).getTime();
        return !isNaN(f) && !isNaN(x) && f !== x ? x - f : String(m.id || "").localeCompare(String(h.id || ""));
      }), this.products = u, this.setPersistent(d, u), a ? u.filter((h) => h.active === "1" || h.active === 1 || h.active === !0 || h.active === void 0) : u;
    } catch (g) {
      return console.warn("[DataCache] Failed to fetch apps.json fallback:", g), [];
    }
  }
  /**
   * Extracts 'owner/repo' from GitHub URLs
   */
  extractGithubRepo(t) {
    if (!t || typeof t != "string") return null;
    const n = t.match(/github\.com\/([^/]+)\/([^/\s#?]+)/i);
    if (n) {
      const i = n[1];
      let o = n[2];
      return o.endsWith(".git") && (o = o.slice(0, -4)), ["features", "about", "topics", "collections", "site", "orgs", "users", "pricing", "explore"].includes(i.toLowerCase()) ? null : `${i}/${o}`;
    }
    return null;
  }
  /**
   * Finds any GitHub repository referenced in a product object
   */
  findGithubRepoInProduct(t) {
    if (!t) return null;
    const n = [], i = (o) => {
      o && (typeof o == "string" ? n.push(o) : typeof o == "object" && Object.values(o).forEach((a) => {
        typeof a == "string" && n.push(a);
      }));
    };
    i(t.button1), i(t.button2), typeof t.webapp_link == "string" && n.push(t.webapp_link);
    for (const o of n) {
      const a = this.extractGithubRepo(o);
      if (a) return a;
    }
    return null;
  }
  /**
   * Fetches latest release or tag version from GitHub with local caching
   */
  async getGithubVersion(t) {
    var o;
    if (!t || typeof window > "u" || !/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(t)) return null;
    const n = `gh_version_${t.replace(/[^a-zA-Z0-9_]/g, "_")}`, i = this.getPersistent(n);
    if (i) return i;
    try {
      const a = await fetch(`https://api.github.com/repos/${t}/releases/latest`, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (a.ok) {
        const s = await a.json();
        let d = s.tag_name || s.name;
        if (d)
          return d = d.trim().replace(/^v/i, ""), this.setPersistent(n, d), d;
      }
      const l = await fetch(`https://api.github.com/repos/${t}/tags?per_page=1`, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (l.ok) {
        const s = await l.json();
        if (Array.isArray(s) && s.length > 0 && ((o = s[0]) != null && o.name)) {
          const d = s[0].name.trim().replace(/^v/i, "");
          return this.setPersistent(n, d), d;
        }
      }
    } catch (a) {
      console.warn(`[DataCache] Could not fetch GitHub version for ${t}:`, a);
    }
    return null;
  }
  /**
   * Synchronizes version numbers from GitHub in background and updates elements
   */
  async syncGithubVersions(t, n) {
    if (!(!Array.isArray(t) || t.length === 0))
      for (const i of t) {
        const o = this.findGithubRepoInProduct(i);
        o && this.getGithubVersion(o).then((a) => {
          a && (i.version = a, n && n(i.id, a));
        });
      }
  }
  /**
   * Resolves display version string for a product
   */
  resolveProductVersion(t) {
    if (!t) return "1.0.0";
    const n = t.rawVersion || t.version;
    if (n && typeof n == "object") {
      const o = n["fetch-github"] === !0 || String(n["fetch-github"]).toLowerCase() === "true" || n.fetchGithub === !0 || String(n.fetchGithub).toLowerCase() === "true", a = n["version-string"] || n.versionString || n.version || "1.0.0";
      if (o) {
        const l = this.findGithubRepoInProduct(t);
        if (l && typeof window < "u") {
          const s = `gh_version_${l.replace(/[^a-zA-Z0-9_]/g, "_")}`, d = this.getPersistent(s);
          if (d) return d.trim();
        }
      }
      return String(a).trim();
    }
    if (t.version && typeof t.version == "string" && t.version.trim())
      return t.version.trim().replace(/^v/i, "");
    const i = this.findGithubRepoInProduct(t);
    if (i && typeof window < "u") {
      const o = `gh_version_${i.replace(/[^a-zA-Z0-9_]/g, "_")}`, a = this.getPersistent(o);
      if (a) return a;
    }
    return "1.0.0";
  }
  /**
   * Registers blog article IDs for Markdown fallback ingestion.
   */
  registerBlogIds(t) {
    this.KNOWN_BLOG_IDS = Array.from(/* @__PURE__ */ new Set([...this.KNOWN_BLOG_IDS, ...t]));
  }
  /**
   * Helper to parse YAML frontmatter and Markdown body of a blog post file.
   */
  parseBlogMarkdown(t, n) {
    if (!t) return null;
    const i = t.match(/^---\s*[\r\n]+([\s\S]*?)[\r\n]+---\s*[\r\n]+([\s\S]*)$/);
    if (!i) return null;
    const o = i[1], a = (i[2] || "").trim(), l = {}, s = o.split(/\r?\n/);
    for (const k of s) {
      const v = k.trim();
      if (!v || v.startsWith("#")) continue;
      const y = k.indexOf(":");
      if (y === -1) continue;
      const b = k.slice(0, y).trim();
      let C = k.slice(y + 1).trim();
      C.startsWith('"') && C.endsWith('"') || C.startsWith("'") && C.endsWith("'") ? C = C.slice(1, -1) : C.startsWith("[") && C.endsWith("]") && (C = C.slice(1, -1).split(",").map((_) => _.trim().replace(/^["']|["']$/g, "")).filter(Boolean)), l[b] = C;
    }
    const d = String(l.id || n || "").trim().replace(/^id/i, ""), c = l.title || l.heading || `Blog ${d}`, g = Array.isArray(l.tags) ? l.tags : l.category ? [l.category] : ["General"], u = (l.short_description || l.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(), h = u.length > 140 ? u.slice(0, 140) + "..." : u, m = (a || "").split(/\s+/).length, x = `${Math.max(1, Math.round(m / 200))} min read`;
    return {
      id: d,
      slug: l.slug || `post-${d}`,
      title: c,
      heading: l.heading || c,
      description: h,
      short_description: h,
      content: a,
      date: l.createdAt || l.release_date || l.date || "2026",
      author: l.author || "Author",
      tags: g,
      category: l.category || (g.length > 0 ? g[0] : "General"),
      readingTime: l.readingTime || x,
      output_image: l.output_image || l.imageUrl || `assets/img/blog/id${d}.webp`
    };
  }
  /**
   * Fetches blog articles dataset from blog-index.json or individual Markdown files.
   */
  async getBlogs(t = "data/blog-index.json", n = "data/blog/", i) {
    if (this.blogs && this.blogs.length > 0) return this.blogs;
    const o = `eg_blogs_cache_v3_${encodeURIComponent(t)}`, a = this.getPersistent(o);
    if (a && Array.isArray(a) && a.length > 0)
      return this.blogs = a, a;
    try {
      const s = await fetch(t);
      if (s.ok) {
        const d = await s.json();
        if (Array.isArray(d) && d.length > 0) {
          const c = d.map((g) => {
            const u = String(g.id).trim().replace(/^id/i, ""), h = Array.isArray(g.tags) ? g.tags.flatMap((m) => m.split(",").map((f) => f.trim())).filter(Boolean) : [g.category || "General"];
            return {
              ...g,
              id: u,
              slug: g.slug || `post-${u}`,
              tags: h,
              category: g.category || (h.length > 0 ? h[0] : "General"),
              short_description: g.short_description || g.description || "",
              description: g.description || g.short_description || "",
              output_image: g.output_image || g.imageUrl || `assets/img/blog/id${u}.webp`
            };
          });
          return c.sort((g, u) => {
            const h = Number(g.id), m = Number(u.id);
            return !isNaN(h) && !isNaN(m) ? m - h : String(u.date || "").localeCompare(String(g.date || ""));
          }), this.blogs = c, this.setPersistent(o, c), c;
        }
      }
    } catch {
    }
    const l = i && i.length > 0 ? i : this.KNOWN_BLOG_IDS;
    if (l.length === 0)
      return [];
    try {
      const s = l.map(async (g) => {
        try {
          const u = await fetch(`${n}id${g}.md`);
          if (u.ok) {
            const h = await u.text();
            return this.parseBlogMarkdown(h, g);
          }
        } catch {
        }
        return null;
      }), c = (await Promise.all(s)).filter((g) => g !== null);
      if (c.sort((g, u) => {
        const h = Number(g.id), m = Number(u.id);
        return !isNaN(h) && !isNaN(m) ? m - h : String(u.date || "").localeCompare(String(g.date || ""));
      }), c.length > 0)
        return this.blogs = c, this.setPersistent(o, c), c;
    } catch (s) {
      console.warn("[DataCache] Failed to load blog markdown files:", s);
    }
    return [];
  }
}
const it = new Jo(), dc = (e) => e.slug ? e.slug : (e.title || e.name || `app-${e.id}`).trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-"), Qo = (e) => e.slug && !/^post-\d+$/i.test(e.slug) && !/^article-\d+$/i.test(e.slug) && !/^\d+$/.test(e.slug) ? e.slug : String(e.heading || e.title || `article-${e.id}`).trim().replace(/c\+\+/gi, "cpp").replace(/c#/gi, "csharp").replace(/f#/gi, "fsharp").replace(/\.net\b/gi, "dotnet").replace(/&/g, " and ").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-") || `article-${e.id}`, bn = ({
  className: e = "",
  size: t = "md",
  showLabel: n = !1,
  customKeys: i,
  onRefreshComplete: o
}) => {
  const [a, l] = M(!1), s = async () => {
    if (!(a || typeof window > "u")) {
      l(!0);
      try {
        it.clearCache("ALL");
        try {
          localStorage.removeItem("analytics_consent"), localStorage.removeItem("analytics_optout"), localStorage.removeItem("analytics_session"), i && Array.isArray(i) && i.forEach((c) => localStorage.removeItem(c)), sessionStorage.clear();
        } catch (c) {
          console.warn("[CacheBuster] Storage reset error:", c);
        }
        if ("caches" in window) {
          const c = await window.caches.keys();
          await Promise.all(c.map((g) => window.caches.delete(g)));
        }
        if ("serviceWorker" in navigator) {
          const c = await navigator.serviceWorker.getRegistrations();
          await Promise.all(c.map((g) => g.unregister()));
        }
      } catch (c) {
        console.warn("[CacheBuster] Cache clearance error:", c);
      }
      if (o)
        o();
      else {
        const c = new URL(window.location.href);
        c.searchParams.set("reload", Date.now().toString()), window.location.href = c.toString();
      }
    }
  }, d = t === "sm" ? 16 : t === "lg" ? 22 : 18;
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      id: "headerCacheRefreshBtn",
      onClick: s,
      disabled: a,
      title: "Clear cache and reload latest version",
      "aria-label": "Clear cache and reload latest version",
      className: `eg-cache-buster ${e}`,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: t === "sm" ? "6px" : "8px",
        background: "transparent",
        border: "1px solid var(--eg-border-subtle, rgba(255, 255, 255, 0.12))",
        borderRadius: "var(--eg-radius-md, 8px)",
        color: "var(--eg-text-primary, inherit)",
        cursor: a ? "wait" : "pointer",
        transition: "all var(--eg-transition-fast, 150ms)"
      },
      onMouseEnter: (c) => {
        c.currentTarget.style.borderColor = "var(--eg-border-hover, #10b981)", c.currentTarget.style.backgroundColor = "var(--eg-bg-surface-hover, rgba(255, 255, 255, 0.05))";
      },
      onMouseLeave: (c) => {
        c.currentTarget.style.borderColor = "var(--eg-border-subtle, rgba(255, 255, 255, 0.12))", c.currentTarget.style.backgroundColor = "transparent";
      },
      children: [
        /* @__PURE__ */ r(
          "svg",
          {
            width: d,
            height: d,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            style: {
              animation: a ? "egSpin 1s linear infinite" : "none"
            },
            children: /* @__PURE__ */ r("path", { d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" })
          }
        ),
        n && /* @__PURE__ */ r("span", { style: { fontSize: "13px", fontWeight: 500 }, children: a ? "Refreshing..." : "Clear Cache" }),
        /* @__PURE__ */ r("style", { children: `
        @keyframes egSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      ` })
      ]
    }
  );
}, pc = ({
  items: e,
  intervalMs: t = 4500,
  label: n = "News",
  theme: i = "auto",
  className: o = "",
  style: a = {}
}) => {
  const [l, s] = M(0), [d, c] = M(!1), { isDark: g } = vr();
  if (fe(() => {
    if (!e || e.length <= 1 || d) return;
    const y = setInterval(() => {
      s((b) => (b + 1) % e.length);
    }, t);
    return () => clearInterval(y);
  }, [e, t, d]), !e || e.length === 0) return null;
  const u = e[l], h = i === "dark" ? !0 : i === "light" ? !1 : g, m = h ? "rgba(255, 255, 255, 0.08)" : "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))", f = h ? "1px solid rgba(255, 255, 255, 0.15)" : "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))", x = h ? "#ffffff" : "var(--eg-text-primary, #0f172a)", k = h ? "#cbd5e1" : "var(--eg-text-secondary, #475569)", v = h ? "#94a3b8" : "var(--eg-text-muted, #94a3b8)";
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-totem-ticker ${o}`,
      onMouseEnter: () => c(!0),
      onMouseLeave: () => c(!1),
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "8px 16px",
        background: m,
        border: f,
        borderRadius: "var(--eg-radius-md, 8px)",
        fontSize: "13.5px",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        overflow: "hidden",
        backdropFilter: h ? "blur(8px)" : void 0,
        WebkitBackdropFilter: h ? "blur(8px)" : void 0,
        ...a
      },
      children: [
        n && /* @__PURE__ */ r(
          "span",
          {
            style: {
              background: "var(--eg-color-primary, #10b981)",
              color: "#ffffff",
              padding: "2px 8px",
              borderRadius: "var(--eg-radius-xs, 4px)",
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              flexShrink: 0
            },
            children: n
          }
        ),
        /* @__PURE__ */ r("div", { style: { flex: 1, minWidth: 0, overflow: "hidden" }, children: /* @__PURE__ */ p(
          "a",
          {
            href: Le(u.link),
            style: {
              color: x,
              textDecoration: "none",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              overflow: "hidden",
              display: "block",
              transition: "color 0.15s ease"
            },
            onMouseEnter: (y) => {
              y.currentTarget.style.color = "var(--eg-color-primary, #10b981)";
            },
            onMouseLeave: (y) => {
              y.currentTarget.style.color = x;
            },
            children: [
              /* @__PURE__ */ r("strong", { children: u.title }),
              u.description && /* @__PURE__ */ p("span", { style: { color: k, marginLeft: "8px" }, children: [
                "— ",
                u.description
              ] })
            ]
          }
        ) }),
        e.length > 1 && /* @__PURE__ */ p("div", { style: { display: "flex", gap: "4px", flexShrink: 0 }, children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => s((y) => (y - 1 + e.length) % e.length),
              "aria-label": "Previous headline",
              style: {
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: v,
                padding: "2px 4px",
                fontSize: "16px"
              },
              children: "‹"
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => s((y) => (y + 1) % e.length),
              "aria-label": "Next headline",
              style: {
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: v,
                padding: "2px 4px",
                fontSize: "16px"
              },
              children: "›"
            }
          )
        ] })
      ]
    }
  );
}, Qr = ({
  isOpen: e,
  onClose: t,
  title: n,
  url: i,
  description: o = "",
  imageUrl: a
}) => {
  const [l, s] = M(!1), d = i || (typeof window < "u" ? window.location.href : ""), c = async () => {
    try {
      await navigator.clipboard.writeText(d), s(!0), setTimeout(() => s(!1), 2500);
    } catch {
    }
  }, g = encodeURIComponent(d), u = o && o.trim() && o.trim() !== n.trim() ? `${n} - ${o.trim()}` : n, h = encodeURIComponent(u), m = [
    {
      name: "WhatsApp",
      url: `https://api.whatsapp.com/send?text=${h}%20${g}`,
      color: "#25D366"
    },
    {
      name: "X (Twitter)",
      url: `https://twitter.com/intent/tweet?text=${h}&url=${g}`,
      color: "#1DA1F2"
    },
    {
      name: "LinkedIn",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${g}`,
      color: "#0A66C2"
    },
    {
      name: "Facebook",
      url: `https://www.facebook.com/sharer/sharer.php?u=${g}`,
      color: "#1877F2"
    },
    {
      name: "Telegram",
      url: `https://t.me/share/url?url=${g}&text=${h}`,
      color: "#229ED9"
    },
    {
      name: "Reddit",
      url: `https://reddit.com/submit?url=${g}&title=${h}`,
      color: "#FF4500"
    }
  ];
  return /* @__PURE__ */ r(cr, { isOpen: e, onClose: t, title: `Share "${n}"`, maxWidth: "480px", children: /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: [
    (a || o) && /* @__PURE__ */ p(
      "div",
      {
        style: {
          display: "flex",
          gap: "12px",
          alignItems: "center",
          padding: "10px 12px",
          background: "var(--eg-bg-subtle, rgba(255, 255, 255, 0.04))",
          border: "1px solid var(--eg-border-subtle, rgba(255, 255, 255, 0.1))",
          borderRadius: "var(--eg-radius-md, 8px)",
          overflow: "hidden"
        },
        children: [
          a && /* @__PURE__ */ r(
            "img",
            {
              src: a,
              alt: n,
              style: {
                width: "58px",
                height: "58px",
                objectFit: "cover",
                borderRadius: "6px",
                flexShrink: 0,
                backgroundColor: "rgba(0, 0, 0, 0.1)"
              },
              onError: (f) => {
                f.currentTarget.style.display = "none";
              }
            }
          ),
          /* @__PURE__ */ p("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  margin: 0,
                  fontSize: "13.5px",
                  fontWeight: 600,
                  color: "var(--eg-text-primary, #f8fafc)",
                  lineHeight: 1.35,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical"
                },
                children: n
              }
            ),
            o && o.trim() !== n.trim() && /* @__PURE__ */ r(
              "div",
              {
                style: {
                  margin: "4px 0 0 0",
                  fontSize: "12px",
                  color: "var(--eg-text-muted, #94a3b8)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: o
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ r("p", { style: { margin: 0, fontSize: "13px", color: "var(--eg-text-secondary, #cbd5e1)" }, children: "Share this link with friends, developers, or colleagues:" }),
    /* @__PURE__ */ r("div", { style: { display: "flex", flexWrap: "wrap", gap: "10px" }, children: m.map((f) => /* @__PURE__ */ r(
      "a",
      {
        href: Le(f.url),
        target: "_blank",
        rel: "noopener noreferrer",
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "8px 14px",
          borderRadius: "var(--eg-radius-md, 8px)",
          background: "var(--eg-bg-subtle, rgba(255, 255, 255, 0.06))",
          border: "1px solid var(--eg-border-subtle, rgba(255, 255, 255, 0.12))",
          color: "var(--eg-text-primary, #f8fafc)",
          fontSize: "13px",
          fontWeight: 500,
          textDecoration: "none",
          transition: "all 0.15s ease"
        },
        onMouseEnter: (x) => {
          x.currentTarget.style.borderColor = f.color, x.currentTarget.style.color = f.color;
        },
        onMouseLeave: (x) => {
          x.currentTarget.style.borderColor = "var(--eg-border-subtle, rgba(255, 255, 255, 0.12))", x.currentTarget.style.color = "var(--eg-text-primary, #f8fafc)";
        },
        children: f.name
      },
      f.name
    )) }),
    /* @__PURE__ */ p("div", { children: [
      /* @__PURE__ */ r(
        "label",
        {
          style: {
            display: "block",
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--eg-text-muted, #94a3b8)",
            marginBottom: "6px"
          },
          children: "Direct Link"
        }
      ),
      /* @__PURE__ */ p("div", { style: { display: "flex", gap: "8px" }, children: [
        /* @__PURE__ */ r(
          "input",
          {
            type: "text",
            readOnly: !0,
            value: d,
            style: {
              flex: 1,
              padding: "8px 12px",
              borderRadius: "var(--eg-radius-md, 8px)",
              border: "1px solid var(--eg-border-default, rgba(255, 255, 255, 0.15))",
              background: "var(--eg-bg-input, #0f172a)",
              color: "var(--eg-text-primary, #f8fafc)",
              fontSize: "13px",
              fontFamily: "var(--eg-font-mono, monospace)"
            }
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: c,
            style: {
              padding: "8px 16px",
              background: l ? "#10b981" : "var(--eg-color-primary, #2563eb)",
              color: "#ffffff",
              border: "none",
              borderRadius: "var(--eg-radius-md, 8px)",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s ease",
              flexShrink: 0
            },
            children: l ? "Copied!" : "Copy"
          }
        )
      ] })
    ] })
  ] }) });
}, ct = "analytics_consent", Ht = "analytics_session", ea = 50, ta = 3500, ra = () => {
  const e = /* @__PURE__ */ new Date(), t = e.getFullYear(), n = String(e.getMonth() + 1).padStart(2, "0"), i = String(e.getDate()).padStart(2, "0");
  return `${t}-${n}-${i}`;
}, na = (e) => /windows/i.test(e) ? "Windows" : /macintosh|mac os x/i.test(e) ? "macOS" : /linux/i.test(e) ? "Linux" : /android/i.test(e) ? "Android" : /iphone|ipad|ipod/i.test(e) ? "iOS" : "Unknown OS", ia = (e) => /edg\//i.test(e) ? "Edge" : /opr\/|opera/i.test(e) ? "Opera" : /chrome|crios/i.test(e) ? "Chrome" : /firefox|fxios/i.test(e) ? "Firefox" : /safari/i.test(e) && !/chrome|crios/i.test(e) ? "Safari" : "Unknown Browser", oa = async () => {
  const e = {
    ip: "Unknown",
    city: "Unknown",
    region: "Unknown",
    country: "Unknown",
    org: "Unknown",
    postal: "Unknown"
  };
  if (typeof window > "u") return e;
  try {
    const t = new AbortController(), n = setTimeout(() => t.abort(), ta);
    try {
      const o = await fetch("https://ipapi.co/json/", { signal: t.signal });
      if (clearTimeout(n), o.ok) {
        const a = await o.json();
        return {
          ip: a.ip || "Unknown",
          city: a.city || "Unknown",
          region: a.region || "Unknown",
          country: a.country_name || a.country || "Unknown",
          org: a.org || "Unknown",
          postal: a.postal || "Unknown"
        };
      }
    } catch {
    }
    const i = await fetch("https://ipwho.is/");
    if (i.ok) {
      const o = await i.json();
      return {
        ip: o.ip || "Unknown",
        city: o.city || "Unknown",
        region: o.region || "Unknown",
        country: o.country || "Unknown",
        org: o.connection && o.connection.isp || "Unknown",
        postal: o.postal || "Unknown"
      };
    }
  } catch {
  }
  return e;
}, en = (e) => {
  if (typeof window > "u") return !1;
  try {
    const t = e || ct;
    return localStorage.getItem(t) === "denied" ? !0 : localStorage.getItem("analytics_optout") === "true";
  } catch {
    return !1;
  }
}, aa = (e) => {
  if (typeof window > "u") return !1;
  try {
    if (en(e)) return !1;
    const t = e || ct;
    return localStorage.getItem(t) === "granted";
  } catch {
    return !1;
  }
}, ri = (e) => {
  if (typeof window > "u") return !1;
  try {
    const t = e || Ht;
    return !!sessionStorage.getItem(t);
  } catch {
    return !1;
  }
}, la = (e) => {
  if (!(typeof window > "u"))
    try {
      const t = e || Ht;
      sessionStorage.setItem(t, "1");
    } catch {
    }
}, sa = async (e, t = {}) => {
  if (typeof window > "u" || en(t.consentStorageKey) || ri(t.sessionStorageKey)) return null;
  const n = e || (typeof window < "u" && window.location.hostname ? window.location.hostname : "web-app"), i = navigator.userAgent || "", o = na(i), a = ia(i), l = window.location.pathname + (window.location.search || "");
  let s = "Direct";
  if (document.referrer)
    try {
      s = new URL(document.referrer, window.location.href).hostname || "Direct";
    } catch {
      s = "Unknown";
    }
  const d = window.screen ? `${window.screen.width}x${window.screen.height}` : "Unknown", c = typeof Intl < "u" && Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown", g = navigator.language || "en", u = await oa();
  return {
    id: typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    appName: n,
    pageVisited: l || "/",
    referrer: s,
    ip: u.ip,
    city: u.city,
    region: u.region,
    country: u.country,
    org: u.org,
    postal: u.postal,
    timezone: c,
    os: o,
    browser: a,
    screen: d,
    language: g
  };
}, ca = async (e, t, n = {}) => {
  var g, u, h, m, f, x, k;
  if (!e || !t) return !1;
  const i = n.collectionName || "visitor_analytics", o = n.pageSize || ea, a = ra(), l = {};
  for (const [v, y] of Object.entries(t))
    l[v] = y == null ? "" : String(y);
  const s = typeof window < "u" && ((u = (g = window.firebase) == null ? void 0 : g.firestore) == null ? void 0 : u.FieldValue) || ((h = e == null ? void 0 : e.constructor) == null ? void 0 : h.FieldValue) || ((x = (f = (m = e == null ? void 0 : e.app) == null ? void 0 : m.firebase) == null ? void 0 : f.firestore) == null ? void 0 : x.FieldValue) || ((k = e == null ? void 0 : e.firestore) == null ? void 0 : k.FieldValue), d = s && typeof s.serverTimestamp == "function" ? s.serverTimestamp() : (/* @__PURE__ */ new Date()).toISOString(), c = e.collection(i).doc("meta");
  try {
    return await e.runTransaction(async (v) => {
      const y = await v.get(c);
      let b = 1, C = 0, $ = 0, _ = a, S = 0;
      if (y && (typeof y.exists == "function" ? y.exists() : y.exists)) {
        const H = y.data() || {};
        b = H.currentPage || 1, C = H.currentCount || 0, $ = H.totalVisitors || 0, H.todayDate === a ? S = H.todayCount || 0 : (_ = a, S = 0);
      }
      C >= o && (b++, C = 0);
      const z = e.collection(i).doc(`page_${b}`);
      let T;
      s && typeof s.arrayUnion == "function" ? T = s.arrayUnion(l) : T = [l], v.set(
        z,
        {
          pageNum: b,
          lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
          logs: T
        },
        { merge: !0 }
      ), v.set(
        c,
        {
          currentPage: b,
          currentCount: C + 1,
          totalVisitors: $ + 1,
          todayDate: _,
          todayCount: S + 1,
          lastUpdated: d
        },
        { merge: !0 }
      );
    }), !0;
  } catch (v) {
    const y = (v == null ? void 0 : v.message) || String(v);
    if ((v == null ? void 0 : v.code) === "permission-denied" || y.toLowerCase().includes("permission"))
      console.error(
        `[writeVisitorLogToFirestore] Firestore permission denied for collection "${i}". Security rules must allow create/update on page documents and read/write on meta document. Please check firestore.rules in Firebase Console. Details: ${y}`
      );
    else {
      console.warn("[writeVisitorLogToFirestore] Transaction failed, attempting direct batch fallback:", v);
      try {
        const b = await c.get();
        let C = 1, $ = 0, _ = 0, S = 0, z = a;
        if (b && (typeof b.exists == "function" ? b.exists() : b.exists)) {
          const B = b.data() || {};
          C = B.currentPage || 1, $ = B.currentCount || 0, _ = B.totalVisitors || 0, B.todayDate === a && (S = B.todayCount || 0);
        }
        $ >= o && (C++, $ = 0);
        const T = e.collection(i).doc(`page_${C}`), H = s && typeof s.arrayUnion == "function" ? s.arrayUnion(l) : [l];
        return await T.set(
          {
            pageNum: C,
            lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
            logs: H
          },
          { merge: !0 }
        ), await c.set(
          {
            currentPage: C,
            currentCount: $ + 1,
            totalVisitors: _ + 1,
            todayDate: z,
            todayCount: S + 1,
            lastUpdated: d
          },
          { merge: !0 }
        ), !0;
      } catch (b) {
        console.warn("[writeVisitorLogToFirestore] Direct fallback also failed:", b);
      }
    }
    return !1;
  }
}, gc = ({
  privacyPolicyUrl: e = "privacypolicy",
  storageKey: t,
  message: n = "We collect anonymous telemetry to optimize tools & apps performance.",
  privacyPolicyLabel: i = "Privacy Policy",
  acceptLabel: o = "OK",
  declineLabel: a = "Decline",
  onConsentChange: l
}) => {
  const [s, d] = M(!1), c = t || ct;
  fe(() => {
    try {
      localStorage.getItem(c) || localStorage.getItem(ct) || localStorage.getItem("analytics_consent") || d(!0);
    } catch {
    }
    const u = () => {
      d(!0);
    }, h = (m) => {
      const f = m;
      (f.detail === "granted" || f.detail === "denied") && d(!1);
    };
    if (window.addEventListener("show_consent_banner", u), window.addEventListener("analytics_consent_changed", h), typeof window < "u") {
      const m = {
        showConsentBanner: () => {
          window.dispatchEvent(new CustomEvent("show_consent_banner"));
        },
        grantConsent: () => g("granted"),
        denyConsent: () => g("denied")
      };
      window.AnalyticsTracker = m;
    }
    return () => {
      window.removeEventListener("show_consent_banner", u), window.removeEventListener("analytics_consent_changed", h);
    };
  }, [c]);
  const g = (u) => {
    try {
      localStorage.setItem(c, u), c !== ct && localStorage.setItem(ct, u), localStorage.setItem("analytics_consent", u), u === "denied" ? (localStorage.setItem("analytics_optout", "true"), sessionStorage.removeItem(Ht)) : localStorage.removeItem("analytics_optout");
    } catch {
    }
    d(!1), window.dispatchEvent(new CustomEvent("analytics_consent_changed", { detail: u })), window.dispatchEvent(new CustomEvent("eg_consent_changed", { detail: u })), l && l(u);
  };
  return s ? /* @__PURE__ */ p(
    "aside",
    {
      id: "analytics-consent-banner",
      "aria-label": "Privacy and Cookie Consent",
      className: "eg-consent-banner",
      children: [
        /* @__PURE__ */ p("div", { className: "eg-consent-banner__content", children: [
          /* @__PURE__ */ r("span", { children: n }),
          " ",
          e && /* @__PURE__ */ r(
            "a",
            {
              href: Le(e),
              className: "eg-consent-banner__link",
              children: i
            }
          )
        ] }),
        /* @__PURE__ */ p("div", { className: "eg-consent-banner__actions", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => g("denied"),
              className: "eg-consent-banner__btn-decline",
              children: a
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => g("granted"),
              className: "eg-consent-banner__btn-accept",
              children: o
            }
          )
        ] })
      ]
    }
  ) : null;
}, hc = ({
  storageKey: e = ct,
  legacyKeys: t = [],
  sessionStorageKey: n = Ht,
  title: i = "Analytics & Telemetry Preferences",
  description: o,
  showToggle: a = !0,
  showReopenBannerBtn: l = !0,
  showResetBtn: s = !0,
  onConsentChange: d,
  className: c = "",
  style: g = {}
}) => {
  const [u, h] = M("pending"), m = ve(() => {
    try {
      const y = localStorage.getItem(e);
      if (y === "granted" || y === "denied") return y;
      if (t && t.length > 0)
        for (const b of t) {
          const C = localStorage.getItem(b);
          if (C === "denied" || C === "true") return "denied";
          if (C === "granted") return "granted";
        }
    } catch {
    }
    return "pending";
  }, [e, t]);
  fe(() => {
    h(m());
    const y = (b) => {
      const C = b;
      C.detail === "granted" || C.detail === "denied" ? h(C.detail) : h(m());
    };
    return window.addEventListener("analytics_consent_changed", y), window.addEventListener("storage", y), () => {
      window.removeEventListener("analytics_consent_changed", y), window.removeEventListener("storage", y);
    };
  }, [m]);
  const f = (y) => {
    try {
      if (localStorage.setItem(e, y), localStorage.setItem("analytics_consent", y), t && t.length > 0)
        for (const b of t)
          localStorage.setItem(b, y);
      y === "denied" ? localStorage.setItem("analytics_optout", "true") : localStorage.removeItem("analytics_optout"), y === "denied" && n && sessionStorage.removeItem(n);
    } catch {
    }
    h(y), window.dispatchEvent(new CustomEvent("analytics_consent_changed", { detail: y })), window.dispatchEvent(new CustomEvent("eg_consent_changed", { detail: y })), d && d(y);
  }, x = () => {
    try {
      localStorage.removeItem(e), localStorage.removeItem("analytics_consent"), localStorage.removeItem("analytics_optout"), t.forEach((y) => localStorage.removeItem(y)), n && sessionStorage.removeItem(n);
    } catch {
    }
    h("pending"), window.dispatchEvent(new CustomEvent("show_consent_banner")), window.dispatchEvent(new CustomEvent("eg_show_consent_banner"));
  }, k = () => {
    window.dispatchEvent(new CustomEvent("show_consent_banner")), window.dispatchEvent(new CustomEvent("eg_show_consent_banner"));
  }, v = u === "granted";
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-consent-control-card ${c}`,
      style: {
        background: "var(--eg-bg-surface-elevated, var(--eg-bg-surface, #ffffff))",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
        borderRadius: "var(--eg-radius-lg, 12px)",
        padding: "24px",
        margin: "28px 0",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        color: "var(--eg-text-primary, #0f172a)",
        ...g
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: "16px"
            },
            children: [
              /* @__PURE__ */ p("div", { children: [
                /* @__PURE__ */ r("h3", { style: { margin: 0, fontSize: "1.2rem", fontWeight: 700 }, children: i }),
                o && /* @__PURE__ */ r(
                  "p",
                  {
                    style: {
                      margin: "4px 0 0",
                      fontSize: "13.5px",
                      color: "var(--eg-text-muted, #64748b)"
                    },
                    children: o
                  }
                )
              ] }),
              /* @__PURE__ */ p(
                "div",
                {
                  role: "status",
                  "aria-live": "polite",
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    letterSpacing: "0.2px",
                    background: u === "granted" ? "rgba(16, 185, 129, 0.12)" : u === "denied" ? "rgba(239, 68, 68, 0.12)" : "rgba(148, 163, 184, 0.15)",
                    color: u === "granted" ? "#10b981" : u === "denied" ? "#ef4444" : "var(--eg-text-muted, #64748b)",
                    border: `1px solid ${u === "granted" ? "rgba(16, 185, 129, 0.35)" : u === "denied" ? "rgba(239, 68, 68, 0.35)" : "rgba(148, 163, 184, 0.3)"}`
                  },
                  children: [
                    /* @__PURE__ */ r(
                      "span",
                      {
                        style: {
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "currentColor",
                          display: "inline-block"
                        }
                      }
                    ),
                    u === "granted" ? "Tracking Active (Anonymous)" : u === "denied" ? "Tracking Disabled (Opted Out)" : "Consent Notice Pending"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ r(
          "p",
          {
            style: {
              fontSize: "13.5px",
              lineHeight: 1.65,
              color: "var(--eg-text-secondary, #334155)",
              margin: "0 0 20px"
            },
            children: u === "granted" ? /* @__PURE__ */ p(Ne, { children: [
              /* @__PURE__ */ r("strong", { children: "Telemetry is currently active:" }),
              " Non-invasive, anonymous performance metrics (operating system, browser family, approximate location) are collected via our 50-record Batched Bucket Pattern to maintain service performance. No personal identification, message content, or precise GPS coordinates are ever recorded."
            ] }) : u === "denied" ? /* @__PURE__ */ p(Ne, { children: [
              /* @__PURE__ */ r("strong", { children: "Telemetry is completely blocked:" }),
              " You have opted out of all usage telemetry. An opt-out flag is preserved in your browser's local storage, preventing any diagnostic tracking on this and future visits."
            ] }) : /* @__PURE__ */ p(Ne, { children: [
              /* @__PURE__ */ r("strong", { children: "Default consent state:" }),
              " No preference has been recorded yet. The floating consent notice will be displayed until you choose to accept or decline."
            ] })
          }
        ),
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              paddingTop: "16px",
              borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))"
            },
            children: [
              a && /* @__PURE__ */ p(
                "label",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "12px",
                    cursor: "pointer",
                    userSelect: "none",
                    fontWeight: 600,
                    fontSize: "14px"
                  },
                  children: [
                    /* @__PURE__ */ p(
                      "div",
                      {
                        style: {
                          position: "relative",
                          width: "46px",
                          height: "24px",
                          borderRadius: "12px",
                          background: v ? "#10b981" : "var(--eg-bg-toggle-off, #cbd5e1)",
                          transition: "background 0.2s ease"
                        },
                        children: [
                          /* @__PURE__ */ r(
                            "input",
                            {
                              type: "checkbox",
                              checked: v,
                              onChange: (y) => f(y.target.checked ? "granted" : "denied"),
                              "aria-label": "Toggle anonymous performance telemetry",
                              style: {
                                position: "absolute",
                                opacity: 0,
                                width: "100%",
                                height: "100%",
                                cursor: "pointer",
                                margin: 0
                              }
                            }
                          ),
                          /* @__PURE__ */ r(
                            "span",
                            {
                              style: {
                                position: "absolute",
                                top: "3px",
                                left: v ? "24px" : "3px",
                                width: "18px",
                                height: "18px",
                                borderRadius: "50%",
                                background: "#ffffff",
                                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.25)",
                                transition: "left 0.2s ease"
                              }
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ r("span", { children: v ? "Allow Anonymous Telemetry (Enabled)" : "Opt Out of Telemetry (Disabled)" })
                  ]
                }
              ),
              /* @__PURE__ */ p("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: [
                l && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    id: "btnReopenConsent",
                    onClick: k,
                    style: {
                      background: "rgba(0, 0, 0, 0.05)",
                      border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
                      color: "var(--eg-text-primary, #0f172a)",
                      padding: "7px 14px",
                      borderRadius: "6px",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s ease"
                    },
                    onMouseEnter: (y) => {
                      y.currentTarget.style.background = "rgba(0, 0, 0, 0.1)";
                    },
                    onMouseLeave: (y) => {
                      y.currentTarget.style.background = "rgba(0, 0, 0, 0.05)";
                    },
                    children: "Show Floating Banner"
                  }
                ),
                s && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: x,
                    style: {
                      background: "transparent",
                      border: "1px dashed var(--eg-border-default, rgba(0, 0, 0, 0.2))",
                      color: "var(--eg-text-muted, #64748b)",
                      padding: "7px 14px",
                      borderRadius: "6px",
                      fontSize: "12.5px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.15s ease"
                    },
                    onMouseEnter: (y) => {
                      y.currentTarget.style.color = "var(--eg-color-danger, #ef4444)", y.currentTarget.style.borderColor = "var(--eg-color-danger, #ef4444)";
                    },
                    onMouseLeave: (y) => {
                      y.currentTarget.style.color = "var(--eg-text-muted, #64748b)", y.currentTarget.style.borderColor = "var(--eg-border-default, rgba(0, 0, 0, 0.2))";
                    },
                    children: "Reset to Defaults"
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}, ni = ({
  mainText: e = "BRAND",
  textColor: t,
  domainText: n = "",
  hoverRevealDomain: i = !0,
  domainColor: o,
  domainHoverColor: a,
  bylineText: l = "",
  showByline: s = !!l,
  hoverRevealByline: d = !0,
  bylineColor: c,
  bylineHoverColor: g,
  badgeBg: u,
  badgeHoverBg: h,
  ringBorder: m,
  ringHoverBorder: f,
  icon: x,
  fontFamily: k = "inherit",
  fontSize: v,
  size: y = 80,
  shape: b = "circle",
  innerRing: C = b === "circle",
  ringOnHoverOnly: $ = !1,
  theme: _ = "auto",
  dataInfo: S,
  onClick: z,
  className: T = "",
  style: H = {}
}) => {
  const [B, D] = M(!1), { isDark: Z } = vr(), V = _ === "dark" ? !0 : _ === "light" ? !1 : Z, X = v || Math.round(y * 0.38), W = Math.round(y * 0.135), N = Math.max(7, Math.round(y * 0.075)), w = Math.max(3, Math.round(y * 0.045)), A = $ ? B : !0, I = b === "none" || $ && !B ? "transparent" : V ? B ? "var(--eg-bg-surface-hover, rgba(255, 255, 255, 0.08))" : "var(--eg-bg-surface, rgba(255, 255, 255, 0.04))" : B ? "var(--eg-bg-surface-hover, rgba(0, 0, 0, 0.04))" : "var(--eg-bg-surface, rgba(0, 0, 0, 0.02))", R = b === "none" || $ && !B ? "transparent" : B ? h || u || I : u || I, J = $ && !B ? "transparent" : V ? B ? "var(--eg-border-hover, rgba(255, 255, 255, 0.35))" : "var(--eg-border-default, rgba(255, 255, 255, 0.15))" : B ? "var(--eg-border-hover, rgba(0, 0, 0, 0.25))" : "var(--eg-border-default, rgba(0, 0, 0, 0.12))", Q = $ && !B ? "transparent" : B ? f || m || J : m || J, P = t || (V ? "#ffffff" : "var(--eg-text-primary, #0f172a)"), Y = V ? i ? B ? "var(--eg-text-primary, #ffffff)" : "var(--eg-text-secondary, rgba(255, 255, 255, 0.45))" : "var(--eg-text-primary, #ffffff)" : i ? B ? "var(--eg-text-primary, #0f172a)" : "var(--eg-text-secondary, rgba(0, 0, 0, 0.45))" : "var(--eg-text-primary, #0f172a)", re = B ? a || o || Y : o || Y, E = V ? d ? B ? "var(--eg-text-secondary, rgba(255, 255, 255, 0.6))" : "var(--eg-text-muted, rgba(255, 255, 255, 0.25))" : "var(--eg-text-secondary, rgba(255, 255, 255, 0.6))" : d ? B ? "var(--eg-text-secondary, rgba(0, 0, 0, 0.6))" : "var(--eg-text-muted, rgba(0, 0, 0, 0.25))" : "var(--eg-text-secondary, rgba(0, 0, 0, 0.6))", F = B ? g || c || E : c || E, G = b === "circle" ? "50%" : b === "rounded" ? `${Math.max(6, Math.round(y * 0.18))}px` : b === "square" ? "4px" : "0";
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-logo-badge ${T}`,
      onClick: z,
      onMouseEnter: () => D(!0),
      onMouseLeave: () => D(!1),
      style: {
        width: `${y}px`,
        height: `${y}px`,
        borderRadius: G,
        background: R,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        userSelect: "none",
        boxShadow: b !== "none" && A ? V ? "0 2px 10px rgba(0, 0, 0, 0.25)" : "0 2px 8px rgba(0, 0, 0, 0.04)" : "none",
        transition: "background 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        cursor: z ? "pointer" : "default",
        overflow: "visible",
        // Prevents cursive clipping
        boxSizing: "border-box",
        flexShrink: 0,
        ...H
      },
      children: [
        C && b !== "none" && /* @__PURE__ */ r(
          "div",
          {
            style: {
              position: "absolute",
              top: `${w}px`,
              left: `${w}px`,
              right: `${w}px`,
              bottom: `${w}px`,
              border: `1.5px solid ${Q}`,
              borderRadius: G,
              pointerEvents: "none",
              opacity: A ? 1 : 0,
              transition: "opacity 0.25s ease, border-color 0.25s ease"
            }
          }
        ),
        /* @__PURE__ */ p(
          "div",
          {
            className: "eg-logo-content",
            style: {
              position: "relative",
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              marginTop: s ? `${-Math.round(y * 0.04)}px` : "0",
              zIndex: 2,
              overflow: "visible",
              maxWidth: "100%",
              padding: "0 4px"
            },
            children: [
              x && /* @__PURE__ */ r("span", { style: { marginRight: e ? "6px" : "0" }, children: x }),
              e && /* @__PURE__ */ r(
                "span",
                {
                  className: "eg-logo-main-text",
                  style: {
                    fontFamily: k,
                    color: P,
                    fontSize: `${X}px`,
                    lineHeight: 1.15,
                    fontWeight: k.includes("cursive") || k.includes("Vibes") ? 300 : 700,
                    whiteSpace: "nowrap",
                    letterSpacing: "-0.5px",
                    padding: "0 2px",
                    WebkitFontSmoothing: "antialiased",
                    textShadow: V && B ? "0 0 10px rgba(255, 255, 255, 0.2)" : "none",
                    transition: "color 0.25s ease"
                  },
                  children: e
                }
              ),
              n && /* @__PURE__ */ r(
                "span",
                {
                  className: "eg-logo-domain-text",
                  style: {
                    fontFamily: 'var(--eg-font-sans, "Plus Jakarta Sans", sans-serif)',
                    fontSize: `${W}px`,
                    fontWeight: 500,
                    color: re,
                    marginLeft: "2.5px",
                    position: "relative",
                    top: `${-Math.round(y * 0.03)}px`,
                    lineHeight: 1,
                    transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  },
                  children: n
                }
              )
            ]
          }
        ),
        s && l && /* @__PURE__ */ r(
          "span",
          {
            className: "eg-logo-byline",
            "data-info": S,
            style: {
              position: "absolute",
              bottom: `${Math.round(y * 0.1)}px`,
              fontFamily: 'var(--eg-font-sans, "Plus Jakarta Sans", sans-serif)',
              fontSize: `${N}px`,
              fontStyle: "italic",
              fontWeight: 300,
              color: F,
              letterSpacing: "0.3px",
              pointerEvents: "none",
              whiteSpace: "nowrap",
              zIndex: 2,
              transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            },
            children: l
          }
        )
      ]
    }
  );
}, da = ({
  variant: e = "primary",
  preset: t,
  id: n = "backToTopBtn",
  threshold: i,
  backgroundColor: o,
  hoverBackgroundColor: a,
  color: l,
  bottom: s = "25px",
  right: d = "25px",
  className: c = "",
  style: g = {}
}) => {
  const [u, h] = M(!1), [m, f] = M("down"), [x, k] = M(!1), v = t === "mchess" || t === "accent" ? "accent" : e, y = ve(() => {
    const S = window.scrollY || document.documentElement.scrollTop || 0, z = document.documentElement.scrollHeight || document.body.scrollHeight || 0, T = window.innerHeight || document.documentElement.clientHeight || 0, H = z - T;
    if (H <= 80) {
      h(!1);
      return;
    }
    const B = Math.min(Math.max(H / 2, 300), 800), D = i !== void 0 ? i : B;
    h(!0), f(S < D ? "down" : "up");
  }, [i]);
  fe(() => (y(), window.addEventListener("scroll", y, { passive: !0 }), window.addEventListener("resize", y, { passive: !0 }), () => {
    window.removeEventListener("scroll", y), window.removeEventListener("resize", y);
  }), [y]);
  const b = () => {
    if (m === "down") {
      const S = document.documentElement.scrollHeight || document.body.scrollHeight || 0;
      window.scrollTo({ top: S, behavior: "smooth" });
    } else
      window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (!u) return null;
  const C = m === "down" ? "Scroll to Bottom" : "Scroll to Top", $ = `eg-smart-scroll-btn--${v}`, _ = {
    bottom: s,
    right: d,
    ...o ? { backgroundColor: x && a ? a : o } : {},
    ...l ? { color: l } : {},
    ...g
  };
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      id: n,
      className: `back-to-top-btn eg-smart-scroll-btn ${$} ${c}`.trim(),
      onClick: b,
      onMouseEnter: () => k(!0),
      onMouseLeave: () => k(!1),
      title: C,
      "aria-label": C,
      "data-direction": m,
      style: _,
      children: /* @__PURE__ */ r(
        "svg",
        {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          style: {
            transform: m === "down" ? "translateY(1px)" : "translateY(-1px)"
          },
          children: m === "down" ? /* @__PURE__ */ r("polyline", { points: "6 9 12 15 18 9" }) : /* @__PURE__ */ r("polyline", { points: "18 15 12 9 6 15" })
        }
      )
    }
  );
}, pa = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 320 512",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" })
  }
), ga = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" })
  }
), ii = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
  }
), uc = ii, ha = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" })
  }
), tn = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 384 512",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M19 272.47c-11.2 -4.98 -19 -16.2 -19 -29.24v-0.02v-137.21c0 -0.02 0 -0.04 0 -0.06 0 -6.61 2.68 -12.6 7 -16.94l9 -9l-14.21 -28.42c-1.14 -2.27 -1.79 -4.86 -1.79 -7.57v-0.01c0 -6.62 5.38 -12 12 -12h147.94c106 0 191.92 86 191.92 192v192h-319.86v-14.52c0 -0.01 -0.08 0.03 -0.08 0.02 0 -31.31 18.03 -58.45 44.27 -71.58l57.22 -28.65c15.75 -7.88 26.53 -24.13 26.53 -42.93v-0.01v-50.33l-22.12 11.08c-6.19 3.1 -10.84 8.79 -12.55 15.65l-9.22 30.65c-2.81 9.36 -9.77 16.9 -18.76 20.5l-12.78 5.12c-3.67 1.47 -7.72 2.27 -11.91 2.27c-4.62 0 -9.01 -0.98 -12.97 -2.74zM52 128c-11.04 0 -20 8.96 -20 20s8.96 20 20 20 20 -8.96 20 -20 -8.96 -20 -20 -20zM368 448c8.83 0 16 7.17 16 16v32c0 8.83 -7.17 16 -16 16h-352c-8.83 0 -16 -7.17 -16 -16v-32c0 -8.83 7.17 -16 16 -16h352z" })
  }
), ua = tn, oi = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 320 512",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M105.10 224.00c-29.39 -18.38 -49.10 -50.78 -49.10 -88.00c0.00 -57.40 46.60 -104.00 104.00 -104.00s104.00 46.60 104.00 104.00c0.00 37.22 -19.71 69.62 -49.10 88.00h25.10c8.83 -0.00 16.00 7.17 16.00 16.00v32.00c0.00 8.83 -7.17 16.00 -16.00 16.00h-16.00v5.49c0.00 44.00 4.11 86.60 24.00 122.51h-176.00c19.86 -35.91 24.00 -78.51 24.00 -122.51v-5.49h-16.00c-8.83 -0.00 -16.00 -7.17 -16.00 -16.00v-32.00c0.00 -8.83 7.17 -16.00 16.00 -16.00h25.10zM304.00 448.00c8.83 -0.00 16.00 7.17 16.00 16.00v32.00c0.00 8.83 -7.17 16.00 -16.00 16.00h-288.00c-8.83 -0.00 -16.00 -7.17 -16.00 -16.00v-32.00c0.00 -8.83 7.17 -16.00 16.00 -16.00h288.00z" })
  }
), fa = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 2a3.5 3.5 0 0 0-3.5 3.5c0 1.25.66 2.34 1.64 2.95C8.36 9.47 7 11.58 7 14.07v1.43c0 .83.67 1.5 1.5 1.5h7c.83 0 1.5-.67 1.5-1.5v-1.43c0-2.49-1.36-4.6-3.14-5.62A3.49 3.49 0 0 0 15.5 5.5 3.5 3.5 0 0 0 12 2zm-6 17a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H6z" })
  }
), ai = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 512 512",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432c3.2-18.7-14.7-32.7-35.6-24.8z" })
  }
), fc = ai, ma = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" })
  }
), xa = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" })
  }
), ya = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" })
  }
), ba = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" })
  }
), va = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" })
  }
), wa = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.56 8 13.25c0 .688.56 1.25 1.25 1.25.688 0 1.25-.562 1.25-1.25 0-.69-.562-1.25-1.25-1.25zm5.5 0c-.688 0-1.25.56-1.25 1.25 0 .688.562 1.25 1.25 1.25.69 0 1.25-.562 1.25-1.25 0-.69-.56-1.25-1.25-1.25zm-5.465 4.417a.364.364 0 0 0-.046.513c.738.868 2.062 1.07 2.76 1.07.7 0 2.023-.202 2.761-1.07a.364.364 0 0 0-.047-.513.364.364 0 0 0-.512.047c-.51.6-.1.498-2.202.732-1.704 0-1.692-.132-2.202-.732a.364.364 0 0 0-.512-.047z" })
  }
), ka = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.77 1.81-.07 3.25-1.55 3.32-3.36.07-2.61.03-5.23.03-7.85 0-3.33-.02-6.66-.02-9.98z" })
  }
), Sa = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M2.149 0L.537 4.119v16.836h5.731V24h3.224l3.045-3.045h4.657l6.269-6.269V0H2.149zm19.164 13.612l-3.582 3.582H12l-3.045 3.045v-3.045H4.119V2.149h17.194v11.463zm-3.582-7.343v6.269h-2.149V6.269h2.149zm-5.731 0v6.269H9.851V6.269h2.15z" })
  }
), Ca = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.26 18.3 1.5 15.342 1.5 11.696c0-3.834.81-6.834 2.408-8.916C5.584.815 8.48 0 12.186 0c3.785 0 6.697.834 8.653 2.48 1.944 1.635 3.011 4.07 3.172 7.237h-3.46c-.15-2.222-.84-3.874-2.05-4.912-1.34-1.148-3.414-1.745-6.166-1.745-2.825 0-4.98.618-6.406 1.837-1.402 1.2-2.144 3.078-2.144 5.799 0 2.766.713 4.67 2.12 5.658 1.34 1.034 3.42 1.558 6.18 1.558 2.05 0 3.73-.34 5.03-1.01.69-.356 1.25-.844 1.67-1.455.45-.65.74-1.46.86-2.418H12.18V9.897h10.32c.11.83.16 1.7.16 2.6 0 3.48-.96 6.37-2.85 8.58C17.96 23.08 15.36 24 12.186 24z" })
  }
), Aa = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.511.914 5.086.322 7.702.25 10.993.25 11.45c0 2.222.067 4.444.2 6.666.19 3.056 1.785 5.777 4.887 6.185 2.58.337 5.088-.04 7.42-1.111l-.16-2.217c-2.02.664-4.22.756-6.28.172-.88-.248-1.75-.724-1.92-1.684a4.42 4.42 0 0 1-.08-.916h.05c1.88.75 3.86 1.13 5.86 1.13h.1c2.81 0 5.46-.35 8.16-1.04 2.87-.73 4.49-3.27 4.67-6.23.23-3.79.16-7.14-.07-9.092zm-4.32 8.625h-2.5v-6.5c0-1.37-.58-2.07-1.73-2.07-1.27 0-1.9.82-1.9 2.45v3.52h-2.5v-3.52c0-1.63-.63-2.45-1.9-2.45-1.15 0-1.73.7-1.73 2.07v6.5H6.07v-6.7c0-1.37.35-2.46 1.05-3.26.72-.8 1.66-1.22 2.83-1.22 1.35 0 2.4.52 3.11 1.57l.63 1.06.63-1.06c.71-1.05 1.76-1.57 3.11-1.57 1.17 0 2.11.42 2.83 1.22.7.8 1.05 1.89 1.05 3.26v6.7z" })
  }
), Ia = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.332 1.365-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" })
  }
), La = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.508 17.308a.747.747 0 0 1-1.026.248c-2.809-1.716-6.345-2.105-10.51-1.153a.75.75 0 1 1-.334-1.463c4.561-1.041 8.486-.604 11.622 1.312a.748.748 0 0 1 .248 1.056zm1.47-3.268a.936.936 0 0 1-1.288.308c-3.216-1.977-8.118-2.548-11.922-1.393a.936.936 0 1 1-.548-1.79c4.347-1.319 9.74-.683 13.45 1.597a.936.936 0 0 1 .308 1.278zm.126-3.41c-3.856-2.29-10.222-2.502-13.916-1.381a1.124 1.124 0 1 1-.652-2.152c4.25-1.29 11.28-1.042 15.728 1.594a1.124 1.124 0 0 1-1.16 1.939z" })
  }
), rn = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" })
  }
), Cr = ({
  size: e = 18,
  color: t = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ r(
  "svg",
  {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: t,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ r("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" })
  }
), li = ({ name: e, ...t }) => {
  const n = (e || "").toLowerCase().trim();
  switch (n) {
    case "facebook":
    case "facebook-f":
    case "fb":
      return /* @__PURE__ */ r(pa, { ...t });
    case "instagram":
    case "ig":
    case "insta":
      return /* @__PURE__ */ r(ga, { ...t });
    case "x":
    case "twitter":
    case "x-twitter":
    case "x (twitter)":
      return /* @__PURE__ */ r(ii, { ...t });
    case "youtube":
    case "yt":
      return /* @__PURE__ */ r(ha, { ...t });
    case "lichess":
      return /* @__PURE__ */ r(ua, { ...t });
    case "chess-knight":
    case "knight":
      return /* @__PURE__ */ r(tn, { ...t });
    case "chess-pawn":
    case "pawn":
      return /* @__PURE__ */ r(oi, { ...t });
    case "chesscom":
    case "chess.com":
      return /* @__PURE__ */ r(fa, { ...t });
    case "github":
    case "gh":
      return /* @__PURE__ */ r(ma, { ...t });
    case "linkedin":
      return /* @__PURE__ */ r(xa, { ...t });
    case "discord":
      return /* @__PURE__ */ r(ya, { ...t });
    case "telegram":
    case "tg":
      return /* @__PURE__ */ r(ba, { ...t });
    case "whatsapp":
    case "wa":
      return /* @__PURE__ */ r(va, { ...t });
    case "reddit":
      return /* @__PURE__ */ r(wa, { ...t });
    case "tiktok":
      return /* @__PURE__ */ r(ka, { ...t });
    case "twitch":
      return /* @__PURE__ */ r(Sa, { ...t });
    case "threads":
      return /* @__PURE__ */ r(Ca, { ...t });
    case "mastodon":
      return /* @__PURE__ */ r(Aa, { ...t });
    case "pinterest":
      return /* @__PURE__ */ r(Ia, { ...t });
    case "spotify":
      return /* @__PURE__ */ r(La, { ...t });
    case "paper-plane":
    case "paperplane":
    case "send":
    case "send-message":
      return /* @__PURE__ */ r(ai, { ...t });
    case "email":
    case "mail":
    case "envelope":
      return /* @__PURE__ */ r(rn, { ...t });
    case "globe":
    case "web":
    case "website":
      return /* @__PURE__ */ r(Cr, { ...t });
    default:
      return n.length > 0 ? /* @__PURE__ */ r(
        "span",
        {
          style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: t.size || 18,
            height: t.size || 18,
            fontSize: "12px",
            fontWeight: 700,
            textTransform: "uppercase"
          },
          children: n[0]
        }
      ) : null;
  }
}, $a = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "19", y1: "12", x2: "5", y2: "12" }),
  /* @__PURE__ */ r("polyline", { points: "12 19 5 12 12 5" })
] }), _a = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "5", y1: "12", x2: "19", y2: "12" }),
  /* @__PURE__ */ r("polyline", { points: "12 5 19 12 12 19" })
] }), Na = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "12", y1: "19", x2: "12", y2: "5" }),
  /* @__PURE__ */ r("polyline", { points: "5 12 12 5 19 12" })
] }), Ma = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
  /* @__PURE__ */ r("polyline", { points: "19 12 12 19 5 12" })
] }), Ta = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polyline", { points: "15 18 9 12 15 6" }) }), Wa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polyline", { points: "9 18 15 12 9 6" }) }), Ba = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polyline", { points: "18 15 12 9 6 15" }) }), Ra = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polyline", { points: "6 9 12 15 18 9" }) }), Ea = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polyline", { points: "20 6 9 17 4 12" }) }), si = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
] }), mc = si, za = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ r("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })
] }), ci = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
] }), xc = ci, di = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M21.5 2v6h-6" }),
  /* @__PURE__ */ r("path", { d: "M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" })
] }), yc = di, Da = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polyline", { points: "1 4 1 10 7 10" }),
  /* @__PURE__ */ r("path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" })
] }), ja = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polyline", { points: "23 4 23 10 17 10" }),
  /* @__PURE__ */ r("path", { d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10" })
] }), Pa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ r("polyline", { points: "7 10 12 15 17 10" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
] }), Ha = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ r("polyline", { points: "17 8 12 3 7 8" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
] }), Fa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
] }), Oa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
  /* @__PURE__ */ r("polyline", { points: "15 3 21 3 21 9" }),
  /* @__PURE__ */ r("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
] }), Va = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" }) }), Ua = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "4", y1: "21", x2: "4", y2: "14" }),
  /* @__PURE__ */ r("line", { x1: "4", y1: "10", x2: "4", y2: "3" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "21", x2: "12", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "8", x2: "12", y2: "3" }),
  /* @__PURE__ */ r("line", { x1: "20", y1: "21", x2: "20", y2: "16" }),
  /* @__PURE__ */ r("line", { x1: "20", y1: "12", x2: "20", y2: "3" }),
  /* @__PURE__ */ r("line", { x1: "1", y1: "14", x2: "7", y2: "14" }),
  /* @__PURE__ */ r("line", { x1: "9", y1: "8", x2: "15", y2: "8" }),
  /* @__PURE__ */ r("line", { x1: "17", y1: "16", x2: "23", y2: "16" })
] }), Ga = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polygon", { points: "5 3 19 12 5 21 5 3" }) }), qa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }),
  /* @__PURE__ */ r("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" })
] }), Ya = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("rect", { x: "5", y: "5", width: "14", height: "14", rx: "2" }) }), Ka = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polygon", { points: "19 20 9 12 19 4 19 20" }),
  /* @__PURE__ */ r("line", { x1: "5", y1: "19", x2: "5", y2: "5", stroke: t, strokeWidth: "2.5", strokeLinecap: "round" })
] }), Za = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polygon", { points: "5 4 15 12 5 20 5 4" }),
  /* @__PURE__ */ r("line", { x1: "19", y1: "5", x2: "19", y2: "19", stroke: t, strokeWidth: "2.5", strokeLinecap: "round" })
] }), Xa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polygon", { points: "11 19 2 12 11 5 11 19" }),
  /* @__PURE__ */ r("polygon", { points: "22 19 13 12 22 5 22 19" })
] }), Ja = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polygon", { points: "13 19 22 12 13 5 13 19" }),
  /* @__PURE__ */ r("polygon", { points: "2 19 11 12 2 5 2 19" })
] }), Qa = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2.5", strokeLinecap: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" }) }), el = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polyline", { points: "15 3 21 3 21 9" }),
  /* @__PURE__ */ r("polyline", { points: "9 21 3 21 3 15" }),
  /* @__PURE__ */ r("line", { x1: "21", y1: "3", x2: "14", y2: "10" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
] }), tl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polyline", { points: "4 14 10 14 10 20" }),
  /* @__PURE__ */ r("polyline", { points: "20 10 14 10 14 4" }),
  /* @__PURE__ */ r("line", { x1: "14", y1: "10", x2: "21", y2: "3" }),
  /* @__PURE__ */ r("line", { x1: "10", y1: "14", x2: "3", y2: "21" })
] }), rl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
  /* @__PURE__ */ r("polyline", { points: "9 22 9 12 15 12 15 22" })
] }), nl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
  /* @__PURE__ */ r("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
] }), il = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
] }), ol = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("path", { d: "M7 11V7a5 5 0 0 1 9.9-1" })
] }), al = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "5" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
  /* @__PURE__ */ r("line", { x1: "4.22", y1: "4.22", x2: "5.64", y2: "5.64" }),
  /* @__PURE__ */ r("line", { x1: "18.36", y1: "18.36", x2: "19.78", y2: "19.78" }),
  /* @__PURE__ */ r("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "4.22", y1: "19.78", x2: "5.64", y2: "18.36" }),
  /* @__PURE__ */ r("line", { x1: "18.36", y1: "5.64", x2: "19.78", y2: "4.22" })
] }), ll = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" }) }), sl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polyline", { points: "3 6 5 6 21 6" }),
  /* @__PURE__ */ r("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), cl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
  /* @__PURE__ */ r("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
] }), dl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" }) }), pl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, stroke: t, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }) }), gl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, stroke: t, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" }) }), hl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("polyline", { points: "12 6 12 12 16 14" })
] }), ul = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
] }), fl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "16", x2: "12", y2: "12", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "8", x2: "12.01", y2: "8", strokeWidth: "3" })
] }), ml = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "9", x2: "12", y2: "13", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "17", x2: "12.01", y2: "17", strokeWidth: "3" })
] }), xl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
  /* @__PURE__ */ r("polyline", { points: "22 4 12 14.01 9 11.01", strokeWidth: "2.5" })
] }), yl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("line", { x1: "15", y1: "9", x2: "9", y2: "15", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "9", y1: "9", x2: "15", y2: "15", strokeWidth: "2.5" })
] }), bl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "17", x2: "12.01", y2: "17", strokeWidth: "3" })
] }), pi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "3" }),
  /* @__PURE__ */ r("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
] }), bc = pi, vl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }) }), wl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
  /* @__PURE__ */ r("polyline", { points: "9 12 11 14 15 10", strokeWidth: "2.5" })
] }), kl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "6", y: "8", width: "12", height: "12", rx: "6" }),
  /* @__PURE__ */ r("path", { d: "M12 2v6M4 11h4M16 11h4M4 17h4M16 17h4M7 5l2.5 3M17 5l-2.5 3" })
] }), Sl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "21", x2: "16", y2: "21" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "17", x2: "12", y2: "21" })
] }), Cl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polyline", { points: "16 18 22 12 16 6" }),
  /* @__PURE__ */ r("polyline", { points: "8 6 2 12 8 18" })
] }), Al = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }),
  /* @__PURE__ */ r("path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }),
  /* @__PURE__ */ r("path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" })
] }), Il = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "2", y: "2", width: "20", height: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("rect", { x: "2", y: "14", width: "20", height: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "6", x2: "6.01", y2: "6", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "18", x2: "6.01", y2: "18", strokeWidth: "2.5" })
] }), Ll = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" }) }), gi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "4", y: "4", width: "16", height: "16", rx: "2" }),
  /* @__PURE__ */ r("rect", { x: "9", y: "9", width: "6", height: "6", fill: t }),
  /* @__PURE__ */ r("line", { x1: "9", y1: "1", x2: "9", y2: "4" }),
  /* @__PURE__ */ r("line", { x1: "15", y1: "1", x2: "15", y2: "4" }),
  /* @__PURE__ */ r("line", { x1: "9", y1: "20", x2: "9", y2: "23" }),
  /* @__PURE__ */ r("line", { x1: "15", y1: "20", x2: "15", y2: "23" }),
  /* @__PURE__ */ r("line", { x1: "20", y1: "9", x2: "23", y2: "9" }),
  /* @__PURE__ */ r("line", { x1: "20", y1: "15", x2: "23", y2: "15" }),
  /* @__PURE__ */ r("line", { x1: "1", y1: "9", x2: "4", y2: "9" }),
  /* @__PURE__ */ r("line", { x1: "1", y1: "15", x2: "4", y2: "15" })
] }), vc = gi, $l = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "10", rx: "2" }),
  /* @__PURE__ */ r("circle", { cx: "12", cy: "5", r: "2" }),
  /* @__PURE__ */ r("path", { d: "M12 7v4" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "16", x2: "8.01", y2: "16", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "16", y1: "16", x2: "16.01", y2: "16", strokeWidth: "2.5" })
] }), _l = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }),
  /* @__PURE__ */ r("path", { d: "M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" })
] }), Nl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2" }),
  /* @__PURE__ */ r("rect", { x: "7", y: "4", width: "4", height: "8", rx: "1" })
] }), hi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }) }), wc = hi, ui = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" }) }), kc = ui, Ml = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" }) }), Tl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M2 10v4a2 2 0 0 0 2 2h4l6 4V4L8 8H4a2 2 0 0 0-2 2z" }),
  /* @__PURE__ */ r("path", { d: "M18 8a5 5 0 0 1 0 8M21 5a9 9 0 0 1 0 14" })
] }), Wl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2M6 3h12v7a6 6 0 0 1-12 0V3zM9 21h6M12 16v5" }) }), Bl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "14", r: "7" }),
  /* @__PURE__ */ r("polyline", { points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88" })
] }), fi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "6" }),
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "2", fill: t })
] }), Sc = fi, Rl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v4h1.5a2.5 2.5 0 0 1 0 5H2v4a2 2 0 0 0 2 2h4v-1.5a2.5 2.5 0 0 1 5 0V21h4a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z" }) }), El = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 0 4-1 6-1 8zm13 0c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 0 4-1 6-1 8z" }) }), mi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" }) }), Cc = mi, zl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2M18 14h-8M15 18h-5M10 6h8v4h-8V6z" }) }), Dl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ r("circle", { cx: "12", cy: "7", r: "4" })
] }), jl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ r("circle", { cx: "9", cy: "7", r: "4" }),
  /* @__PURE__ */ r("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
  /* @__PURE__ */ r("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
] }), Pl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "2", y1: "22", x2: "22", y2: "22" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "2", x2: "2", y2: "7" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "2", x2: "22", y2: "7" }),
  /* @__PURE__ */ r("line", { x1: "2", y1: "7", x2: "22", y2: "7" }),
  /* @__PURE__ */ r("line", { x1: "5", y1: "10", x2: "5", y2: "18" }),
  /* @__PURE__ */ r("line", { x1: "9", y1: "10", x2: "9", y2: "18" }),
  /* @__PURE__ */ r("line", { x1: "15", y1: "10", x2: "15", y2: "18" }),
  /* @__PURE__ */ r("line", { x1: "19", y1: "10", x2: "19", y2: "18" })
] }), Hl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76", fill: t })
] }), Fl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M11 17l-5-5a2.828 2.828 0 1 1 4-4l1 1 1-1a2.828 2.828 0 1 1 4 4l-5 5z" }),
  /* @__PURE__ */ r("path", { d: "M12 11l4 4 5-5M2 13l4-4" })
] }), Ol = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" }) }), Ac = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "2", y: "7", width: "20", height: "15", rx: "2", ry: "2" }),
  /* @__PURE__ */ r("polyline", { points: "17 2 12 7 7 2" })
] }), nn = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }),
  /* @__PURE__ */ r("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })
] }), Ic = nn, Lc = nn, xi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "2", y: "6", width: "20", height: "12", rx: "6" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "12", x2: "10", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "10", x2: "8", y2: "14" }),
  /* @__PURE__ */ r("line", { x1: "15", y1: "13", x2: "15.01", y2: "13", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "18", y1: "11", x2: "18.01", y2: "11", strokeWidth: "2.5" })
] }), $c = xi, yi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M9.5 2A4.5 4.5 0 0 0 5 6.5c0 .3.03.6.09.89A4.5 4.5 0 0 0 3 11a4.5 4.5 0 0 0 2.5 4 4.5 4.5 0 0 0 4 4.5V2zm5 0A4.5 4.5 0 0 1 19 6.5c0 .3-.03.6-.09.89A4.5 4.5 0 0 1 21 11a4.5 4.5 0 0 1-2.5 4 4.5 4.5 0 0 1-4 4.5V2z" }),
  /* @__PURE__ */ r("path", { d: "M9.5 12h5" })
] }), _c = yi, bi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M8 2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 0-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h2z" }),
  /* @__PURE__ */ r("path", { d: "M4 18a2 2 0 0 0 2 2h13" }),
  /* @__PURE__ */ r("path", { d: "M8 7h8M8 11h6" })
] }), Nc = bi, Mc = Cr, Tc = Cr, Vl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "3" })
] }), Ul = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" }),
  /* @__PURE__ */ r("line", { x1: "1", y1: "1", x2: "23", y2: "23" })
] }), Gl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M2 4l3 12h14l3-12-6 7-4-11-4 11-6-7z", fill: t, fillOpacity: "0.2" }),
  /* @__PURE__ */ r("path", { d: "M2 4l3 12h14l3-12-6 7-4-11-4 11-6-7z" }),
  /* @__PURE__ */ r("rect", { x: "4", y: "18", width: "16", height: "3", rx: "1", fill: t })
] }), vi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" }) }), Wc = vi, wi = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M3 3v18h18" }),
  /* @__PURE__ */ r("polyline", { points: "19 9 14 14 10 10 7 13" })
] }), Bc = wi, ql = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }),
  /* @__PURE__ */ r("rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" })
] }), ki = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }),
  /* @__PURE__ */ r("circle", { cx: "12", cy: "10", r: "3" })
] }), Rc = ki, Ec = rn, Si = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "8", y1: "6", x2: "21", y2: "6" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "12", x2: "21", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "18", x2: "21", y2: "18" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "6", x2: "3.01", y2: "6", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "12", x2: "3.01", y2: "12", strokeWidth: "2.5" }),
  /* @__PURE__ */ r("line", { x1: "3", y1: "18", x2: "3.01", y2: "18", strokeWidth: "2.5" })
] }), zc = Si, Yl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "9" }),
  /* @__PURE__ */ r("polyline", { points: "12 7 12 12 15 15" })
] }), Kl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4" }) }), Zl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "9", y: "2", width: "6", height: "4", rx: "1" }),
  /* @__PURE__ */ r("rect", { x: "2", y: "18", width: "6", height: "4", rx: "1" }),
  /* @__PURE__ */ r("rect", { x: "16", y: "18", width: "6", height: "4", rx: "1" }),
  /* @__PURE__ */ r("path", { d: "M12 6v6m0 0H5v6m7-6h7v6" })
] }), Ci = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "12", y1: "3", x2: "12", y2: "21" }),
  /* @__PURE__ */ r("line", { x1: "4", y1: "7", x2: "20", y2: "7" }),
  /* @__PURE__ */ r("path", { d: "M4 7l-2 7a3 3 0 0 0 6 0L6 7zm14 0l-2 7a3 3 0 0 0 6 0L20 7z" }),
  /* @__PURE__ */ r("line", { x1: "8", y1: "21", x2: "16", y2: "21" })
] }), Dc = Ci, Ai = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "9", cy: "11", r: "1.5", fill: t }),
  /* @__PURE__ */ r("circle", { cx: "15", cy: "11", r: "1.5", fill: t }),
  /* @__PURE__ */ r("path", { d: "M12 2a8 8 0 0 0-8 8c0 3 1.5 5 2.5 6.5V19a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2.5c1-1.5 2.5-3.5 2.5-6.5a8 8 0 0 0-8-8z" }),
  /* @__PURE__ */ r("line", { x1: "10", y1: "18", x2: "10", y2: "21" }),
  /* @__PURE__ */ r("line", { x1: "14", y1: "18", x2: "14", y2: "21" })
] }), jc = Ai, Xl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "13", r: "8" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
  /* @__PURE__ */ r("path", { d: "M12 2v3M10 2h4M19 6l-1.5 1.5" })
] }), Jl = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5" }) }), Ql = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "8", x2: "6.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ r("line", { x1: "10", y1: "8", x2: "10.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ r("line", { x1: "14", y1: "8", x2: "14.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ r("line", { x1: "18", y1: "8", x2: "18.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "12", x2: "6.01", y2: "12", strokeWidth: "2" }),
  /* @__PURE__ */ r("line", { x1: "18", y1: "12", x2: "18.01", y2: "12", strokeWidth: "2" }),
  /* @__PURE__ */ r("line", { x1: "9", y1: "16", x2: "15", y2: "16" })
] }), Ii = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }),
  /* @__PURE__ */ r("polyline", { points: "2 12 12 17 22 12" }),
  /* @__PURE__ */ r("polyline", { points: "2 17 12 22 22 17" })
] }), Pc = Ii, es = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "13.5", cy: "6.5", r: ".8", fill: t }),
  /* @__PURE__ */ r("circle", { cx: "17.5", cy: "10.5", r: ".8", fill: t }),
  /* @__PURE__ */ r("circle", { cx: "8.5", cy: "7.5", r: ".8", fill: t }),
  /* @__PURE__ */ r("circle", { cx: "6.5", cy: "12.5", r: ".8", fill: t }),
  /* @__PURE__ */ r("path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.24-.28-.39-.63-.39-1.02 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.97-4.48-9-10-9z" })
] }), ts = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ r("line", { x1: "22", y1: "12", x2: "18", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "6", y1: "12", x2: "2", y2: "12" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "6", x2: "12", y2: "2" }),
  /* @__PURE__ */ r("line", { x1: "12", y1: "22", x2: "12", y2: "18" })
] }), Li = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "6", cy: "6", r: "3" }),
  /* @__PURE__ */ r("circle", { cx: "6", cy: "18", r: "3" }),
  /* @__PURE__ */ r("line", { x1: "20", y1: "4", x2: "8.12", y2: "15.88" }),
  /* @__PURE__ */ r("line", { x1: "14.47", y1: "14.48", x2: "20", y2: "20" }),
  /* @__PURE__ */ r("line", { x1: "8.12", y1: "8.12", x2: "12", y2: "12" })
] }), Hc = Li, $i = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("line", { x1: "6", y1: "3", x2: "6", y2: "15" }),
  /* @__PURE__ */ r("circle", { cx: "18", cy: "6", r: "3" }),
  /* @__PURE__ */ r("circle", { cx: "6", cy: "18", r: "3" }),
  /* @__PURE__ */ r("path", { d: "M18 9a9 9 0 0 1-9 9" })
] }), Fc = $i, _i = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("circle", { cx: "18", cy: "5", r: "3" }),
  /* @__PURE__ */ r("circle", { cx: "6", cy: "12", r: "3" }),
  /* @__PURE__ */ r("circle", { cx: "18", cy: "19", r: "3" }),
  /* @__PURE__ */ r("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
  /* @__PURE__ */ r("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
] }), Oc = _i, Ni = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: t, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" }) }), Vc = Ni, rs = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 512 512", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M501.97 187.35l-71.09 177.72c-2.45 6.13-7.51 10.74-13.8 12.59l-42.92 12.63c-3.15.93-6.49.52-9.33-1.15l-108.83-64-108.83 64c-2.84 1.67-6.18 2.08-9.33 1.15l-42.92-12.63c-6.29-1.85-11.35-6.46-13.8-12.59L10.03 187.35C4.25 172.9 14.86 157.5 30.41 157.5c6.51 0 12.82 2.76 17.26 7.56l72.97 78.85 41.56-173.18C165.26 56.44 178.69 48 193.28 48h125.44c14.59 0 28.02 8.44 31.08 22.73l41.56 173.18 72.97-78.85c4.44-4.8 10.75-7.56 17.26-7.56 15.55 0 26.16 15.4 20.38 29.85zM448 432H64c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h384c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), ns = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 448 512", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M384 432H64c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h320c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zm48-272h-40.42c-1.35-25.13-13.43-47.53-31.95-63.02L382.72 48H320V16c0-8.84-7.16-16-16-16h-32c-8.84 0-16 7.16-16 16v32h-64V16c0-8.84-7.16-16-16-16h-32c-8.84 0-16 7.16-16 16v32H65.28l23.09 48.98C69.85 112.47 57.77 134.87 56.42 160H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h34.61c16.29 88.58 87.27 160 173.39 160s157.1-71.42 173.39-160H432c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), is = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 384 512", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M384 128V48c0-8.84-7.16-16-16-16h-48c-8.84 0-16 7.16-16 16v32h-64V48c0-8.84-7.16-16-16-16h-48c-8.84 0-16 7.16-16 16v32H96V48c0-8.84-7.16-16-16-16H32c-8.84 0-16 7.16-16 16v80c0 14.59 9.87 27.08 24 30.65v146.7c-14.13 3.57-24 16.06-24 30.65 0 17.67 14.33 32 32 32h288c17.67 0 32-14.33 32-32 0-14.59-9.87-27.08-24-30.65V158.65c14.13-3.57 24-16.06 24-30.65zM352 432H32c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h320c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), os = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ r("svg", { width: e, height: e, viewBox: "0 0 320 512", fill: t, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ r("path", { d: "M160 0c-44.18 0-80 35.82-80 80 0 16.27 4.95 31.33 13.31 44.07C64.95 145.45 48 181.76 48 224c0 38.64 14.19 72.44 37.66 96H48c-26.51 0-48 21.49-48 48v16h320v-16c0-26.51-21.49-48-48-48h-37.66C257.81 296.44 272 262.64 272 224c0-42.24-16.95-78.55-45.31-99.93C235.05 111.33 240 96.27 240 80c0-44.18-35.82-80-80-80zm128 432H32c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h256c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), as = ({ size: e = 18, color: t = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ p("svg", { width: e, height: e, viewBox: "0 0 24 24", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ r("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", stroke: t, strokeWidth: "2", fill: "none" }),
  /* @__PURE__ */ r("rect", { x: "3", y: "3", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "12", y: "3", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "7.5", y: "7.5", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "16.5", y: "7.5", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "3", y: "12", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "12", y: "12", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "7.5", y: "16.5", width: "4.5", height: "4.5", fill: t }),
  /* @__PURE__ */ r("rect", { x: "16.5", y: "16.5", width: "4.5", height: "4.5", fill: t })
] }), Uc = ({ name: e, ...t }) => {
  const n = (e || "").toLowerCase().trim().replace(/^fa[srbld]?\s+fa-/, "").replace(/^fa-/, "").replace(/\s+/g, "-");
  switch (n) {
    case "arrow-left":
    case "long-arrow-left":
    case "arrowleft":
      return /* @__PURE__ */ r($a, { ...t });
    case "arrow-right":
    case "long-arrow-right":
    case "arrowright":
      return /* @__PURE__ */ r(_a, { ...t });
    case "arrow-up":
    case "arrowup":
      return /* @__PURE__ */ r(Na, { ...t });
    case "arrow-down":
    case "arrowdown":
      return /* @__PURE__ */ r(Ma, { ...t });
    case "chevron-left":
    case "angle-left":
      return /* @__PURE__ */ r(Ta, { ...t });
    case "chevron-right":
    case "angle-right":
      return /* @__PURE__ */ r(Wa, { ...t });
    case "chevron-up":
    case "angle-up":
      return /* @__PURE__ */ r(Ba, { ...t });
    case "chevron-down":
    case "angle-down":
      return /* @__PURE__ */ r(Ra, { ...t });
    case "check":
      return /* @__PURE__ */ r(Ea, { ...t });
    case "close":
    case "times":
      return /* @__PURE__ */ r(si, { ...t });
    case "search":
      return /* @__PURE__ */ r(za, { ...t });
    case "menu":
    case "bars":
      return /* @__PURE__ */ r(ci, { ...t });
    case "refresh":
    case "sync":
    case "sync-alt":
    case "redo-alt":
      return /* @__PURE__ */ r(di, { ...t });
    case "undo":
      return /* @__PURE__ */ r(Da, { ...t });
    case "redo":
      return /* @__PURE__ */ r(ja, { ...t });
    case "download":
      return /* @__PURE__ */ r(Pa, { ...t });
    case "upload":
      return /* @__PURE__ */ r(Ha, { ...t });
    case "copy":
      return /* @__PURE__ */ r(Fa, { ...t });
    case "external-link":
    case "external-link-alt":
      return /* @__PURE__ */ r(Oa, { ...t });
    case "filter":
      return /* @__PURE__ */ r(Va, { ...t });
    case "sliders":
    case "sliders-h":
      return /* @__PURE__ */ r(Ua, { ...t });
    case "play":
      return /* @__PURE__ */ r(Ga, { ...t });
    case "pause":
      return /* @__PURE__ */ r(qa, { ...t });
    case "stop":
      return /* @__PURE__ */ r(Ya, { ...t });
    case "step-backward":
      return /* @__PURE__ */ r(Ka, { ...t });
    case "step-forward":
      return /* @__PURE__ */ r(Za, { ...t });
    case "fast-backward":
      return /* @__PURE__ */ r(Xa, { ...t });
    case "fast-forward":
      return /* @__PURE__ */ r(Ja, { ...t });
    case "spinner":
      return /* @__PURE__ */ r(Qa, { ...t });
    case "expand":
      return /* @__PURE__ */ r(el, { ...t });
    case "compress":
      return /* @__PURE__ */ r(tl, { ...t });
    case "home":
      return /* @__PURE__ */ r(rl, { ...t });
    case "bell":
      return /* @__PURE__ */ r(nl, { ...t });
    case "lock":
      return /* @__PURE__ */ r(il, { ...t });
    case "unlock":
    case "unlock-alt":
      return /* @__PURE__ */ r(ol, { ...t });
    case "sun":
      return /* @__PURE__ */ r(al, { ...t });
    case "moon":
      return /* @__PURE__ */ r(ll, { ...t });
    case "trash":
      return /* @__PURE__ */ r(sl, { ...t });
    case "edit":
      return /* @__PURE__ */ r(cl, { ...t });
    case "bookmark":
      return /* @__PURE__ */ r(dl, { ...t });
    case "star":
      return /* @__PURE__ */ r(pl, { ...t });
    case "heart":
      return /* @__PURE__ */ r(gl, { ...t });
    case "clock":
      return /* @__PURE__ */ r(hl, { ...t });
    case "calendar":
    case "calendar-alt":
    case "calendar-day":
    case "calendar-check":
      return /* @__PURE__ */ r(ul, { ...t });
    case "info":
    case "info-circle":
      return /* @__PURE__ */ r(fl, { ...t });
    case "warning":
    case "exclamation-triangle":
      return /* @__PURE__ */ r(ml, { ...t });
    case "check-circle":
      return /* @__PURE__ */ r(xl, { ...t });
    case "times-circle":
      return /* @__PURE__ */ r(yl, { ...t });
    case "question":
    case "question-circle":
      return /* @__PURE__ */ r(bl, { ...t });
    case "cog":
    case "cogs":
    case "settings":
      return /* @__PURE__ */ r(pi, { ...t });
    case "shield":
    case "shield-alt":
    case "user-shield":
      return /* @__PURE__ */ r(vl, { ...t });
    case "shield-check":
      return /* @__PURE__ */ r(wl, { ...t });
    case "bug":
    case "virus":
      return /* @__PURE__ */ r(kl, { ...t });
    case "desktop":
    case "tv":
      return /* @__PURE__ */ r(Sl, { ...t });
    case "code":
    case "laptop-code":
    case "terminal":
      return /* @__PURE__ */ r(Cl, { ...t });
    case "database":
      return /* @__PURE__ */ r(Al, { ...t });
    case "server":
      return /* @__PURE__ */ r(Il, { ...t });
    case "cloud":
      return /* @__PURE__ */ r(Ll, { ...t });
    case "cpu":
    case "microchip":
      return /* @__PURE__ */ r(gi, { ...t });
    case "robot":
      return /* @__PURE__ */ r($l, { ...t });
    case "rocket":
      return /* @__PURE__ */ r(_l, { ...t });
    case "microscope":
    case "vial":
      return /* @__PURE__ */ r(Nl, { ...t });
    case "wrench":
    case "tools":
      return /* @__PURE__ */ r(hi, { ...t });
    case "bolt":
    case "zap":
    case "lightning":
      return /* @__PURE__ */ r(ui, { ...t });
    case "sparkles":
    case "magic":
      return /* @__PURE__ */ r(Ml, { ...t });
    case "bullhorn":
      return /* @__PURE__ */ r(Tl, { ...t });
    case "trophy":
      return /* @__PURE__ */ r(Wl, { ...t });
    case "medal":
      return /* @__PURE__ */ r(Bl, { ...t });
    case "target":
    case "bullseye":
      return /* @__PURE__ */ r(fi, { ...t });
    case "puzzle":
    case "puzzle-piece":
      return /* @__PURE__ */ r(Rl, { ...t });
    case "quote":
    case "quote-left":
    case "quote-right":
      return /* @__PURE__ */ r(El, { ...t });
    case "book":
    case "book-open":
      return /* @__PURE__ */ r(mi, { ...t });
    case "newspaper":
    case "blog":
      return /* @__PURE__ */ r(zl, { ...t });
    case "user":
      return /* @__PURE__ */ r(Dl, { ...t });
    case "users":
    case "user-friends":
      return /* @__PURE__ */ r(jl, { ...t });
    case "landmark":
      return /* @__PURE__ */ r(Pl, { ...t });
    case "compass":
      return /* @__PURE__ */ r(Hl, { ...t });
    case "handshake":
    case "hands-helping":
      return /* @__PURE__ */ r(Fl, { ...t });
    case "flag":
    case "flag-checkered":
      return /* @__PURE__ */ r(Ol, { ...t });
    case "graduation-cap":
    case "academic-cap":
    case "learn":
    case "chalkboard-teacher":
      return /* @__PURE__ */ r(nn, { ...t });
    case "gamepad":
    case "controller":
      return /* @__PURE__ */ r(xi, { ...t });
    case "brain":
    case "train":
      return /* @__PURE__ */ r(yi, { ...t });
    case "scroll":
    case "parchment":
      return /* @__PURE__ */ r(bi, { ...t });
    case "globe":
    case "globe-asia":
    case "world":
    case "online":
      return /* @__PURE__ */ r(Cr, { ...t });
    case "eye":
    case "watch":
    case "view":
      return /* @__PURE__ */ r(Vl, { ...t });
    case "eye-slash":
      return /* @__PURE__ */ r(Ul, { ...t });
    case "crown":
      return /* @__PURE__ */ r(Gl, { ...t });
    case "fire":
    case "flame":
    case "hot":
      return /* @__PURE__ */ r(vi, { ...t });
    case "chart-line":
    case "graph":
    case "analytics":
      return /* @__PURE__ */ r(wi, { ...t });
    case "clipboard":
    case "clipboard-check":
      return /* @__PURE__ */ r(ql, { ...t });
    case "map-marker":
    case "map-marker-alt":
    case "pin":
      return /* @__PURE__ */ r(ki, { ...t });
    case "envelope":
    case "mail":
    case "email":
      return /* @__PURE__ */ r(rn, { ...t });
    case "list":
    case "list-alt":
    case "list-ol":
    case "list-ul":
      return /* @__PURE__ */ r(Si, { ...t });
    case "history":
      return /* @__PURE__ */ r(Yl, { ...t });
    case "signal":
    case "wifi":
      return /* @__PURE__ */ r(Kl, { ...t });
    case "network-wired":
      return /* @__PURE__ */ r(Zl, { ...t });
    case "balance-scale":
    case "scale":
    case "justice":
      return /* @__PURE__ */ r(Ci, { ...t });
    case "skull":
    case "skull-crossbones":
      return /* @__PURE__ */ r(Ai, { ...t });
    case "stopwatch":
      return /* @__PURE__ */ r(Xl, { ...t });
    case "lightbulb":
      return /* @__PURE__ */ r(Jl, { ...t });
    case "keyboard":
      return /* @__PURE__ */ r(Ql, { ...t });
    case "layer-group":
    case "layers":
      return /* @__PURE__ */ r(Ii, { ...t });
    case "palette":
      return /* @__PURE__ */ r(es, { ...t });
    case "crosshairs":
      return /* @__PURE__ */ r(ts, { ...t });
    case "cut":
    case "scissors":
      return /* @__PURE__ */ r(Li, { ...t });
    case "code-branch":
    case "fork":
      return /* @__PURE__ */ r($i, { ...t });
    case "share":
    case "share-alt":
      return /* @__PURE__ */ r(_i, { ...t });
    case "door-open":
    case "sign-out-alt":
    case "logout":
      return /* @__PURE__ */ r(Ni, { ...t });
    case "chess":
    case "chess-board":
      return /* @__PURE__ */ r(as, { ...t });
    case "chess-queen":
    case "queen":
      return /* @__PURE__ */ r(rs, { ...t });
    case "chess-king":
    case "king":
      return /* @__PURE__ */ r(ns, { ...t });
    case "chess-knight":
    case "knight":
      return /* @__PURE__ */ r(tn, { ...t });
    case "chess-pawn":
    case "pawn":
      return /* @__PURE__ */ r(oi, { ...t });
    case "chess-rook":
    case "rook":
      return /* @__PURE__ */ r(is, { ...t });
    case "chess-bishop":
    case "bishop":
      return /* @__PURE__ */ r(os, { ...t });
    default:
      return /* @__PURE__ */ r(li, { name: n, ...t });
  }
}, Gc = ({
  preset: e = "generic",
  brandLogo: t,
  logoComponent: n,
  logoSize: i,
  logoTheme: o,
  brandTitle: a,
  brandSubtitle: l,
  brandUrl: s = "index.html",
  navLinks: d,
  githubUrl: c,
  currentPath: g = "index.html",
  showForkRibbon: u = !1,
  forkRibbonUrl: h,
  forkRibbonText: m = "FORK ME",
  forkRibbonPosition: f = "right",
  showNotificationBell: x = !0,
  notificationFetchUrl: k,
  notificationStorageKey: v = "notifications_seen_updates",
  showThemeToggle: y = !0,
  showCacheBuster: b = !0,
  quickAction: C,
  customControls: $,
  containerMaxWidth: _ = "var(--eg-container-max, min(1536px, 94%))",
  containerPadding: S = "0 clamp(16px, 2.5vw, 32px)",
  onNavigate: z,
  className: T = "",
  style: H = {}
}) => {
  const [B, D] = M(!1), [Z, V] = M(null), X = Te(null);
  fe(() => {
    const I = (R) => {
      X.current && !X.current.contains(R.target) && V(null);
    };
    return document.addEventListener("mousedown", I), () => document.removeEventListener("mousedown", I);
  }, []);
  const W = [
    { label: "HOME", href: "index.html" }
  ], N = d && d.length > 0 ? d : W, w = (I, R, J) => {
    if (!(J || R.startsWith("http://") || R.startsWith("https://"))) {
      if (R === "#" || R === "javascript:void(0);") {
        I.preventDefault();
        return;
      }
      z && (I.preventDefault(), z(R), D(!1), V(null));
    }
  }, A = (I) => {
    if (I.active) return !0;
    const R = g.replace(/^\/+/, "").split("?")[0].split("#")[0].toLowerCase().replace(/\.html$/, "") || "index", J = I.href.replace(/^\/+/, "").split("?")[0].split("#")[0].toLowerCase().replace(/\.html$/, "");
    return R === J || (J === "index" || J === "") && (R === "" || R === "index") ? !0 : I.children ? I.children.some((Q) => A(Q)) : !1;
  };
  return /* @__PURE__ */ p(
    "header",
    {
      className: `eg-header ${T}`,
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
        position: "sticky",
        top: 0,
        zIndex: 900,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
        transition: "background var(--eg-transition-normal, 220ms)",
        ...H
      },
      children: [
        u && h && /* @__PURE__ */ r(
          "div",
          {
            className: "github-fork-ribbon-wrapper",
            style: {
              position: "absolute",
              top: 0,
              ...f === "right" ? { right: 0 } : { left: 0 },
              width: "115px",
              height: "115px",
              overflow: "hidden",
              zIndex: 10005,
              pointerEvents: "none"
            },
            children: /* @__PURE__ */ p(
              "a",
              {
                href: h,
                target: "_blank",
                rel: "noopener noreferrer",
                title: "Fork me on GitHub",
                "aria-label": "Fork me on GitHub",
                className: "github-fork-ribbon",
                style: {
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  width: "155px",
                  top: "24px",
                  ...f === "right" ? { right: "-38px", transform: "rotate(45deg)" } : { left: "-38px", transform: "rotate(-45deg)" },
                  background: "linear-gradient(135deg, #24292e 0%, #161b22 100%)",
                  color: "#ffffff",
                  textAlign: "center",
                  padding: "6px 0",
                  fontSize: "11px",
                  fontWeight: 800,
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(0, 0, 0, 0.45)",
                  border: "1px dashed rgba(255, 255, 255, 0.4)",
                  borderLeft: "none",
                  borderRight: "none",
                  pointerEvents: "auto",
                  letterSpacing: "0.8px",
                  lineHeight: 1,
                  transition: "all 0.25s ease"
                },
                onMouseEnter: (I) => {
                  I.currentTarget.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)", I.currentTarget.style.color = "#ffffff", I.currentTarget.style.boxShadow = "0 6px 18px rgba(16, 185, 129, 0.5)";
                },
                onMouseLeave: (I) => {
                  I.currentTarget.style.background = "linear-gradient(135deg, #24292e 0%, #161b22 100%)", I.currentTarget.style.color = "#ffffff", I.currentTarget.style.boxShadow = "0 4px 14px rgba(0, 0, 0, 0.45)";
                },
                children: [
                  /* @__PURE__ */ r("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ r("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" }) }),
                  m !== "" && /* @__PURE__ */ r("span", { children: m || "FORK ME" })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ r(
          "div",
          {
            className: "eg-header-container",
            style: {
              maxWidth: _,
              margin: "0 auto",
              padding: S
            },
            children: /* @__PURE__ */ p(
              "div",
              {
                className: "eg-header-inner",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  minHeight: "74px",
                  padding: "4px 0",
                  gap: "28px"
                },
                children: [
                  /* @__PURE__ */ r(
                    "div",
                    {
                      className: "eg-header-left-brand",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        flexShrink: 0,
                        marginRight: "20px",
                        marginLeft: u && f === "left" ? "48px" : "0"
                      },
                      children: /* @__PURE__ */ r(
                        "a",
                        {
                          href: s,
                          onClick: (I) => w(I, s),
                          style: { textDecoration: "none", display: "flex", alignItems: "center" },
                          title: a || "Home",
                          children: t || n ? t || n : a ? /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column" }, children: [
                            /* @__PURE__ */ r(
                              "span",
                              {
                                style: {
                                  fontWeight: 800,
                                  fontSize: "20px",
                                  letterSpacing: "-0.3px",
                                  color: "var(--eg-text-primary, #0f172a)"
                                },
                                children: a
                              }
                            ),
                            l && /* @__PURE__ */ r(
                              "span",
                              {
                                style: {
                                  fontSize: "11px",
                                  color: "var(--eg-text-muted, #94a3b8)",
                                  fontWeight: 500
                                },
                                children: l
                              }
                            )
                          ] }) : /* @__PURE__ */ r(ni, { size: i || 56, theme: o || "auto", mainText: "APP" })
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ r(
                    "nav",
                    {
                      ref: X,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "20px"
                      },
                      className: "eg-desktop-nav",
                      children: N.map((I) => {
                        const R = A(I), J = I.children && I.children.length > 0, Q = Z === I.label;
                        return J ? /* @__PURE__ */ p("div", { style: { position: "relative" }, children: [
                          /* @__PURE__ */ p(
                            "button",
                            {
                              type: "button",
                              onClick: () => V(Q ? null : I.label),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                background: "transparent",
                                border: "none",
                                color: R ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #475569)",
                                fontWeight: R ? 700 : 600,
                                fontSize: "13.5px",
                                padding: "8px 6px",
                                cursor: "pointer",
                                borderBottom: R ? "2px solid var(--eg-color-primary, #10b981)" : "2px solid transparent",
                                letterSpacing: "0.5px"
                              },
                              children: [
                                I.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: I.icon }),
                                /* @__PURE__ */ r("span", { children: I.label }),
                                /* @__PURE__ */ r("span", { style: { fontSize: "10px", transform: Q ? "rotate(180deg)" : "none", transition: "transform 0.15s ease" }, children: "▼" })
                              ]
                            }
                          ),
                          Q && /* @__PURE__ */ r(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                top: "100%",
                                left: 0,
                                minWidth: "190px",
                                background: "var(--eg-bg-surface-elevated, #ffffff)",
                                border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
                                borderRadius: "8px",
                                boxShadow: "var(--eg-shadow-lg, 0 12px 30px rgba(0, 0, 0, 0.15))",
                                padding: "6px",
                                zIndex: 1e3,
                                display: "flex",
                                flexDirection: "column",
                                gap: "2px"
                              },
                              children: I.children.map((P) => {
                                const Y = A(P);
                                return /* @__PURE__ */ p(
                                  "a",
                                  {
                                    href: Le(P.href),
                                    target: P.external ? "_blank" : void 0,
                                    rel: P.external ? "noopener noreferrer" : void 0,
                                    onClick: (re) => w(re, P.href, P.external),
                                    style: {
                                      padding: "8px 12px",
                                      borderRadius: "6px",
                                      textDecoration: "none",
                                      fontSize: "13px",
                                      fontWeight: Y ? 700 : 500,
                                      color: Y ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-primary, #0f172a)",
                                      background: Y ? "rgba(16, 185, 129, 0.12)" : "transparent",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                      gap: "8px",
                                      transition: "all 0.15s ease"
                                    },
                                    onMouseEnter: (re) => {
                                      Y || (re.currentTarget.style.background = "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))");
                                    },
                                    onMouseLeave: (re) => {
                                      Y || (re.currentTarget.style.background = "transparent");
                                    },
                                    children: [
                                      /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                                        P.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: P.icon }),
                                        /* @__PURE__ */ r("span", { children: P.label })
                                      ] }),
                                      P.external && /* @__PURE__ */ r("span", { style: { fontSize: "11px", opacity: 0.7 }, children: "↗" })
                                    ]
                                  },
                                  P.label
                                );
                              })
                            }
                          )
                        ] }, I.label) : /* @__PURE__ */ p(
                          "a",
                          {
                            href: Le(I.href),
                            target: I.external ? "_blank" : void 0,
                            rel: I.external ? "noopener noreferrer" : void 0,
                            onClick: (P) => w(P, I.href, I.external),
                            style: I.highlight ? {
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px",
                              color: "#ffffff",
                              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                              textDecoration: "none",
                              fontWeight: 800,
                              fontSize: "13px",
                              padding: "6px 14px",
                              borderRadius: "20px",
                              boxShadow: "0 2px 8px rgba(16, 185, 129, 0.35)",
                              borderBottom: "none",
                              transition: "all 0.15s ease",
                              letterSpacing: "0.4px"
                            } : {
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px",
                              color: R ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #475569)",
                              textDecoration: "none",
                              fontWeight: R ? 700 : 600,
                              fontSize: "13.5px",
                              padding: "8px 6px",
                              borderBottom: R ? "2px solid var(--eg-color-primary, #10b981)" : "2px solid transparent",
                              transition: "all 0.15s ease",
                              letterSpacing: "0.5px"
                            },
                            children: [
                              I.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: I.icon }),
                              /* @__PURE__ */ r("span", { children: I.label })
                            ]
                          },
                          I.href
                        );
                      })
                    }
                  ),
                  /* @__PURE__ */ p(
                    "div",
                    {
                      className: "eg-header-right-controls",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        flexShrink: 0,
                        marginLeft: "20px",
                        marginRight: u && f === "right" ? "48px" : "0"
                      },
                      children: [
                        x && /* @__PURE__ */ r(
                          fo,
                          {
                            onNavigate: z,
                            fetchUrl: k,
                            storageKey: v
                          }
                        ),
                        C,
                        c && /* @__PURE__ */ r(
                          "a",
                          {
                            href: c,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            title: "Explore on GitHub",
                            "aria-label": "Explore on GitHub",
                            className: "eg-header-control-desktop-only",
                            style: {
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "7px 9px",
                              background: "transparent",
                              border: "1px solid var(--eg-border-subtle, rgba(255, 255, 255, 0.12))",
                              borderRadius: "var(--eg-radius-md, 8px)",
                              color: "var(--eg-text-primary, inherit)",
                              textDecoration: "none",
                              transition: "all 0.15s ease"
                            },
                            children: /* @__PURE__ */ r("svg", { width: "18", height: "18", viewBox: "0 0 16 16", fill: "currentColor", children: /* @__PURE__ */ r("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" }) })
                          }
                        ),
                        y && /* @__PURE__ */ r(Vn, {}),
                        b && /* @__PURE__ */ r("span", { className: "eg-header-control-desktop-only", children: /* @__PURE__ */ r(bn, {}) }),
                        $,
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: () => D(!B),
                            className: "eg-mobile-toggle",
                            "aria-label": "Toggle navigation menu",
                            "aria-expanded": B,
                            style: {
                              display: "none",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "8px",
                              background: "transparent",
                              border: "1px solid var(--eg-border-default, rgba(0,0,0,0.15))",
                              borderRadius: "8px",
                              cursor: "pointer",
                              color: "var(--eg-text-primary, inherit)"
                            },
                            children: /* @__PURE__ */ r("span", { style: { fontSize: "18px" }, children: B ? "✕" : "☰" })
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ r("style", { children: `
        @media (max-width: 860px) {
          .eg-desktop-nav {
            display: none !important;
          }
          .eg-mobile-toggle {
            display: inline-flex !important;
          }
        }
        @media (max-width: 768px) {
          .github-fork-ribbon-wrapper {
            display: none !important;
          }
          .eg-header-container {
            padding: 0 12px !important;
          }
          .eg-header-inner {
            min-height: 64px !important;
            padding: 4px 0 !important;
            gap: 8px !important;
          }
          .eg-header-left-brand {
            margin-left: 0 !important;
            margin-right: 0 !important;
            gap: 8px !important;
            flex-shrink: 1 !important;
            min-width: 0 !important;
          }
          .eg-header-right-controls {
            margin-left: auto !important;
            margin-right: 0 !important;
            gap: 6px !important;
            flex-shrink: 0 !important;
          }
          .eg-header-control-desktop-only {
            display: none !important;
          }
          .eg-mobile-toggle {
            display: inline-flex !important;
            padding: 6px 8px !important;
            min-width: 34px !important;
            height: 34px !important;
          }
          .eg-logo-badge {
            width: 44px !important;
            height: 44px !important;
          }
          .eg-logo-main-text {
            font-size: 18px !important;
          }
          .eg-logo-domain-text {
            font-size: 7.5px !important;
          }
          .eg-logo-byline {
            display: none !important;
          }
        }
        @media (max-width: 400px) {
          .eg-header-container {
            padding: 0 6px !important;
          }
          .eg-header-inner {
            gap: 4px !important;
          }
          .eg-header-right-controls {
            gap: 4px !important;
          }
          .eg-mobile-toggle {
            padding: 5px 6px !important;
            min-width: 30px !important;
            height: 30px !important;
          }
        }
      ` }),
        B && /* @__PURE__ */ p(
          "div",
          {
            className: "eg-header-mobile-drawer",
            style: {
              borderTop: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.08))",
              background: "var(--eg-bg-surface-elevated, var(--eg-bg-surface, #1e293b))",
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            },
            children: [
              N.map((I) => {
                const R = A(I);
                return I.children && I.children.length > 0 ? /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", gap: "4px" }, children: [
                  /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "var(--eg-text-muted, #94a3b8)", padding: "6px 0" }, children: [
                    I.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: I.icon }),
                    /* @__PURE__ */ r("span", { children: I.label })
                  ] }),
                  I.children.map((Q) => /* @__PURE__ */ p(
                    "a",
                    {
                      href: Le(Q.href),
                      onClick: (P) => w(P, Q.href, Q.external),
                      style: {
                        padding: "8px 12px",
                        borderRadius: "6px",
                        textDecoration: "none",
                        color: A(Q) ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-primary, #0f172a)",
                        fontWeight: 600,
                        fontSize: "14px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                      },
                      children: [
                        Q.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: Q.icon }),
                        /* @__PURE__ */ r("span", { children: Q.label })
                      ]
                    },
                    Q.label
                  ))
                ] }, I.label) : /* @__PURE__ */ p(
                  "a",
                  {
                    href: Le(I.href),
                    onClick: (Q) => w(Q, I.href, I.external),
                    style: I.highlight ? {
                      padding: "10px 14px",
                      borderRadius: "8px",
                      textDecoration: "none",
                      color: "#ffffff",
                      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      fontWeight: 800,
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      boxShadow: "0 2px 8px rgba(16, 185, 129, 0.35)"
                    } : {
                      padding: "10px 12px",
                      borderRadius: "6px",
                      textDecoration: "none",
                      color: R ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-primary, #0f172a)",
                      background: R ? "rgba(16, 185, 129, 0.12)" : "transparent",
                      fontWeight: 600,
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    },
                    children: [
                      I.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: I.icon }),
                      /* @__PURE__ */ r("span", { children: I.label })
                    ]
                  },
                  I.href
                );
              }),
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "12px",
                    borderTop: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.08))",
                    marginTop: "6px"
                  },
                  children: [
                    b && /* @__PURE__ */ r(bn, {}),
                    c && /* @__PURE__ */ p(
                      "a",
                      {
                        href: Le(c),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "13px",
                          color: "var(--eg-text-secondary, #64748b)",
                          textDecoration: "none",
                          fontWeight: 600
                        },
                        children: [
                          /* @__PURE__ */ r("span", { children: "GitHub Repository" }),
                          /* @__PURE__ */ r("span", { children: "↗" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}, qc = ({
  preset: e = "generic",
  brandLogo: t,
  logoComponent: n,
  logoSize: i = 96,
  logoTheme: o = "dark",
  brandTitle: a,
  brandSubtitle: l,
  aboutText: s,
  aboutReadMoreUrl: d = "about",
  socialLinks: c,
  socialAlignment: g = "left",
  contactAlignment: u = "left",
  followLabel: h = "Follow",
  contactLabel: m = "Contact",
  contactButtonText: f = "Send Message",
  contactUrl: x = "contact",
  sections: k,
  copyrightText: v,
  privacyPolicyUrl: y = "privacypolicy",
  developedByText: b,
  developedByUrl: C,
  developedByPrefix: $,
  showBackToTop: _ = !1,
  containerMaxWidth: S = "var(--eg-container-max, min(1536px, 94%))",
  containerPadding: z = "0 clamp(16px, 2.5vw, 32px)",
  onNavigate: T,
  className: H = "",
  style: B = {}
}) => {
  const [D, Z] = M(s || "");
  fe(() => {
    if (s) return;
    let N = !0;
    return it.getPageContent("about").then((w) => {
      if (!N || !w) return;
      const A = (R) => {
        if (!R) return "";
        try {
          if (typeof document < "u") {
            const J = document.createElement("div");
            return J.innerHTML = R, J.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((P) => P.remove()), (J.textContent || J.innerText || "").replace(/\s+/g, " ").replace(/^ABOUT\s*[^:\n-]+\s*[:-]?\s*/i, "").trim();
          }
        } catch {
        }
        return R.replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi, "").replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").replace(/^ABOUT\s*[^:\n-]+\s*[:-]?\s*/i, "").trim();
      };
      let I = A(w.title || "");
      if (!I && w.content && (I = A(w.content)), I) {
        let R = I;
        if (I.length > 135) {
          const J = I.slice(0, 135), Q = J.lastIndexOf(" ");
          R = (Q > 0 ? J.slice(0, Q) : J).trim() + "...";
        }
        Z(R);
      }
    }), () => {
      N = !1;
    };
  }, [s, e]);
  const V = (N, w, A) => {
    A || w.startsWith("http://") || w.startsWith("https://") || T && (N.preventDefault(), T(w));
  }, X = k || [], W = (/* @__PURE__ */ new Date()).getFullYear();
  return /* @__PURE__ */ p(
    "footer",
    {
      className: `eg-footer ${H}`,
      style: {
        background: "var(--eg-bg-footer, #1e2229)",
        color: "var(--eg-text-footer, #cbd5e1)",
        borderTop: "1px solid var(--eg-border-footer, rgba(255, 255, 255, 0.08))",
        padding: "52px 20px 24px",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        ...B
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              maxWidth: S,
              margin: "0 auto",
              padding: z
            },
            children: [
              /* @__PURE__ */ p(
                "div",
                {
                  className: "eg-footer-grid",
                  style: {
                    gap: "40px",
                    marginBottom: "40px"
                  },
                  children: [
                    /* @__PURE__ */ p("div", { className: "eg-footer-col eg-footer-col-about", children: [
                      /* @__PURE__ */ r("div", { style: { marginBottom: "14px" }, children: t || n ? t || n : a ? /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ r("span", { style: { fontSize: "20px", fontWeight: 800, color: "var(--eg-text-footer-title, #ffffff)" }, children: a }),
                        l && /* @__PURE__ */ r("span", { style: { fontSize: "11px", color: "var(--eg-text-footer-muted, #94a3b8)" }, children: l })
                      ] }) : /* @__PURE__ */ r(ni, { size: i, theme: o || "dark", mainText: "APP" }) }),
                      /* @__PURE__ */ p(
                        "p",
                        {
                          style: {
                            fontSize: "13.5px",
                            lineHeight: 1.6,
                            color: "var(--eg-text-footer-muted, #94a3b8)",
                            margin: "0 0 10px",
                            textAlign: "left",
                            textJustify: "inter-word"
                          },
                          children: [
                            /* @__PURE__ */ r("span", { children: D }),
                            d && /* @__PURE__ */ p(Ne, { children: [
                              " ",
                              /* @__PURE__ */ r(
                                "a",
                                {
                                  href: d,
                                  onClick: (N) => V(N, d),
                                  className: "footer-readmore-link",
                                  style: {
                                    fontSize: "13px",
                                    fontWeight: 600,
                                    color: "var(--eg-color-primary, #10b981)",
                                    textDecoration: "none",
                                    whiteSpace: "nowrap",
                                    display: "inline-block",
                                    marginLeft: "4px"
                                  },
                                  children: "Read more →"
                                }
                              )
                            ] })
                          ]
                        }
                      )
                    ] }),
                    c && !k ? /* @__PURE__ */ p(Ne, { children: [
                      /* @__PURE__ */ p(
                        "div",
                        {
                          className: "eg-footer-col eg-footer-col-social",
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: g === "center" ? "center" : g === "right" ? "flex-end" : "flex-start",
                            textAlign: g
                          },
                          children: [
                            /* @__PURE__ */ r(
                              "h4",
                              {
                                style: {
                                  fontSize: "14px",
                                  fontWeight: 700,
                                  color: "var(--eg-text-footer-title, #ffffff)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.8px",
                                  margin: "0 0 16px",
                                  textAlign: g,
                                  width: "100%"
                                },
                                children: h
                              }
                            ),
                            /* @__PURE__ */ r(
                              "div",
                              {
                                className: "eg-footer-social-wrap",
                                style: {
                                  display: "flex",
                                  gap: "10px",
                                  justifyContent: g === "center" ? "center" : g === "right" ? "flex-end" : "flex-start",
                                  flexWrap: "wrap"
                                },
                                children: (c || []).map((N) => /* @__PURE__ */ r(
                                  "a",
                                  {
                                    href: Le(N.url),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    title: N.name,
                                    "aria-label": N.name,
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      width: "38px",
                                      height: "38px",
                                      borderRadius: "8px",
                                      background: "rgba(255, 255, 255, 0.06)",
                                      border: "1px solid var(--eg-border-footer, rgba(255, 255, 255, 0.12))",
                                      color: "var(--eg-text-footer, #cbd5e1)",
                                      textDecoration: "none",
                                      transition: "all 0.15s ease"
                                    },
                                    onMouseEnter: (w) => {
                                      w.currentTarget.style.color = "#10b981", w.currentTarget.style.borderColor = "#10b981", w.currentTarget.style.background = "rgba(16, 185, 129, 0.15)";
                                    },
                                    onMouseLeave: (w) => {
                                      w.currentTarget.style.color = "var(--eg-text-footer, #cbd5e1)", w.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)", w.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                                    },
                                    children: N.icon || /* @__PURE__ */ r(li, { name: N.name, size: 18 })
                                  },
                                  N.name
                                ))
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ p(
                        "div",
                        {
                          className: "eg-footer-col eg-footer-col-contact",
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: u === "center" ? "center" : u === "right" ? "flex-end" : "flex-start",
                            textAlign: u
                          },
                          children: [
                            /* @__PURE__ */ r(
                              "h4",
                              {
                                style: {
                                  fontSize: "14px",
                                  fontWeight: 700,
                                  color: "var(--eg-text-footer-title, #ffffff)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.8px",
                                  margin: "0 0 16px",
                                  textAlign: u,
                                  width: "100%"
                                },
                                children: m
                              }
                            ),
                            /* @__PURE__ */ p(
                              "a",
                              {
                                href: x,
                                onClick: (N) => V(N, x),
                                style: {
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "8px",
                                  padding: "10px 18px",
                                  borderRadius: "8px",
                                  background: "rgba(16, 185, 129, 0.15)",
                                  border: "1px solid rgba(16, 185, 129, 0.35)",
                                  color: "#10b981",
                                  textDecoration: "none",
                                  fontWeight: 600,
                                  fontSize: "13.5px",
                                  transition: "all 0.15s ease"
                                },
                                onMouseEnter: (N) => {
                                  N.currentTarget.style.background = "#10b981", N.currentTarget.style.color = "#064e3b";
                                },
                                onMouseLeave: (N) => {
                                  N.currentTarget.style.background = "rgba(16, 185, 129, 0.15)", N.currentTarget.style.color = "#10b981";
                                },
                                children: [
                                  /* @__PURE__ */ r("span", { children: "✉" }),
                                  /* @__PURE__ */ r("span", { children: f })
                                ]
                              }
                            )
                          ]
                        }
                      )
                    ] }) : X.map((N) => /* @__PURE__ */ p("div", { className: "eg-footer-col", children: [
                      /* @__PURE__ */ r(
                        "h4",
                        {
                          style: {
                            fontSize: "14px",
                            fontWeight: 700,
                            color: "var(--eg-text-footer-title, #ffffff)",
                            textTransform: "uppercase",
                            letterSpacing: "0.6px",
                            marginBottom: "16px"
                          },
                          children: N.title
                        }
                      ),
                      N.customContent ? N.customContent : N.links ? /* @__PURE__ */ r("ul", { style: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }, children: N.links.map((w) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ p(
                        "a",
                        {
                          href: Le(w.href),
                          target: w.external ? "_blank" : void 0,
                          rel: w.external ? "noopener noreferrer" : void 0,
                          onClick: (A) => V(A, w.href, w.external),
                          style: {
                            color: "var(--eg-text-footer, #cbd5e1)",
                            textDecoration: "none",
                            fontSize: "13.5px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            transition: "color 0.15s ease"
                          },
                          onMouseEnter: (A) => {
                            A.currentTarget.style.color = "var(--eg-color-primary, #10b981)";
                          },
                          onMouseLeave: (A) => {
                            A.currentTarget.style.color = "var(--eg-text-footer, #cbd5e1)";
                          },
                          children: [
                            w.icon && /* @__PURE__ */ r("span", { style: { display: "inline-flex", alignItems: "center" }, children: w.icon }),
                            /* @__PURE__ */ r("span", { children: w.label }),
                            w.external && "↗"
                          ]
                        }
                      ) }, w.label)) }) : null
                    ] }, N.title))
                  ]
                }
              ),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "eg-footer-bottom-bar",
                  style: {
                    borderTop: "1px solid var(--eg-border-footer, rgba(255, 255, 255, 0.08))",
                    paddingTop: "20px",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    fontSize: "12.5px",
                    color: "var(--eg-text-footer-muted, #94a3b8)"
                  },
                  children: [
                    /* @__PURE__ */ r("div", { children: v || `© ${W} ${a || "Application"}. All rights reserved.` }),
                    /* @__PURE__ */ p("div", { style: { display: "flex", gap: "14px", alignItems: "center" }, children: [
                      /* @__PURE__ */ r(
                        "a",
                        {
                          href: y,
                          onClick: (N) => V(N, y),
                          style: { color: "inherit", textDecoration: "none" },
                          children: "Privacy Policy"
                        }
                      ),
                      b && /* @__PURE__ */ p(Ne, { children: [
                        /* @__PURE__ */ r("span", { children: "•" }),
                        /* @__PURE__ */ p("span", { children: [
                          $ ? `${$} ` : "Developed By: ",
                          /* @__PURE__ */ r(
                            "a",
                            {
                              href: C,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              style: { color: "var(--eg-color-primary, #10b981)", textDecoration: "none" },
                              children: b
                            }
                          )
                        ] })
                      ] })
                    ] }),
                    _ && /* @__PURE__ */ r(da, { variant: e === "mchess" ? "accent" : "primary" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ r("style", { children: `
        .eg-footer-grid {
          display: grid;
          grid-template-columns: ${c && !k ? "minmax(280px, 1.3fr) 1fr 1fr" : "repeat(auto-fit, minmax(220px, 1fr))"};
        }
        @media (max-width: 768px) {
          .eg-footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            text-align: center !important;
          }
          .eg-footer-col {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .eg-footer-col h4 {
            text-align: center !important;
          }
          .eg-footer-col p {
            text-align: center !important;
          }
          .eg-footer-col .eg-logo-badge {
            margin: 0 auto !important;
          }
          .eg-footer-social-wrap {
            justify-content: center !important;
          }
          .eg-footer-bottom-bar {
            flex-direction: column !important;
            text-align: center !important;
            justify-content: center !important;
            gap: 12px !important;
          }
        }
      ` })
      ]
    }
  );
}, Yc = ({
  slides: e,
  intervalMs: t = 5e3,
  autoPlay: n = !0,
  className: i = "",
  onButtonClick: o
}) => {
  const l = e || [
    {
      title: "Modular Component Architecture",
      subtitle: "Universal React components, design tokens, and high-performance utilities built for modern web applications.",
      badge: "Architecture",
      buttonLabel: "Learn More",
      buttonHref: "#",
      crystalThemeIndex: 1
    },
    {
      title: "Responsive & Accessible Design",
      subtitle: "Dynamic dark/light themes, touch-optimized layouts, and strict accessibility standards across all screen sizes.",
      badge: "User Experience",
      buttonLabel: "Explore Components",
      buttonHref: "#",
      crystalThemeIndex: 2
    },
    {
      title: "High Performance & Security",
      subtitle: "Zero-overhead styling tokens, offline caching, and defense-in-depth sanitization built right in.",
      badge: "Performance",
      buttonLabel: "Get Started",
      buttonHref: "#",
      crystalThemeIndex: 3
    }
  ], [s, d] = M(0);
  fe(() => {
    if (!n || l.length <= 1) return;
    const u = setInterval(() => {
      d((h) => (h + 1) % l.length);
    }, t);
    return () => clearInterval(u);
  }, [n, l.length, t]);
  const c = l[s], g = `crystal-theme-${c.crystalThemeIndex || s % 6 + 1}`;
  return /* @__PURE__ */ p(
    "div",
    {
      id: "mainContentHeaderslide",
      className: `eg-image-slider ${g} ${i}`,
      style: {
        position: "relative",
        minHeight: "340px",
        padding: "60px 20px",
        background: "var(--eg-crystal-gradient, linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%))",
        color: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        transition: "background 0.8s ease-in-out",
        borderRadius: "var(--eg-radius-lg, 12px)",
        margin: "16px 0 32px",
        overflow: "hidden",
        boxShadow: "var(--eg-shadow-lg, 0 12px 32px rgba(0, 0, 0, 0.4))"
      },
      children: [
        /* @__PURE__ */ p("div", { style: { maxWidth: "780px", zIndex: 2, animation: "egSliderFade 0.6s ease" }, children: [
          c.badge && /* @__PURE__ */ r(
            "span",
            {
              style: {
                display: "inline-block",
                background: "rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(8px)",
                color: "#ffffff",
                padding: "4px 14px",
                borderRadius: "9999px",
                fontSize: "12px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "16px",
                border: "1px solid rgba(255, 255, 255, 0.25)"
              },
              children: c.badge
            }
          ),
          /* @__PURE__ */ r(
            "h1",
            {
              style: {
                fontSize: "var(--eg-text-4xl, 2.5rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.5px",
                margin: "0 0 16px",
                color: "#ffffff",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.4)"
              },
              children: c.title
            }
          ),
          c.subtitle && /* @__PURE__ */ r(
            "p",
            {
              style: {
                fontSize: "var(--eg-text-lg, 1.15rem)",
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.9)",
                margin: "0 auto 28px",
                maxWidth: "620px"
              },
              children: c.subtitle
            }
          ),
          c.buttonLabel && /* @__PURE__ */ p(
            "a",
            {
              href: Le(c.buttonHref),
              onClick: (u) => {
                o && (u.preventDefault(), o(c));
              },
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#ffffff",
                color: "#0f172a",
                padding: "12px 28px",
                borderRadius: "var(--eg-radius-pill, 9999px)",
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
                boxShadow: "0 6px 20px rgba(0, 0, 0, 0.25)",
                transition: "transform 0.15s ease, box-shadow 0.15s ease"
              },
              onMouseEnter: (u) => {
                u.currentTarget.style.transform = "translateY(-2px)", u.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.35)";
              },
              onMouseLeave: (u) => {
                u.currentTarget.style.transform = "translateY(0)", u.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.25)";
              },
              children: [
                c.buttonLabel,
                " →"
              ]
            }
          )
        ] }),
        l.length > 1 && /* @__PURE__ */ r(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "16px",
              display: "flex",
              gap: "8px",
              zIndex: 3
            },
            children: l.map((u, h) => /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => d(h),
                "aria-label": `Go to slide ${h + 1}`,
                style: {
                  width: h === s ? "28px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: h === s ? "#ffffff" : "rgba(255, 255, 255, 0.4)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0
                }
              },
              h
            ))
          }
        ),
        /* @__PURE__ */ r("style", { children: `
        @keyframes egSliderFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` })
      ]
    }
  );
}, Kc = ({
  children: e,
  narrow: t = !1,
  wide: n = !1,
  fluid: i = !1,
  className: o = "",
  style: a
}) => /* @__PURE__ */ r(
  "div",
  {
    className: `eg-container ${i ? "eg-container--fluid" : n ? "eg-container--wide" : t ? "eg-container--narrow" : "eg-container--default"} ${o}`,
    style: a,
    children: e
  }
), Zc = ({
  children: e,
  id: t,
  className: n = "",
  style: i,
  padded: o = !0
}) => /* @__PURE__ */ r(
  "section",
  {
    id: t,
    className: `eg-section ${o ? "eg-section--padded" : "eg-section--unpadded"} ${n}`,
    style: i,
    children: e
  }
), Xc = ({
  title: e,
  subtitle: t,
  badge: n,
  className: i = "",
  style: o
}) => /* @__PURE__ */ p(
  "div",
  {
    className: `eg-page-header ${i}`,
    style: o,
    children: [
      n && /* @__PURE__ */ r("span", { className: "eg-page-header__badge", children: n }),
      /* @__PURE__ */ r("h1", { className: "eg-page-header__title", children: e }),
      t && /* @__PURE__ */ r("p", { className: "eg-page-header__subtitle", children: t })
    ]
  }
), vn = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%231e293b'/><text x='50%' y='63%' font-family='sans-serif' font-weight='bold' font-size='38' fill='%2338bdf8' text-anchor='middle'>APP</text></svg>", ls = ({ product: e, onSelect: t }) => {
  const [n, i] = M(!1), o = it.resolveProductVersion(e), a = (u) => {
    if (!u || typeof u != "string" || !u.trim()) return vn;
    let h = u.trim();
    return h.startsWith("../../assets/") ? h = "/" + h.slice(6) : h.startsWith("./assets/") ? h = "/" + h.slice(2) : h.startsWith("assets/") ? h = "/" + h : h.startsWith("./img/") ? h = "/assets/" + h.slice(2) : h.startsWith("img/") && (h = "/assets/" + h), h;
  }, l = (u, h) => {
    if (!u) return null;
    let m = h, f = "#", x = "";
    if (typeof u == "string")
      f = u;
    else if (typeof u == "object" && u !== null) {
      const v = u;
      if (v.label && v.url)
        m = String(v.label), f = String(v.url);
      else {
        const y = ["sametab", "target", "icon", "class", "btnclass", "rel"];
        for (const [b, C] of Object.entries(v))
          if (!y.includes(b.toLowerCase()) && typeof C == "string") {
            m = b, f = C;
            break;
          }
      }
      v.icon && typeof v.icon == "string" && (x = v.icon);
    }
    if (!f || f === "#") return null;
    const k = f.startsWith("http://") || f.startsWith("https://");
    return {
      label: m,
      url: Le(f),
      isExternal: k,
      icon: x
    };
  }, s = l(
    e.button1,
    e.product_type === "WebApp" ? "Launch" : "View Details"
  ) || (e.webapp_link ? { label: "Launch", url: Le(e.webapp_link), isExternal: !0 } : null), d = l(
    e.button2,
    e.attach_upload_file_1 ? "Download" : "Source Code"
  ), c = s && (s.label.toUpperCase().includes("DETAIL") || s.url.includes("title=") || s.url.includes("id=") || !s.isExternal);
  return /* @__PURE__ */ p(
    "article",
    {
      className: "eg-product-card",
      onClick: (u) => {
        const h = u.target;
        h.closest("a") || h.closest("button") || t && t(e);
      },
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "var(--eg-radius-lg, 12px)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))",
        position: "relative",
        overflow: "hidden",
        cursor: t ? "pointer" : "default"
      },
      onMouseEnter: (u) => {
        u.currentTarget.style.transform = "translateY(-4px)", u.currentTarget.style.boxShadow = "var(--eg-shadow-md, 0 8px 24px rgba(0, 0, 0, 0.12))", u.currentTarget.style.borderColor = "var(--eg-color-primary, #10b981)";
      },
      onMouseLeave: (u) => {
        u.currentTarget.style.transform = "translateY(0)", u.currentTarget.style.boxShadow = "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))", u.currentTarget.style.borderColor = "var(--eg-border-default, rgba(0, 0, 0, 0.1))";
      },
      children: [
        /* @__PURE__ */ p("div", { children: [
          /* @__PURE__ */ p(
            "div",
            {
              className: "eg-product-card-header",
              style: {
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                marginBottom: "14px"
              },
              children: [
                /* @__PURE__ */ r(
                  "img",
                  {
                    src: a(e.icon || e.imageUrl || e.image),
                    alt: e.title || e.name || "App icon",
                    onError: (u) => {
                      u.currentTarget.onerror = null, u.currentTarget.src = vn;
                    },
                    style: {
                      width: "52px",
                      height: "52px",
                      borderRadius: "10px",
                      objectFit: "contain",
                      background: "var(--eg-bg-canvas, #f1f5f9)",
                      border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
                      padding: "4px",
                      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.06)",
                      flexShrink: 0
                    }
                  }
                ),
                /* @__PURE__ */ p("div", { style: { flex: "1 1 auto", minWidth: 0 }, children: [
                  /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "8px"
                      },
                      children: [
                        /* @__PURE__ */ r(
                          "h3",
                          {
                            style: {
                              margin: 0,
                              fontSize: "17px",
                              fontWeight: 700,
                              color: "var(--eg-text-primary, #0f172a)",
                              lineHeight: 1.3,
                              wordBreak: "break-word"
                            },
                            children: e.title || e.name
                          }
                        ),
                        /* @__PURE__ */ p("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", flexShrink: 0 }, children: [
                          e.category && /* @__PURE__ */ r(Je, { variant: "neutral", size: "sm", children: e.category }),
                          /* @__PURE__ */ p(Je, { variant: "primary", size: "sm", children: [
                            "v",
                            o
                          ] })
                        ] })
                      ]
                    }
                  ),
                  e.subtitle && /* @__PURE__ */ r("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)", fontWeight: 500, display: "block", marginTop: "2px" }, children: e.subtitle })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ r(
            "p",
            {
              style: {
                fontSize: "13.5px",
                color: "var(--eg-text-secondary, #475569)",
                lineHeight: 1.55,
                margin: "0 0 18px",
                minHeight: "42px",
                wordBreak: "break-word"
              },
              children: e.short_description || e.description
            }
          )
        ] }),
        /* @__PURE__ */ p(
          "div",
          {
            className: "eg-product-card-actions",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              paddingTop: "16px",
              borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.06))"
            },
            children: [
              /* @__PURE__ */ p("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", flex: "1 1 auto" }, children: [
                s && (c && t ? /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => t(e),
                    style: {
                      padding: "8px 16px",
                      borderRadius: "var(--eg-radius-md, 8px)",
                      background: "var(--eg-color-primary, #10b981)",
                      color: "#ffffff",
                      border: "none",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "opacity 0.15s ease",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: s.label
                  }
                ) : /* @__PURE__ */ r(
                  "a",
                  {
                    href: s.url,
                    target: s.isExternal ? "_blank" : void 0,
                    rel: s.isExternal ? "noopener noreferrer" : void 0,
                    onClick: (u) => {
                      !s.isExternal && t && (u.preventDefault(), t(e));
                    },
                    style: {
                      padding: "8px 16px",
                      borderRadius: "var(--eg-radius-md, 8px)",
                      background: "var(--eg-color-primary, #10b981)",
                      color: "#ffffff",
                      fontSize: "13px",
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "opacity 0.15s ease",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: s.label
                  }
                )),
                d && /* @__PURE__ */ r(
                  "a",
                  {
                    href: d.url,
                    target: d.isExternal ? "_blank" : void 0,
                    rel: d.isExternal ? "noopener noreferrer" : void 0,
                    style: {
                      padding: "8px 14px",
                      borderRadius: "var(--eg-radius-md, 8px)",
                      background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                      border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.1))",
                      color: "var(--eg-text-primary, #0f172a)",
                      fontSize: "13px",
                      fontWeight: 600,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: d.label
                  }
                )
              ] }),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: (u) => {
                    u.stopPropagation(), i(!0);
                  },
                  title: "Share application",
                  style: {
                    background: "transparent",
                    border: "none",
                    color: "var(--eg-text-muted, #94a3b8)",
                    cursor: "pointer",
                    padding: "6px",
                    borderRadius: "6px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  },
                  children: /* @__PURE__ */ p("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                    /* @__PURE__ */ r("circle", { cx: "18", cy: "5", r: "3" }),
                    /* @__PURE__ */ r("circle", { cx: "6", cy: "12", r: "3" }),
                    /* @__PURE__ */ r("circle", { cx: "18", cy: "19", r: "3" }),
                    /* @__PURE__ */ r("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                    /* @__PURE__ */ r("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ r(
          Qr,
          {
            isOpen: n,
            onClose: () => i(!1),
            title: e.title || e.name || "Application",
            description: e.short_description || e.description
          }
        )
      ]
    }
  );
}, Jc = ({ products: e, onSelect: t }) => /* @__PURE__ */ r("div", { className: "eg-product-grid", children: e.map((n) => /* @__PURE__ */ r(ls, { product: n, onSelect: t }, n.id)) }), wn = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%231e293b'/><text x='50%' y='63%' font-family='sans-serif' font-weight='bold' font-size='38' fill='%2338bdf8' text-anchor='middle'>APP</text></svg>", Qc = ({
  product: e,
  onBack: t,
  backLabel: n = "← Back to all applications",
  customActions: i,
  className: o = "",
  style: a
}) => {
  const [l, s] = M(!1), d = it.resolveProductVersion(e), c = (x) => {
    if (!x || typeof x != "string" || !x.trim()) return wn;
    let k = x.trim();
    return k.startsWith("../../assets/") ? k = "/" + k.slice(6) : k.startsWith("./assets/") ? k = "/" + k.slice(2) : k.startsWith("assets/") ? k = "/" + k : k.startsWith("./img/") ? k = "/assets/" + k.slice(2) : k.startsWith("img/") && (k = "/assets/" + k), k;
  }, u = (() => {
    const x = [], k = (b, C) => {
      if (!b) return null;
      let $ = C, _ = "#", S = "";
      if (typeof b == "string")
        _ = b;
      else if (typeof b == "object" && b !== null) {
        const H = b;
        if (H.label && H.url)
          $ = String(H.label), _ = String(H.url);
        else {
          const B = ["sametab", "target", "icon", "class", "btnclass", "rel"];
          for (const [D, Z] of Object.entries(H))
            if (!B.includes(D.toLowerCase()) && typeof Z == "string") {
              $ = D, _ = Z;
              break;
            }
        }
        H.icon && typeof H.icon == "string" && (S = H.icon);
      }
      if (!_ || _ === "#") return null;
      const z = $.toUpperCase().trim();
      if (z === "VIEW DETAILS" || z === "DETAILS" || z === "VIEW APP" || _.includes(`title=${e.slug}`) || _.includes(`id=${e.id}`))
        return null;
      const T = _.startsWith("http://") || _.startsWith("https://");
      return {
        label: $,
        url: Le(_),
        isExternal: T,
        icon: S
      };
    }, v = k(
      e.button1,
      e.product_type === "WebApp" ? "Launch WebApp" : "Open Website"
    );
    v && x.push(v);
    const y = k(e.button2, "Download");
    return y && x.push(y), x.length === 0 && e.webapp_link && x.push({
      label: "Launch Application",
      url: Le(e.webapp_link),
      isExternal: !0
    }), x;
  })(), m = (e.full_description || e.description || e.short_description || "No detailed description available.").replace(/\.\.\/\.\.\/assets\//g, "/assets/").replace(/\.\/assets\//g, "/assets/"), f = gt(
    m.includes("<") ? m : `<p>${m.replace(/\n\n+/g, "</p><p>")}</p>`
  );
  return /* @__PURE__ */ p(
    "article",
    {
      className: `eg-product-detail ${o}`,
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
        borderRadius: "var(--eg-radius-lg, 14px)",
        padding: "32px",
        boxShadow: "var(--eg-shadow-sm, 0 2px 8px rgba(0, 0, 0, 0.06))",
        maxWidth: "100%",
        boxSizing: "border-box",
        ...a
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              display: "flex",
              gap: "24px",
              alignItems: "flex-start",
              flexWrap: "wrap",
              borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
              paddingBottom: "28px",
              marginBottom: "28px"
            },
            children: [
              /* @__PURE__ */ r(
                "img",
                {
                  src: c(e.icon || e.imageUrl || e.image),
                  alt: e.title || e.name || "Application Icon",
                  onError: (x) => {
                    x.currentTarget.onerror = null, x.currentTarget.src = wn;
                  },
                  style: {
                    width: "100px",
                    height: "100px",
                    borderRadius: "16px",
                    objectFit: "contain",
                    background: "var(--eg-bg-canvas, #f8fafc)",
                    border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.12))",
                    padding: "8px",
                    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
                    flexShrink: 0
                  }
                }
              ),
              /* @__PURE__ */ p("div", { style: { flex: "1 1 300px", minWidth: 0 }, children: [
                /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }, children: [
                  /* @__PURE__ */ r(
                    "h1",
                    {
                      style: {
                        margin: 0,
                        fontSize: "clamp(1.5rem, 3vw, 2rem)",
                        fontWeight: 700,
                        color: "var(--eg-text-primary, #0f172a)",
                        lineHeight: 1.25
                      },
                      children: e.title || e.name
                    }
                  ),
                  /* @__PURE__ */ p("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" }, children: [
                    e.category && /* @__PURE__ */ r(Je, { variant: "neutral", size: "sm", children: e.category }),
                    e.product_type && /* @__PURE__ */ r(Je, { variant: "neutral", size: "sm", children: e.product_type }),
                    /* @__PURE__ */ p(Je, { variant: "primary", size: "sm", children: [
                      "v",
                      d
                    ] })
                  ] })
                ] }),
                e.subtitle && /* @__PURE__ */ r(
                  "p",
                  {
                    style: {
                      margin: "0 0 12px 0",
                      fontSize: "14px",
                      color: "var(--eg-text-muted, #64748b)",
                      fontWeight: 500
                    },
                    children: e.subtitle
                  }
                ),
                /* @__PURE__ */ p("div", { style: { display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px" }, children: [
                  u.map((x, k) => /* @__PURE__ */ p(
                    "a",
                    {
                      href: x.url,
                      target: x.isExternal ? "_blank" : void 0,
                      rel: x.isExternal ? "noopener noreferrer" : void 0,
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        padding: "10px 22px",
                        minHeight: "42px",
                        borderRadius: "var(--eg-radius-md, 8px)",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        textDecoration: "none",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        backgroundColor: k === 0 ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))",
                        color: k === 0 ? "#ffffff" : "var(--eg-text-primary, #0f172a)",
                        border: k === 0 ? "1px solid transparent" : "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.15))",
                        boxShadow: k === 0 ? "0 4px 12px rgba(16, 185, 129, 0.3)" : "none"
                      },
                      children: [
                        /* @__PURE__ */ r("span", { children: x.label }),
                        x.isExternal && /* @__PURE__ */ p("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: [
                          /* @__PURE__ */ r("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
                          /* @__PURE__ */ r("polyline", { points: "15 3 21 3 21 9" }),
                          /* @__PURE__ */ r("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
                        ] })
                      ]
                    },
                    k
                  )),
                  /* @__PURE__ */ p(
                    "button",
                    {
                      type: "button",
                      onClick: () => s(!0),
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 18px",
                        minHeight: "42px",
                        borderRadius: "var(--eg-radius-md, 8px)",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        cursor: "pointer",
                        background: "transparent",
                        border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.15))",
                        color: "var(--eg-text-secondary, #475569)",
                        transition: "all 0.15s ease"
                      },
                      children: [
                        /* @__PURE__ */ p("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                          /* @__PURE__ */ r("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ r("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ r("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ r("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ r("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] }),
                        /* @__PURE__ */ r("span", { children: "Share" })
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r("style", { children: `
        .eg-product-detail-body h1,
        .eg-product-detail-body h2,
        .eg-product-detail-body h3,
        .eg-product-detail-body h4 {
          color: var(--eg-text-primary, #0f172a);
          margin-top: 24px;
          margin-bottom: 12px;
          font-weight: 700;
        }
        .eg-product-detail-body p {
          color: var(--eg-text-secondary, #334155);
          line-height: 1.7;
          margin-bottom: 16px;
          text-align: justify;
          text-align-last: left;
          text-justify: inter-word;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .eg-product-detail-body p[align="center"] {
          text-align: center !important;
        }
        .eg-product-detail-body p[align="left"] {
          text-align: left !important;
        }
        .eg-product-detail-body ul,
        .eg-product-detail-body ol {
          color: var(--eg-text-secondary, #334155);
          margin: 12px 0 18px 24px;
          padding-left: 8px;
          line-height: 1.65;
        }
        .eg-product-detail-body li {
          margin-bottom: 6px;
          text-align: justify;
          text-align-last: left;
          text-justify: inter-word;
        }
        .eg-product-detail-body blockquote {
          margin: 20px 0;
          padding: 12px 20px;
          border-left: 4px solid var(--eg-color-primary, #10b981);
          background: var(--eg-bg-subtle, rgba(0,0,0,0.03));
          border-radius: 0 8px 8px 0;
          text-align: justify;
          text-align-last: left;
          text-justify: inter-word;
        }
        .eg-product-detail-body table {
          width: 100%;
          max-width: 720px;
          border-collapse: collapse;
          margin: 20px 0 24px 0;
          border: 1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12));
          border-radius: 8px;
          overflow: hidden;
        }
        .eg-product-detail-body th,
        .eg-product-detail-body td {
          padding: 10px 14px;
          border: 1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12));
          text-align: left;
        }
        .eg-product-detail-body th {
          background: var(--eg-bg-subtle, rgba(0, 0, 0, 0.04));
          color: var(--eg-text-primary, #0f172a);
          font-weight: 600;
        }
        .eg-product-detail-body td {
          color: var(--eg-text-secondary, #334155);
        }
        .eg-product-detail-body code {
          background: var(--eg-bg-subtle, rgba(0, 0, 0, 0.06));
          color: var(--eg-color-primary, #10b981);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.9em;
          font-family: monospace;
        }
        .eg-product-detail-body pre {
          background: var(--eg-bg-canvas, #1e293b);
          color: #f8fafc;
          padding: 16px;
          border-radius: 8px;
          overflow-x: auto;
          margin: 16px 0;
        }
      ` }),
        /* @__PURE__ */ r(
          "div",
          {
            className: "eg-product-detail-body",
            dangerouslySetInnerHTML: { __html: f },
            style: {
              fontSize: "15px",
              lineHeight: 1.7,
              color: "var(--eg-text-primary, #0f172a)"
            }
          }
        ),
        i && /* @__PURE__ */ r("div", { style: { marginTop: "24px" }, children: i }),
        /* @__PURE__ */ r(
          "div",
          {
            style: {
              marginTop: "32px",
              paddingTop: "20px",
              borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px"
            },
            children: t ? /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: t,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "9px 18px",
                  borderRadius: "8px",
                  background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))",
                  border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.15))",
                  color: "var(--eg-text-primary, #0f172a)",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s ease"
                },
                children: /* @__PURE__ */ r("span", { children: n })
              }
            ) : /* @__PURE__ */ r(
              "a",
              {
                href: "apps",
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "9px 18px",
                  borderRadius: "8px",
                  background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))",
                  border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.15))",
                  color: "var(--eg-text-primary, #0f172a)",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  textDecoration: "none"
                },
                children: /* @__PURE__ */ r("span", { children: n })
              }
            )
          }
        ),
        /* @__PURE__ */ r(
          Qr,
          {
            isOpen: l,
            onClose: () => s(!1),
            title: e.title || e.name || "Application",
            description: e.description || e.short_description,
            imageUrl: e.imageUrl || e.iconUrl || void 0
          }
        )
      ]
    }
  );
};
function vt() {
  if (!(typeof window > "u"))
    return window.mermaid;
}
function Nt() {
  if (!(typeof window > "u"))
    return window.Prism;
}
let Qt = null, er = null;
function ss(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function pt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function kn() {
  if (typeof document > "u") return !1;
  const e = document.documentElement.getAttribute("data-theme") || "";
  return e.includes("dark") || e.includes("crystal") || e === "clamui-dark";
}
function cs() {
  if (typeof window > "u") return Promise.resolve(null);
  const e = vt();
  return e ? Promise.resolve(e) : Qt || (Qt = new Promise((t) => {
    const n = document.querySelector("script[data-mermaid-script]");
    if (n) {
      n.addEventListener("load", () => {
        tr(), t(vt() || null);
      }), n.addEventListener("error", () => t(null));
      return;
    }
    const i = document.createElement("script");
    i.src = "/vendor/mermaid.min.js", i.async = !0, i.setAttribute("data-mermaid-script", "true"), i.onload = () => {
      tr(), t(vt() || null);
    }, i.onerror = () => {
      const o = document.createElement("script");
      o.src = "vendor/mermaid.min.js", o.async = !0, o.onload = () => {
        tr(), t(vt() || null);
      }, o.onerror = () => {
        const a = document.createElement("script");
        a.src = "https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js", a.async = !0, a.onload = () => {
          tr(), t(vt() || null);
        }, a.onerror = () => {
          console.warn("Unable to load Mermaid script."), t(null);
        }, document.head.appendChild(a);
      }, document.head.appendChild(o);
    }, document.head.appendChild(i);
  }), Qt);
}
function tr() {
  const e = vt();
  if (e)
    try {
      e.initialize({
        startOnLoad: !1,
        theme: kn() ? "dark" : "default",
        themeVariables: kn() ? {
          darkMode: !0,
          background: "#0d0e12",
          primaryColor: "#1b1b24",
          primaryTextColor: "#f4f4f6",
          primaryBorderColor: "#00dc82",
          lineColor: "#38bdf8",
          secondaryColor: "#15151c",
          tertiaryColor: "#101015"
        } : void 0,
        securityLevel: "loose",
        fontFamily: "var(--eg-font-sans, -apple-system, sans-serif)"
      });
    } catch (t) {
      console.warn("Mermaid initialization warning:", t);
    }
}
function ds() {
  if (typeof window > "u") return Promise.resolve(null);
  const e = Nt();
  return e ? Promise.resolve(e) : er || (er = new Promise((t) => {
    const n = document.createElement("script");
    n.src = "/vendor/prism.bundle.js", n.async = !0, n.onload = () => t(Nt() || null), n.onerror = () => {
      const i = document.createElement("script");
      i.src = "vendor/prism.bundle.js", i.async = !0, i.onload = () => t(Nt() || null), i.onerror = () => t(null), document.head.appendChild(i);
    }, document.head.appendChild(n);
  }), er);
}
const Sn = {
  NOTE: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
  TIP: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5h6.18z"></path></svg>',
  IMPORTANT: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
  WARNING: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
  CAUTION: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
};
function ps(e) {
  return e.replace(
    /<blockquote>\s*<p>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s*<br\s*\/?>)?([\s\S]*?)<\/p>\s*<\/blockquote>/gi,
    (t, n, i) => {
      const o = n.toUpperCase(), a = Sn[o] || Sn.NOTE;
      return `
        <div class="docs-alert ${o.toLowerCase()}">
          <div class="docs-alert-icon">${a}</div>
          <div class="docs-alert-content">
            <div class="docs-alert-title">${o}</div>
            <div class="docs-alert-body">${i}</div>
          </div>
        </div>
      `;
    }
  );
}
function Mi(e) {
  !e || !e.languages || !e.languages.javascript || (e.languages.typescript || (e.languages.typescript = e.languages.extend("javascript", {
    "class-name": {
      pattern: /(\b(?:class|interface|extends|implements|instanceof|new|type)\s+)[\w.\\]+/,
      lookbehind: !0
    },
    keyword: /\b(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|readonly|return|set|static|super|switch|this|throw|try|type|typeof|undefined|var|void|while|with|yield|declare|namespace|module|abstract|keyof|is|never|unknown|any|boolean|number|string)\b/
  }), e.languages.ts = e.languages.typescript), e.languages.tsx || (e.languages.tsx = e.languages.extend("javascript", {
    tag: {
      pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
      greedy: !0,
      inside: {
        tag: {
          pattern: /^<\/?[^\s>\/]+/,
          inside: {
            punctuation: /^<\/?/,
            namespace: /^[^\s>\/:]+:/
          }
        },
        "attr-value": {
          pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
          inside: {
            punctuation: [{ pattern: /^=/, alias: "attr-equals" }, /"|'/]
          }
        },
        punctuation: /\/?>/,
        "attr-name": {
          pattern: /[^\s>\/]+/,
          inside: {
            namespace: /^[^\s>\/:]+:/
          }
        }
      }
    }
  }), e.languages.jsx = e.languages.tsx));
}
function Ti(e, t) {
  var y;
  const n = (t || "").toLowerCase().trim();
  if (typeof window < "u") {
    const b = Nt();
    if (b) {
      Mi(b);
      const C = n === "ts" || n === "typescript" ? "typescript" : n === "tsx" ? "tsx" : n === "jsx" ? "jsx" : n === "js" ? "javascript" : n === "py" ? "python" : n === "sh" || n === "shell" ? "bash" : n, $ = (y = b.languages) == null ? void 0 : y[C];
      if ($ && typeof b.highlight == "function")
        try {
          return b.highlight(e, $, C);
        } catch {
        }
    }
  }
  const i = /python|py/i.test(n), o = /c\+\+|cpp|c|csharp|c#/i.test(n), a = /bash|sh|shell|zsh/i.test(n), l = /css|scss|less/i.test(n), s = /json/i.test(n), d = !i && !o && !a && !l && !s, c = [];
  let g = 0;
  const u = (b, C) => {
    const $ = `eghigh_${g++}`;
    return c.push({
      placeholder: $,
      html: `<span class="${b}">${pt(C)}</span>`
    }), $;
  };
  let h = e;
  i || a ? (i && (h = h.replace(
    /("""[\s\S]*?"""|'''[\s\S]*?''')/g,
    (b) => u("hljs-comment token comment", b)
  )), h = h.replace(/(#.*$)/gm, (b) => u("hljs-comment token comment", b))) : (h = h.replace(/(\/\*[\s\S]*?\*\/)/g, (b) => u("hljs-comment token comment", b)), h = h.replace(/(\/\/.*$)/gm, (b) => u("hljs-comment token comment", b))), o && (h = h.replace(/^(#\s*[a-zA-Z_]+.*)$/gm, (b) => u("hljs-meta token important", b))), h = h.replace(
    /(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
    (b) => u("hljs-string token string", b)
  ), d && (h = h.replace(/(<\/)([a-zA-Z0-9_.-]+)(>)/g, (b, C, $, _) => u("hljs-punctuation token punctuation", C) + u("hljs-tag token tag", $) + u("hljs-punctuation token punctuation", _)), h = h.replace(/(<[A-Za-z0-9_.-]+)([^>]*?)(\/?>)/g, (b, C, $, _) => {
    const S = C.slice(1), z = u("hljs-punctuation token punctuation", "<") + u("hljs-tag token tag", S), T = $.replace(
      /\b([a-zA-Z_:][a-zA-Z0-9_.-]*)(?=\s*=)/g,
      (B) => u("hljs-attr token attr-name", B)
    ), H = u("hljs-punctuation token punctuation", _);
    return z + T + H;
  })), h = h.replace(
    /\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/g,
    (b) => u("hljs-number token number", b)
  );
  const m = /\b(async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|false|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|readonly|return|set|static|super|switch|this|throw|true|try|type|typeof|var|void|while|with|yield|declare|namespace|module|abstract|keyof|is)\b/g, f = /\b(and|as|assert|async|await|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield|self|cls)\b/g, x = /\b(alignas|alignof|auto|bool|break|case|catch|char|class|const|constexpr|continue|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|false|float|for|friend|goto|if|inline|int|long|mutable|namespace|new|noexcept|nullptr|operator|private|protected|public|register|reinterpret_cast|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|true|try|typedef|typeid|typename|union|unsigned|using|virtual|void|volatile|while)\b/g, k = /\b(if|then|else|elif|fi|case|esac|for|select|while|until|do|done|in|function|time|return|exit|echo|export|source|local|sudo|npm|npx|git|cd|mkdir|rm|cp|mv)\b/g;
  d ? h = h.replace(m, (b) => u("hljs-keyword token keyword", b)) : i ? h = h.replace(f, (b) => u("hljs-keyword token keyword", b)) : o ? h = h.replace(x, (b) => u("hljs-keyword token keyword", b)) : a && (h = h.replace(k, (b) => u("hljs-keyword token keyword", b))), h = h.replace(
    /\b(?!(?:eghigh|return|if|for|while|switch|catch|void|typeof|delete|await|yield)\b)([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/g,
    (b, C) => u("hljs-title function_ token function", C)
  ), d && (h = h.replace(/\b([A-Z][a-zA-Z0-9_$]*)\b/g, (b) => u("hljs-type token class-name", b)), h = h.replace(
    /\b(string|number|boolean|any|unknown|never|void)\b/g,
    (b) => u("hljs-type token class-name", b)
  )), d && (h = h.replace(
    /(=>|===|!==|==|!=|<=|>=|&&|\|\||\?\?)/g,
    (b) => u("hljs-operator token operator", b)
  )), s && (h = h.replace(/"([^"]+)"\s*(?=:)/g, (b, C) => `"${u("hljs-attr token property", C)}"`));
  let v = pt(h);
  for (let b = c.length - 1; b >= 0; b--)
    v = v.replace(c[b].placeholder, c[b].html);
  return v;
}
function gs() {
  const e = new xe.Renderer();
  return e.heading = function(t, n) {
    let i = 1, o = "";
    if (typeof t == "object" && t !== null && "tokens" in t) {
      const s = t;
      i = s.depth || 1, o = this.parser ? this.parser.parseInline(s.tokens) : s.text || "";
    } else
      o = String(t || ""), i = Number(n || 1);
    const a = o.replace(/<[^>]*>/g, "").trim(), l = ss(a);
    return `<h${i} id="${l}"><span>${o}</span><a href="#${l}" class="header-anchor" aria-label="Permalink to ${a}">#</a></h${i}>
`;
  }, e.code = function(t, n) {
    let i = "", o = "";
    if (typeof t == "object" && t !== null && "text" in t) {
      const s = t;
      i = s.text || "", o = (s.lang || "").trim().toLowerCase();
    } else
      i = String(t || ""), o = String(n || "").trim().toLowerCase();
    if (o === "mermaid" || i.startsWith("graph ") || i.startsWith("sequenceDiagram") || i.startsWith("flowchart ") || i.startsWith("classDiagram") || i.startsWith("stateDiagram") || i.startsWith("erDiagram") || i.startsWith("gantt") || i.startsWith("pie")) {
      const s = pt(i);
      return `
        <div class="mermaid-wrapper">
          <div class="mermaid-header">
            <span class="mermaid-header-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              <span>Architecture &amp; Flow Diagram</span>
            </span>
            <div class="mermaid-header-actions">
              <span class="mermaid-scroll-hint">↔ Scroll or Drag to Explore</span>
              <button type="button" class="mermaid-action-btn mermaid-expand-btn" aria-label="Expand Diagram Fullscreen">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
                <span>Fullscreen</span>
              </button>
              <button type="button" class="mermaid-action-btn mermaid-source-btn" aria-label="Toggle diagram source code">
                <span>View Source</span>
              </button>
              <button type="button" class="mermaid-action-btn mermaid-copy-btn" aria-label="Copy diagram source">
                <span>Copy</span>
              </button>
            </div>
          </div>
          <div class="mermaid-container" title="Click and drag to scroll • Double-click for Fullscreen">
            <pre class="mermaid" data-raw-source="${encodeURIComponent(i)}">${s}</pre>
          </div>
          <div class="mermaid-source-pane">
            <pre><code>${s}</code></pre>
          </div>
        </div>
      `;
    }
    const a = o ? o.toUpperCase() : "CODE", l = Ti(i, o);
    return `
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-lang">${a}</span>
          <button type="button" class="code-copy-btn" aria-label="Copy code block">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy</span>
          </button>
        </div>
        <pre class="language-${o}"><code class="language-${o} hljs hljs-rendered">${l}</code></pre>
      </div>
    `;
  }, e.image = function(t, n, i) {
    let o = "", a = "", l = "";
    if (typeof t == "object" && t !== null && "href" in t) {
      const g = t;
      o = g.href || "", a = g.title || "", l = g.text || "";
    } else
      o = String(t || ""), a = String(n || ""), l = String(i || "");
    const s = Le(o), d = l ? ` alt="${pt(l)}"` : "", c = a ? ` title="${pt(a)}"` : "";
    return `
      <figure class="docs-image-figure">
        <img src="${s}"${d}${c} class="docs-image" loading="lazy" />
        ${a ? `<figcaption class="docs-image-caption">${pt(a)}</figcaption>` : ""}
      </figure>
    `;
  }, e.table = function(t, n) {
    if (typeof t == "object" && t !== null && "header" in t) {
      const a = t;
      let l = "";
      a.header.forEach((d) => {
        l += `<th>${this.parser ? this.parser.parseInline(d.tokens) : d.text}</th>`;
      });
      let s = "";
      return a.rows.forEach((d) => {
        s += "<tr>", d.forEach((c) => {
          s += `<td>${this.parser ? this.parser.parseInline(c.tokens) : c.text}</td>`;
        }), s += "</tr>";
      }), `
        <div class="table-responsive-wrapper">
          <table>
            <thead><tr>${l}</tr></thead>
            <tbody>${s}</tbody>
          </table>
        </div>
      `;
    }
    const i = String(t || ""), o = String(n || "");
    return `
      <div class="table-responsive-wrapper">
        <table>
          <thead>${i}</thead>
          <tbody>${o}</tbody>
        </table>
      </div>
    `;
  }, e.link = function(t, n, i) {
    let o = "", a = "", l = "";
    if (typeof t == "object" && t !== null && "href" in t) {
      const u = t;
      o = u.href || "", a = u.title || "", l = this.parser ? this.parser.parseInline(u.tokens) : u.text || "";
    } else
      o = String(t || ""), a = String(n || ""), l = String(i || "");
    if (!o) return l;
    if (o.startsWith("#"))
      return `<a href="${o}" class="docs-internal-anchor">${l}</a>`;
    const s = Le(o), d = a ? ` title="${pt(a)}"` : "", g = /^https?:\/\//i.test(s) ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${s}"${g}${d}>${l}</a>`;
  }, e;
}
function Wi(e) {
  if (!e || !e.trim()) return "";
  const t = gs();
  let n = "";
  try {
    n = xe.parse(e, { renderer: t, gfm: !0 });
  } catch (o) {
    console.warn("Marked parsing error:", o), n = xe.parse(e);
  }
  const i = ps(n);
  return gt(i);
}
let Oe = 1, Lt = 0, $t = 0, Mr = !1, Cn = 0, An = 0;
function hs() {
  let e = document.getElementById("egMermaidGlobalModal");
  if (e) return e;
  e = document.createElement("div"), e.id = "egMermaidGlobalModal", e.className = "mermaid-modal-overlay", e.innerHTML = `
    <div class="mermaid-modal-box" role="dialog" aria-modal="true" aria-label="Fullscreen Diagram Viewer">
      <div class="mermaid-modal-header">
        <div class="mermaid-modal-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          <span id="egMermaidModalTitle">Architecture &amp; Flow Diagram</span>
        </div>
        <div class="mermaid-modal-tools">
          <span id="egMermaidZoomBadge" class="mermaid-zoom-badge">100%</span>
          <button type="button" id="egMermaidZoomIn" class="mermaid-tool-btn" title="Zoom In">+</button>
          <button type="button" id="egMermaidZoomOut" class="mermaid-tool-btn" title="Zoom Out">-</button>
          <button type="button" id="egMermaidZoomReset" class="mermaid-tool-btn" title="Reset Zoom">Reset</button>
          <button type="button" id="egMermaidModalClose" class="mermaid-tool-btn" title="Close (Esc)" style="margin-left: 8px;">✕</button>
        </div>
      </div>
      <div id="egMermaidModalBody" class="mermaid-modal-body">
        <div id="egMermaidViewport" class="mermaid-modal-viewport"></div>
      </div>
      <div class="mermaid-modal-footer">
        <span class="mermaid-hint">Tip: Click and drag to pan • Mouse wheel to zoom • Press Esc to close</span>
        <button type="button" id="egMermaidCloseBtn2" class="mermaid-action-btn">Close</button>
      </div>
    </div>
  `, document.body.appendChild(e);
  const t = e.querySelector("#egMermaidModalClose"), n = e.querySelector("#egMermaidCloseBtn2"), i = e.querySelector("#egMermaidZoomIn"), o = e.querySelector("#egMermaidZoomOut"), a = e.querySelector("#egMermaidZoomReset"), l = e.querySelector("#egMermaidModalBody"), s = () => {
    const c = e == null ? void 0 : e.querySelector("#egMermaidViewport"), g = e == null ? void 0 : e.querySelector("#egMermaidZoomBadge");
    c && (c.style.transform = `translate(${Lt}px, ${$t}px) scale(${Oe})`), g && (g.textContent = `${Math.round(Oe * 100)}%`);
  }, d = () => {
    if (!e) return;
    e.classList.remove("open"), document.body.style.overflow = "";
    const c = e.querySelector("#egMermaidViewport");
    c && (c.innerHTML = "");
  };
  return t == null || t.addEventListener("click", d), n == null || n.addEventListener("click", d), e.addEventListener("click", (c) => {
    c.target === e && d();
  }), i == null || i.addEventListener("click", () => {
    Oe = Math.min(6, Number((Oe + 0.25).toFixed(2))), s();
  }), o == null || o.addEventListener("click", () => {
    Oe = Math.max(0.2, Number((Oe - 0.25).toFixed(2))), s();
  }), a == null || a.addEventListener("click", () => {
    Oe = 1, Lt = 0, $t = 0, s();
  }), l && (l.addEventListener(
    "wheel",
    (c) => {
      const g = c;
      g.preventDefault();
      const u = g.deltaY < 0 ? 0.15 : -0.15;
      Oe = Math.max(0.15, Math.min(6, Number((Oe + u).toFixed(2)))), s();
    },
    { passive: !1 }
  ), l.addEventListener("mousedown", (c) => {
    const g = c;
    Mr = !0, Cn = g.clientX - Lt, An = g.clientY - $t;
  }), window.addEventListener("mouseup", () => {
    Mr = !1;
  }), l.addEventListener("mousemove", (c) => {
    if (!Mr) return;
    const g = c;
    g.preventDefault(), Lt = g.clientX - Cn, $t = g.clientY - An, s();
  })), document.addEventListener("keydown", (c) => {
    c.key === "Escape" && (e != null && e.classList.contains("open")) && d();
  }), e;
}
function rr(e, t = "Architecture & Flow Diagram") {
  var b;
  const n = hs(), i = n.querySelector("#egMermaidModalTitle"), o = n.querySelector("#egMermaidViewport"), a = n.querySelector("#egMermaidModalBody");
  if (!o || !e) return;
  const l = e.closest(".mermaid-wrapper");
  if (l) {
    const C = l.querySelector(".mermaid-container svg");
    C && (e = C);
  }
  i && (i.textContent = t), o.innerHTML = "";
  const s = e.cloneNode(!0);
  let d = 1e3, c = 600;
  const g = (b = s.viewBox) == null ? void 0 : b.baseVal;
  if (g && g.width > 0 && g.height > 0)
    d = g.width, c = g.height;
  else {
    const C = e.getBoundingClientRect();
    C.width > 0 && C.height > 0 && (d = C.width, c = C.height);
  }
  const u = e.getAttribute("viewBox");
  u ? s.setAttribute("viewBox", u) : s.setAttribute("viewBox", `0 0 ${d} ${c}`), s.setAttribute("width", `${d}`), s.setAttribute("height", `${c}`), s.style.width = `${d}px`, s.style.height = `${c}px`, s.style.minWidth = `${d}px`, s.style.maxWidth = "none", s.style.display = "block", n.classList.add("open"), document.body.style.overflow = "hidden", o.appendChild(s);
  const h = a ? a.getBoundingClientRect() : null, m = h && h.width > 0 ? h.width - 80 : 1100, f = h && h.height > 0 ? h.height - 80 : 700, x = m / d, k = f / c, v = Math.min(x, k, 1.2);
  Oe = Number(Math.max(0.3, v).toFixed(2)), Lt = 0, $t = 0, o.style.transform = `translate(0px, 0px) scale(${Oe})`;
  const y = n.querySelector("#egMermaidZoomBadge");
  y && (y.textContent = `${Math.round(Oe * 100)}%`);
}
let nr = null;
function us() {
  if (typeof document > "u") return {};
  if (nr && document.body.contains(nr))
    return nr;
  const e = document.createElement("div");
  e.className = "mermaid-modal-overlay docs-image-modal-overlay", e.id = "egImageLightboxOverlay", e.setAttribute("role", "dialog"), e.setAttribute("aria-modal", "true"), e.setAttribute("aria-label", "Image Lightbox Preview"), e.innerHTML = `
    <div class="mermaid-modal-box docs-image-modal-box" style="max-width: 1000px; height: auto; max-height: 90vh;">
      <div class="mermaid-modal-header">
        <div class="mermaid-modal-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
          <span id="egImageModalTitle">Image Preview</span>
        </div>
        <button type="button" class="mermaid-tool-btn" id="egImageModalClose" aria-label="Close Preview">✕</button>
      </div>
      <div class="mermaid-modal-body" style="padding: 24px; cursor: default; overflow: auto; background: #07080a; display: flex; align-items: center; justify-content: center;">
        <img id="egImageModalImg" src="" alt="Preview" style="max-width: 100%; max-height: 75vh; object-fit: contain; border-radius: 8px; box-shadow: 0 10px 40px rgba(0,0,0,0.7); display: block;" />
      </div>
    </div>
  `, document.body.appendChild(e);
  const t = e.querySelector("#egImageModalClose"), n = () => {
    e.classList.remove("open"), document.body.style.overflow = "";
  };
  return t == null || t.addEventListener("click", n), e.addEventListener("click", (i) => {
    i.target === e && n();
  }), window.addEventListener("keydown", (i) => {
    i.key === "Escape" && e.classList.contains("open") && n();
  }), nr = e, e;
}
function fs(e, t) {
  if (typeof document > "u") return;
  const n = us(), i = n.querySelector("#egImageModalTitle"), o = n.querySelector("#egImageModalImg");
  i && (i.textContent = t || "Image Preview"), o && (o.src = e), n.classList.add("open"), document.body.style.overflow = "hidden";
}
function ms(e) {
  if (e.dataset.dragEnabled) return;
  e.dataset.dragEnabled = "1";
  let t = !1, n = 0, i = 0;
  e.addEventListener("mousedown", (o) => {
    o.target.closest("button, a") || (t = !0, n = o.pageX - e.offsetLeft, i = e.scrollLeft);
  }), window.addEventListener("mouseup", () => {
    t = !1;
  }), e.addEventListener("mouseleave", () => {
    t = !1;
  }), e.addEventListener("mousemove", (o) => {
    if (!t) return;
    o.preventDefault();
    const l = (o.pageX - e.offsetLeft - n) * 1.5;
    e.scrollLeft = i - l;
  });
}
function Bi(e, t) {
  if (!e || typeof window > "u") return;
  e.querySelectorAll(".mermaid").length > 0 ? cs().then((a) => {
    if (!a) return;
    const l = e.querySelectorAll(".mermaid");
    l.length !== 0 && (typeof a.run == "function" ? a.run({ nodes: l }).then(() => ir(e, t)).catch(() => ir(e, t)) : typeof a.init == "function" && (a.init(void 0, l), ir(e, t)));
  }).catch((a) => {
    console.warn("Mermaid enhancement notice:", a);
  }) : e.querySelectorAll(".mermaid-wrapper").length > 0 && ir(e, t), e.querySelectorAll(".code-copy-btn").forEach((a) => {
    a.dataset.bound || (a.dataset.bound = "1", a.addEventListener("click", async (l) => {
      var c;
      l.preventDefault();
      const s = (c = a.closest(".code-block-wrapper")) == null ? void 0 : c.querySelector("pre");
      if (!s) return;
      const d = s.innerText;
      try {
        await navigator.clipboard.writeText(d);
        const g = a.innerHTML;
        a.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Copied!</span>
        `, a.classList.add("copied"), setTimeout(() => {
          a.innerHTML = g, a.classList.remove("copied");
        }, 2e3);
      } catch (g) {
        console.warn("Clipboard write error:", g);
      }
    }));
  });
  const i = (a) => {
    if (a) {
      Mi(a);
      try {
        a.highlightAllUnder(e);
      } catch {
      }
    }
    e.querySelectorAll("pre code").forEach((l) => {
      if (l.closest(".mermaid-wrapper") || l.querySelector(".token, .hljs-keyword, .hljs-string, .hljs-tag")) return;
      const d = (l.className || "").match(/language-([a-zA-Z0-9_-]+)/), c = d ? d[1] : "", g = l.textContent || "";
      g && (l.innerHTML = Ti(g, c));
    });
  }, o = Nt();
  o ? i(o) : ds().then((a) => {
    i(a);
  }), e.querySelectorAll(".docs-image").forEach((a) => {
    a.dataset.lightboxBound || (a.dataset.lightboxBound = "1", a.style.cursor = "zoom-in", a.addEventListener("click", () => {
      fs(a.src, a.alt || a.title || "Documentation Image Preview");
    }));
  });
}
function ir(e, t) {
  e.dataset.mermaidDelegated || (e.dataset.mermaidDelegated = "1", e.addEventListener("click", (n) => {
    const i = n.target, o = i == null ? void 0 : i.closest(".mermaid-expand-btn");
    if (o) {
      n.preventDefault(), n.stopPropagation();
      const a = o.closest(".mermaid-wrapper"), l = a == null ? void 0 : a.querySelector(".mermaid-container svg");
      l && (t ? t(l, "Architecture & Flow Diagram") : rr(l, "Architecture & Flow Diagram"));
    }
  }), e.addEventListener("dblclick", (n) => {
    const i = n.target, o = i == null ? void 0 : i.closest(".mermaid-container");
    if (o) {
      n.preventDefault();
      const a = o.querySelector("svg");
      a && (t ? t(a, "Architecture & Flow Diagram") : rr(a, "Architecture & Flow Diagram"));
    }
  })), e.querySelectorAll(".mermaid-wrapper").forEach((n) => {
    var g;
    const i = n.querySelector(".mermaid-container");
    if (!i) return;
    const o = i.querySelector("svg");
    if (o) {
      const u = (g = o.viewBox) == null ? void 0 : g.baseVal;
      u && u.width > 600 && (o.style.minWidth = `${Math.max(u.width, 800)}px`);
    }
    ms(i);
    const a = n.querySelector(".mermaid-expand-btn");
    a && !a.dataset.bound && (a.dataset.bound = "1", a.addEventListener("click", (u) => {
      u.preventDefault(), u.stopPropagation();
      const h = i.querySelector("svg");
      h && (t ? t(h, "Architecture & Flow Diagram") : rr(h, "Architecture & Flow Diagram"));
    })), i.dataset.dblBound || (i.dataset.dblBound = "1", i.addEventListener("dblclick", () => {
      const u = i.querySelector("svg");
      u && (t ? t(u, "Architecture & Flow Diagram") : rr(u, "Architecture & Flow Diagram"));
    }));
    const l = n.querySelector(".mermaid-source-btn"), s = n.querySelector(".mermaid-source-pane");
    l && s && !l.dataset.bound && (l.dataset.bound = "1", l.addEventListener("click", (u) => {
      u.preventDefault();
      const h = s.style.display !== "block";
      s.style.display = h ? "block" : "none", l.innerHTML = `<span>${h ? "Hide Source" : "View Source"}</span>`;
    }));
    const d = n.querySelector(".mermaid-copy-btn"), c = n.querySelector(".mermaid");
    d && c && !d.dataset.bound && (d.dataset.bound = "1", d.addEventListener("click", async (u) => {
      u.preventDefault();
      const h = c.dataset.rawSource ? decodeURIComponent(c.dataset.rawSource) : c.innerText;
      try {
        await navigator.clipboard.writeText(h), d.innerHTML = "<span>Copied!</span>", setTimeout(() => {
          d.innerHTML = "<span>Copy</span>";
        }, 2e3);
      } catch {
      }
    }));
  });
}
function xs(e) {
  if (!e) return { meta: {}, body: "" };
  const t = e.match(/^---\s*[\r\n]+([\s\S]*?)[\r\n]+---\s*[\r\n]*([\s\S]*)$/);
  if (!t) return { meta: {}, body: e };
  const n = t[1], i = t[2], o = {};
  return n.split(/\r?\n/).forEach((a) => {
    const l = a.trim();
    if (!l || l.startsWith("#")) return;
    const s = a.indexOf(":");
    if (s === -1) return;
    const d = a.slice(0, s).trim();
    let c = a.slice(s + 1).trim();
    c.startsWith('"') && c.endsWith('"') || c.startsWith("'") && c.endsWith("'") ? c = c.slice(1, -1) : c.startsWith("[") && c.endsWith("]") && (c = c.slice(1, -1).split(",").map((g) => g.trim().replace(/^["']|["']$/g, "")).filter(Boolean)), o[d] = c;
  }), { meta: o, body: i };
}
function In(e) {
  if (!e) return "";
  let t = e.replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, "");
  t = t.replace(/<!--\[endif\]-->/gi, "");
  const n = t.split(`
`);
  let i = !1;
  return n.map((a) => a.trim().startsWith("```") ? (i = !i, a) : (i || (a = a.replace(/^(\s*\d+\.)\s+\d+\.\s*/, "$1 "), a = a.replace(/^(\s*\d+\.)\s+\d+\.\*\*/, "$1 **"), a = a.replace(/\u00a0/g, " "), a = a.replace(/\*\*([^\*\n]+?)\*\*/g, (l, s) => {
    const d = s.trim();
    if (!d) return l;
    const c = /^\s/.test(s) ? " " : "", g = /\s$/.test(s) ? " " : "";
    return c + "**" + d + "**" + g;
  }), a = a.replace(new RegExp("(?<!\\*)\\*([^\\*\\n]+?)\\*(?!\\*)", "g"), (l, s) => {
    const d = s.trim();
    if (!d) return l;
    const c = /^\s/.test(s) ? " " : "", g = /\s$/.test(s) ? " " : "";
    return c + "*" + d + "*" + g;
  })), a)).join(`
`);
}
const on = ({
  content: e,
  url: t,
  metadata: n = {},
  title: i,
  author: o,
  date: a,
  category: l,
  tags: s,
  readingTime: d,
  imageUrl: c,
  description: g,
  short_description: u,
  textAlign: h = "justify",
  onBack: m,
  backLabel: f = "Back",
  showShare: x = !0,
  shareUrl: k,
  showRaw: v = !0,
  showToc: y = !1,
  headerExtra: b,
  footerExtra: C,
  className: $ = "",
  style: _
}) => {
  const [S, z] = M(""), [T, H] = M(!!(t && !e)), [B, D] = M(null), [Z, V] = M(!1), [X, W] = M(!1), [N, w] = M(!1), A = Te(null);
  fe(() => {
    if (!t || e) return;
    let j = !0;
    return H(!0), D(null), fetch(t).then((O) => {
      if (!O.ok) throw new Error(`Failed to load markdown: HTTP ${O.status}`);
      return O.text();
    }).then((O) => {
      j && (z(O), H(!1));
    }).catch((O) => {
      j && (D(O instanceof Error ? O.message : String(O)), H(!1));
    }), () => {
      j = !1;
    };
  }, [t, e]);
  const { parsedMeta: I, markdownBody: R } = ie(() => {
    const j = e !== void 0 ? e : S, { meta: O, body: le } = xs(j);
    return { parsedMeta: O, markdownBody: le };
  }, [e, S]), J = i || n.title || n.heading || I.title || I.heading || "", Q = o || n.author || I.author || "", P = a || n.date || I.date || I.createdAt || "", Y = l || n.category || I.category || (Array.isArray(I.tags) && I.tags.length > 0 ? I.tags[0] : "") || "", re = ie(() => s && s.length > 0 ? s : n.tags && n.tags.length > 0 ? n.tags : Array.isArray(I.tags) ? I.tags : typeof I.tags == "string" ? [I.tags] : [], [s, n.tags, I.tags]), E = c || n.output_image || n.imageUrl || I.output_image || I.imageUrl || "", F = g || u || n.short_description || n.description || (typeof I.short_description == "string" ? I.short_description : void 0) || (typeof I.description == "string" ? I.description : void 0) || "", G = k || (typeof window < "u" ? window.location.href : ""), K = ie(() => E ? E.startsWith("http://") || E.startsWith("https://") ? E : typeof window < "u" ? `${window.location.origin}/${E.replace(/^\//, "")}` : E : "", [E]), ne = async () => {
    const j = F && F.trim() && F.trim() !== J.trim() ? `${J} - ${F.trim()}` : J;
    if (typeof navigator < "u" && typeof navigator.share == "function")
      try {
        await navigator.share({
          title: J,
          text: j,
          url: G
        });
        return;
      } catch (O) {
        if (O && O.name === "AbortError")
          return;
      }
    V(!0);
  }, ee = ie(() => In(R), [R]), ye = ie(() => {
    if (!F.trim()) return "";
    try {
      const j = xe.parseInline(In(F));
      return gt(j);
    } catch {
      return gt(F);
    }
  }, [F]), oe = ie(() => {
    if (d) return d;
    if (n.readingTime) return n.readingTime;
    if (I.readingTime) return I.readingTime;
    const j = (ee || "").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(j / 200))} min read`;
  }, [d, n.readingTime, I.readingTime, ee]), ae = ie(() => ee.trim() ? Wi(ee) : "", [ee]), he = ie(() => {
    if (!y || !ee) return [];
    const j = ee.split(`
`), O = [];
    return j.forEach((le) => {
      if (le.startsWith("## ") || le.startsWith("### ")) {
        const te = le.startsWith("## ") ? 2 : 3, se = le.replace(/^#{2,3}\s+/, "").trim(), de = se.toLowerCase().replace(/[^\w]+/g, "-");
        O.push({ level: te, text: se, id: de });
      }
    }), O;
  }, [y, ee]);
  return fe(() => {
    A.current && Bi(A.current);
  }, [ae]), T ? /* @__PURE__ */ r("div", { style: { textAlign: "center", padding: "60px 20px", color: "var(--eg-text-muted, #94a3b8)" }, children: /* @__PURE__ */ r("p", { style: { fontSize: "15px", fontWeight: 600 }, children: "Loading document..." }) }) : B ? /* @__PURE__ */ p(
    "div",
    {
      style: {
        padding: "24px",
        background: "rgba(239, 68, 68, 0.08)",
        border: "1px solid rgba(239, 68, 68, 0.25)",
        borderRadius: "10px",
        color: "var(--eg-color-danger, #ef4444)",
        margin: "20px 0"
      },
      children: [
        /* @__PURE__ */ r("p", { style: { fontWeight: 700, margin: "0 0 6px" }, children: "Failed to load Markdown document" }),
        /* @__PURE__ */ r("p", { style: { fontSize: "13.5px", margin: 0 }, children: B }),
        m && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: m,
            style: {
              marginTop: "12px",
              background: "transparent",
              border: "none",
              color: "var(--eg-color-primary, #b8860b)",
              fontWeight: 600,
              cursor: "pointer",
              padding: 0
            },
            children: [
              "← ",
              f
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ p(
    "article",
    {
      className: `eg-markdown-viewer ${$}`,
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "var(--eg-radius-lg, 14px)",
        padding: "clamp(16px, 3.5vw, 36px)",
        boxShadow: "var(--eg-shadow-sm, 0 1px 4px rgba(0, 0, 0, 0.06))",
        boxSizing: "border-box",
        maxWidth: "100%",
        overflow: "hidden",
        ..._
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "24px",
              flexWrap: "wrap",
              gap: "12px"
            },
            children: [
              m ? /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  onClick: m,
                  style: {
                    background: "transparent",
                    border: "none",
                    color: "var(--eg-color-primary, #b8860b)",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    padding: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px"
                  },
                  children: [
                    /* @__PURE__ */ r("span", { children: "←" }),
                    /* @__PURE__ */ r("span", { children: f })
                  ]
                }
              ) : /* @__PURE__ */ r("div", {}),
              /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                x && /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    onClick: ne,
                    style: {
                      background: "transparent",
                      border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.12))",
                      color: "var(--eg-text-secondary, #475569)",
                      borderRadius: "6px",
                      padding: "6px 12px",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px"
                    },
                    children: [
                      /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                        /* @__PURE__ */ r("circle", { cx: "18", cy: "5", r: "3" }),
                        /* @__PURE__ */ r("circle", { cx: "6", cy: "12", r: "3" }),
                        /* @__PURE__ */ r("circle", { cx: "18", cy: "19", r: "3" }),
                        /* @__PURE__ */ r("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                        /* @__PURE__ */ r("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                      ] }),
                      /* @__PURE__ */ r("span", { children: "Share" })
                    ]
                  }
                ),
                v && /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    onClick: () => W(!0),
                    style: {
                      background: "transparent",
                      border: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.12))",
                      color: "var(--eg-text-secondary, #475569)",
                      borderRadius: "6px",
                      padding: "6px 12px",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px"
                    },
                    title: "View raw Markdown source",
                    children: [
                      /* @__PURE__ */ p("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                        /* @__PURE__ */ r("polyline", { points: "16 18 22 12 16 6" }),
                        /* @__PURE__ */ r("polyline", { points: "8 6 2 12 8 18" })
                      ] }),
                      /* @__PURE__ */ r("span", { children: "View Raw" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        (J || Y || Q || P) && /* @__PURE__ */ p(
          "header",
          {
            style: {
              marginBottom: "28px",
              borderBottom: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.08))",
              paddingBottom: "20px"
            },
            children: [
              (Y || re.length > 0) && /* @__PURE__ */ p("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }, children: [
                Y && /* @__PURE__ */ r(Je, { variant: "neutral", size: "sm", children: Y }),
                re.filter((j) => j.toLowerCase() !== Y.toLowerCase()).map((j) => /* @__PURE__ */ p(Je, { variant: "neutral", size: "sm", children: [
                  "#",
                  j
                ] }, j))
              ] }),
              J && /* @__PURE__ */ r(
                "h1",
                {
                  style: {
                    fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)",
                    fontWeight: 800,
                    color: "var(--eg-text-primary, #0f172a)",
                    lineHeight: 1.3,
                    margin: "0 0 14px",
                    wordBreak: "break-word"
                  },
                  children: J
                }
              ),
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "12px",
                    color: "var(--eg-text-muted, #94a3b8)",
                    fontSize: "13.5px"
                  },
                  children: [
                    Q && /* @__PURE__ */ p("span", { children: [
                      "By ",
                      /* @__PURE__ */ r("strong", { children: Q })
                    ] }),
                    Q && P && /* @__PURE__ */ r("span", { children: "•" }),
                    P && /* @__PURE__ */ r("span", { children: P }),
                    oe && /* @__PURE__ */ p(Ne, { children: [
                      /* @__PURE__ */ r("span", { children: "•" }),
                      /* @__PURE__ */ r("span", { children: oe })
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        E && /* @__PURE__ */ r(
          "div",
          {
            style: {
              marginBottom: "28px",
              borderRadius: "10px",
              overflow: "hidden",
              maxHeight: "420px",
              background: "var(--eg-bg-canvas, #f8fafc)"
            },
            children: /* @__PURE__ */ r(
              "img",
              {
                src: E,
                alt: J || "Featured",
                style: { width: "100%", height: "auto", display: "block", objectFit: "contain" },
                onError: (j) => {
                  j.currentTarget.parentElement.style.display = "none";
                }
              }
            )
          }
        ),
        ye && /* @__PURE__ */ r(
          "div",
          {
            className: "blog-description eg-article-description",
            style: {
              fontSize: "clamp(1.05rem, 0.92rem + 0.45vw, 1.18rem)",
              lineHeight: 1.8,
              color: "var(--eg-text-primary, #0f172a)",
              marginBottom: "22px",
              fontWeight: 500,
              letterSpacing: "0.01em",
              fontStyle: "normal",
              textAlign: h,
              textJustify: "inter-word"
            },
            dangerouslySetInnerHTML: { __html: ye }
          }
        ),
        he.length > 0 && /* @__PURE__ */ p(
          "nav",
          {
            style: {
              margin: "0 0 28px",
              padding: "16px 20px",
              background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.03))",
              borderRadius: "8px",
              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.08))"
            },
            children: [
              /* @__PURE__ */ r(
                "h4",
                {
                  style: {
                    margin: "0 0 10px",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.6px",
                    color: "var(--eg-text-muted, #64748b)"
                  },
                  children: "Table of Contents"
                }
              ),
              /* @__PURE__ */ r("ul", { style: { margin: 0, paddingLeft: "18px", listStyleType: "disc" }, children: he.map((j) => /* @__PURE__ */ r(
                "li",
                {
                  style: {
                    marginLeft: j.level === 3 ? "16px" : "0",
                    marginBottom: "4px",
                    fontSize: "13.5px"
                  },
                  children: /* @__PURE__ */ r(
                    "a",
                    {
                      href: `#${j.id}`,
                      onClick: (O) => {
                        O.preventDefault();
                        const le = document.getElementById(j.id);
                        le && (le.scrollIntoView({ behavior: "smooth", block: "start" }), typeof window < "u" && window.history.replaceState && window.history.replaceState(null, "", `#${j.id}`));
                      },
                      style: { color: "var(--eg-color-primary, #b8860b)", textDecoration: "none" },
                      children: j.text
                    }
                  )
                },
                j.id
              )) })
            ]
          }
        ),
        b,
        /* @__PURE__ */ r("style", { children: `
        .eg-article-markdown-body {
          word-break: break-word;
          overflow-wrap: break-word;
          max-width: 100%;
        }
        .eg-article-markdown-body h1,
        .eg-article-markdown-body h2,
        .eg-article-markdown-body h3,
        .eg-article-markdown-body h4 {
          color: var(--eg-text-primary, #0f172a);
          margin-top: 28px;
          margin-bottom: 12px;
          font-weight: 700;
          line-height: 1.35;
          scroll-margin-top: 80px;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .eg-article-markdown-body p,
        .eg-article-markdown-body li {
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .blog-description,
        .eg-article-description {
          text-align: ${h};
          text-align-last: left;
          text-justify: inter-word;
        }
        .eg-article-markdown-body p {
          color: var(--eg-text-primary, #0f172a);
          line-height: 1.8;
          font-size: 15.5px;
          margin-bottom: 18px;
          text-align: ${h};
          text-align-last: left;
          text-justify: inter-word;
        }
        .eg-article-markdown-body ul,
        .eg-article-markdown-body ol {
          color: var(--eg-text-primary, #0f172a);
          margin: 14px 0 20px 24px;
          padding-left: 8px;
          line-height: 1.7;
        }
        .eg-article-markdown-body li {
          margin-bottom: 8px;
          text-align: left;
          line-height: 1.7;
        }
        .eg-article-markdown-body blockquote {
          margin: 20px 0;
          padding: 12px 20px;
          border-left: 4px solid var(--eg-color-primary, #b8860b);
          background: var(--eg-bg-subtle, rgba(0,0,0,0.03));
          border-radius: 0 8px 8px 0;
          text-align: ${h};
          text-align-last: left;
          text-justify: inter-word;
        }
        .eg-article-markdown-body table {
          display: block;
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          border-collapse: collapse;
          margin: 22px 0 26px 0;
          border: 1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15));
          border-radius: 8px;
        }
        .eg-article-markdown-body th,
        .eg-article-markdown-body td {
          padding: 11px 16px;
          border: 1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15));
          text-align: left;
          font-size: 14.5px;
        }
        .eg-article-markdown-body th {
          background: var(--eg-bg-subtle, rgba(0, 0, 0, 0.05));
          color: var(--eg-text-primary, #0f172a);
          font-weight: 700;
        }
        .eg-article-markdown-body td {
          color: var(--eg-text-primary, #0f172a);
        }
        .eg-article-markdown-body code:not(pre code) {
          background: var(--eg-bg-subtle, rgba(0, 0, 0, 0.06));
          color: var(--eg-color-primary, #b8860b);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.9em;
          font-family: monospace;
        }
        .eg-article-markdown-body blockquote {
          margin: 20px 0;
          padding: 12px 20px;
          border-left: 4px solid var(--eg-color-primary, #b8860b);
          background: var(--eg-bg-subtle, rgba(0,0,0,0.03));
          border-radius: 0 8px 8px 0;
        }
        .eg-article-markdown-body img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
        }

        /* GitHub Dark Syntax Highlighting */
        .eg-code-wrapper pre code.hljs {
          display: block;
          overflow-x: auto;
          background: #0d1117 !important;
          color: #e6edf3 !important;
        }
        .hljs-keyword,
        .hljs-operator {
          color: #ff7b72 !important;
          font-weight: 600;
        }
        .hljs-built_in,
        .hljs-type {
          color: #ffa657 !important;
        }
        .hljs-string,
        .hljs-regexp {
          color: #a5d6ff !important;
        }
        .hljs-comment,
        .hljs-quote {
          color: #8b949e !important;
          font-style: italic;
        }
        .hljs-number,
        .hljs-literal {
          color: #79c0ff !important;
        }
        .hljs-meta,
        .hljs-meta .hljs-keyword {
          color: #79c0ff !important;
          font-weight: 600;
        }
        .hljs-title,
        .hljs-title.function_,
        .hljs-title.class_ {
          color: #d2a8ff !important;
        }
        .hljs-attr,
        .hljs-attribute,
        .hljs-variable,
        .hljs-template-variable {
          color: #ffa657 !important;
        }
        .hljs-name,
        .hljs-tag,
        .hljs-selector-tag {
          color: #7ee787 !important;
        }
      ` }),
        /* @__PURE__ */ r(
          "div",
          {
            ref: A,
            className: "eg-article-markdown-body",
            dangerouslySetInnerHTML: { __html: ae }
          }
        ),
        C,
        m && /* @__PURE__ */ r("div", { style: { marginTop: "36px", paddingTop: "20px", borderTop: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.08))" }, children: /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: m,
            style: {
              background: "transparent",
              border: "none",
              color: "var(--eg-color-primary, #b8860b)",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              padding: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: "6px"
            },
            children: [
              /* @__PURE__ */ r("span", { children: "←" }),
              /* @__PURE__ */ r("span", { children: f })
            ]
          }
        ) }),
        x && /* @__PURE__ */ r(
          Qr,
          {
            isOpen: Z,
            onClose: () => V(!1),
            title: J,
            url: G,
            description: F,
            imageUrl: K
          }
        ),
        v && X && /* @__PURE__ */ r(
          "div",
          {
            style: {
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(6px)",
              zIndex: 99999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px"
            },
            onClick: () => W(!1),
            children: /* @__PURE__ */ p(
              "div",
              {
                style: {
                  width: "100%",
                  maxWidth: "840px",
                  maxHeight: "85vh",
                  background: "var(--eg-bg-surface, #ffffff)",
                  border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
                  borderRadius: "14px",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden"
                },
                onClick: (j) => j.stopPropagation(),
                children: [
                  /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 20px",
                        background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                        borderBottom: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                        fontWeight: 700,
                        fontSize: "14px"
                      },
                      children: [
                        /* @__PURE__ */ p("span", { children: [
                          "Raw Markdown Source (",
                          J || "Document",
                          ")"
                        ] }),
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: () => W(!1),
                            style: {
                              background: "transparent",
                              border: "none",
                              fontSize: "16px",
                              cursor: "pointer",
                              color: "inherit"
                            },
                            children: "✕"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ r("div", { style: { flex: 1, padding: "16px", overflowY: "auto" }, children: /* @__PURE__ */ r(
                    "textarea",
                    {
                      style: {
                        width: "100%",
                        height: "420px",
                        backgroundColor: "#090d16",
                        color: "#e2e8f0",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "8px",
                        padding: "12px",
                        fontFamily: "var(--eg-font-mono, monospace)",
                        fontSize: "13px",
                        lineHeight: 1.5,
                        resize: "none",
                        boxSizing: "border-box"
                      },
                      readOnly: !0,
                      value: ee
                    }
                  ) }),
                  /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        padding: "12px 20px",
                        background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                        borderTop: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: "10px"
                      },
                      children: [
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: () => W(!1),
                            style: {
                              padding: "6px 14px",
                              borderRadius: "6px",
                              border: "1px solid var(--eg-border-default, rgba(0,0,0,0.2))",
                              background: "transparent",
                              cursor: "pointer",
                              fontSize: "13px"
                            },
                            children: "Close"
                          }
                        ),
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: async () => {
                              try {
                                await navigator.clipboard.writeText(ee), w(!0), setTimeout(() => w(!1), 2e3);
                              } catch {
                              }
                            },
                            style: {
                              padding: "6px 14px",
                              borderRadius: "6px",
                              border: "none",
                              background: "var(--eg-color-primary, #10b981)",
                              color: "#ffffff",
                              fontWeight: 600,
                              cursor: "pointer",
                              fontSize: "13px"
                            },
                            children: N ? "Copied!" : "Copy Markdown"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}, ed = on, Ln = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 120' fill='none'><rect width='200' height='120' fill='%231e293b'/><path d='M60 40h80M60 60h60M60 80h40' stroke='%2394a3b8' stroke-width='4' stroke-linecap='round'/><circle cx='155' cy='75' r='12' fill='%2338bdf8' opacity='0.7'/></svg>", ys = ({
  post: e,
  onSelect: t,
  showExcerpt: n = !1,
  fallbackImageUrl: i,
  className: o = "",
  style: a
}) => {
  const l = e.output_image || e.imageUrl || i || Ln, s = e.category || (e.tags && e.tags.length > 0 ? e.tags[0] : "General"), d = e.short_description || e.description || "";
  return /* @__PURE__ */ p(
    "article",
    {
      className: `eg-blog-card ${o}`,
      onClick: () => t && t(e),
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "var(--eg-radius-lg, 12px)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: t ? "pointer" : "default",
        transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))",
        ...a
      },
      onMouseEnter: (c) => {
        t && (c.currentTarget.style.transform = "translateY(-3px)", c.currentTarget.style.boxShadow = "var(--eg-shadow-md, 0 8px 24px rgba(0, 0, 0, 0.12))", c.currentTarget.style.borderColor = "var(--eg-color-primary, #b8860b)");
      },
      onMouseLeave: (c) => {
        t && (c.currentTarget.style.transform = "translateY(0)", c.currentTarget.style.boxShadow = "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))", c.currentTarget.style.borderColor = "var(--eg-border-default, rgba(0, 0, 0, 0.1))");
      },
      children: [
        /* @__PURE__ */ p("div", { children: [
          /* @__PURE__ */ r("div", { style: { width: "100%", height: "180px", overflow: "hidden", background: "var(--eg-bg-canvas, #f1f5f9)" }, children: /* @__PURE__ */ r(
            "img",
            {
              src: l,
              alt: e.title,
              loading: "lazy",
              onError: (c) => {
                c.currentTarget.onerror = null, c.currentTarget.src = i || Ln;
              },
              style: {
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.3s ease"
              }
            }
          ) }),
          /* @__PURE__ */ p("div", { style: { padding: "20px 20px 16px" }, children: [
            /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginBottom: "10px" }, children: [
              /* @__PURE__ */ r(Je, { variant: "neutral", size: "sm", children: s }),
              /* @__PURE__ */ r("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)", fontWeight: 500 }, children: e.date })
            ] }),
            /* @__PURE__ */ r(
              "h3",
              {
                style: {
                  margin: "0",
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "var(--eg-text-primary, #0f172a)",
                  lineHeight: 1.35,
                  wordBreak: "break-word"
                },
                children: e.title
              }
            ),
            n && d && /* @__PURE__ */ r(
              "p",
              {
                style: {
                  fontSize: "13.5px",
                  color: "var(--eg-text-secondary, #475569)",
                  lineHeight: 1.55,
                  marginTop: "10px",
                  marginBottom: "14px",
                  wordBreak: "break-word",
                  textAlign: "justify",
                  textJustify: "inter-word"
                },
                children: d
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              padding: "12px 20px 16px",
              borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.06))",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            },
            children: [
              /* @__PURE__ */ r("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)" }, children: e.readingTime || "2 min read" }),
              /* @__PURE__ */ p(
                "span",
                {
                  style: {
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--eg-color-primary, #b8860b)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px"
                  },
                  children: [
                    /* @__PURE__ */ r("span", { children: "Read more" }),
                    /* @__PURE__ */ r("span", { children: "→" })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}, td = ({
  post: e,
  onBack: t,
  textAlign: n = "justify",
  showToc: i = !0,
  showShare: o = !0,
  shareUrl: a,
  className: l = "",
  style: s
}) => {
  const d = Qo(e), c = a || (typeof window < "u" ? `${window.location.origin}${window.location.pathname.endsWith(".html") ? "/blog.html" : "/blog"}?title=${d}` : ""), g = e.output_image || e.imageUrl || `assets/img/blog/id${e.id}.webp`;
  return /* @__PURE__ */ r(
    on,
    {
      content: e.content || e.full_description,
      url: !e.content && !e.full_description ? `data/blog/id${e.id}.md` : void 0,
      description: e.short_description || e.description,
      textAlign: n,
      showToc: i,
      showShare: o,
      shareUrl: c,
      imageUrl: g,
      metadata: {
        id: e.id,
        title: e.title || e.heading,
        author: e.author,
        date: e.date,
        category: e.category,
        tags: e.tags,
        readingTime: e.readingTime,
        imageUrl: g,
        output_image: g,
        short_description: e.short_description || e.description,
        description: e.description || e.short_description
      },
      onBack: t,
      backLabel: "Back to Blog Articles",
      className: l,
      style: s
    }
  );
}, rd = ({
  categories: e,
  recentPosts: t,
  selectedCategory: n,
  searchQuery: i = "",
  onSearchChange: o,
  onCategorySelect: a,
  onPostSelect: l
}) => /* @__PURE__ */ p("aside", { className: "eg-blog-sidebar", style: { display: "flex", flexDirection: "column", gap: "24px" }, children: [
  o && /* @__PURE__ */ p(
    "div",
    {
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "12px",
        padding: "18px",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))"
      },
      children: [
        /* @__PURE__ */ r(
          "label",
          {
            htmlFor: "sidebarSearchInput",
            style: {
              display: "block",
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              color: "var(--eg-text-muted, #64748b)",
              marginBottom: "10px"
            },
            children: "Search Blog"
          }
        ),
        /* @__PURE__ */ r(
          "input",
          {
            id: "sidebarSearchInput",
            type: "text",
            placeholder: "search blog here",
            value: i,
            onChange: (s) => o(s.target.value),
            style: {
              width: "100%",
              padding: "9px 14px",
              borderRadius: "8px",
              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
              background: "var(--eg-bg-surface, #ffffff)",
              color: "var(--eg-text-primary, #0f172a)",
              fontSize: "13.5px",
              outline: "none",
              boxSizing: "border-box"
            }
          }
        )
      ]
    }
  ),
  e && e.length > 0 && /* @__PURE__ */ p(
    "div",
    {
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "12px",
        padding: "18px",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))"
      },
      children: [
        /* @__PURE__ */ r(
          "h4",
          {
            style: {
              margin: "0 0 14px",
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              color: "var(--eg-text-muted, #64748b)"
            },
            children: "Categories"
          }
        ),
        /* @__PURE__ */ p("ul", { style: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }, children: [
          /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => a && a(null),
              style: {
                width: "100%",
                textAlign: "left",
                background: n ? "transparent" : "var(--eg-bg-subtle, rgba(0, 0, 0, 0.06))",
                border: "none",
                borderRadius: "6px",
                padding: "7px 10px",
                fontSize: "13.5px",
                fontWeight: n ? 500 : 700,
                color: n ? "var(--eg-text-primary, #0f172a)" : "var(--eg-color-primary, #b8860b)",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              },
              children: /* @__PURE__ */ r("span", { children: "All Topics" })
            }
          ) }),
          e.map((s) => {
            const d = (n == null ? void 0 : n.toLowerCase()) === s.name.toLowerCase();
            return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                onClick: () => a && a(s.name),
                style: {
                  width: "100%",
                  textAlign: "left",
                  background: d ? "var(--eg-bg-subtle, rgba(0, 0, 0, 0.06))" : "transparent",
                  border: "none",
                  borderRadius: "6px",
                  padding: "7px 10px",
                  fontSize: "13.5px",
                  fontWeight: d ? 700 : 500,
                  color: d ? "var(--eg-color-primary, #b8860b)" : "var(--eg-text-primary, #0f172a)",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                },
                children: [
                  /* @__PURE__ */ r("span", { children: s.name }),
                  /* @__PURE__ */ r(
                    "span",
                    {
                      style: {
                        fontSize: "11px",
                        background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.06))",
                        padding: "2px 7px",
                        borderRadius: "999px",
                        color: "var(--eg-text-muted, #64748b)"
                      },
                      children: s.count
                    }
                  )
                ]
              }
            ) }, s.name);
          })
        ] })
      ]
    }
  ),
  t && t.length > 0 && /* @__PURE__ */ p(
    "div",
    {
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "12px",
        padding: "18px",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))"
      },
      children: [
        /* @__PURE__ */ r(
          "h4",
          {
            style: {
              margin: "0 0 14px",
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              color: "var(--eg-text-muted, #64748b)"
            },
            children: "Recent Articles"
          }
        ),
        /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "12px" }, children: t.slice(0, 5).map((s) => /* @__PURE__ */ r(
          "div",
          {
            onClick: () => l && l(s),
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
              cursor: l ? "pointer" : "default",
              textDecoration: "none"
            },
            children: /* @__PURE__ */ p("div", { style: { flex: "1 1 auto" }, children: [
              /* @__PURE__ */ r(
                "h5",
                {
                  style: {
                    margin: "0 0 4px",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--eg-text-primary, #0f172a)",
                    lineHeight: 1.35
                  },
                  children: s.title
                }
              ),
              /* @__PURE__ */ r("span", { style: { fontSize: "11.5px", color: "var(--eg-text-muted, #94a3b8)" }, children: s.date })
            ] })
          },
          s.id
        )) })
      ]
    }
  )
] }), nd = ({
  posts: e,
  pageSize: t = 6,
  currentPage: n,
  showExcerpt: i = !1,
  fallbackImageUrl: o,
  onPageChange: a,
  onSelectPost: l
}) => {
  const [s, d] = M(1), c = n !== void 0 ? n : s, g = Math.max(1, Math.ceil(e.length / t)), u = (f) => {
    const x = Math.max(1, Math.min(g, f));
    a ? a(x) : d(x);
  }, h = ie(() => {
    const f = (c - 1) * t;
    return e.slice(f, f + t);
  }, [e, c, t]), m = ie(() => {
    if (g <= 5)
      return Array.from({ length: g }, (x, k) => k + 1);
    const f = [];
    return c <= 3 ? f.push(1, 2, 3, "...", g) : c >= g - 2 ? f.push(1, "...", g - 2, g - 1, g) : f.push(1, "...", c, "...", g), f;
  }, [g, c]);
  return /* @__PURE__ */ p("div", { children: [
    h.length === 0 ? /* @__PURE__ */ r("div", { style: { padding: "60px 20px", textAlign: "center", color: "var(--eg-text-muted, #94a3b8)" }, children: "No articles match your criteria." }) : /* @__PURE__ */ r(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
          gap: "clamp(16px, 2.5vw, 24px)"
        },
        children: h.map((f) => /* @__PURE__ */ r(
          ys,
          {
            post: f,
            showExcerpt: i,
            fallbackImageUrl: o,
            onSelect: l
          },
          f.id
        ))
      }
    ),
    g > 1 && /* @__PURE__ */ p(
      "div",
      {
        className: "eg-pagination-controls",
        style: {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "6px",
          marginTop: "32px"
        },
        children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: c === 1,
              onClick: () => u(c - 1),
              style: {
                padding: "7px 12px",
                borderRadius: "6px",
                border: "1px solid var(--eg-border-default, rgba(0,0,0,0.12))",
                background: "var(--eg-bg-surface, #ffffff)",
                color: "var(--eg-text-primary, #0f172a)",
                fontSize: "13px",
                fontWeight: 600,
                cursor: c === 1 ? "not-allowed" : "pointer",
                opacity: c === 1 ? 0.5 : 1
              },
              children: "« Prev"
            }
          ),
          m.map((f, x) => {
            if (f === "...")
              return /* @__PURE__ */ r(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minWidth: "24px",
                    height: "34px",
                    color: "var(--eg-text-muted, #94a3b8)",
                    fontWeight: 700,
                    userSelect: "none"
                  },
                  children: "…"
                },
                `ellipsis-${x}`
              );
            const k = Number(f), v = k === c;
            return /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => u(k),
                style: {
                  minWidth: "34px",
                  height: "34px",
                  padding: "0 8px",
                  borderRadius: "6px",
                  border: v ? "1px solid var(--eg-color-primary, #b8860b)" : "1px solid var(--eg-border-default, rgba(0,0,0,0.12))",
                  background: v ? "var(--eg-color-primary, #b8860b)" : "var(--eg-bg-surface, #ffffff)",
                  color: v ? "#ffffff" : "var(--eg-text-primary, #0f172a)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer"
                },
                children: k
              },
              k
            );
          }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: c === g,
              onClick: () => u(c + 1),
              style: {
                padding: "7px 12px",
                borderRadius: "6px",
                border: "1px solid var(--eg-border-default, rgba(0,0,0,0.12))",
                background: "var(--eg-bg-surface, #ffffff)",
                color: "var(--eg-text-primary, #0f172a)",
                fontSize: "13px",
                fontWeight: 600,
                cursor: c === g ? "not-allowed" : "pointer",
                opacity: c === g ? 0.5 : 1
              },
              children: "Next »"
            }
          )
        ]
      }
    )
  ] });
};
function bs(e) {
  if (e == null || isNaN(e) || e <= 0) return "";
  const t = ["B", "KB", "MB", "GB"], n = Math.floor(Math.log(e) / Math.log(1024));
  return `${(e / Math.pow(1024, n)).toFixed(n === 0 ? 0 : 1)} ${t[n] || "MB"}`;
}
function vs(e) {
  if (!e) return "Recent";
  try {
    const t = new Date(e);
    return isNaN(t.getTime()) ? e : t.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  } catch {
    return e;
  }
}
function ws(e) {
  const t = e.toLowerCase();
  return t.endsWith(".exe") || t.endsWith(".msi") || t.endsWith(".zip") && (t.includes("win") || t.includes("windows")) ? "windows" : t.endsWith(".appimage") || t.endsWith(".tar.gz") || t.endsWith(".deb") || t.endsWith(".rpm") ? "linux" : t.endsWith(".dmg") || t.endsWith(".zip") && (t.includes("mac") || t.includes("darwin")) ? "macos" : t.includes("checksum") || t.includes("sha256") || t.endsWith(".txt") || t.endsWith(".asc") ? "checksum" : t.endsWith(".zip") ? "windows" : "other";
}
function ks(e) {
  if (!e) return [];
  const t = e.split(/\r?\n/), n = [];
  for (const i of t) {
    const o = i.trim(), a = o.match(/^[-*•]\s+(.*)$/) || o.match(/^\d+\.\s+(.*)$/);
    if (a && a[1]) {
      const l = a[1].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim();
      l.length > 5 && !l.startsWith("http") && n.push(l);
    }
    if (n.length >= 8) break;
  }
  return n;
}
function Ss(e) {
  const t = (e || "").trim().toUpperCase();
  return t.includes("ENHANC") ? "ENHANCEMENT" : t.includes("OPT") ? "OPTIMIZATION" : t.includes("FEAT") ? "FEATURE" : t.includes("BUG") || t.includes("FIX") || t.includes("REPAIR") ? "BUG-FIX" : t.includes("SEC") ? "SECURITY" : t.includes("APP") ? "APP" : t.includes("MAINT") ? "MAINTENANCE" : "ENHANCEMENT";
}
async function $n(e, t = {}) {
  const n = e.replace(/^https?:\/\/github\.com\//, "").replace(/\/$/, ""), i = n.replace(/[^a-zA-Z0-9_-]/g, "_"), o = t.cacheKey || `eg_gh_releases_${i}`, a = `${o}_time`, l = `eg_gh_ratelimit_${i}`, s = t.cacheTtlMs ?? 15 * 60 * 1e3;
  if (!t.forceRefresh && typeof window < "u") {
    try {
      const d = localStorage.getItem(a), c = localStorage.getItem(o);
      if (d && c && Date.now() - Number(d) < s) {
        const g = JSON.parse(c);
        if (Array.isArray(g) && g.length > 0)
          return g;
      }
    } catch {
    }
    try {
      const d = localStorage.getItem(l);
      if (d && Date.now() < Number(d)) {
        const c = localStorage.getItem(o);
        if (c) {
          const g = JSON.parse(c);
          if (Array.isArray(g) && g.length > 0) return g;
        }
      }
    } catch {
    }
  }
  try {
    const d = await fetch(`https://api.github.com/repos/${n}/releases`, {
      headers: { Accept: "application/vnd.github.v3+json" }
    });
    if (d.ok) {
      const c = await d.json();
      if (Array.isArray(c)) {
        const u = (t.filterPrereleases ? c.filter((h) => !h.prerelease) : c).map((h, m) => {
          const f = h.tag_name || "", x = f.replace(/^v/, ""), k = ks(h.body), v = Array.isArray(h.assets) ? h.assets.map((C) => {
            const $ = ws(C.name), _ = C.name.toLowerCase().endsWith(".exe") || C.name.toLowerCase().endsWith(".msi") || C.name.toLowerCase().endsWith(".dmg") || C.name.toLowerCase().endsWith(".appimage"), S = C.name.toLowerCase().endsWith(".zip") || C.name.toLowerCase().endsWith(".tar.gz");
            return {
              name: C.name,
              size: C.size,
              browser_download_url: C.browser_download_url,
              contentType: C.content_type,
              platform: $,
              isInstaller: _,
              isArchive: S
            };
          }) : [], y = n.split("/")[1] || n, b = (h.body || "").replace(/<!--[\s\S]*?-->/g, "").trim();
          return {
            id: String(h.id || f),
            version: x,
            title: h.name || `${y} ${f}`,
            date: vs(h.published_at || h.created_at),
            timestamp: h.published_at ? new Date(h.published_at).getTime() : Date.now(),
            type: "release",
            category: m === 0 ? "FEATURE" : "ENHANCEMENT",
            badge: m === 0 ? "Latest Release" : "Release",
            description: b ? b.slice(0, 260) + (b.length > 260 ? "..." : "") : `Official GitHub release for ${y} ${f}.`,
            highlights: k,
            link: h.html_url,
            linkText: "View on GitHub →",
            rawBody: b,
            assets: v,
            htmlUrl: h.html_url,
            isLatest: m === 0,
            prerelease: h.prerelease
          };
        });
        if (typeof window < "u" && u.length > 0)
          try {
            localStorage.setItem(o, JSON.stringify(u)), localStorage.setItem(a, String(Date.now())), localStorage.removeItem(l);
          } catch {
          }
        return u;
      }
    } else if ((d.status === 403 || d.status === 429) && typeof window < "u")
      try {
        localStorage.setItem(l, String(Date.now() + 15 * 60 * 1e3));
      } catch {
      }
  } catch (d) {
    console.warn(`[updatesService] Live GitHub releases fetch failed for ${n}:`, d);
  }
  if (typeof window < "u")
    try {
      const d = localStorage.getItem(o);
      if (d) {
        const c = JSON.parse(d);
        if (Array.isArray(c) && c.length > 0) return c;
      }
    } catch {
    }
  return [];
}
async function _n(e, t = {}) {
  try {
    const n = t.forceRefresh ? `${e}${e.includes("?") ? "&" : "?"}_t=${Date.now()}` : e, i = await fetch(n);
    if (!i.ok)
      throw new Error(`Failed to fetch updates JSON: HTTP ${i.status}`);
    const o = await i.json();
    return (Array.isArray(o) ? o : o && Array.isArray(o.updates) ? o.updates : []).map((l, s) => {
      const d = String(l.id || `update-${s}`), c = (l.type || "website").toLowerCase(), g = Ss(l.category || l.badge), u = typeof l.link == "string" && l.link.startsWith("http");
      let h = "Release Notes →";
      return c === "app" ? h = u ? "Open Application ↗" : "Open Application →" : c === "website" && (h = "Release Notes →"), {
        id: d,
        version: l.version ? String(l.version).replace(/^v/, "") : void 0,
        title: l.title || `Update ${d}`,
        date: l.date || "Recent",
        type: c,
        category: g,
        icon: l.icon || (g === "BUG-FIX" ? "tool" : g === "FEATURE" ? "star" : g === "OPTIMIZATION" ? "speedometer" : g === "APP" ? "grid" : "sparkles"),
        badge: l.badge || (s === 0 ? "New" : void 0),
        description: l.description || "",
        highlights: Array.isArray(l.highlights) ? l.highlights : void 0,
        link: l.link || "#",
        linkText: l.linkText || h,
        target: l.target,
        rawBody: l.rawBody || l.description,
        isLatest: s === 0
      };
    });
  } catch (n) {
    return console.warn(`[updatesService] Failed to load updates JSON from ${e}:`, n), [];
  }
}
async function Cs(e) {
  const { updatesUrl: t, githubRepo: n, preferGitHub: i = !1, cacheTtlMs: o, forceRefresh: a } = e;
  if (i && n) {
    const l = await $n(n, { cacheTtlMs: o, forceRefresh: a });
    return l.length > 0 ? l : t ? _n(t, { forceRefresh: a }) : [];
  }
  if (t) {
    const l = await _n(t, { forceRefresh: a });
    if (l.length > 0) return l;
  }
  return n ? $n(n, { cacheTtlMs: o, forceRefresh: a }) : [];
}
function As(e, t) {
  const n = (e || t || "").toLowerCase();
  return n.includes("enhanc") || n.includes("spark") ? /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ r("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }),
    /* @__PURE__ */ r("path", { d: "M20 3v4" }),
    /* @__PURE__ */ r("path", { d: "M22 5h-4" }),
    /* @__PURE__ */ r("path", { d: "M4 17v2" }),
    /* @__PURE__ */ r("path", { d: "M5 18H3" })
  ] }) : n.includes("opt") || n.includes("speed") || n.includes("gauge") ? /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ r("path", { d: "m12 14 4-4" }),
    /* @__PURE__ */ r("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
  ] }) : n.includes("feat") || n.includes("star") ? /* @__PURE__ */ r("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ r("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }) }) : n.includes("bug") || n.includes("fix") || n.includes("tool") || n.includes("wrench") ? /* @__PURE__ */ r("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ r("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }) }) : n.includes("app") || n.includes("grid") ? /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ r("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1.5" }),
    /* @__PURE__ */ r("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1.5" }),
    /* @__PURE__ */ r("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1.5" }),
    /* @__PURE__ */ r("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1.5" })
  ] }) : n.includes("sec") || n.includes("shield") ? /* @__PURE__ */ r("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ r("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }) }) : /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ r("line", { x1: "12", y1: "16", x2: "12", y2: "12" }),
    /* @__PURE__ */ r("line", { x1: "12", y1: "8", x2: "12.01", y2: "8" })
  ] });
}
function Is(e) {
  const t = (e || "").toUpperCase();
  return t.includes("ENHANC") ? { color: "#0284c7", bg: "rgba(2, 132, 199, 0.12)", border: "rgba(2, 132, 199, 0.28)" } : t.includes("OPT") ? { color: "#2563eb", bg: "rgba(37, 99, 235, 0.12)", border: "rgba(37, 99, 235, 0.28)" } : t.includes("FEAT") ? { color: "#d97706", bg: "rgba(217, 119, 6, 0.12)", border: "rgba(217, 119, 6, 0.28)" } : t.includes("BUG") || t.includes("FIX") ? { color: "#059669", bg: "rgba(5, 150, 105, 0.12)", border: "rgba(5, 150, 105, 0.28)" } : t.includes("SEC") ? { color: "#dc2626", bg: "rgba(220, 38, 38, 0.12)", border: "rgba(220, 38, 38, 0.28)" } : t.includes("APP") ? { color: "#7c3aed", bg: "rgba(124, 58, 237, 0.12)", border: "rgba(124, 58, 237, 0.28)" } : { color: "#64748b", bg: "rgba(100, 116, 139, 0.12)", border: "rgba(100, 116, 139, 0.28)" };
}
const id = ({
  updates: e,
  title: t,
  subtitle: n,
  filterTabs: i,
  defaultFilter: o = "all",
  showFilterCounts: a = !0,
  showSearch: l = !0,
  searchPlaceholder: s = "Search updates & releases...",
  onNavigate: d,
  onUpdateClick: c,
  seenStorageKey: g = "eg_seen_updates",
  emptyMessage: u = "No updates found matching your criteria.",
  getActionLabel: h,
  className: m = "",
  style: f = {}
}) => {
  const [x, k] = M(o), [v, y] = M(""), b = ie(() => {
    if (i && i.length > 0) return i;
    const S = e.some((T) => (T.type || "").toLowerCase() === "website"), z = e.some((T) => (T.type || "").toLowerCase() === "app");
    return S || z ? [
      { id: "all", label: "All Updates", filter: () => !0 },
      { id: "website", label: "Website", filter: (T) => (T.type || "").toLowerCase() === "website" },
      { id: "app", label: "Apps", filter: (T) => (T.type || "").toLowerCase() === "app" }
    ] : [{ id: "all", label: "All Updates", filter: () => !0 }];
  }, [i, e]), C = ie(() => {
    const S = {};
    return b.forEach((z) => {
      z.id === "all" ? S[z.id] = e.length : z.filter ? S[z.id] = e.filter(z.filter).length : S[z.id] = e.filter((T) => (T.type || T.category || "").toLowerCase() === z.id.toLowerCase()).length;
    }), S;
  }, [b, e]), $ = ie(() => {
    let S = e;
    const z = b.find((T) => T.id === x);
    if (z && z.id !== "all" && (z.filter ? S = S.filter(z.filter) : S = S.filter((T) => (T.type || T.category || "").toLowerCase() === z.id.toLowerCase())), v.trim()) {
      const T = v.toLowerCase();
      S = S.filter(
        (H) => H.title.toLowerCase().includes(T) || H.version && H.version.toLowerCase().includes(T) || H.description && H.description.toLowerCase().includes(T) || H.category && H.category.toLowerCase().includes(T) || Array.isArray(H.highlights) && H.highlights.some((B) => B.toLowerCase().includes(T))
      );
    }
    return S;
  }, [e, b, x, v]), _ = ve(
    (S, z) => {
      if (c && c(z), typeof window < "u" && z.id)
        try {
          const H = localStorage.getItem(g), B = H ? JSON.parse(H) : [];
          B.includes(z.id) || (B.push(z.id), localStorage.setItem(g, JSON.stringify(B)));
        } catch {
        }
      const T = z.link;
      T && !T.startsWith("http://") && !T.startsWith("https://") && d && (S.preventDefault(), d(T));
    },
    [d, c, g]
  );
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-updates-timeline-container ${m}`,
      style: {
        maxWidth: "920px",
        margin: "0 auto",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        ...f
      },
      children: [
        (t || n) && /* @__PURE__ */ p("div", { style: { textAlign: "center", marginBottom: "32px" }, children: [
          t && /* @__PURE__ */ r(
            "h1",
            {
              style: {
                fontSize: "var(--eg-text-3xl, 2.2rem)",
                fontWeight: 800,
                color: "var(--eg-text-primary, #0f172a)",
                margin: "0 0 10px",
                letterSpacing: "-0.5px"
              },
              children: t
            }
          ),
          n && /* @__PURE__ */ r(
            "p",
            {
              style: {
                fontSize: "var(--eg-text-base, 1rem)",
                color: "var(--eg-text-secondary, #64748b)",
                maxWidth: "680px",
                margin: "0 auto",
                lineHeight: 1.6
              },
              children: n
            }
          )
        ] }),
        /* @__PURE__ */ p(
          "div",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              marginBottom: "32px",
              background: "var(--eg-bg-surface, #ffffff)",
              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.08))",
              borderRadius: "var(--eg-radius-xl, 16px)",
              padding: "12px 18px",
              boxShadow: "var(--eg-shadow-sm, 0 2px 6px rgba(0, 0, 0, 0.04))"
            },
            children: [
              /* @__PURE__ */ r("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" }, role: "tablist", children: b.map((S) => {
                const z = x === S.id, T = C[S.id];
                return /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": z,
                    onClick: () => k(S.id),
                    style: {
                      padding: "7px 15px",
                      borderRadius: "9999px",
                      fontSize: "13.5px",
                      fontWeight: z ? 700 : 600,
                      border: z ? "1px solid var(--eg-color-primary, #10b981)" : "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                      background: z ? "var(--eg-color-primary, #10b981)" : "transparent",
                      color: z ? "#ffffff" : "var(--eg-text-secondary, #475569)",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.18s ease",
                      boxShadow: z ? "0 2px 8px rgba(16, 185, 129, 0.28)" : "none"
                    },
                    children: [
                      /* @__PURE__ */ r("span", { children: S.label }),
                      a && T !== void 0 && /* @__PURE__ */ p(
                        "span",
                        {
                          style: {
                            fontSize: "11.5px",
                            opacity: z ? 0.92 : 0.65,
                            fontWeight: 600
                          },
                          children: [
                            "(",
                            T,
                            ")"
                          ]
                        }
                      )
                    ]
                  },
                  S.id
                );
              }) }),
              l && /* @__PURE__ */ p("div", { style: { position: "relative", minWidth: "220px", flex: "1 1 220px", maxWidth: "320px" }, children: [
                /* @__PURE__ */ p(
                  "svg",
                  {
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "var(--eg-text-muted, #94a3b8)",
                    strokeWidth: "2.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    style: { position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" },
                    children: [
                      /* @__PURE__ */ r("circle", { cx: "11", cy: "11", r: "8" }),
                      /* @__PURE__ */ r("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })
                    ]
                  }
                ),
                /* @__PURE__ */ r(
                  "input",
                  {
                    type: "text",
                    value: v,
                    onChange: (S) => y(S.target.value),
                    placeholder: s,
                    style: {
                      width: "100%",
                      padding: "8px 12px 8px 34px",
                      borderRadius: "8px",
                      border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
                      background: "var(--eg-bg-canvas, #f8fafc)",
                      color: "var(--eg-text-primary, #0f172a)",
                      fontSize: "13px",
                      outline: "none",
                      boxSizing: "border-box",
                      transition: "border-color 0.15s ease"
                    }
                  }
                )
              ] })
            ]
          }
        ),
        $.length === 0 && /* @__PURE__ */ p(
          "div",
          {
            style: {
              textAlign: "center",
              padding: "60px 20px",
              background: "var(--eg-bg-surface, #ffffff)",
              borderRadius: "16px",
              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.08))",
              color: "var(--eg-text-muted, #94a3b8)"
            },
            children: [
              /* @__PURE__ */ p("svg", { width: "40", height: "40", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", style: { margin: "0 auto 12px", opacity: 0.5 }, children: [
                /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
                /* @__PURE__ */ r("line", { x1: "8", y1: "12", x2: "16", y2: "12" })
              ] }),
              /* @__PURE__ */ r("p", { style: { margin: 0, fontSize: "15px", fontWeight: 600 }, children: u })
            ]
          }
        ),
        /* @__PURE__ */ p("div", { style: { position: "relative", paddingLeft: "32px" }, children: [
          $.length > 0 && /* @__PURE__ */ r(
            "div",
            {
              style: {
                position: "absolute",
                left: "12px",
                top: "12px",
                bottom: "24px",
                width: "2px",
                background: "var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                zIndex: 0
              }
            }
          ),
          $.map((S, z) => {
            const T = Is(S.category || S.badge), H = As(S.category, S.icon), B = !!(S.link && S.link.startsWith("http"));
            let D = S.linkText;
            if (h)
              D = h(S);
            else if (!D) {
              const Z = (S.type || "").toLowerCase();
              Z === "app" ? D = B ? "Open Application ↗" : "Open Application →" : Z === "website" ? D = "Release Notes →" : D = B ? "View on GitHub →" : "View Details →";
            }
            return /* @__PURE__ */ p(
              "article",
              {
                id: S.version ? `v-${S.version}` : void 0,
                style: {
                  position: "relative",
                  marginBottom: "36px",
                  zIndex: 1
                },
                children: [
                  /* @__PURE__ */ r(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        left: "-32px",
                        top: "16px",
                        width: "26px",
                        height: "26px",
                        borderRadius: "50%",
                        background: T.bg,
                        color: T.color,
                        border: `2px solid ${T.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 0 4px var(--eg-bg-canvas, #f8fafc)",
                        zIndex: 2
                      },
                      children: /* @__PURE__ */ r("div", { style: { transform: "scale(0.65)" }, children: H })
                    }
                  ),
                  /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        background: "var(--eg-bg-surface, #ffffff)",
                        border: S.isLatest ? "1.5px solid var(--eg-color-primary, #10b981)" : "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.08))",
                        borderRadius: "var(--eg-radius-xl, 16px)",
                        padding: "24px 28px",
                        boxShadow: S.isLatest ? "0 6px 20px rgba(16, 185, 129, 0.08)" : "var(--eg-shadow-sm, 0 2px 6px rgba(0, 0, 0, 0.03))",
                        transition: "transform 0.2s ease, box-shadow 0.2s ease"
                      },
                      children: [
                        /* @__PURE__ */ p(
                          "div",
                          {
                            style: {
                              display: "flex",
                              flexWrap: "wrap",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "12px",
                              marginBottom: "14px",
                              paddingBottom: "12px",
                              borderBottom: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.06))"
                            },
                            children: [
                              /* @__PURE__ */ p("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }, children: [
                                /* @__PURE__ */ r(
                                  "span",
                                  {
                                    style: {
                                      padding: "3px 10px",
                                      borderRadius: "6px",
                                      fontSize: "11px",
                                      fontWeight: 700,
                                      textTransform: "uppercase",
                                      letterSpacing: "0.6px",
                                      color: T.color,
                                      background: T.bg,
                                      border: `1px solid ${T.border}`
                                    },
                                    children: S.category || "UPDATE"
                                  }
                                ),
                                S.version && /* @__PURE__ */ p(
                                  "span",
                                  {
                                    style: {
                                      fontSize: "14px",
                                      fontWeight: 800,
                                      color: "var(--eg-text-primary, #0f172a)",
                                      letterSpacing: "-0.2px"
                                    },
                                    children: [
                                      "v",
                                      S.version
                                    ]
                                  }
                                ),
                                S.isLatest && /* @__PURE__ */ r(Je, { variant: "success", size: "sm", children: "Latest Release" }),
                                S.type && /* @__PURE__ */ p(
                                  "span",
                                  {
                                    style: {
                                      fontSize: "11.5px",
                                      fontWeight: 600,
                                      color: "var(--eg-text-muted, #94a3b8)",
                                      textTransform: "capitalize"
                                    },
                                    children: [
                                      "• ",
                                      S.type === "website" ? "Core Website" : S.type === "app" ? "Application" : S.type
                                    ]
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ p(
                                "time",
                                {
                                  style: {
                                    fontSize: "12.5px",
                                    color: "var(--eg-text-muted, #94a3b8)",
                                    fontWeight: 500,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "5px"
                                  },
                                  children: [
                                    /* @__PURE__ */ p("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                                      /* @__PURE__ */ r("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
                                      /* @__PURE__ */ r("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
                                      /* @__PURE__ */ r("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
                                      /* @__PURE__ */ r("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
                                    ] }),
                                    S.date
                                  ]
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ r(
                          "h3",
                          {
                            style: {
                              fontSize: "1.25rem",
                              fontWeight: 700,
                              color: "var(--eg-text-primary, #0f172a)",
                              margin: "0 0 10px",
                              lineHeight: 1.4
                            },
                            children: S.title
                          }
                        ),
                        S.description && /* @__PURE__ */ r(
                          "p",
                          {
                            style: {
                              fontSize: "14px",
                              color: "var(--eg-text-secondary, #475569)",
                              lineHeight: 1.65,
                              margin: "0 0 16px"
                            },
                            children: S.description
                          }
                        ),
                        Array.isArray(S.highlights) && S.highlights.length > 0 && /* @__PURE__ */ r(
                          "div",
                          {
                            style: {
                              background: "var(--eg-bg-canvas, rgba(0, 0, 0, 0.02))",
                              borderRadius: "8px",
                              padding: "12px 18px",
                              marginBottom: "16px",
                              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.05))"
                            },
                            children: /* @__PURE__ */ r(
                              "ul",
                              {
                                style: {
                                  margin: 0,
                                  paddingLeft: "16px",
                                  fontSize: "13.5px",
                                  color: "var(--eg-text-secondary, #475569)",
                                  lineHeight: 1.7,
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "4px"
                                },
                                children: S.highlights.map((Z, V) => /* @__PURE__ */ r("li", { children: Z }, V))
                              }
                            )
                          }
                        ),
                        Array.isArray(S.assets) && S.assets.length > 0 && /* @__PURE__ */ p(
                          "div",
                          {
                            style: {
                              background: "var(--eg-bg-canvas, rgba(0, 0, 0, 0.02))",
                              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.08))",
                              borderRadius: "10px",
                              padding: "10px 14px",
                              marginBottom: "16px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              flexWrap: "wrap",
                              gap: "8px"
                            },
                            children: [
                              /* @__PURE__ */ p("span", { style: { fontSize: "12px", fontWeight: 700, color: "var(--eg-text-muted, #94a3b8)" }, children: [
                                "Download Binaries (",
                                S.version ? `v${S.version}` : "Release",
                                "):"
                              ] }),
                              /* @__PURE__ */ r("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px" }, children: S.assets.map((Z) => {
                                const V = bs(Z.size), W = Z.platform === "windows" ? "primary" : Z.platform === "checksum" ? "neutral" : "info";
                                return /* @__PURE__ */ r(
                                  "a",
                                  {
                                    href: Le(Z.browser_download_url),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    style: { textDecoration: "none" },
                                    children: /* @__PURE__ */ p(Je, { variant: W, size: "sm", children: [
                                      /* @__PURE__ */ r("span", { children: Z.name }),
                                      V && /* @__PURE__ */ p("span", { style: { opacity: 0.75, fontSize: "10.5px" }, children: [
                                        "(",
                                        V,
                                        ")"
                                      ] })
                                    ] })
                                  },
                                  Z.name
                                );
                              }) })
                            ]
                          }
                        ),
                        S.link && /* @__PURE__ */ r("div", { style: { display: "flex", justifyContent: "flex-start", marginTop: "12px" }, children: /* @__PURE__ */ r(
                          "a",
                          {
                            href: Le(S.link),
                            target: B ? "_blank" : void 0,
                            rel: B ? "noopener noreferrer" : void 0,
                            onClick: (Z) => _(Z, S),
                            style: { textDecoration: "none" },
                            children: /* @__PURE__ */ r(Br, { variant: "secondary", size: "sm", children: D })
                          }
                        ) })
                      ]
                    }
                  )
                ]
              },
              S.id || z
            );
          })
        ] })
      ]
    }
  );
}, od = ({
  articles: e,
  defaultArticleId: t,
  className: n = "",
  style: i = {}
}) => {
  var X;
  const [o, a] = M(t || ((X = e[0]) == null ? void 0 : X.id) || ""), [l, s] = M(""), [d, c] = M({}), [g, u] = M(!1), [h, m] = M(!1), [f, x] = M(!1), [k, v] = M(null), y = Te(null), b = (W) => {
    v(W), setTimeout(() => v(null), 2500);
  };
  fe(() => {
    const W = () => {
      window.innerWidth > 900 && x(!1);
    };
    return window.addEventListener("resize", W), () => window.removeEventListener("resize", W);
  }, []), fe(() => {
    const W = (N) => {
      N.key === "Escape" && (x(!1), m(!1));
    };
    return window.addEventListener("keydown", W), () => window.removeEventListener("keydown", W);
  }, []), fe(() => {
    if (f) {
      const W = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = W;
      };
    }
  }, [f]);
  const C = ie(() => {
    const W = {};
    return e.forEach((N) => {
      const w = N.category || "General";
      W[w] || (W[w] = []), W[w].push(N);
    }), W;
  }, [e]), $ = e.findIndex((W) => W.id === o), _ = e[$] || e[0], S = $ > 0 ? e[$ - 1] : null, z = $ < e.length - 1 ? e[$ + 1] : null, T = ie(() => {
    if (!(_ != null && _.content)) return [];
    const W = _.content.split(`
`), N = [];
    return W.forEach((w) => {
      if (w.startsWith("## ") || w.startsWith("### ")) {
        const A = w.startsWith("## ") ? 2 : 3, I = w.replace(/^#{2,3}\s+/, "").trim(), R = I.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
        N.push({ level: A, text: I, id: R });
      }
    }), N;
  }, [_]), H = ie(() => _ != null && _.content ? gt(Wi(_.content)) : "", [_]);
  fe(() => {
    Bi(y.current);
  }, [H, o]);
  const B = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href), b("Documentation link copied to clipboard!");
    } catch {
      b("Failed to copy link.");
    }
  }, D = async () => {
    if (_)
      try {
        await navigator.clipboard.writeText(_.content), u(!0), b("Raw markdown copied to clipboard!"), setTimeout(() => u(!1), 2e3);
      } catch {
        b("Failed to copy raw markdown.");
      }
  }, Z = (W) => {
    c((N) => ({ ...N, [W]: !N[W] }));
  }, V = (W) => /* @__PURE__ */ p(Ne, { children: [
    /* @__PURE__ */ r("div", { style: { marginBottom: "16px" }, children: /* @__PURE__ */ r(
      "input",
      {
        type: "text",
        placeholder: "Search documentation...",
        value: l,
        onChange: (N) => s(N.target.value),
        style: {
          width: "100%",
          padding: "9px 12px",
          borderRadius: "6px",
          border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
          background: "var(--eg-bg-input, #ffffff)",
          color: "inherit",
          fontSize: "13px",
          outline: "none",
          boxSizing: "border-box"
        }
      }
    ) }),
    /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: Object.entries(C).map(([N, w]) => {
      const A = w.filter(
        (R) => R.title.toLowerCase().includes(l.toLowerCase()) || R.category.toLowerCase().includes(l.toLowerCase()) || R.tags && R.tags.some((J) => J.toLowerCase().includes(l.toLowerCase()))
      );
      if (A.length === 0) return null;
      const I = d[N];
      return /* @__PURE__ */ p("div", { children: [
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: () => Z(N),
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              background: "transparent",
              border: "none",
              padding: "4px 0",
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              color: "var(--eg-text-muted, #94a3b8)",
              cursor: "pointer",
              textAlign: "left"
            },
            children: [
              /* @__PURE__ */ r("span", { children: N }),
              /* @__PURE__ */ r("span", { style: { fontSize: "10px" }, children: I ? "▶" : "▼" })
            ]
          }
        ),
        !I && /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "3px", marginTop: "6px" }, children: A.map((R) => {
          const J = R.id === o;
          return /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => {
                a(R.id), W && x(!1), window.scrollTo({ top: 0, behavior: "smooth" });
              },
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid transparent",
                background: J ? "rgba(16, 185, 129, 0.12)" : "transparent",
                color: J ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #475569)",
                fontWeight: J ? 600 : 500,
                fontSize: "13px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s ease"
              },
              children: [
                /* @__PURE__ */ r("span", { children: R.title }),
                R.readingTime && /* @__PURE__ */ r("span", { style: { fontSize: "10px", opacity: 0.7 }, children: R.readingTime })
              ]
            },
            R.id
          );
        }) })
      ] }, N);
    }) })
  ] });
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-docs-viewer-root ${n}`.trim(),
      style: i,
      children: [
        f && /* @__PURE__ */ r(
          "div",
          {
            className: "eg-docs-drawer-backdrop",
            onClick: () => x(!1),
            style: {
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              zIndex: 99990
            }
          }
        ),
        /* @__PURE__ */ p(
          "aside",
          {
            className: `eg-docs-mobile-drawer ${f ? "open" : ""}`,
            style: {
              position: "fixed",
              top: 0,
              left: 0,
              bottom: 0,
              width: "min(340px, 86vw)",
              maxWidth: "360px",
              background: "var(--eg-bg-surface, #ffffff)",
              borderRight: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.45)",
              zIndex: 99995,
              display: f ? "flex" : "none",
              flexDirection: "column",
              overflow: "hidden"
            },
            children: [
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 18px",
                    borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
                    background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.02))"
                  },
                  children: [
                    /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                      /* @__PURE__ */ r("span", { style: { fontSize: "18px" }, children: "📑" }),
                      /* @__PURE__ */ r("span", { style: { fontWeight: 800, fontSize: "15px", color: "var(--eg-text-primary, #0f172a)" }, children: "Documentation" })
                    ] }),
                    /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => x(!1),
                        "aria-label": "Close navigation",
                        style: {
                          background: "transparent",
                          border: "none",
                          fontSize: "18px",
                          cursor: "pointer",
                          color: "var(--eg-text-secondary, #64748b)",
                          padding: "4px 8px",
                          borderRadius: "6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: "✕"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ p("div", { style: { flex: 1, overflowY: "auto", padding: "16px 18px", boxSizing: "border-box" }, children: [
                V(!0),
                T.length > 0 && /* @__PURE__ */ p("div", { style: { marginTop: "24px", paddingTop: "16px", borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))" }, children: [
                  /* @__PURE__ */ r(
                    "h5",
                    {
                      style: {
                        fontSize: "11px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.8px",
                        color: "var(--eg-text-muted, #94a3b8)",
                        margin: "0 0 10px"
                      },
                      children: "On This Page"
                    }
                  ),
                  /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: T.map((W, N) => /* @__PURE__ */ r(
                    "a",
                    {
                      href: `#${W.id}`,
                      onClick: () => x(!1),
                      style: {
                        fontSize: W.level === 2 ? "12.5px" : "11.5px",
                        padding: "4px 8px",
                        paddingLeft: W.level === 2 ? "8px" : "18px",
                        color: "var(--eg-text-secondary, #64748b)",
                        textDecoration: "none",
                        lineHeight: 1.4,
                        borderRadius: "4px"
                      },
                      children: W.text
                    },
                    N
                  )) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r(
          "aside",
          {
            className: "eg-docs-desktop-sidebar",
            style: {
              background: "var(--eg-bg-surface, #ffffff)",
              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
              borderRadius: "var(--eg-radius-lg, 12px)",
              padding: "18px 16px",
              position: "sticky",
              top: "84px",
              maxHeight: "calc(100vh - 100px)",
              overflowY: "auto",
              boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))"
            },
            children: V(!1)
          }
        ),
        /* @__PURE__ */ r(
          "main",
          {
            style: {
              background: "var(--eg-bg-surface, #ffffff)",
              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
              borderRadius: "var(--eg-radius-lg, 12px)",
              padding: "clamp(20px, 3.5vw, 48px)",
              minHeight: "600px",
              boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))",
              minWidth: 0
            },
            children: _ ? /* @__PURE__ */ p("div", { children: [
              /* @__PURE__ */ r("div", { className: "eg-docs-mobile-bar", style: { display: "none", marginBottom: "18px" }, children: /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  onClick: () => x(!0),
                  "aria-label": "Open documentation navigation menu",
                  style: {
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "11px 14px",
                    borderRadius: "8px",
                    border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
                    background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                    color: "var(--eg-text-primary, #0f172a)",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 600,
                    textAlign: "left",
                    gap: "10px",
                    boxShadow: "var(--eg-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04))",
                    boxSizing: "border-box"
                  },
                  children: [
                    /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px", minWidth: 0, overflow: "hidden" }, children: [
                      /* @__PURE__ */ p("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", style: { color: "var(--eg-color-primary, #10b981)", flexShrink: 0 }, children: [
                        /* @__PURE__ */ r("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
                        /* @__PURE__ */ r("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
                        /* @__PURE__ */ r("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
                      ] }),
                      /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "6px", minWidth: 0, overflow: "hidden" }, children: [
                        /* @__PURE__ */ r("span", { style: { fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.6px", color: "var(--eg-text-muted, #94a3b8)", flexShrink: 0, fontWeight: 700 }, children: "Topic:" }),
                        /* @__PURE__ */ r("span", { style: { fontWeight: 700, color: "var(--eg-color-primary, #10b981)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: (_ == null ? void 0 : _.title) || "Select Article" })
                      ] })
                    ] }),
                    /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: 600, color: "var(--eg-text-secondary, #475569)", flexShrink: 0 }, children: [
                      /* @__PURE__ */ r("span", { children: "Menu" }),
                      /* @__PURE__ */ r("span", { style: { fontSize: "10px" }, children: "▼" })
                    ] })
                  ]
                }
              ) }),
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                    paddingBottom: "16px",
                    marginBottom: "24px",
                    borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))"
                  },
                  children: [
                    /* @__PURE__ */ p(
                      "div",
                      {
                        style: {
                          fontSize: "12.5px",
                          color: "var(--eg-text-muted, #94a3b8)",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ r("span", { children: "Docs" }),
                          /* @__PURE__ */ r("span", { children: "/" }),
                          /* @__PURE__ */ r("span", { children: _.category }),
                          /* @__PURE__ */ r("span", { children: "/" }),
                          /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-primary, #10b981)", fontWeight: 600 }, children: _.title })
                        ]
                      }
                    ),
                    /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                      /* @__PURE__ */ p(
                        "button",
                        {
                          type: "button",
                          onClick: B,
                          style: {
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
                            background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                            color: "var(--eg-text-secondary, #475569)",
                            fontSize: "12px",
                            fontWeight: 600,
                            cursor: "pointer"
                          },
                          title: "Copy link to document",
                          children: [
                            /* @__PURE__ */ p("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ r("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                              /* @__PURE__ */ r("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                            ] }),
                            /* @__PURE__ */ r("span", { children: "Share" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ p(
                        "button",
                        {
                          type: "button",
                          onClick: () => m(!0),
                          style: {
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.15))",
                            background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                            color: "var(--eg-text-secondary, #475569)",
                            fontSize: "12px",
                            fontWeight: 600,
                            cursor: "pointer"
                          },
                          title: "View raw Markdown source",
                          children: [
                            /* @__PURE__ */ p("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ r("polyline", { points: "16 18 22 12 16 6" }),
                              /* @__PURE__ */ r("polyline", { points: "8 6 2 12 8 18" })
                            ] }),
                            /* @__PURE__ */ r("span", { children: "View Raw" })
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ r(
                "div",
                {
                  ref: y,
                  className: "eg-markdown-content",
                  dangerouslySetInnerHTML: { __html: H },
                  style: {
                    fontSize: "15.5px",
                    lineHeight: 1.75,
                    color: "var(--eg-text-secondary, #334155)"
                  }
                }
              ),
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    marginTop: "48px",
                    paddingTop: "24px",
                    borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "16px"
                  },
                  children: [
                    S ? /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          a(S.id), window.scrollTo({ top: 0, behavior: "smooth" });
                        },
                        style: {
                          padding: "12px 18px",
                          borderRadius: "8px",
                          border: "1px solid var(--eg-border-default, rgba(0,0,0,0.1))",
                          background: "transparent",
                          cursor: "pointer",
                          textAlign: "left"
                        },
                        children: [
                          /* @__PURE__ */ r("div", { style: { fontSize: "11px", color: "#94a3b8", textTransform: "uppercase" }, children: "← Previous" }),
                          /* @__PURE__ */ r("div", { style: { fontSize: "13.5px", fontWeight: 700, color: "var(--eg-color-primary, #10b981)" }, children: S.title })
                        ]
                      }
                    ) : /* @__PURE__ */ r("div", {}),
                    z ? /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          a(z.id), window.scrollTo({ top: 0, behavior: "smooth" });
                        },
                        style: {
                          padding: "12px 18px",
                          borderRadius: "8px",
                          border: "1px solid var(--eg-border-default, rgba(0,0,0,0.1))",
                          background: "transparent",
                          cursor: "pointer",
                          textAlign: "right"
                        },
                        children: [
                          /* @__PURE__ */ r("div", { style: { fontSize: "11px", color: "#94a3b8", textTransform: "uppercase" }, children: "Next →" }),
                          /* @__PURE__ */ r("div", { style: { fontSize: "13.5px", fontWeight: 700, color: "var(--eg-color-primary, #10b981)" }, children: z.title })
                        ]
                      }
                    ) : /* @__PURE__ */ r("div", {})
                  ]
                }
              )
            ] }) : /* @__PURE__ */ r("p", { style: { color: "var(--eg-text-muted, #94a3b8)" }, children: "No article selected." })
          }
        ),
        /* @__PURE__ */ p(
          "aside",
          {
            className: "eg-docs-toc",
            style: {
              position: "sticky",
              top: "84px",
              maxHeight: "calc(100vh - 100px)",
              overflowY: "auto",
              padding: "8px 12px"
            },
            children: [
              /* @__PURE__ */ r(
                "h5",
                {
                  style: {
                    fontSize: "11.5px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    color: "var(--eg-text-muted, #94a3b8)",
                    margin: "0 0 12px"
                  },
                  children: "On This Page"
                }
              ),
              T.length === 0 ? /* @__PURE__ */ r("span", { style: { fontSize: "12px", color: "#94a3b8" }, children: "Overview" }) : /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: T.map((W, N) => /* @__PURE__ */ r(
                "a",
                {
                  href: `#${W.id}`,
                  style: {
                    fontSize: W.level === 2 ? "12.5px" : "11.5px",
                    paddingLeft: W.level === 2 ? "0px" : "12px",
                    color: "var(--eg-text-secondary, #64748b)",
                    textDecoration: "none",
                    lineHeight: 1.4,
                    transition: "color 0.15s ease"
                  },
                  onMouseEnter: (w) => w.currentTarget.style.color = "var(--eg-color-primary, #10b981)",
                  onMouseLeave: (w) => w.currentTarget.style.color = "var(--eg-text-secondary, #64748b)",
                  children: W.text
                },
                N
              )) })
            ]
          }
        ),
        h && _ && /* @__PURE__ */ r(
          "div",
          {
            style: {
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(6px)",
              zIndex: 99999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px"
            },
            onClick: () => m(!1),
            children: /* @__PURE__ */ p(
              "div",
              {
                style: {
                  width: "100%",
                  maxWidth: "840px",
                  maxHeight: "85vh",
                  background: "var(--eg-bg-surface, #ffffff)",
                  border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
                  borderRadius: "14px",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden"
                },
                onClick: (W) => W.stopPropagation(),
                children: [
                  /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 20px",
                        background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                        borderBottom: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                        fontWeight: 700,
                        fontSize: "14px"
                      },
                      children: [
                        /* @__PURE__ */ p("span", { children: [
                          "Raw Markdown Source (",
                          _.title,
                          ")"
                        ] }),
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: () => m(!1),
                            style: {
                              background: "transparent",
                              border: "none",
                              fontSize: "16px",
                              cursor: "pointer",
                              color: "inherit"
                            },
                            children: "✕"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ r("div", { style: { flex: 1, padding: "16px", overflowY: "auto" }, children: /* @__PURE__ */ r(
                    "textarea",
                    {
                      style: {
                        width: "100%",
                        height: "420px",
                        backgroundColor: "#090d16",
                        color: "#e2e8f0",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "8px",
                        padding: "12px",
                        fontFamily: "var(--eg-font-mono, monospace)",
                        fontSize: "13px",
                        lineHeight: 1.5,
                        resize: "none",
                        boxSizing: "border-box"
                      },
                      readOnly: !0,
                      value: _.content
                    }
                  ) }),
                  /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        padding: "12px 20px",
                        background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.04))",
                        borderTop: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: "10px"
                      },
                      children: [
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: () => m(!1),
                            style: {
                              padding: "6px 14px",
                              borderRadius: "6px",
                              border: "1px solid var(--eg-border-default, rgba(0,0,0,0.2))",
                              background: "transparent",
                              cursor: "pointer",
                              fontSize: "13px"
                            },
                            children: "Close"
                          }
                        ),
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: D,
                            style: {
                              padding: "6px 14px",
                              borderRadius: "6px",
                              border: "none",
                              background: "var(--eg-color-primary, #10b981)",
                              color: "#ffffff",
                              fontWeight: 600,
                              cursor: "pointer",
                              fontSize: "13px"
                            },
                            children: g ? "Copied!" : "Copy Markdown"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: () => x(!0),
            className: "eg-docs-floating-menu-btn",
            "aria-label": "Open documentation topics",
            children: [
              /* @__PURE__ */ p("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ r("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
                /* @__PURE__ */ r("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
                /* @__PURE__ */ r("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
              ] }),
              /* @__PURE__ */ r("span", { children: "Topics" })
            ]
          }
        ),
        k && /* @__PURE__ */ r(
          "div",
          {
            style: {
              position: "fixed",
              bottom: "24px",
              right: "24px",
              background: "var(--eg-bg-surface-elevated, #1e293b)",
              border: "1px solid var(--eg-color-primary, #10b981)",
              color: "var(--eg-color-primary, #10b981)",
              padding: "10px 18px",
              borderRadius: "8px",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
              fontSize: "13px",
              fontWeight: 600,
              zIndex: 999999
            },
            children: k
          }
        )
      ]
    }
  );
};
function Ls() {
  const e = ["+", "-", "*"], t = e[Math.floor(Math.random() * e.length)];
  let n = Math.floor(Math.random() * 9) + 1, i = Math.floor(Math.random() * 9) + 1;
  if (t === "-" && n < i) {
    const l = n;
    n = i, i = l;
  }
  let o = 0;
  return t === "+" ? o = n + i : t === "-" ? o = n - i : t === "*" && (o = n * i), {
    num1: n,
    num2: i,
    op: t,
    expected: o,
    prompt: `What is ${n} ${{ "+": "+", "-": "−", "*": "×" }[t]} ${i}?`
  };
}
function kt(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return (t >>> 0).toString(16);
}
function Ft() {
  if (typeof window > "u") return "unknown_machine";
  try {
    let e = "";
    try {
      e = localStorage.getItem("eg_client_guid") || sessionStorage.getItem("eg_client_guid") || "", e || (e = "cg_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36), localStorage.setItem("eg_client_guid", e), sessionStorage.setItem("eg_client_guid", e));
    } catch {
    }
    const t = window.screen ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth}` : "", n = typeof Intl < "u" && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : "", i = [
      navigator.userAgent || "",
      navigator.platform || "",
      navigator.language || "",
      t,
      n,
      navigator.hardwareConcurrency || "",
      e
    ].join("###");
    return kt(i);
  } catch {
    return "fallback_machine";
  }
}
function $s(e) {
  return e ? e.replace(/^angle\s*\([^,]*,\s*/i, "").replace(/,\s*opengl\s*[\d.]*\s*\)$/i, "").replace(/\b(direct3d\d*|opengl|vs_\d_\d|ps_\d_\d|d3d\d*|\/pcie\/sse\d*)\b/gi, "").replace(/\([rR]\)|\([tT][mM]\)|[®™]/g, "").replace(/[(),]/g, " ").replace(/\s+/g, " ").trim().toLowerCase() : "";
}
function Ot() {
  if (typeof window > "u") return "unknown_core_hardware";
  try {
    const e = window.screen ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth || 24}` : "", t = typeof Intl < "u" && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : "", n = (/* @__PURE__ */ new Date()).getTimezoneOffset(), i = typeof navigator < "u" ? (navigator.platform || "").replace(/\s+/g, "").toLowerCase() : "", o = typeof navigator < "u" && navigator.hardwareConcurrency || 0, a = typeof navigator < "u" && navigator.maxTouchPoints || 0, l = [e, t, n, i, o, a].join("###");
    return kt(l);
  } catch {
    return "fallback_core_hardware";
  }
}
function Vt() {
  if (typeof window > "u") return "unknown_hardware";
  try {
    const e = window.screen ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth || 24}` : "", t = typeof Intl < "u" && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : "", n = (/* @__PURE__ */ new Date()).getTimezoneOffset(), i = typeof navigator < "u" ? (navigator.platform || "").replace(/\s+/g, "").toLowerCase() : "", o = typeof navigator < "u" && navigator.hardwareConcurrency || 0, a = typeof navigator < "u" && navigator.maxTouchPoints || 0;
    let l = "";
    try {
      if (typeof document < "u") {
        const d = document.createElement("canvas"), c = d.getContext("webgl") || d.getContext("experimental-webgl");
        if (c) {
          const g = c.getExtension("WEBGL_debug_renderer_info");
          if (g) {
            const u = String(c.getParameter(g.UNMASKED_RENDERER_WEBGL) || "");
            l = $s(u);
          }
        }
      }
    } catch {
    }
    const s = [e, t, n, i, o, a, l].join("###");
    return kt(s);
  } catch {
    return "fallback_hardware";
  }
}
function Ar(e, t, n) {
  const i = (t || "").trim().toLowerCase(), o = (n || "").replace(/\D/g, ""), a = (e || "").trim().toLowerCase();
  return {
    emailHash: i ? kt(i) : "",
    phoneHash: o ? kt(o) : "",
    nameHash: a ? kt(a) : ""
  };
}
const hr = "eg_contact_submissions_v2", Tt = "eg_rl_dev_", Wt = "eg_rl_hw_", Bt = "eg_rl_hwcore_", Rt = "eg_rl_em_", Et = "eg_rl_ph_", ur = "c_rl_hw_", fr = "c_rl_hwcore_", mr = "c_rl_dev_", Dr = "c_rl_em_", jr = "c_rl_ph_";
function Ri(e = "lastMessageTime", t = 24, n = !1) {
  if (typeof window > "u") return { allowed: !0 };
  const i = typeof e == "string" ? { rateLimitKey: e, rateLimitHours: t } : e, o = i.rateLimitHours ?? 24;
  if (o <= 0) return { allowed: !0 };
  const a = Date.now(), l = o * 60 * 60 * 1e3, s = i.rateLimitKey || "lastMessageTime", d = Ft(), c = Vt(), g = Ot(), { emailHash: u, phoneHash: h } = Ar(i.name, i.email, i.contact);
  let m = 0, f = "general";
  try {
    const x = localStorage.getItem(s) || sessionStorage.getItem(s);
    if (x) {
      const k = parseInt(x, 10);
      !isNaN(k) && a - k < l && k > m && (m = k, f = "general");
    }
  } catch {
  }
  try {
    const x = `${Tt}${d}`, k = localStorage.getItem(x) || sessionStorage.getItem(x);
    if (k) {
      const v = parseInt(k, 10);
      !isNaN(v) && a - v < l && v > m && (m = v, f = "machine");
    }
  } catch {
  }
  try {
    const x = `${Wt}${c}`, k = localStorage.getItem(x) || sessionStorage.getItem(x);
    if (k) {
      const v = parseInt(k, 10);
      !isNaN(v) && a - v < l && v > m && (m = v, f = "machine");
    }
  } catch {
  }
  try {
    const x = `${Bt}${g}`, k = localStorage.getItem(x) || sessionStorage.getItem(x);
    if (k) {
      const v = parseInt(k, 10);
      !isNaN(v) && a - v < l && v > m && (m = v, f = "machine");
    }
  } catch {
  }
  if (u)
    try {
      const x = `${Rt}${u}`, k = localStorage.getItem(x) || sessionStorage.getItem(x);
      if (k) {
        const v = parseInt(k, 10);
        !isNaN(v) && a - v < l && v > m && (m = v, f = "email");
      }
    } catch {
    }
  if (h)
    try {
      const x = `${Et}${h}`, k = localStorage.getItem(x) || sessionStorage.getItem(x);
      if (k) {
        const v = parseInt(k, 10);
        !isNaN(v) && a - v < l && v > m && (m = v, f = "contact");
      }
    } catch {
    }
  try {
    const x = localStorage.getItem(hr);
    if (x) {
      const k = JSON.parse(x);
      if (Array.isArray(k))
        for (const v of k)
          !v.timestamp || a - v.timestamp >= l || ((v.machineHash && v.machineHash === d || v.hardwareHash && v.hardwareHash === c || v.hardwareCoreHash && v.hardwareCoreHash === g) && v.timestamp > m && (m = v.timestamp, f = "machine"), u && v.emailHash && v.emailHash === u && v.timestamp > m && (m = v.timestamp, f = "email"), h && v.phoneHash && v.phoneHash === h && v.timestamp > m && (m = v.timestamp, f = "contact"));
    }
  } catch {
  }
  if (m > 0) {
    const x = a - m, k = l - x, v = Math.max(1, Math.ceil(k / (60 * 60 * 1e3))), y = Math.max(1, Math.ceil(k / (60 * 1e3)));
    let b = `You have already sent a message recently. To minimize spam, please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending again.`;
    return f === "email" ? b = `A message was already submitted using this email address recently. Please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending another message.` : f === "contact" ? b = `A message was already submitted using this contact number recently. Please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending another message.` : f === "machine" && (b = `A message was already sent from this device/browser recently. To minimize spam, please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending again.`), {
      allowed: !1,
      hoursRemaining: v,
      minutesRemaining: y,
      reason: f,
      message: b
    };
  }
  return { allowed: !0 };
}
async function _s(e, t = {}) {
  if (!e || typeof e.collection != "function")
    return { allowed: !0 };
  const n = t.rateLimitHours ?? 24;
  if (n <= 0) return { allowed: !0 };
  const i = t.analyticsCollection || "visitor_analytics", o = Date.now(), a = n * 60 * 60 * 1e3, l = Vt(), s = Ot(), d = Ft(), { emailHash: c, phoneHash: g } = Ar(t.name, t.email, t.contact), u = e.collection(i), h = [
    { key: `${ur}${l}`, reason: "machine", promise: u.doc(`${ur}${l}`).get().catch(() => null) },
    { key: `${fr}${s}`, reason: "machine", promise: u.doc(`${fr}${s}`).get().catch(() => null) },
    { key: `${mr}${d}`, reason: "machine", promise: u.doc(`${mr}${d}`).get().catch(() => null) }
  ];
  c && h.push({
    key: `${Dr}${c}`,
    reason: "email",
    promise: u.doc(`${Dr}${c}`).get().catch(() => null)
  }), g && h.push({
    key: `${jr}${g}`,
    reason: "contact",
    promise: u.doc(`${jr}${g}`).get().catch(() => null)
  });
  let m = 0, f = "machine";
  try {
    const x = await Promise.all(h.map((k) => k.promise));
    for (let k = 0; k < x.length; k++) {
      const v = x[k];
      if (v && (typeof v.exists == "function" ? v.exists() : v.exists)) {
        const y = v.data() || {}, b = typeof y.timestamp == "number" ? y.timestamp : 0;
        b > 0 && o - b < a && b > m && (m = b, f = h[k].reason);
      }
    }
  } catch {
    return { allowed: !0 };
  }
  if (m > 0) {
    const x = o - m, k = a - x, v = Math.max(1, Math.ceil(k / (60 * 60 * 1e3))), y = Math.max(1, Math.ceil(k / (60 * 1e3)));
    let b = `You have already sent a message recently. To minimize spam, please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending again.`;
    f === "email" ? b = `A message was already submitted using this email address recently. Please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending another message.` : f === "contact" ? b = `A message was already submitted using this contact number recently. Please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending another message.` : f === "machine" && (b = `A message was already sent from this device/browser recently. To minimize spam, please wait approximately ${v} hour${v === 1 ? "" : "s"} before sending again.`);
    try {
      wt({
        name: t.name,
        email: t.email,
        contact: t.contact
      });
    } catch {
    }
    return {
      allowed: !1,
      hoursRemaining: v,
      minutesRemaining: y,
      reason: f,
      message: b
    };
  }
  return { allowed: !0 };
}
async function Ns(e, t = {}) {
  if (!e || typeof e.collection != "function") return;
  const n = t.analyticsCollection || "visitor_analytics", i = Vt(), o = Ot(), a = Ft(), { emailHash: l, phoneHash: s } = Ar(t.name, t.email, t.contact), d = Date.now(), c = {
    timestamp: d,
    type: "contact_rate_limit",
    appName: t.appName || (typeof window < "u" ? window.location.hostname : "web-app"),
    createdAt: new Date(d).toISOString()
  }, g = e.collection(n), u = [
    g.doc(`${ur}${i}`).set(c).catch(() => {
    }),
    g.doc(`${fr}${o}`).set(c).catch(() => {
    }),
    g.doc(`${mr}${a}`).set(c).catch(() => {
    })
  ];
  l && u.push(g.doc(`${Dr}${l}`).set(c).catch(() => {
  })), s && u.push(g.doc(`${jr}${s}`).set(c).catch(() => {
  }));
  try {
    await Promise.allSettled(u);
  } catch {
  }
}
function wt(e = "lastMessageTime") {
  if (typeof window > "u") return;
  const t = typeof e == "string" ? { rateLimitKey: e } : e || {}, n = t.rateLimitKey || "lastMessageTime", i = Date.now(), o = i.toString(), a = Ft(), l = Vt(), s = Ot(), { emailHash: d, phoneHash: c, nameHash: g } = Ar(t.name, t.email, t.contact);
  try {
    localStorage.setItem(n, o), sessionStorage.setItem(n, o), localStorage.setItem(`${Tt}${a}`, o), sessionStorage.setItem(`${Tt}${a}`, o), localStorage.setItem(`${Wt}${l}`, o), sessionStorage.setItem(`${Wt}${l}`, o), localStorage.setItem(`${Bt}${s}`, o), sessionStorage.setItem(`${Bt}${s}`, o), d && (localStorage.setItem(`${Rt}${d}`, o), sessionStorage.setItem(`${Rt}${d}`, o)), c && (localStorage.setItem(`${Et}${c}`, o), sessionStorage.setItem(`${Et}${c}`, o));
    const u = localStorage.getItem(hr);
    let h = [];
    if (u)
      try {
        h = JSON.parse(u), Array.isArray(h) || (h = []);
      } catch {
        h = [];
      }
    const m = i - 48 * 60 * 60 * 1e3;
    h = h.filter((f) => f.timestamp && f.timestamp > m), h.push({
      timestamp: i,
      machineHash: a,
      hardwareHash: l,
      hardwareCoreHash: s,
      emailHash: d || void 0,
      phoneHash: c || void 0,
      nameHash: g || void 0
    }), localStorage.setItem(hr, JSON.stringify(h.slice(-30)));
  } catch {
  }
}
async function ad(e = "lastMessageTime", t, n = "visitor_analytics") {
  if (!(typeof window > "u"))
    try {
      localStorage.removeItem(e), sessionStorage.removeItem(e), localStorage.removeItem(hr);
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const o = localStorage.key(i);
        o && (o.startsWith(Tt) || o.startsWith(Wt) || o.startsWith(Bt) || o.startsWith(Rt) || o.startsWith(Et)) && localStorage.removeItem(o);
      }
      for (let i = sessionStorage.length - 1; i >= 0; i--) {
        const o = sessionStorage.key(i);
        o && (o.startsWith(Tt) || o.startsWith(Wt) || o.startsWith(Bt) || o.startsWith(Rt) || o.startsWith(Et)) && sessionStorage.removeItem(o);
      }
      if (t && typeof t.collection == "function") {
        const i = Vt(), o = Ot(), a = Ft(), l = t.collection(n);
        await Promise.allSettled([
          l.doc(`${ur}${i}`).delete().catch(() => {
          }),
          l.doc(`${fr}${o}`).delete().catch(() => {
          }),
          l.doc(`${mr}${a}`).delete().catch(() => {
          })
        ]);
      }
    } catch {
    }
}
function Nn(e, t, n, i, o, a) {
  if (!(typeof window > "u"))
    try {
      const l = "eg_offline_contact_messages", s = JSON.parse(localStorage.getItem(l) || "[]");
      s.push({
        ...e,
        name: t,
        email: n,
        contact: i,
        message: o,
        appName: a.appName || e.appName || (typeof window < "u" ? window.location.hostname : "web-app"),
        id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        userAgent: typeof navigator < "u" ? navigator.userAgent : ""
      }), localStorage.setItem(l, JSON.stringify(s.slice(-20)));
    } catch {
    }
}
async function Ei(e, t = "messages", n) {
  if (!e || typeof e.collection != "function" || typeof window > "u") return 0;
  try {
    const i = "eg_offline_contact_messages", o = localStorage.getItem(i);
    if (!o) return 0;
    const a = JSON.parse(o);
    if (!Array.isArray(a) || a.length === 0) return 0;
    let l = 0;
    const s = [];
    for (const d of a)
      try {
        const c = n ? n(d) : {
          name: d.name || "Anonymous",
          email: d.email || "",
          contact: d.contact || "",
          message: d.message || "",
          createdAt: d.createdAt ? new Date(d.createdAt) : /* @__PURE__ */ new Date()
        };
        await e.collection(t).add(c), l++;
      } catch {
        s.push(d);
      }
    return s.length === 0 ? localStorage.removeItem(i) : localStorage.setItem(i, JSON.stringify(s)), l;
  } catch {
    return 0;
  }
}
async function Ms(e, t = {}) {
  var y, b, C, $, _;
  const n = t.collectionName || "messages", i = t.rateLimitKey || "lastMessageTime", o = t.rateLimitHours ?? 24, a = t.allowLocalhostBypass ?? !1, l = Ri({
    name: e.name,
    email: e.email,
    contact: e.contact,
    rateLimitKey: i,
    rateLimitHours: o,
    allowLocalhostBypass: a
  });
  if (!l.allowed)
    return {
      success: !1,
      rateLimited: !0,
      message: l.message || "You have sent a message recently. Please try again tomorrow."
    };
  const s = (e.name || "").trim(), d = (e.email || "").trim(), c = (e.contact || "").trim(), g = (e.message || "").trim();
  if (!s || !d || !g)
    return {
      success: !1,
      message: "Please fill in all required fields (Name, Email, Message)."
    };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d) || d.length > 255)
    return {
      success: !1,
      message: "Please enter a valid email address."
    };
  const h = s.slice(0, 100), m = d.slice(0, 255), f = c.slice(0, 50), x = g.slice(0, 5e3);
  if (t.onSubmit)
    try {
      const S = await t.onSubmit({
        ...e,
        name: h,
        email: m,
        contact: f,
        message: x,
        appName: t.appName || e.appName || (typeof window < "u" ? window.location.hostname : "web-app")
      });
      return wt({
        name: h,
        email: m,
        contact: f,
        rateLimitKey: i
      }), S && typeof S == "object" && "success" in S ? S : {
        success: !0,
        message: "Thank you for reaching out! Your message has been received and we will get back to you shortly."
      };
    } catch (S) {
      return {
        success: !1,
        message: (S == null ? void 0 : S.message) || "Failed to submit inquiry via custom handler."
      };
    }
  let k = t.db;
  if (!k && t.firebaseConfig && t.firebaseConfig.apiKey)
    try {
      k = (await ut(t.firebaseConfig, t.appName)).db;
    } catch (S) {
      console.warn("[contactService] Failed to initialize Firebase with provided config:", S);
    }
  if (!k && typeof window < "u" && (k = window.db || ((b = (y = window.firebase) == null ? void 0 : y.firestore) == null ? void 0 : b.call(y)), !k && ((C = window.firebaseApp) != null && C.firestore) && (k = window.firebaseApp.firestore())), k && typeof k.collection == "function")
    try {
      const S = typeof window < "u" ? window.firebase : null, z = (_ = ($ = S == null ? void 0 : S.firestore) == null ? void 0 : $.FieldValue) != null && _.serverTimestamp ? S.firestore.FieldValue.serverTimestamp() : /* @__PURE__ */ new Date(), T = {
        name: h,
        email: m,
        contact: f,
        message: x,
        appName: t.appName || e.appName || (typeof window < "u" ? window.location.hostname : "web-app"),
        createdAt: z
      }, H = t.transformPayload ? t.transformPayload(T) : {
        name: h,
        email: m,
        contact: f,
        message: x,
        createdAt: z
      }, B = await _s(k, {
        name: h,
        email: m,
        contact: f,
        rateLimitHours: o,
        analyticsCollection: t.analyticsCollection || "visitor_analytics"
      });
      if (!B.allowed)
        return {
          success: !1,
          rateLimited: !0,
          message: B.message || "You have sent a message recently. Please try again tomorrow."
        };
      const D = await k.collection(n).add(H);
      return wt({
        name: h,
        email: m,
        contact: f,
        rateLimitKey: i
      }), Ns(k, {
        name: h,
        email: m,
        contact: f,
        appName: t.appName || e.appName,
        analyticsCollection: t.analyticsCollection || "visitor_analytics"
      }).catch(() => {
      }), Ei(k, n, t.transformPayload).catch(() => {
      }), {
        success: !0,
        docId: (D == null ? void 0 : D.id) || "submitted",
        message: "Thank you for reaching out! Your message has been received and we will get back to you shortly."
      };
    } catch (S) {
      return console.error("[contactService] Firestore write failed:", S), typeof navigator < "u" && !navigator.onLine ? (Nn(e, h, m, f, x, t), wt({
        name: h,
        email: m,
        contact: f,
        rateLimitKey: i
      }), {
        success: !0,
        offlineFallback: !0,
        message: "You appear to be offline. Your message has been saved and will be sent automatically once reconnected."
      }) : {
        success: !1,
        message: S != null && S.message ? `Failed to deliver message: ${S.message}` : "Failed to deliver message to server. Please try again later."
      };
    }
  return typeof navigator < "u" && !navigator.onLine ? (Nn(e, h, m, f, x, t), wt({
    name: h,
    email: m,
    contact: f,
    rateLimitKey: i
  }), {
    success: !0,
    offlineFallback: !0,
    message: "You appear to be offline. Your message has been saved locally and will be delivered once reconnected."
  }) : {
    success: !1,
    message: "Backend message delivery service is not configured or unavailable. Please contact us directly via email."
  };
}
const ld = ({
  title: e = "Any message?",
  subtitle: t,
  submitButtonText: n = "Send Enquiry ⮠",
  requireContactNumber: i = !0,
  enableCaptcha: o = !0,
  lazyCaptcha: a = !0,
  rateLimitHours: l = 24,
  rateLimitKey: s = "lastMessageTime",
  maxMessageLength: d = 2e3,
  firestoreCollection: c,
  analyticsCollection: g,
  db: u,
  firebaseConfig: h,
  appName: m,
  allowLocalhostBypass: f = !1,
  transformPayload: x,
  onSubmit: k,
  channels: v,
  channelsTitle: y = "Connect on Other Platforms",
  channelsSubtitle: b,
  successTitle: C = "Thank You for Contacting Us!",
  successMessage: $ = "Your message has been received. We will get back to you shortly.",
  className: _ = "",
  style: S
}) => {
  var j, O, le;
  const z = wr(), T = u || z.db, H = h || ((j = z.config) != null && j.apiKey ? z.config : void 0), B = m || (z.appName !== "web-app" ? z.appName : "web-app"), D = c || ((O = z.collections) == null ? void 0 : O.messages) || "messages", Z = g || ((le = z.collections) == null ? void 0 : le.analytics) || "visitor_analytics", [V, X] = M(""), [W, N] = M(""), [w, A] = M(""), [I, R] = M(""), [J, Q] = M(""), [P, Y] = M(null), [re, E] = M(!a), [F, G] = M(!1), [K, ne] = M(null), [ee, ye] = M(!1);
  fe(() => {
    let te = !0;
    async function se() {
      try {
        let de = T;
        !de && (H != null && H.apiKey) && (de = (await ut(H, B === "web-app" ? void 0 : B)).db), te && de && await Ei(de, D, x);
      } catch {
      }
    }
    return se(), () => {
      te = !1;
    };
  }, [T, H, B, D, x]);
  const oe = ve(() => {
    Y(Ls()), Q("");
  }, []), ae = () => {
    o && !re && (E(!0), P || oe());
  };
  fe(() => {
    o && re && !P && oe();
  }, [o, re, P, oe]);
  const he = async (te) => {
    te.preventDefault(), ne(null);
    const se = Ri({
      name: V.trim(),
      email: W.trim(),
      contact: w.trim(),
      rateLimitKey: s,
      rateLimitHours: l,
      allowLocalhostBypass: f
    });
    if (!se.allowed) {
      ne({
        type: "error",
        message: se.message || "You have sent a message recently. Please try again tomorrow."
      });
      return;
    }
    if (o) {
      if (!P) {
        oe(), ne({ type: "error", message: "Please complete the anti-spam verification challenge." });
        return;
      }
      const ge = parseInt(J.trim(), 10);
      if (isNaN(ge) || ge !== P.expected) {
        ne({ type: "error", message: "Incorrect anti-spam verification answer. Please try again." }), oe();
        return;
      }
    }
    if (!V.trim() || !W.trim() || !I.trim()) {
      ne({ type: "error", message: "Please fill in all required fields (Name, Email, Message)." });
      return;
    }
    if (i && !w.trim()) {
      ne({ type: "error", message: "Please provide a valid contact phone number." });
      return;
    }
    G(!0);
    const de = {
      name: V.trim(),
      email: W.trim(),
      contact: w.trim(),
      message: I.trim(),
      appName: B
    };
    try {
      let ge;
      k ? (ge = await k(de), ge.success && wt({
        name: V.trim(),
        email: W.trim(),
        contact: w.trim(),
        rateLimitKey: s
      })) : ge = await Ms(de, {
        collectionName: D,
        analyticsCollection: Z,
        rateLimitKey: s,
        rateLimitHours: l,
        db: T,
        firebaseConfig: H,
        appName: B,
        allowLocalhostBypass: f,
        transformPayload: x
      }), ge.success ? (ye(!0), ne({
        type: "success",
        message: ge.message || $
      }), X(""), N(""), A(""), R(""), Q(""), a && E(!1)) : (ne({
        type: "error",
        message: ge.message || "Failed to submit inquiry. Please try again later."
      }), o && oe());
    } catch (ge) {
      ne({
        type: "error",
        message: (ge == null ? void 0 : ge.message) || "An unexpected error occurred. Please try again later."
      }), o && oe();
    } finally {
      G(!1);
    }
  };
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-contact-portal ${_}`,
      style: {
        display: "grid",
        gridTemplateColumns: v && v.length > 0 ? "minmax(0, 1.4fr) minmax(0, 1fr)" : "1fr",
        gap: "32px",
        alignItems: "start",
        ...S
      },
      children: [
        /* @__PURE__ */ p("div", { className: "eg-contact-portal-card", children: [
          e && /* @__PURE__ */ r(
            "h3",
            {
              style: {
                margin: "0 0 6px",
                fontSize: "22px",
                fontWeight: 700,
                color: "var(--eg-text-primary, #0f172a)",
                letterSpacing: "-0.01em"
              },
              children: e
            }
          ),
          t && /* @__PURE__ */ r(
            "p",
            {
              style: {
                margin: "0 0 24px",
                fontSize: "14px",
                color: "var(--eg-text-muted, #64748b)",
                lineHeight: 1.55
              },
              children: t
            }
          ),
          K && /* @__PURE__ */ p(
            "div",
            {
              style: {
                padding: "12px 16px",
                borderRadius: "8px",
                marginBottom: "22px",
                fontSize: "14px",
                lineHeight: 1.5,
                fontWeight: 500,
                background: K.type === "success" ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)",
                border: `1px solid ${K.type === "success" ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
                color: K.type === "success" ? "var(--eg-color-success, #15803d)" : "var(--eg-color-danger, #b91c1c)"
              },
              children: [
                K.type === "success" ? "✓ " : "⚠️ ",
                K.message
              ]
            }
          ),
          ee ? /* @__PURE__ */ p("div", { style: { textAlign: "center", padding: "24px 0" }, children: [
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "rgba(34, 197, 94, 0.12)",
                  color: "#16a34a",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  marginBottom: "16px"
                },
                children: "✓"
              }
            ),
            /* @__PURE__ */ r("h4", { style: { margin: "0 0 8px", fontSize: "19px", fontWeight: 700, color: "var(--eg-text-primary, #0f172a)" }, children: C }),
            /* @__PURE__ */ r("p", { style: { margin: "0 0 24px", color: "var(--eg-text-secondary, #475569)", fontSize: "14.5px", lineHeight: 1.6 }, children: $ }),
            /* @__PURE__ */ r(
              Br,
              {
                variant: "outline",
                size: "md",
                onClick: () => {
                  ye(!1), ne(null), o && oe();
                },
                children: "Send Another Enquiry"
              }
            )
          ] }) : /* @__PURE__ */ p("form", { id: "contactForm", onSubmit: he, children: [
            /* @__PURE__ */ p("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ p("label", { htmlFor: "txtname", className: "eg-contact-input-label", children: [
                "Name ",
                /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
              ] }),
              /* @__PURE__ */ r(
                "input",
                {
                  id: "txtname",
                  name: "name",
                  type: "text",
                  required: !0,
                  value: V,
                  onFocus: ae,
                  onChange: (te) => X(te.target.value),
                  placeholder: "Your full name",
                  className: "eg-contact-input"
                }
              )
            ] }),
            /* @__PURE__ */ p("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ p("label", { htmlFor: "txtemail", className: "eg-contact-input-label", children: [
                "Email Address ",
                /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
              ] }),
              /* @__PURE__ */ r(
                "input",
                {
                  id: "txtemail",
                  name: "email",
                  type: "email",
                  required: !0,
                  value: W,
                  onFocus: ae,
                  onChange: (te) => N(te.target.value),
                  placeholder: "name@example.com",
                  className: "eg-contact-input"
                }
              )
            ] }),
            /* @__PURE__ */ p("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ p("label", { htmlFor: "txtcontact", className: "eg-contact-input-label", children: [
                "Contact Number ",
                i ? /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" }) : /* @__PURE__ */ r("span", { style: { fontWeight: 400, color: "var(--eg-text-muted, #94a3b8)" }, children: "(Optional)" })
              ] }),
              /* @__PURE__ */ r(
                "input",
                {
                  id: "txtcontact",
                  name: "contact",
                  type: "tel",
                  required: i,
                  maxLength: 15,
                  pattern: "[0-9+ -]*",
                  value: w,
                  onFocus: ae,
                  onChange: (te) => A(te.target.value),
                  placeholder: "Phone or mobile number",
                  className: "eg-contact-input"
                }
              )
            ] }),
            o && re && P && /* @__PURE__ */ p("div", { className: "eg-contact-captcha-box", id: "botCheckContainer", children: [
              /* @__PURE__ */ p("div", { children: [
                /* @__PURE__ */ p(
                  "label",
                  {
                    htmlFor: "txtbot",
                    style: {
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--eg-text-primary, #0f172a)",
                      marginBottom: "4px"
                    },
                    children: [
                      "Anti-Spam Verification: ",
                      P.prompt,
                      " ",
                      /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ r("span", { style: { fontSize: "11.5px", color: "var(--eg-text-muted, #94a3b8)" }, children: "Solve the arithmetic problem above to verify you are human" })
              ] }),
              /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                /* @__PURE__ */ r(
                  "input",
                  {
                    id: "txtbot",
                    name: "botAnswer",
                    type: "number",
                    required: !0,
                    value: J,
                    onChange: (te) => Q(te.target.value),
                    placeholder: "Answer",
                    style: {
                      width: "100px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.2))",
                      background: "var(--eg-bg-surface, #ffffff)",
                      color: "var(--eg-text-primary, #0f172a)",
                      fontSize: "14px",
                      fontWeight: 600,
                      textAlign: "center"
                    }
                  }
                ),
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: oe,
                    title: "Generate new arithmetic problem",
                    style: {
                      background: "transparent",
                      border: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.12))",
                      borderRadius: "6px",
                      padding: "7px 9px",
                      cursor: "pointer",
                      color: "var(--eg-text-secondary, #475569)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: /* @__PURE__ */ r("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: /* @__PURE__ */ r("path", { d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" }) })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ p("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ p("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "7px" }, children: [
                /* @__PURE__ */ p("label", { htmlFor: "txtenq", className: "eg-contact-input-label", style: { marginBottom: 0 }, children: [
                  "Your Message ",
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
                ] }),
                d && /* @__PURE__ */ p("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)", fontWeight: 500 }, children: [
                  I.length,
                  " / ",
                  d
                ] })
              ] }),
              /* @__PURE__ */ r(
                "textarea",
                {
                  id: "txtenq",
                  name: "message",
                  required: !0,
                  rows: 5,
                  maxLength: d,
                  value: I,
                  onFocus: ae,
                  onChange: (te) => R(te.target.value),
                  placeholder: "Write your comments, feedback, or feature request here...",
                  className: "eg-contact-input",
                  style: { resize: "vertical" }
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { style: { marginTop: "26px" }, children: /* @__PURE__ */ r(
              Br,
              {
                type: "submit",
                id: "btnsend",
                variant: "primary",
                size: "md",
                disabled: F,
                style: { width: "100%", justifyContent: "center" },
                children: F ? "Sending Enquiry..." : n
              }
            ) })
          ] })
        ] }),
        v && v.length > 0 && /* @__PURE__ */ p("div", { className: "eg-contact-portal-card", children: [
          /* @__PURE__ */ r(
            "h3",
            {
              style: {
                margin: "0 0 6px",
                fontSize: "20px",
                fontWeight: 700,
                color: "var(--eg-text-primary, #0f172a)",
                letterSpacing: "-0.01em"
              },
              children: y
            }
          ),
          b && /* @__PURE__ */ r(
            "p",
            {
              style: {
                margin: "0 0 20px",
                fontSize: "13.5px",
                color: "var(--eg-text-muted, #64748b)",
                lineHeight: 1.5
              },
              children: b
            }
          ),
          /* @__PURE__ */ r("div", { style: { marginTop: "16px" }, children: v.map((te) => {
            const se = /* @__PURE__ */ p(Ne, { children: [
              te.icon && /* @__PURE__ */ r(
                "div",
                {
                  style: {
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "var(--eg-bg-canvas, #f1f5f9)",
                    color: "var(--eg-color-primary, #b8860b)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    flexShrink: 0
                  },
                  children: te.icon
                }
              ),
              /* @__PURE__ */ p("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ r("div", { style: { fontSize: "14px", fontWeight: 600, color: "var(--eg-text-primary, #0f172a)" }, children: te.label }),
                /* @__PURE__ */ r(
                  "div",
                  {
                    style: {
                      fontSize: "13px",
                      color: te.href ? "var(--eg-color-primary, #b8860b)" : "var(--eg-text-secondary, #475569)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    },
                    children: te.value
                  }
                ),
                te.description && /* @__PURE__ */ r("div", { style: { fontSize: "11.5px", color: "var(--eg-text-muted, #94a3b8)", marginTop: "2px" }, children: te.description })
              ] }),
              te.href && /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-muted, #94a3b8)", fontSize: "15px" }, children: "↗" })
            ] });
            return te.href ? /* @__PURE__ */ r(
              "a",
              {
                href: Le(te.href),
                target: "_blank",
                rel: "noopener noreferrer",
                className: "eg-contact-channel-item",
                children: se
              },
              te.id
            ) : /* @__PURE__ */ r("div", { className: "eg-contact-channel-item", children: se }, te.id);
          }) })
        ] })
      ]
    }
  );
}, Ts = [
  "var(--eg-color-primary, #10b981)",
  "var(--eg-color-sky, #38bdf8)",
  "var(--eg-color-amber, #f59e0b)",
  "var(--eg-color-indigo, #6366f1)",
  "var(--eg-color-crimson, #ef4444)",
  "#14b8a6",
  "#ec4899",
  "#8b5cf6"
];
function Xe(e, t, n) {
  if (t) return t;
  const i = n && n.length > 0 ? n : Ts;
  return i[e % i.length];
}
function zt(e, t, n = 5, i = !0) {
  let o = Number.isFinite(e) ? e : 0, a = Number.isFinite(t) ? t : 10;
  i && (o > 0 && (o = 0), a < 0 && (a = 0)), o === a && (o === 0 ? a = 10 : o > 0 ? (o = i ? 0 : o * 0.8, a = a * 1.2) : (o = o * 1.2, a = i ? 0 : a * 0.8));
  const l = Mn(a - o, !1), s = Math.max(2, n), d = Mn(l / (s - 1), !0), c = Math.floor(o / d) * d, g = Math.ceil(a / d) * d, u = [], h = Math.min(20, Math.round((g - c) / d));
  for (let m = 0; m <= h; m++) {
    const f = Number((c + m * d).toFixed(10));
    u.push(Object.is(f, -0) ? 0 : f);
  }
  return {
    min: c,
    max: u[u.length - 1] ?? g,
    step: d,
    ticks: u
  };
}
function Mn(e, t) {
  const n = e <= 0 ? 1 : e, i = Math.floor(Math.log10(n)), o = n / Math.pow(10, i);
  let a;
  return t ? o < 1.5 ? a = 1 : o < 3 ? a = 2 : o < 7 ? a = 5 : a = 10 : o <= 1 ? a = 1 : o <= 2 ? a = 2 : o <= 5 ? a = 5 : a = 10, a * Math.pow(10, i);
}
function Qe(e) {
  if (!Number.isFinite(e)) return "0";
  const t = Math.abs(e);
  return t >= 1e9 ? `${or((e / 1e9).toFixed(2))}B` : t >= 1e6 ? `${or((e / 1e6).toFixed(2))}M` : t >= 1e4 ? `${or((e / 1e3).toFixed(1))}K` : Number.isInteger(e) ? e.toLocaleString() : or(e.toFixed(2));
}
function or(e) {
  return e.replace(/\.0+$|(\.\d*[1-9])0+$/, "$1");
}
function zi(e, t = !0) {
  if (e.length === 0) return "";
  if (e.length === 1) return `M ${e[0].x.toFixed(2)} ${e[0].y.toFixed(2)}`;
  if (!t || e.length === 2)
    return e.map((o, a) => `${a === 0 ? "M" : "L"} ${o.x.toFixed(2)} ${o.y.toFixed(2)}`).join(" ");
  const n = 0.2;
  let i = `M ${e[0].x.toFixed(2)} ${e[0].y.toFixed(2)}`;
  for (let o = 0; o < e.length - 1; o++) {
    const a = e[o === 0 ? o : o - 1], l = e[o], s = e[o + 1], d = e[o + 2 < e.length ? o + 2 : o + 1], c = l.x + (s.x - a.x) * n, g = l.y + (s.y - a.y) * n, u = s.x - (d.x - l.x) * n, h = s.y - (d.y - l.y) * n;
    i += ` C ${c.toFixed(2)} ${g.toFixed(2)}, ${u.toFixed(2)} ${h.toFixed(2)}, ${s.x.toFixed(2)} ${s.y.toFixed(2)}`;
  }
  return i;
}
function tt(e, t, n, i) {
  const o = (i - 90) * Math.PI / 180;
  return {
    x: e + n * Math.cos(o),
    y: t + n * Math.sin(o)
  };
}
function Ws(e, t, n, i, o, a) {
  const l = a - o;
  if (l <= 0) return "";
  if (l >= 359.99) {
    const h = o + 180, m = tt(e, t, n, o), f = tt(e, t, n, h);
    if (i <= 0)
      return [
        `M ${m.x.toFixed(2)} ${m.y.toFixed(2)}`,
        `A ${n} ${n} 0 1 1 ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
        `A ${n} ${n} 0 1 1 ${m.x.toFixed(2)} ${m.y.toFixed(2)}`,
        "Z"
      ].join(" ");
    const x = tt(e, t, i, o), k = tt(e, t, i, h);
    return [
      `M ${m.x.toFixed(2)} ${m.y.toFixed(2)}`,
      `A ${n} ${n} 0 1 1 ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
      `A ${n} ${n} 0 1 1 ${m.x.toFixed(2)} ${m.y.toFixed(2)}`,
      `M ${x.x.toFixed(2)} ${x.y.toFixed(2)}`,
      `A ${i} ${i} 0 1 0 ${k.x.toFixed(2)} ${k.y.toFixed(2)}`,
      `A ${i} ${i} 0 1 0 ${x.x.toFixed(2)} ${x.y.toFixed(2)}`,
      "Z"
    ].join(" ");
  }
  const s = tt(e, t, n, o), d = tt(e, t, n, a), c = l > 180 ? 1 : 0;
  if (i <= 0)
    return [
      `M ${e.toFixed(2)} ${t.toFixed(2)}`,
      `L ${s.x.toFixed(2)} ${s.y.toFixed(2)}`,
      `A ${n} ${n} 0 ${c} 1 ${d.x.toFixed(2)} ${d.y.toFixed(2)}`,
      "Z"
    ].join(" ");
  const g = tt(e, t, i, a), u = tt(e, t, i, o);
  return [
    `M ${s.x.toFixed(2)} ${s.y.toFixed(2)}`,
    `A ${n} ${n} 0 ${c} 1 ${d.x.toFixed(2)} ${d.y.toFixed(2)}`,
    `L ${g.x.toFixed(2)} ${g.y.toFixed(2)}`,
    `A ${i} ${i} 0 ${c} 0 ${u.x.toFixed(2)} ${u.y.toFixed(2)}`,
    "Z"
  ].join(" ");
}
function Bs(e) {
  const t = e.cloneNode(!0), n = getComputedStyle(document.documentElement), i = (s) => !s || !s.includes("var(") ? s : s.replace(/var\(\s*(--[^,\s)]+)\s*(?:,\s*([^)]+))?\)/g, (d, c, g) => n.getPropertyValue(c).trim() || (g ? g.trim() : "#64748b")), o = ["fill", "stroke", "color", "stop-color"], a = [t, ...Array.from(t.querySelectorAll("*"))];
  for (const s of a) {
    for (const c of o) {
      const g = s.getAttribute(c), u = i(g);
      u !== null && u !== g && s.setAttribute(c, u);
    }
    const d = s.getAttribute("style");
    if (d) {
      const c = i(d);
      c !== null && s.setAttribute("style", c);
    }
  }
  const l = n.getPropertyValue("--eg-bg-surface").trim() || "#ffffff";
  return t.setAttribute("xmlns", "http://www.w3.org/2000/svg"), t.style.background = l, t;
}
function Tn(e, t, n = "chart") {
  if (!e) return;
  const i = Bs(e), a = new XMLSerializer().serializeToString(i), l = n.replace(/[^a-zA-Z0-9_-]+/g, "_") || "chart";
  if (t === "svg") {
    const f = new Blob([a], { type: "image/svg+xml;charset=utf-8" });
    Wn(f, `${l}.svg`);
    return;
  }
  const s = e.getBoundingClientRect(), d = Math.max(1, Math.round(s.width || 640)), c = Math.max(1, Math.round(s.height || 320)), g = 2, u = new Blob([a], { type: "image/svg+xml;charset=utf-8" }), h = URL.createObjectURL(u), m = new Image();
  m.onload = () => {
    const f = document.createElement("canvas");
    f.width = d * g, f.height = c * g;
    const x = f.getContext("2d");
    if (x) {
      const k = getComputedStyle(document.documentElement);
      x.fillStyle = k.getPropertyValue("--eg-bg-surface").trim() || "#ffffff", x.fillRect(0, 0, f.width, f.height), x.scale(g, g), x.drawImage(m, 0, 0, d, c), f.toBlob((v) => {
        v && Wn(v, `${l}.png`), URL.revokeObjectURL(h);
      }, "image/png");
    } else
      URL.revokeObjectURL(h);
  }, m.onerror = () => URL.revokeObjectURL(h), m.src = h;
}
function Wn(e, t) {
  const n = URL.createObjectURL(e), i = document.createElement("a");
  i.href = n, i.download = t, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(n);
}
function Rs(e, t = 600) {
  const [n, i] = M(t);
  return fe(() => {
    const o = e.current;
    if (!o) return;
    const a = () => {
      const l = Math.round(o.getBoundingClientRect().width);
      l > 0 && i((s) => s !== l ? l : s);
    };
    if (a(), typeof ResizeObserver < "u") {
      const l = new ResizeObserver(() => a());
      return l.observe(o), () => l.disconnect();
    }
    return window.addEventListener("resize", a), () => window.removeEventListener("resize", a);
  }, [e]), n;
}
function Es(e, t, n, i = Qe) {
  const o = e.filter((m) => Number.isFinite(m)).sort((m, f) => m - f);
  if (o.length === 0)
    return { bins: [], min: 0, max: 0, mean: 0, median: 0 };
  const a = o.length, l = o[0], s = o[a - 1], d = o.reduce((m, f) => m + f, 0) / a, c = a % 2 === 1 ? o[(a - 1) / 2] : (o[a / 2 - 1] + o[a / 2]) / 2;
  if (l === s) {
    const m = Math.abs(l) > 0 ? Math.abs(l) * 0.1 : 1, f = l - m / 2, x = s + m / 2;
    return {
      bins: [
        {
          start: f,
          end: x,
          label: `${i(l)}`,
          count: a,
          percent: 100
        }
      ],
      min: f,
      max: x,
      mean: d,
      median: c
    };
  }
  let g = t && t > 0 ? Math.min(50, Math.round(t)) : Math.max(5, Math.min(20, Math.ceil(Math.log2(a) + 1))), u = (s - l) / g;
  n && n > 0 && (u = n, g = Math.max(1, Math.min(60, Math.ceil((s - l) / u))));
  const h = Array.from({ length: g }, (m, f) => {
    const x = l + f * u, k = f === g - 1 ? Math.max(s, x + u) : l + (f + 1) * u;
    return {
      start: x,
      end: k,
      label: `${i(x)}–${i(k)}`,
      count: 0,
      percent: 0
    };
  });
  for (const m of o) {
    let f = Math.floor((m - l) / u);
    f < 0 && (f = 0), f >= g && (f = g - 1), h[f].count += 1;
  }
  for (const m of h)
    m.percent = Number((m.count / a * 100).toFixed(1));
  return {
    bins: h,
    min: h[0].start,
    max: h[h.length - 1].end,
    mean: d,
    median: c
  };
}
function zs(e) {
  const t = e.filter((f) => Number.isFinite(f.x) && Number.isFinite(f.y));
  if (t.length < 2) return null;
  const n = t.length;
  let i = 0, o = 0, a = 0, l = 0;
  for (const f of t)
    i += f.x, o += f.y, a += f.x * f.y, l += f.x * f.x;
  const s = n * l - i * i;
  if (Math.abs(s) < 1e-12) return null;
  const d = (n * a - i * o) / s, c = (o - d * i) / n, g = o / n;
  let u = 0, h = 0;
  for (const f of t) {
    const x = d * f.x + c;
    u += (f.y - g) ** 2, h += (f.y - x) ** 2;
  }
  const m = u > 0 ? 1 - h / u : 1;
  return { slope: d, intercept: c, r2: m };
}
const Ut = ({
  title: e,
  subtitle: t,
  height: n = 300,
  loading: i = !1,
  isEmpty: o = !1,
  emptyMessage: a = "No chart data available.",
  exportable: l = !1,
  exportFileName: s = "chart",
  headerAction: d,
  legend: c,
  svgRef: g,
  children: u,
  style: h,
  className: m = ""
}) => {
  const f = Te(null), x = Rs(f, 600), k = !!(e || t || d || l);
  return /* @__PURE__ */ p(
    "section",
    {
      className: `eg-chart-container ${m}`.trim(),
      style: h,
      "aria-label": e || "Chart",
      children: [
        k && /* @__PURE__ */ p("div", { className: "eg-chart-header", children: [
          /* @__PURE__ */ p("div", { className: "eg-chart-title-group", children: [
            e && /* @__PURE__ */ r("h3", { className: "eg-chart-title", children: e }),
            t && /* @__PURE__ */ r("p", { className: "eg-chart-subtitle", children: t })
          ] }),
          (d || l) && /* @__PURE__ */ p("div", { className: "eg-chart-actions", children: [
            d,
            l && g && !i && !o && /* @__PURE__ */ p(Ne, { children: [
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  className: "eg-chart-export-btn",
                  onClick: () => Tn(g.current, "svg", s),
                  title: "Download chart as SVG",
                  "aria-label": "Download chart as SVG",
                  children: "SVG"
                }
              ),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  className: "eg-chart-export-btn",
                  onClick: () => Tn(g.current, "png", s),
                  title: "Download chart as PNG",
                  "aria-label": "Download chart as PNG",
                  children: "PNG"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ r("div", { ref: f, className: "eg-chart-canvas-wrap", children: i ? /* @__PURE__ */ p("div", { className: "eg-chart-state", style: { height: `${n}px` }, role: "status", children: [
          /* @__PURE__ */ r("div", { className: "eg-chart-spinner" }),
          /* @__PURE__ */ r("span", { children: "Loading chart data..." })
        ] }) : o ? /* @__PURE__ */ r("div", { className: "eg-chart-state", style: { height: `${n}px` }, role: "status", children: /* @__PURE__ */ r("span", { children: a }) }) : u(x) }),
        !i && !o && c
      ]
    }
  );
}, Gt = ({ tooltip: e, containerWidth: t }) => {
  if (!e) return null;
  const n = 190, o = e.x + n + 20 > t ? Math.max(8, e.x - n - 12) : Math.min(Math.max(8, e.x + 14), Math.max(8, t - n - 8)), a = Math.max(8, e.y - 16);
  return /* @__PURE__ */ p(
    "div",
    {
      className: "eg-chart-tooltip",
      role: "status",
      "aria-live": "polite",
      style: { left: `${o}px`, top: `${a}px` },
      children: [
        /* @__PURE__ */ r("div", { className: "eg-chart-tooltip-title", children: e.title }),
        /* @__PURE__ */ r("div", { className: "eg-chart-tooltip-list", children: e.items.map((l, s) => /* @__PURE__ */ p("div", { className: "eg-chart-tooltip-row", children: [
          /* @__PURE__ */ p("span", { className: "eg-chart-tooltip-label-wrap", children: [
            /* @__PURE__ */ r(
              "span",
              {
                className: "eg-chart-tooltip-dot",
                style: { backgroundColor: l.color }
              }
            ),
            /* @__PURE__ */ r("span", { children: l.label })
          ] }),
          /* @__PURE__ */ r("span", { className: "eg-chart-tooltip-value", children: l.value })
        ] }, `${l.label}-${s}`)) }),
        e.footer && /* @__PURE__ */ r("div", { className: "eg-chart-tooltip-footer", children: e.footer })
      ]
    }
  );
}, Ir = ({
  items: e,
  interactive: t = !0,
  onToggle: n
}) => e.length === 0 ? null : /* @__PURE__ */ r("div", { className: "eg-chart-legend", role: "list", "aria-label": "Chart legend", children: e.map((i) => t && !!n ? /* @__PURE__ */ p(
  "button",
  {
    type: "button",
    className: `eg-chart-legend-item ${i.hidden ? "eg-chart-legend-item--hidden" : ""}`.trim(),
    onClick: () => n == null ? void 0 : n(i.key),
    "aria-pressed": !i.hidden,
    title: i.hidden ? `Show ${i.label}` : `Hide ${i.label}`,
    children: [
      /* @__PURE__ */ r(
        "span",
        {
          className: "eg-chart-legend-swatch",
          style: { backgroundColor: i.color }
        }
      ),
      /* @__PURE__ */ r("span", { children: i.label })
    ]
  },
  i.key
) : /* @__PURE__ */ p(
  "div",
  {
    role: "listitem",
    className: "eg-chart-legend-item eg-chart-legend-item--static",
    children: [
      /* @__PURE__ */ r(
        "span",
        {
          className: "eg-chart-legend-swatch",
          style: { backgroundColor: i.color }
        }
      ),
      /* @__PURE__ */ r("span", { children: i.label })
    ]
  },
  i.key
)) }), an = ({
  width: e,
  height: t,
  padding: n,
  orientation: i = "vertical",
  showGrid: o = !0,
  numericTicks: a,
  numericMin: l,
  numericMax: s,
  categories: d,
  xAxisLabel: c,
  yAxisLabel: g,
  valueFormatter: u = Qe
}) => {
  const h = Math.max(10, e - n.left - n.right), m = Math.max(10, t - n.top - n.bottom), f = s - l || 1, x = Math.max(2, Math.floor(h / 64)), k = d.length > x ? Math.ceil(d.length / x) : 1;
  if (i === "horizontal") {
    const y = d.length > 0 ? m / d.length : m;
    return /* @__PURE__ */ p("g", { className: "eg-chart-axes", children: [
      a.map((b) => {
        const C = (b - l) / f, $ = n.left + C * h;
        return /* @__PURE__ */ p("g", { children: [
          o && /* @__PURE__ */ r(
            "line",
            {
              x1: $,
              y1: n.top,
              x2: $,
              y2: n.top + m,
              className: "eg-chart-gridline"
            }
          ),
          /* @__PURE__ */ r(
            "text",
            {
              x: $,
              y: n.top + m + 18,
              textAnchor: "middle",
              className: "eg-chart-axis-label",
              children: u(b)
            }
          )
        ] }, `x-num-${b}`);
      }),
      d.map((b, C) => {
        const $ = n.top + C * y + y / 2, _ = b.length > 14 ? `${b.slice(0, 13)}…` : b;
        return /* @__PURE__ */ r(
          "text",
          {
            x: n.left - 10,
            y: $,
            dy: "0.35em",
            textAnchor: "end",
            className: "eg-chart-axis-label",
            children: _
          },
          `y-cat-${C}`
        );
      }),
      /* @__PURE__ */ r(
        "line",
        {
          x1: n.left,
          y1: n.top,
          x2: n.left,
          y2: n.top + m,
          className: "eg-chart-axis-line"
        }
      ),
      /* @__PURE__ */ r(
        "line",
        {
          x1: n.left,
          y1: n.top + m,
          x2: n.left + h,
          y2: n.top + m,
          className: "eg-chart-axis-line"
        }
      ),
      c && /* @__PURE__ */ r(
        "text",
        {
          x: n.left + h / 2,
          y: t - 6,
          textAnchor: "middle",
          className: "eg-chart-axis-title",
          children: c
        }
      )
    ] });
  }
  const v = d.length > 0 ? h / d.length : h;
  return /* @__PURE__ */ p("g", { className: "eg-chart-axes", children: [
    a.map((y) => {
      const b = (y - l) / f, C = n.top + m - b * m;
      return /* @__PURE__ */ p("g", { children: [
        o && /* @__PURE__ */ r(
          "line",
          {
            x1: n.left,
            y1: C,
            x2: n.left + h,
            y2: C,
            className: "eg-chart-gridline"
          }
        ),
        /* @__PURE__ */ r(
          "text",
          {
            x: n.left - 10,
            y: C,
            dy: "0.35em",
            textAnchor: "end",
            className: "eg-chart-axis-label",
            children: u(y)
          }
        )
      ] }, `y-num-${y}`);
    }),
    d.map((y, b) => {
      if (b % k !== 0 && b !== d.length - 1) return null;
      const C = n.left + b * v + v / 2, $ = y.length > 14 ? `${y.slice(0, 13)}…` : y;
      return /* @__PURE__ */ r(
        "text",
        {
          x: C,
          y: n.top + m + 18,
          textAnchor: "middle",
          className: "eg-chart-axis-label",
          children: $
        },
        `x-cat-${b}`
      );
    }),
    /* @__PURE__ */ r(
      "line",
      {
        x1: n.left,
        y1: n.top,
        x2: n.left,
        y2: n.top + m,
        className: "eg-chart-axis-line"
      }
    ),
    /* @__PURE__ */ r(
      "line",
      {
        x1: n.left,
        y1: n.top + m,
        x2: n.left + h,
        y2: n.top + m,
        className: "eg-chart-axis-line"
      }
    ),
    c && /* @__PURE__ */ r(
      "text",
      {
        x: n.left + h / 2,
        y: t - 6,
        textAnchor: "middle",
        className: "eg-chart-axis-title",
        children: c
      }
    ),
    g && /* @__PURE__ */ r(
      "text",
      {
        x: 14,
        y: n.top + m / 2,
        textAnchor: "middle",
        transform: `rotate(-90, 14, ${n.top + m / 2})`,
        className: "eg-chart-axis-title",
        children: g
      }
    )
  ] });
}, Ds = [{ key: "value", label: "Value" }];
function js({
  data: e,
  xKey: t = "label",
  series: n = Ds,
  layout: i = "vertical",
  variant: o = "grouped",
  title: a,
  subtitle: l,
  height: s = 300,
  colors: d,
  loading: c = !1,
  emptyMessage: g = "No bar chart data available.",
  showGrid: u = !0,
  showValues: h = !1,
  showLegend: m = !0,
  interactiveLegend: f = !0,
  barRadius: x = 5,
  exportable: k = !1,
  exportFileName: v = "bar-chart",
  headerAction: y,
  xAxisLabel: b,
  yAxisLabel: C,
  valueFormatter: $ = Qe,
  onBarClick: _,
  ariaLabel: S,
  style: z,
  className: T = ""
}) {
  const H = Te(null), [B, D] = M(/* @__PURE__ */ new Set()), [Z, V] = M(null), [X, W] = M(null), N = ie(
    () => n.filter((Y) => !B.has(Y.key)),
    [n, B]
  ), w = ie(
    () => e.map((Y) => String(Y[t] ?? "")),
    [e, t]
  ), A = ie(() => {
    let Y = 0, re = 0;
    if (e.length > 0 && N.length > 0)
      if (o === "stacked")
        for (const E of e) {
          let F = 0, G = 0;
          for (const K of N) {
            const ne = Number(E[K.key]) || 0;
            ne >= 0 ? F += ne : G += ne;
          }
          F > re && (re = F), G < Y && (Y = G);
        }
      else
        for (const E of e)
          for (const F of N) {
            const G = Number(E[F.key]) || 0;
            G > re && (re = G), G < Y && (Y = G);
          }
    return zt(Y, re, 5, !0);
  }, [e, N, o]), I = (Y) => {
    D((re) => {
      const E = new Set(re);
      return E.has(Y) ? E.delete(Y) : E.add(Y), E;
    });
  }, R = ie(
    () => n.map((Y, re) => ({
      key: Y.key,
      label: Y.label,
      color: Xe(re, Y.color, d),
      hidden: B.has(Y.key)
    })),
    [n, d, B]
  ), J = m && n.length > 1, Q = i === "horizontal", P = ie(
    () => ({
      top: 18,
      right: 20,
      bottom: b ? 46 : 34,
      left: Q ? 104 : C ? 64 : 52
    }),
    [Q, b, C]
  );
  return /* @__PURE__ */ r(
    Ut,
    {
      title: a,
      subtitle: l,
      height: s,
      loading: c,
      isEmpty: e.length === 0,
      emptyMessage: g,
      exportable: k,
      exportFileName: v,
      headerAction: y,
      svgRef: H,
      style: z,
      className: T,
      legend: J ? /* @__PURE__ */ r(
        Ir,
        {
          items: R,
          interactive: f,
          onToggle: I
        }
      ) : void 0,
      children: (Y) => {
        const re = Math.max(40, Y - P.left - P.right), E = Math.max(40, s - P.top - P.bottom), F = A.max - A.min || 1, G = (0 - A.min) / F, K = Math.max(1, e.length), ne = Math.max(1, N.length), ee = (oe, ae, he) => {
          const j = e[oe];
          if (!j) return;
          const O = N.map((te) => {
            const se = n.findIndex((pe) => pe.key === te.key), de = Number(j[te.key]) || 0, ge = n.length === 1 && j.color ? String(j.color) : te.color;
            return {
              label: te.label,
              value: $(de),
              color: Xe(se >= 0 ? se : 0, ge, d)
            };
          }), le = N.length > 1 ? N.reduce((te, se) => te + (Number(j[se.key]) || 0), 0) : null;
          W(oe), V({
            x: ae,
            y: he,
            title: w[oe] || `Item ${oe + 1}`,
            items: O,
            footer: le !== null ? `Total: ${$(le)}` : void 0
          });
        }, ye = () => {
          W(null), V(null);
        };
        return /* @__PURE__ */ p(Ne, { children: [
          /* @__PURE__ */ p(
            "svg",
            {
              ref: H,
              width: Y,
              height: s,
              viewBox: `0 0 ${Y} ${s}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": S || a || "Bar chart",
              onMouseLeave: ye,
              children: [
                /* @__PURE__ */ r(
                  an,
                  {
                    width: Y,
                    height: s,
                    padding: P,
                    orientation: i,
                    showGrid: u,
                    numericTicks: A.ticks,
                    numericMin: A.min,
                    numericMax: A.max,
                    categories: w,
                    xAxisLabel: b,
                    yAxisLabel: C,
                    valueFormatter: $
                  }
                ),
                e.map((oe, ae) => {
                  const he = X === ae, j = X !== null && !he;
                  if (Q) {
                    const pe = E / K, ze = Math.min(12, pe * 0.22), Ve = Math.max(4, pe - ze * 2), Me = P.left + G * re;
                    let He = 0, qe = 0;
                    return /* @__PURE__ */ p("g", { children: [
                      /* @__PURE__ */ r(
                        "rect",
                        {
                          x: P.left,
                          y: P.top + ae * pe,
                          width: re,
                          height: pe,
                          fill: he ? "var(--eg-bg-surface-hover, rgba(148, 163, 184, 0.08))" : "transparent",
                          onMouseMove: (Se) => {
                            var $e;
                            const De = ($e = Se.currentTarget.ownerSVGElement) == null ? void 0 : $e.getBoundingClientRect(), Re = De ? Se.clientX - De.left : Me, We = P.top + ae * pe + pe / 2;
                            ee(ae, Re, We);
                          }
                        }
                      ),
                      N.map((Se, De) => {
                        const Re = n.findIndex((ke) => ke.key === Se.key), We = Number(oe[Se.key]) || 0, $e = Xe(
                          Re >= 0 ? Re : De,
                          n.length === 1 && oe.color ? String(oe.color) : Se.color,
                          d
                        );
                        let Ee = Me, Be = 0, Pe = P.top + ae * pe + ze, Fe = Ve;
                        if (o === "stacked") {
                          const ke = We >= 0 ? He : qe, Ue = ke + We;
                          We >= 0 ? He = Ue : qe = Ue;
                          const Ie = P.left + (ke - A.min) / F * re, dt = P.left + (Ue - A.min) / F * re;
                          Ee = Math.min(Ie, dt), Be = Math.max(0, Math.abs(dt - Ie));
                        } else {
                          const ke = Ve / ne, Ue = ne > 1 ? Math.min(4, ke * 0.15) : 0;
                          Fe = Math.max(2, ke - Ue), Pe += De * ke + Ue / 2;
                          const Ie = P.left + (We - A.min) / F * re;
                          Ee = Math.min(Me, Ie), Be = Math.max(0, Math.abs(Ie - Me));
                        }
                        const qt = Math.min(x, Be / 2, Fe / 2);
                        return /* @__PURE__ */ p("g", { children: [
                          /* @__PURE__ */ r(
                            "rect",
                            {
                              x: Ee,
                              y: Pe,
                              width: Be,
                              height: Fe,
                              rx: qt,
                              ry: qt,
                              fill: $e,
                              opacity: j ? 0.45 : 1,
                              className: "eg-chart-interactive",
                              style: { cursor: _ ? "pointer" : "default" },
                              tabIndex: _ ? 0 : void 0,
                              role: _ ? "button" : void 0,
                              "aria-label": `${w[ae]} ${Se.label}: ${$(We)}`,
                              onMouseMove: (ke) => {
                                var dt;
                                const Ue = (dt = ke.currentTarget.ownerSVGElement) == null ? void 0 : dt.getBoundingClientRect(), Ie = Ue ? ke.clientX - Ue.left : Ee + Be;
                                ee(ae, Ie, Pe);
                              },
                              onFocus: () => ee(ae, Ee + Be, Pe),
                              onBlur: ye,
                              onClick: () => _ == null ? void 0 : _(oe, Se.key, ae),
                              onKeyDown: (ke) => {
                                _ && (ke.key === "Enter" || ke.key === " ") && (ke.preventDefault(), _(oe, Se.key, ae));
                              }
                            }
                          ),
                          h && Be > 0 && o === "grouped" && /* @__PURE__ */ r(
                            "text",
                            {
                              x: We >= 0 ? Ee + Be + 6 : Ee - 6,
                              y: Pe + Fe / 2,
                              dy: "0.35em",
                              textAnchor: We >= 0 ? "start" : "end",
                              className: "eg-chart-value-label",
                              children: $(We)
                            }
                          )
                        ] }, `bar-${ae}-${Se.key}`);
                      })
                    ] }, `bar-row-${ae}`);
                  }
                  const O = re / K, le = Math.min(18, O * 0.22), te = Math.max(4, O - le * 2), se = P.top + E - G * E;
                  let de = 0, ge = 0;
                  return /* @__PURE__ */ p("g", { children: [
                    /* @__PURE__ */ r(
                      "rect",
                      {
                        x: P.left + ae * O,
                        y: P.top,
                        width: O,
                        height: E,
                        fill: he ? "var(--eg-bg-surface-hover, rgba(148, 163, 184, 0.08))" : "transparent",
                        onMouseMove: (pe) => {
                          var He;
                          const ze = (He = pe.currentTarget.ownerSVGElement) == null ? void 0 : He.getBoundingClientRect(), Ve = P.left + ae * O + O / 2, Me = ze ? pe.clientY - ze.top : P.top + 40;
                          ee(ae, Ve, Me);
                        }
                      }
                    ),
                    N.map((pe, ze) => {
                      const Ve = n.findIndex(($e) => $e.key === pe.key), Me = Number(oe[pe.key]) || 0, He = Xe(
                        Ve >= 0 ? Ve : ze,
                        n.length === 1 && oe.color ? String(oe.color) : pe.color,
                        d
                      );
                      let qe = P.left + ae * O + le, Se = te, De = se, Re = 0;
                      if (o === "stacked") {
                        const $e = Me >= 0 ? de : ge, Ee = $e + Me;
                        Me >= 0 ? de = Ee : ge = Ee;
                        const Be = P.top + E - ($e - A.min) / F * E, Pe = P.top + E - (Ee - A.min) / F * E;
                        De = Math.min(Be, Pe), Re = Math.max(0, Math.abs(Be - Pe));
                      } else {
                        const $e = te / ne, Ee = ne > 1 ? Math.min(5, $e * 0.16) : 0;
                        Se = Math.max(2, $e - Ee), qe += ze * $e + Ee / 2;
                        const Be = P.top + E - (Me - A.min) / F * E;
                        De = Math.min(se, Be), Re = Math.max(0, Math.abs(se - Be));
                      }
                      const We = Math.min(x, Se / 2, Re / 2);
                      return /* @__PURE__ */ p("g", { children: [
                        /* @__PURE__ */ r(
                          "rect",
                          {
                            x: qe,
                            y: De,
                            width: Se,
                            height: Re,
                            rx: We,
                            ry: We,
                            fill: He,
                            opacity: j ? 0.45 : 1,
                            className: "eg-chart-interactive",
                            style: { cursor: _ ? "pointer" : "default" },
                            tabIndex: _ ? 0 : void 0,
                            role: _ ? "button" : void 0,
                            "aria-label": `${w[ae]} ${pe.label}: ${$(Me)}`,
                            onMouseMove: () => ee(ae, qe + Se / 2, De),
                            onFocus: () => ee(ae, qe + Se / 2, De),
                            onBlur: ye,
                            onClick: () => _ == null ? void 0 : _(oe, pe.key, ae),
                            onKeyDown: ($e) => {
                              _ && ($e.key === "Enter" || $e.key === " ") && ($e.preventDefault(), _(oe, pe.key, ae));
                            }
                          }
                        ),
                        h && Re > 0 && o === "grouped" && /* @__PURE__ */ r(
                          "text",
                          {
                            x: qe + Se / 2,
                            y: Me >= 0 ? De - 6 : De + Re + 12,
                            textAnchor: "middle",
                            className: "eg-chart-value-label",
                            children: $(Me)
                          }
                        )
                      ] }, `bar-${ae}-${pe.key}`);
                    })
                  ] }, `bar-col-${ae}`);
                })
              ]
            }
          ),
          /* @__PURE__ */ r(Gt, { tooltip: Z, containerWidth: Y })
        ] });
      }
    }
  );
}
const Ps = [{ key: "value", label: "Value" }];
function Hs({
  data: e,
  xKey: t = "label",
  series: n = Ps,
  curve: i = "smooth",
  showArea: o = !1,
  showDots: a = !0,
  showGrid: l = !0,
  strokeWidth: s = 2.5,
  referenceLines: d = [],
  title: c,
  subtitle: g,
  height: u = 300,
  colors: h,
  loading: m = !1,
  emptyMessage: f = "No line chart data available.",
  showLegend: x = !0,
  interactiveLegend: k = !0,
  exportable: v = !1,
  exportFileName: y = "line-chart",
  headerAction: b,
  xAxisLabel: C,
  yAxisLabel: $,
  includeZero: _ = !0,
  valueFormatter: S = Qe,
  onPointClick: z,
  ariaLabel: T,
  style: H,
  className: B = ""
}) {
  const D = Fr().replace(/:/g, ""), Z = Te(null), [V, X] = M(/* @__PURE__ */ new Set()), [W, N] = M(null), [w, A] = M(null), I = ie(
    () => n.filter((E) => !V.has(E.key)),
    [n, V]
  ), R = ie(
    () => e.map((E) => String(E[t] ?? "")),
    [e, t]
  ), J = ie(() => {
    let E = 1 / 0, F = -1 / 0;
    for (const G of e)
      for (const K of I) {
        const ne = Number(G[K.key]);
        Number.isFinite(ne) && (ne < E && (E = ne), ne > F && (F = ne));
      }
    for (const G of d)
      Number.isFinite(G.value) && (G.value < E && (E = G.value), G.value > F && (F = G.value));
    return (!Number.isFinite(E) || !Number.isFinite(F)) && (E = 0, F = 10), zt(E, F, 5, _);
  }, [e, I, d, _]), Q = (E) => {
    X((F) => {
      const G = new Set(F);
      return G.has(E) ? G.delete(E) : G.add(E), G;
    });
  }, P = ie(
    () => n.map((E, F) => ({
      key: E.key,
      label: E.label,
      color: Xe(F, E.color, h),
      hidden: V.has(E.key)
    })),
    [n, h, V]
  ), Y = x && n.length > 1, re = ie(
    () => ({
      top: 18,
      right: 22,
      bottom: C ? 46 : 34,
      left: $ ? 64 : 52
    }),
    [C, $]
  );
  return /* @__PURE__ */ r(
    Ut,
    {
      title: c,
      subtitle: g,
      height: u,
      loading: m,
      isEmpty: e.length === 0,
      emptyMessage: f,
      exportable: v,
      exportFileName: y,
      headerAction: b,
      svgRef: Z,
      style: H,
      className: B,
      legend: Y ? /* @__PURE__ */ r(
        Ir,
        {
          items: P,
          interactive: k,
          onToggle: Q
        }
      ) : void 0,
      children: (E) => {
        const F = Math.max(40, E - re.left - re.right), G = Math.max(40, u - re.top - re.bottom), K = J.max - J.min || 1, ne = e.length > 0 ? F / e.length : F, ee = re.top + G, ye = (O) => re.left + O * ne + ne / 2, oe = (O) => re.top + G - (O - J.min) / K * G, ae = I.map((O) => {
          const le = n.findIndex((de) => de.key === O.key), te = Xe(le >= 0 ? le : 0, O.color, h), se = e.map((de, ge) => {
            const pe = Number(de[O.key]) || 0;
            return { x: ye(ge), y: oe(pe), value: pe };
          });
          return { series: O, color: te, pts: se };
        }), he = (O, le) => {
          if (!e[O]) return;
          const se = ye(O), de = ae.map(({ series: pe, color: ze, pts: Ve }) => {
            var Me;
            return {
              label: pe.label,
              value: S(((Me = Ve[O]) == null ? void 0 : Me.value) ?? 0),
              color: ze
            };
          }), ge = le ?? Math.min(...ae.map((pe) => {
            var ze;
            return ((ze = pe.pts[O]) == null ? void 0 : ze.y) ?? re.top + 30;
          }));
          N(O), A({
            x: se,
            y: ge,
            title: R[O] || `Point ${O + 1}`,
            items: de
          });
        }, j = () => {
          N(null), A(null);
        };
        return /* @__PURE__ */ p(Ne, { children: [
          /* @__PURE__ */ p(
            "svg",
            {
              ref: Z,
              width: E,
              height: u,
              viewBox: `0 0 ${E} ${u}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": T || c || "Line chart",
              onMouseLeave: j,
              children: [
                /* @__PURE__ */ r("defs", { children: ae.map(({ series: O, color: le }) => /* @__PURE__ */ p(
                  "linearGradient",
                  {
                    id: `eg-line-area-${D}-${O.key}`,
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      /* @__PURE__ */ r("stop", { offset: "0%", stopColor: le, stopOpacity: "0.28" }),
                      /* @__PURE__ */ r("stop", { offset: "100%", stopColor: le, stopOpacity: "0.02" })
                    ]
                  },
                  `grad-${O.key}`
                )) }),
                /* @__PURE__ */ r(
                  an,
                  {
                    width: E,
                    height: u,
                    padding: re,
                    orientation: "vertical",
                    showGrid: l,
                    numericTicks: J.ticks,
                    numericMin: J.min,
                    numericMax: J.max,
                    categories: R,
                    xAxisLabel: C,
                    yAxisLabel: $,
                    valueFormatter: S
                  }
                ),
                d.map((O, le) => {
                  const te = oe(O.value), se = O.color || "var(--eg-color-amber, #f59e0b)";
                  return /* @__PURE__ */ p("g", { children: [
                    /* @__PURE__ */ r(
                      "line",
                      {
                        x1: re.left,
                        y1: te,
                        x2: re.left + F,
                        y2: te,
                        stroke: se,
                        strokeWidth: 1.5,
                        strokeDasharray: O.dashed !== !1 ? "5 4" : void 0
                      }
                    ),
                    O.label && /* @__PURE__ */ r(
                      "text",
                      {
                        x: re.left + F - 4,
                        y: te - 5,
                        textAnchor: "end",
                        fill: se,
                        fontSize: "11",
                        fontWeight: "600",
                        children: O.label
                      }
                    )
                  ] }, `ref-line-${le}`);
                }),
                W !== null && e[W] && /* @__PURE__ */ r(
                  "line",
                  {
                    x1: ye(W),
                    y1: re.top,
                    x2: ye(W),
                    y2: ee,
                    stroke: "var(--eg-border-hover, rgba(148, 163, 184, 0.45))",
                    strokeWidth: 1,
                    strokeDasharray: "4 4"
                  }
                ),
                ae.map(({ series: O, color: le, pts: te }) => {
                  const se = zi(te, i === "smooth"), de = o && te.length > 1 ? `${se} L ${te[te.length - 1].x.toFixed(2)} ${ee.toFixed(2)} L ${te[0].x.toFixed(2)} ${ee.toFixed(2)} Z` : "";
                  return /* @__PURE__ */ p("g", { children: [
                    o && de && /* @__PURE__ */ r(
                      "path",
                      {
                        d: de,
                        fill: `url(#eg-line-area-${D}-${O.key})`,
                        stroke: "none"
                      }
                    ),
                    /* @__PURE__ */ r(
                      "path",
                      {
                        d: se,
                        fill: "none",
                        stroke: le,
                        strokeWidth: s,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeDasharray: O.dashed ? "6 4" : void 0
                      }
                    )
                  ] }, `series-${O.key}`);
                }),
                e.map((O, le) => /* @__PURE__ */ r(
                  "rect",
                  {
                    x: re.left + le * ne,
                    y: re.top,
                    width: ne,
                    height: G,
                    fill: "transparent",
                    onMouseMove: (te) => {
                      var ge;
                      const se = (ge = te.currentTarget.ownerSVGElement) == null ? void 0 : ge.getBoundingClientRect(), de = se ? te.clientY - se.top : void 0;
                      he(le, de);
                    }
                  },
                  `hit-${le}`
                )),
                ae.map(
                  ({ series: O, color: le, pts: te }) => te.map((se, de) => {
                    const ge = W === de;
                    return !a && !ge ? null : /* @__PURE__ */ r(
                      "circle",
                      {
                        cx: se.x,
                        cy: se.y,
                        r: ge ? 5.5 : 3.5,
                        fill: ge ? le : "var(--eg-bg-surface, #ffffff)",
                        stroke: le,
                        strokeWidth: 2,
                        className: "eg-chart-interactive",
                        style: { cursor: z ? "pointer" : "default" },
                        tabIndex: z ? 0 : void 0,
                        role: z ? "button" : void 0,
                        "aria-label": `${R[de]} ${O.label}: ${S(se.value)}`,
                        onMouseEnter: () => he(de, se.y),
                        onFocus: () => he(de, se.y),
                        onBlur: j,
                        onClick: () => z == null ? void 0 : z(e[de], O.key, de),
                        onKeyDown: (pe) => {
                          z && (pe.key === "Enter" || pe.key === " ") && (pe.preventDefault(), z(e[de], O.key, de));
                        }
                      },
                      `dot-${O.key}-${de}`
                    );
                  })
                )
              ]
            }
          ),
          /* @__PURE__ */ r(Gt, { tooltip: w, containerWidth: E })
        ] });
      }
    }
  );
}
const Fs = ({
  data: e,
  variant: t = "pie",
  innerRadiusRatio: n,
  labelMode: i = "percent",
  centerValue: o,
  centerLabel: a,
  title: l,
  subtitle: s,
  height: d = 300,
  colors: c,
  loading: g = !1,
  emptyMessage: u = "No distribution data available.",
  showLegend: h = !0,
  interactiveLegend: m = !0,
  exportable: f = !1,
  exportFileName: x = "pie-chart",
  headerAction: k,
  valueFormatter: v = Qe,
  onSliceClick: y,
  ariaLabel: b,
  style: C,
  className: $ = ""
}) => {
  const _ = Te(null), [S, z] = M(/* @__PURE__ */ new Set()), [T, H] = M(null), [B, D] = M(null), Z = ie(
    () => e.map((A, I) => ({
      ...A,
      sliceKey: A.id || `${A.label}-${I}`,
      safeValue: Math.max(0, Number(A.value) || 0),
      resolvedColor: Xe(I, A.color, c)
    })),
    [e, c]
  ), V = ie(
    () => Z.filter((A) => !S.has(A.sliceKey) && A.safeValue > 0),
    [Z, S]
  ), X = ie(
    () => V.reduce((A, I) => A + I.safeValue, 0),
    [V]
  ), W = (A) => {
    z((I) => {
      const R = new Set(I);
      return R.has(A) ? R.delete(A) : R.add(A), R;
    });
  }, N = ie(
    () => Z.map((A) => ({
      key: A.sliceKey,
      label: A.label,
      color: A.resolvedColor,
      hidden: S.has(A.sliceKey)
    })),
    [Z, S]
  ), w = ie(() => typeof n == "number" ? Math.min(0.85, Math.max(0, n)) : t === "donut" ? 0.62 : 0, [n, t]);
  return /* @__PURE__ */ r(
    Ut,
    {
      title: l,
      subtitle: s,
      height: d,
      loading: g,
      isEmpty: e.length === 0 || Z.every((A) => A.safeValue <= 0),
      emptyMessage: u,
      exportable: f,
      exportFileName: x,
      headerAction: k,
      svgRef: _,
      style: C,
      className: $,
      legend: h ? /* @__PURE__ */ r(
        Ir,
        {
          items: N,
          interactive: m,
          onToggle: W
        }
      ) : void 0,
      children: (A) => {
        const I = Math.min(A, d), R = A / 2, J = d / 2, Q = Math.max(36, I / 2 - 22), P = Q * w;
        let Y = 0;
        const re = V.map((K, ne) => {
          const ee = X > 0 ? K.safeValue / X : 0, ye = ee * 360, oe = Y, ae = Y + ye, he = oe + ye / 2;
          return Y = ae, {
            ...K,
            idx: ne,
            share: ee,
            percentText: `${(ee * 100).toFixed((ee * 100 >= 10, 1))}%`,
            startAngle: oe,
            endAngle: ae,
            midAngle: he
          };
        }), E = w >= 0.4 && (o !== void 0 || a !== void 0), F = (K, ne, ee) => {
          H(K.idx), D({
            x: ne,
            y: ee,
            title: K.label,
            items: [
              {
                label: "Value",
                value: v(K.safeValue),
                color: K.resolvedColor
              },
              {
                label: "Share",
                value: K.percentText,
                color: K.resolvedColor
              }
            ],
            footer: `Total: ${v(X)}`
          });
        }, G = () => {
          H(null), D(null);
        };
        return /* @__PURE__ */ p("div", { className: "eg-chart-pie-wrap", children: [
          /* @__PURE__ */ r(
            "svg",
            {
              ref: _,
              width: A,
              height: d,
              viewBox: `0 0 ${A} ${d}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": b || l || (t === "donut" ? "Donut chart" : "Pie chart"),
              onMouseLeave: G,
              children: re.map((K) => {
                const ne = T === K.idx, ee = T !== null && !ne, oe = Ws(
                  R,
                  J,
                  Q + (ne ? 5 : 0),
                  P,
                  K.startAngle,
                  K.endAngle
                ), ae = P > 0 ? (Q + P) / 2 : Q * 0.65, he = tt(R, J, ae, K.midAngle), j = i !== "none" && K.share >= 0.06;
                let O = K.percentText;
                return i === "value" ? O = v(K.safeValue) : i === "label" && (O = K.label), /* @__PURE__ */ p("g", { children: [
                  /* @__PURE__ */ r(
                    "path",
                    {
                      d: oe,
                      fill: K.resolvedColor,
                      stroke: "var(--eg-bg-surface, #ffffff)",
                      strokeWidth: re.length > 1 ? 2 : 0,
                      opacity: ee ? 0.55 : 1,
                      className: "eg-chart-interactive",
                      style: { cursor: y ? "pointer" : "default" },
                      tabIndex: y ? 0 : void 0,
                      role: y ? "button" : void 0,
                      "aria-label": `${K.label}: ${v(K.safeValue)} (${K.percentText})`,
                      onMouseMove: (le) => {
                        var ge;
                        const te = (ge = le.currentTarget.ownerSVGElement) == null ? void 0 : ge.getBoundingClientRect(), se = te ? le.clientX - te.left : he.x, de = te ? le.clientY - te.top : he.y;
                        F(K, se, de);
                      },
                      onFocus: () => F(K, he.x, he.y),
                      onBlur: G,
                      onClick: () => y == null ? void 0 : y(K, K.idx),
                      onKeyDown: (le) => {
                        y && (le.key === "Enter" || le.key === " ") && (le.preventDefault(), y(K, K.idx));
                      }
                    }
                  ),
                  j && /* @__PURE__ */ r(
                    "text",
                    {
                      x: he.x,
                      y: he.y,
                      dy: "0.35em",
                      textAnchor: "middle",
                      fill: "#ffffff",
                      fontSize: "11.5",
                      fontWeight: "700",
                      style: {
                        pointerEvents: "none",
                        textShadow: "0 1px 2px rgba(0,0,0,0.45)"
                      },
                      children: O
                    }
                  )
                ] }, K.sliceKey);
              })
            }
          ),
          E && /* @__PURE__ */ p(
            "div",
            {
              className: "eg-chart-donut-center",
              style: { maxWidth: `${Math.max(70, P * 1.75)}px` },
              children: [
                o !== void 0 && /* @__PURE__ */ r("div", { className: "eg-chart-donut-center-value", children: o }),
                a !== void 0 && /* @__PURE__ */ r("div", { className: "eg-chart-donut-center-label", children: a })
              ]
            }
          ),
          /* @__PURE__ */ r(Gt, { tooltip: B, containerWidth: A })
        ] });
      }
    }
  );
}, sd = ({
  data: e,
  bins: t,
  binWidth: n,
  mode: i = "count",
  barColor: o,
  barRadius: a = 4,
  showGrid: l = !0,
  showValues: s = !1,
  showMean: d = !1,
  showMedian: c = !1,
  title: g,
  subtitle: u,
  height: h = 300,
  colors: m,
  loading: f = !1,
  emptyMessage: x = "No numeric samples available for histogram.",
  exportable: k = !1,
  exportFileName: v = "histogram",
  headerAction: y,
  xAxisLabel: b,
  yAxisLabel: C,
  valueFormatter: $ = Qe,
  onBinClick: _,
  ariaLabel: S,
  style: z,
  className: T = ""
}) => {
  const H = Te(null), [B, D] = M(null), [Z, V] = M(null), X = ie(
    () => Es(e, t, n, $),
    [e, t, n, $]
  ), W = ie(() => {
    const R = X.bins.reduce((J, Q) => {
      const P = i === "percent" ? Q.percent : Q.count;
      return P > J ? P : J;
    }, 0);
    return zt(0, R, 5, !0);
  }, [X.bins, i]), N = ie(
    () => X.bins.map((R) => R.label),
    [X.bins]
  ), w = Xe(0, o, m), A = ie(
    () => ({
      top: 22,
      right: 20,
      bottom: b ? 46 : 34,
      left: C ? 64 : 52
    }),
    [b, C]
  ), I = (R) => i === "percent" ? `${R}%` : Qe(R);
  return /* @__PURE__ */ r(
    Ut,
    {
      title: g,
      subtitle: u,
      height: h,
      loading: f,
      isEmpty: X.bins.length === 0,
      emptyMessage: x,
      exportable: k,
      exportFileName: v,
      headerAction: y,
      svgRef: H,
      style: z,
      className: T,
      children: (R) => {
        const J = Math.max(40, R - A.left - A.right), Q = Math.max(40, h - A.top - A.bottom), P = W.max - W.min || 1, Y = X.max - X.min || 1, re = J / Math.max(1, X.bins.length), E = Math.min(4, re * 0.08), F = Math.max(2, re - E), G = (ne) => A.left + (ne - X.min) / Y * J, K = () => {
          D(null), V(null);
        };
        return /* @__PURE__ */ p(Ne, { children: [
          /* @__PURE__ */ p(
            "svg",
            {
              ref: H,
              width: R,
              height: h,
              viewBox: `0 0 ${R} ${h}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": S || g || "Histogram",
              onMouseLeave: K,
              children: [
                /* @__PURE__ */ r(
                  an,
                  {
                    width: R,
                    height: h,
                    padding: A,
                    orientation: "vertical",
                    showGrid: l,
                    numericTicks: W.ticks,
                    numericMin: W.min,
                    numericMax: W.max,
                    categories: N,
                    xAxisLabel: b,
                    yAxisLabel: C,
                    valueFormatter: I
                  }
                ),
                X.bins.map((ne, ee) => {
                  const ye = i === "percent" ? ne.percent : ne.count, oe = Math.max(0, (ye - W.min) / P * Q), ae = A.left + ee * re + E / 2, he = A.top + Q - oe, j = Math.min(a, F / 2, oe / 2), le = B !== null && !(B === ee), te = () => {
                    D(ee), V({
                      x: ae + F / 2,
                      y: he,
                      title: `Range: ${ne.label}`,
                      items: [
                        {
                          label: "Count",
                          value: `${ne.count}`,
                          color: w
                        },
                        {
                          label: "Share",
                          value: `${ne.percent}%`,
                          color: w
                        }
                      ],
                      footer: `Sample size: ${e.length}`
                    });
                  };
                  return /* @__PURE__ */ p("g", { children: [
                    /* @__PURE__ */ r(
                      "rect",
                      {
                        x: ae,
                        y: he,
                        width: F,
                        height: oe,
                        rx: j,
                        ry: j,
                        fill: w,
                        opacity: le ? 0.5 : 0.9,
                        className: "eg-chart-interactive",
                        style: { cursor: _ ? "pointer" : "default" },
                        tabIndex: _ ? 0 : void 0,
                        role: _ ? "button" : void 0,
                        "aria-label": `Bin ${ne.label}: ${ne.count} (${ne.percent}%)`,
                        onMouseMove: te,
                        onFocus: te,
                        onBlur: K,
                        onClick: () => _ == null ? void 0 : _(ne, ee),
                        onKeyDown: (se) => {
                          _ && (se.key === "Enter" || se.key === " ") && (se.preventDefault(), _(ne, ee));
                        }
                      }
                    ),
                    s && oe > 0 && /* @__PURE__ */ r(
                      "text",
                      {
                        x: ae + F / 2,
                        y: he - 6,
                        textAnchor: "middle",
                        className: "eg-chart-value-label",
                        children: I(ye)
                      }
                    )
                  ] }, `hist-bin-${ee}`);
                }),
                d && /* @__PURE__ */ p("g", { children: [
                  /* @__PURE__ */ r(
                    "line",
                    {
                      x1: G(X.mean),
                      y1: A.top,
                      x2: G(X.mean),
                      y2: A.top + Q,
                      stroke: "var(--eg-color-amber, #f59e0b)",
                      strokeWidth: 1.75,
                      strokeDasharray: "5 4"
                    }
                  ),
                  /* @__PURE__ */ p(
                    "text",
                    {
                      x: G(X.mean),
                      y: A.top - 6,
                      textAnchor: "middle",
                      fill: "var(--eg-color-amber, #f59e0b)",
                      fontSize: "11",
                      fontWeight: "700",
                      children: [
                        "Mean (",
                        $(X.mean),
                        ")"
                      ]
                    }
                  )
                ] }),
                c && /* @__PURE__ */ p("g", { children: [
                  /* @__PURE__ */ r(
                    "line",
                    {
                      x1: G(X.median),
                      y1: A.top,
                      x2: G(X.median),
                      y2: A.top + Q,
                      stroke: "var(--eg-color-sky, #38bdf8)",
                      strokeWidth: 1.75,
                      strokeDasharray: "3 3"
                    }
                  ),
                  /* @__PURE__ */ p(
                    "text",
                    {
                      x: G(X.median),
                      y: A.top + 12,
                      textAnchor: "middle",
                      fill: "var(--eg-color-sky, #38bdf8)",
                      fontSize: "11",
                      fontWeight: "700",
                      children: [
                        "Median (",
                        $(X.median),
                        ")"
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ r(Gt, { tooltip: Z, containerWidth: R })
        ] });
      }
    }
  );
}, cd = ({
  data: e,
  pointRadius: t = 5,
  minBubbleRadius: n = 4,
  maxBubbleRadius: i = 16,
  showTrendline: o = !1,
  showGrid: a = !0,
  title: l,
  subtitle: s,
  height: d = 300,
  colors: c,
  loading: g = !1,
  emptyMessage: u = "No scatter plot points available.",
  showLegend: h = !0,
  interactiveLegend: m = !0,
  exportable: f = !1,
  exportFileName: x = "scatter-plot",
  headerAction: k,
  xAxisLabel: v,
  yAxisLabel: y,
  xFormatter: b = Qe,
  yFormatter: C = Qe,
  zFormatter: $ = Qe,
  onPointClick: _,
  ariaLabel: S,
  style: z,
  className: T = ""
}) => {
  const H = Te(null), [B, D] = M(/* @__PURE__ */ new Set()), [Z, V] = M(null), [X, W] = M(null), N = ie(() => {
    const F = [];
    for (const G of e) {
      const K = G.group || "Observations";
      F.includes(K) || F.push(K);
    }
    return F;
  }, [e]), w = ie(
    () => e.map((F, G) => {
      const K = F.group || "Observations", ne = Math.max(0, N.indexOf(K));
      return {
        ...F,
        origIdx: G,
        groupName: K,
        resolvedColor: Xe(ne, F.color, c)
      };
    }),
    [e, N, c]
  ), A = ie(
    () => w.filter((F) => !B.has(F.groupName)),
    [w, B]
  ), I = ie(() => {
    const F = A.map((ne) => ne.x).filter(Number.isFinite), G = F.length > 0 ? Math.min(...F) : 0, K = F.length > 0 ? Math.max(...F) : 10;
    return zt(G, K, 6, !1);
  }, [A]), R = ie(() => {
    const F = A.map((ne) => ne.y).filter(Number.isFinite), G = F.length > 0 ? Math.min(...F) : 0, K = F.length > 0 ? Math.max(...F) : 10;
    return zt(G, K, 5, !1);
  }, [A]), J = ie(() => {
    const F = A.map((G) => G.z).filter((G) => typeof G == "number" && Number.isFinite(G));
    return F.length === 0 ? null : { min: Math.min(...F), max: Math.max(...F) };
  }, [A]), Q = ie(
    () => o ? zs(A) : null,
    [o, A]
  ), P = (F) => {
    D((G) => {
      const K = new Set(G);
      return K.has(F) ? K.delete(F) : K.add(F), K;
    });
  }, Y = ie(
    () => N.map((F, G) => ({
      key: F,
      label: F,
      color: Xe(G, void 0, c),
      hidden: B.has(F)
    })),
    [N, c, B]
  ), re = h && N.length > 1, E = ie(
    () => ({
      top: 18,
      right: 22,
      bottom: v ? 46 : 34,
      left: y ? 64 : 52
    }),
    [v, y]
  );
  return /* @__PURE__ */ r(
    Ut,
    {
      title: l,
      subtitle: s,
      height: d,
      loading: g,
      isEmpty: e.length === 0,
      emptyMessage: u,
      exportable: f,
      exportFileName: x,
      headerAction: k,
      svgRef: H,
      style: z,
      className: T,
      legend: re ? /* @__PURE__ */ r(
        Ir,
        {
          items: Y,
          interactive: m,
          onToggle: P
        }
      ) : void 0,
      children: (F) => {
        const G = Math.max(40, F - E.left - E.right), K = Math.max(40, d - E.top - E.bottom), ne = I.max - I.min || 1, ee = R.max - R.min || 1, ye = (j) => E.left + (j - I.min) / ne * G, oe = (j) => E.top + K - (j - R.min) / ee * K, ae = (j) => {
          if (typeof j != "number" || !J) return t;
          const O = J.max - J.min;
          if (O <= 0) return (n + i) / 2;
          const le = (j - J.min) / O;
          return n + le * (i - n);
        }, he = () => {
          V(null), W(null);
        };
        return /* @__PURE__ */ p(Ne, { children: [
          /* @__PURE__ */ p(
            "svg",
            {
              ref: H,
              width: F,
              height: d,
              viewBox: `0 0 ${F} ${d}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": S || l || "Scatter plot",
              onMouseLeave: he,
              children: [
                R.ticks.map((j) => {
                  const O = oe(j);
                  return /* @__PURE__ */ p("g", { children: [
                    a && /* @__PURE__ */ r(
                      "line",
                      {
                        x1: E.left,
                        y1: O,
                        x2: E.left + G,
                        y2: O,
                        className: "eg-chart-gridline"
                      }
                    ),
                    /* @__PURE__ */ r(
                      "text",
                      {
                        x: E.left - 10,
                        y: O,
                        dy: "0.35em",
                        textAnchor: "end",
                        className: "eg-chart-axis-label",
                        children: C(j)
                      }
                    )
                  ] }, `y-${j}`);
                }),
                I.ticks.map((j) => {
                  const O = ye(j);
                  return /* @__PURE__ */ p("g", { children: [
                    a && /* @__PURE__ */ r(
                      "line",
                      {
                        x1: O,
                        y1: E.top,
                        x2: O,
                        y2: E.top + K,
                        className: "eg-chart-gridline"
                      }
                    ),
                    /* @__PURE__ */ r(
                      "text",
                      {
                        x: O,
                        y: E.top + K + 18,
                        textAnchor: "middle",
                        className: "eg-chart-axis-label",
                        children: b(j)
                      }
                    )
                  ] }, `x-${j}`);
                }),
                /* @__PURE__ */ r(
                  "line",
                  {
                    x1: E.left,
                    y1: E.top,
                    x2: E.left,
                    y2: E.top + K,
                    className: "eg-chart-axis-line"
                  }
                ),
                /* @__PURE__ */ r(
                  "line",
                  {
                    x1: E.left,
                    y1: E.top + K,
                    x2: E.left + G,
                    y2: E.top + K,
                    className: "eg-chart-axis-line"
                  }
                ),
                v && /* @__PURE__ */ r(
                  "text",
                  {
                    x: E.left + G / 2,
                    y: d - 6,
                    textAnchor: "middle",
                    className: "eg-chart-axis-title",
                    children: v
                  }
                ),
                y && /* @__PURE__ */ r(
                  "text",
                  {
                    x: 14,
                    y: E.top + K / 2,
                    textAnchor: "middle",
                    transform: `rotate(-90, 14, ${E.top + K / 2})`,
                    className: "eg-chart-axis-title",
                    children: y
                  }
                ),
                Q && /* @__PURE__ */ p("g", { children: [
                  /* @__PURE__ */ r(
                    "line",
                    {
                      x1: ye(I.min),
                      y1: Math.max(
                        E.top,
                        Math.min(
                          E.top + K,
                          oe(Q.slope * I.min + Q.intercept)
                        )
                      ),
                      x2: ye(I.max),
                      y2: Math.max(
                        E.top,
                        Math.min(
                          E.top + K,
                          oe(Q.slope * I.max + Q.intercept)
                        )
                      ),
                      stroke: "var(--eg-text-muted, #64748b)",
                      strokeWidth: 1.75,
                      strokeDasharray: "6 4"
                    }
                  ),
                  /* @__PURE__ */ r(
                    "text",
                    {
                      x: E.left + G - 4,
                      y: E.top + 12,
                      textAnchor: "end",
                      className: "eg-chart-axis-label",
                      children: `R² = ${Q.r2.toFixed(2)}`
                    }
                  )
                ] }),
                A.map((j) => {
                  const O = ye(j.x), le = oe(j.y), te = ae(j.z), se = Z === j.origIdx, de = Z !== null && !se, ge = () => {
                    const pe = [
                      { label: v || "X", value: b(j.x), color: j.resolvedColor },
                      { label: y || "Y", value: C(j.y), color: j.resolvedColor }
                    ];
                    typeof j.z == "number" && pe.push({
                      label: "Size",
                      value: $(j.z),
                      color: j.resolvedColor
                    }), V(j.origIdx), W({
                      x: O,
                      y: le - te,
                      title: j.label || j.groupName,
                      items: pe,
                      footer: j.label && j.group ? `Group: ${j.group}` : void 0
                    });
                  };
                  return /* @__PURE__ */ r(
                    "circle",
                    {
                      cx: O,
                      cy: le,
                      r: se ? te + 2 : te,
                      fill: j.resolvedColor,
                      fillOpacity: de ? 0.25 : 0.78,
                      stroke: j.resolvedColor,
                      strokeWidth: se ? 2.5 : 1.5,
                      className: "eg-chart-interactive",
                      style: { cursor: _ ? "pointer" : "default" },
                      tabIndex: _ ? 0 : void 0,
                      role: _ ? "button" : void 0,
                      "aria-label": `${j.label || j.groupName}: (${b(j.x)}, ${C(j.y)})`,
                      onMouseEnter: ge,
                      onFocus: ge,
                      onBlur: he,
                      onClick: () => _ == null ? void 0 : _(j, j.origIdx),
                      onKeyDown: (pe) => {
                        _ && (pe.key === "Enter" || pe.key === " ") && (pe.preventDefault(), _(j, j.origIdx));
                      }
                    },
                    `pt-${j.origIdx}`
                  );
                })
              ]
            }
          ),
          /* @__PURE__ */ r(Gt, { tooltip: X, containerWidth: F })
        ] });
      }
    }
  );
}, Os = ({
  data: e,
  variant: t = "line",
  width: n = 120,
  height: i = 36,
  color: o = "var(--eg-color-primary, #10b981)",
  strokeWidth: a = 2,
  curve: l = "smooth",
  showLastDot: s = !0,
  showMinMaxDots: d = !1,
  ariaLabel: c = "Trend sparkline",
  className: g = "",
  style: u
}) => {
  const h = Fr().replace(/:/g, ""), m = typeof n == "number" ? n : 120, f = 4, x = ie(() => {
    const T = e.filter((w) => Number.isFinite(w));
    if (T.length === 0) return null;
    const H = Math.min(...T), B = Math.max(...T), D = B - H || 1, Z = Math.max(8, m - f * 2), V = Math.max(8, i - f * 2), X = T.map((w, A) => {
      const I = T.length === 1 ? f + Z / 2 : f + A / (T.length - 1) * Z, R = f + V - (w - H) / D * V;
      return { x: I, y: R, val: w, idx: A };
    }), W = T.indexOf(H), N = T.indexOf(B);
    return { clean: T, min: H, max: B, innerW: Z, innerH: V, points: X, minIdx: W, maxIdx: N };
  }, [e, m, i]);
  if (!x)
    return null;
  const { clean: k, points: v, innerW: y, innerH: b, minIdx: C, maxIdx: $ } = x, _ = zi(v, l === "smooth"), S = f + b, z = v.length > 1 ? `${_} L ${v[v.length - 1].x.toFixed(2)} ${S.toFixed(2)} L ${v[0].x.toFixed(2)} ${S.toFixed(2)} Z` : "";
  return /* @__PURE__ */ p(
    "svg",
    {
      width: n,
      height: i,
      viewBox: `0 0 ${m} ${i}`,
      preserveAspectRatio: "none",
      className: `eg-sparkline ${g}`.trim(),
      style: { display: "inline-block", verticalAlign: "middle", overflow: "visible", ...u },
      role: "img",
      "aria-label": c,
      children: [
        /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ p("linearGradient", { id: `eg-spark-grad-${h}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ r("stop", { offset: "0%", stopColor: o, stopOpacity: "0.32" }),
          /* @__PURE__ */ r("stop", { offset: "100%", stopColor: o, stopOpacity: "0.02" })
        ] }) }),
        t === "bar" ? (() => {
          const T = y / k.length, H = Math.min(2, T * 0.2), B = Math.max(2, T - H), D = Math.min(0, x.min), Z = x.max - D || 1;
          return k.map((V, X) => {
            const W = Math.max(2, (V - D) / Z * b), N = f + X * T + H / 2, w = f + b - W;
            return /* @__PURE__ */ r(
              "rect",
              {
                x: N,
                y: w,
                width: B,
                height: W,
                rx: 1.5,
                fill: o,
                opacity: X === k.length - 1 ? 1 : 0.72
              },
              X
            );
          });
        })() : /* @__PURE__ */ p(Ne, { children: [
          t === "area" && z && /* @__PURE__ */ r("path", { d: z, fill: `url(#eg-spark-grad-${h})`, stroke: "none" }),
          /* @__PURE__ */ r(
            "path",
            {
              d: _,
              fill: "none",
              stroke: o,
              strokeWidth: a,
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          d && v[C] && /* @__PURE__ */ r(
            "circle",
            {
              cx: v[C].x,
              cy: v[C].y,
              r: 2.8,
              fill: "var(--eg-color-crimson, #ef4444)"
            }
          ),
          d && v[$] && /* @__PURE__ */ r(
            "circle",
            {
              cx: v[$].x,
              cy: v[$].y,
              r: 2.8,
              fill: "var(--eg-color-emerald, #00dc82)"
            }
          ),
          s && v.length > 0 && /* @__PURE__ */ r(
            "circle",
            {
              cx: v[v.length - 1].x,
              cy: v[v.length - 1].y,
              r: 3,
              fill: o
            }
          )
        ] })
      ]
    }
  );
};
function et(e, t) {
  return t.getValue ? t.getValue(e) : e[t.key];
}
function Vs(e, t, n = "string") {
  if (e == null && t == null) return 0;
  if (e == null) return -1;
  if (t == null) return 1;
  switch (n) {
    case "number": {
      const i = Number(e), o = Number(t);
      return Number.isNaN(i) && Number.isNaN(o) ? 0 : Number.isNaN(i) ? -1 : Number.isNaN(o) ? 1 : i - o;
    }
    case "date": {
      const i = new Date(e).getTime() || 0, o = new Date(t).getTime() || 0;
      return i - o;
    }
    case "ip": {
      const i = String(e).trim().split(".").map((a) => parseInt(a, 10) || 0), o = String(t).trim().split(".").map((a) => parseInt(a, 10) || 0);
      for (let a = 0; a < 4; a++) {
        const l = (i[a] || 0) - (o[a] || 0);
        if (l !== 0) return l;
      }
      return 0;
    }
    case "string":
    default:
      return String(e).localeCompare(String(t), void 0, {
        sensitivity: "base",
        numeric: !0
      });
  }
}
function Bn(e) {
  if (e == null) return '""';
  let t = String(e);
  return (t.includes('"') || t.includes(",") || t.includes(`
`) || t.includes("\r")) && (t = `"${t.replace(/"/g, '""')}"`), t;
}
function Rn(e, t, n) {
  const i = new Blob([e], { type: t }), o = URL.createObjectURL(i), a = document.createElement("a");
  a.href = o, a.setAttribute("download", n), document.body.appendChild(a), a.click(), document.body.removeChild(a), URL.revokeObjectURL(o);
}
function Pr(e) {
  return e ? typeof e == "string" ? e.trim().length > 0 : !!(e.min && e.min.trim() || e.max && e.max.trim()) : !1;
}
function Us(e) {
  var i, o;
  if (typeof e == "string") return e;
  const t = (i = e.min) == null ? void 0 : i.trim(), n = (o = e.max) == null ? void 0 : o.trim();
  return t && n ? `${t} – ${n}` : t ? `≥ ${t}` : n ? `≤ ${n}` : "";
}
function Gs(e, t = "text", n) {
  var o, a, l, s;
  if (!Pr(n)) return !0;
  if (t === "select") {
    const d = String(n).trim().toLowerCase();
    return e != null && String(e).trim().toLowerCase() === d;
  }
  if (t === "number-range") {
    const d = n;
    if (e == null || e === "") return !1;
    const c = Number(e);
    if (!Number.isFinite(c)) return !1;
    if ((o = d.min) != null && o.trim()) {
      const g = Number(d.min);
      if (Number.isFinite(g) && c < g) return !1;
    }
    if ((a = d.max) != null && a.trim()) {
      const g = Number(d.max);
      if (Number.isFinite(g) && c > g) return !1;
    }
    return !0;
  }
  if (t === "date-range") {
    const d = n;
    if (e == null || e === "") return !1;
    const c = new Date(e).getTime();
    if (!Number.isFinite(c)) return !1;
    if ((l = d.min) != null && l.trim()) {
      const g = (/* @__PURE__ */ new Date(`${d.min}T00:00:00`)).getTime();
      if (Number.isFinite(g) && c < g) return !1;
    }
    if ((s = d.max) != null && s.trim()) {
      const g = (/* @__PURE__ */ new Date(`${d.max}T23:59:59.999`)).getTime();
      if (Number.isFinite(g) && c > g) return !1;
    }
    return !0;
  }
  const i = String(n).trim().toLowerCase();
  return e != null && String(e).toLowerCase().includes(i);
}
const ar = ["compact", "comfortable", "spacious"];
function Di({
  data: e,
  columns: t,
  keyExtractor: n,
  defaultPageSize: i = 15,
  pageSize: o,
  pageSizeOptions: a = [10, 15, 25, 50, 100],
  page: l,
  totalItems: s,
  manualPagination: d = !1,
  manualSorting: c = !1,
  manualFiltering: g = !1,
  onPageChange: u,
  onPageSizeChange: h,
  onSortChange: m,
  onFilterChange: f,
  onSearchChange: x,
  searchable: k = !0,
  searchPlaceholder: v = "Search records...",
  searchKeys: y,
  exportable: b = !0,
  exportFormats: C = ["csv"],
  exportFileName: $ = "export.csv",
  loading: _ = !1,
  emptyMessage: S = "No matching records found.",
  toolbarSlot: z,
  onRowClick: T,
  initialSortKey: H,
  initialSortDirection: B = null,
  multiSort: D = !1,
  showFilterRow: Z,
  selectable: V = !1,
  selectedKeys: X,
  defaultSelectedKeys: W = [],
  onSelectionChange: N,
  isRowSelectable: w,
  bulkActionsSlot: A,
  columnVisibilityToggle: I = !1,
  stickyHeader: R = !1,
  maxHeight: J,
  density: Q = "comfortable",
  densityToggle: P = !1,
  storageKey: Y,
  renderExpandedRow: re,
  expandOnRowClick: E = !1,
  defaultExpandedKeys: F = [],
  mobileCardView: G = !1,
  style: K,
  className: ne = ""
}) {
  const ye = `${Fr()}-pagesize`, [oe, ae] = M(""), [he, j] = M(
    () => H && B ? [{ key: H, direction: B }] : []
  ), [O, le] = M({}), [te, se] = M(i), [de, ge] = M(1), [pe, ze] = M(
    W
  ), [Ve, Me] = M(
    () => new Set(F)
  ), [He, qe] = M(() => {
    const L = t.filter((q) => q.hidden).map((q) => q.key);
    if (Y)
      try {
        const q = localStorage.getItem(`${Y}::hiddenCols`);
        if (q) return new Set(JSON.parse(q));
      } catch {
      }
    return new Set(L);
  }), [Se, De] = M(() => {
    if (Y)
      try {
        const L = localStorage.getItem(`${Y}::density`);
        if (L && ar.includes(L)) return L;
      } catch {
      }
    return Q;
  }), [Re, We] = M(!1), $e = Te(null), [Ee, Be] = M(null), Pe = Te(null);
  fe(() => () => {
    Pe.current !== null && window.clearTimeout(Pe.current);
  }, []), fe(() => {
    if (!Re) return;
    const L = (U) => {
      $e.current && !$e.current.contains(U.target) && We(!1);
    }, q = (U) => {
      U.key === "Escape" && We(!1);
    };
    return document.addEventListener("mousedown", L), document.addEventListener("keydown", q), () => {
      document.removeEventListener("mousedown", L), document.removeEventListener("keydown", q);
    };
  }, [Re]), fe(() => {
    if (Y)
      try {
        localStorage.setItem(
          `${Y}::hiddenCols`,
          JSON.stringify(Array.from(He))
        );
      } catch {
      }
  }, [Y, He]), fe(() => {
    if (Y)
      try {
        localStorage.setItem(`${Y}::density`, Se);
      } catch {
      }
  }, [Y, Se]);
  const Fe = o ?? te, qt = l ?? de, ke = ve(
    (L) => {
      l === void 0 && ge(L), u == null || u(L);
    },
    [l, u]
  ), Ue = ve(
    (L) => {
      o === void 0 && se(L), h == null || h(L);
    },
    [o, h]
  ), Ie = ie(
    () => t.filter((L) => !He.has(L.key)),
    [t, He]
  ), dt = (L) => {
    qe((q) => {
      const U = new Set(q);
      return U.has(L) ? U.delete(L) : t.length - U.size > 1 && U.add(L), U;
    });
  }, ot = ie(
    () => e.map((L, q) => ({
      row: L,
      index: q,
      key: n ? n(L, q) : q
    })),
    [e, n]
  ), mt = X !== void 0 ? X : pe, xt = ie(() => new Set(mt), [mt]), yt = ve(
    (L) => {
      if (X === void 0 && ze(L), N) {
        const q = new Set(L), U = ot.filter((ce) => q.has(ce.key)).map((ce) => ce.row);
        N(L, U);
      }
    },
    [X, ot, N]
  ), sn = ve(() => yt([]), [yt]), Ye = ie(
    () => ot.filter((L) => xt.has(L.key)).map((L) => L.row),
    [ot, xt]
  ), Fi = ie(
    () => Ie.some((L) => L.filterable),
    [Ie]
  ), Oi = Z ?? Fi, Vi = ie(() => {
    const L = {};
    for (const q of t)
      if (q.filterable && q.filterType === "select")
        if (q.filterOptions && q.filterOptions.length > 0)
          L[q.key] = q.filterOptions;
        else {
          const U = /* @__PURE__ */ new Set();
          for (const ce of e) {
            const me = et(ce, q);
            me != null && String(me).trim() !== "" && U.add(String(me).trim());
          }
          L[q.key] = Array.from(U).sort((ce, me) => ce.localeCompare(me));
        }
    return L;
  }, [t, e]), Lr = ie(() => {
    if (g) return ot;
    const L = oe.toLowerCase().trim(), q = Object.entries(O).filter(
      ([, U]) => Pr(U)
    );
    return !L && q.length === 0 ? ot : ot.filter(({ row: U }) => {
      if (L && !(y && y.length > 0 ? y.some((me) => {
        const be = t.find((Ae) => Ae.key === me), Ce = be ? et(U, be) : U[me];
        return Ce != null && String(Ce).toLowerCase().includes(L);
      }) : t.some((me) => {
        const be = et(U, me);
        return be != null && String(be).toLowerCase().includes(L);
      })))
        return !1;
      for (const [ce, me] of q) {
        const be = t.find((Ae) => Ae.key === ce);
        if (!be) continue;
        const Ce = et(U, be);
        if (!Gs(Ce, be.filterType || "text", me))
          return !1;
      }
      return !0;
    });
  }, [g, ot, oe, y, t, O]), at = ie(() => c || he.length === 0 ? Lr : [...Lr].sort((L, q) => {
    for (const U of he) {
      const ce = t.find((Ae) => Ae.key === U.key), me = ce ? et(L.row, ce) : L.row[U.key], be = ce ? et(q.row, ce) : q.row[U.key], Ce = Vs(me, be, (ce == null ? void 0 : ce.sortType) || "string");
      if (Ce !== 0)
        return U.direction === "desc" ? -Ce : Ce;
    }
    return 0;
  }), [c, Lr, he, t]), Ui = (L) => {
    const q = L.target.value;
    ae(q), x == null || x(q), ke(1);
  }, Yt = (L, q) => {
    le((U) => {
      const ce = { ...U, [L]: q };
      return f == null || f(ce), ce;
    }), ke(1);
  }, Gi = (L) => {
    le((q) => {
      const U = { ...q };
      return delete U[L], f == null || f(U), U;
    }), ke(1);
  }, qi = () => {
    ae(""), le({}), x == null || x(""), f == null || f({}), ke(1);
  }, Yi = (L, q = !1) => {
    j((U) => {
      const ce = U.findIndex((Ae) => Ae.key === L), me = ce >= 0 ? U[ce] : null;
      let be = "asc";
      me && (be = me.direction === "asc" ? "desc" : null);
      let Ce;
      return D && q ? ce >= 0 ? Ce = be === null ? U.filter((Ae) => Ae.key !== L) : U.map((Ae) => Ae.key === L ? { ...Ae, direction: be } : Ae) : Ce = [...U, { key: L, direction: "asc" }] : Ce = be ? [{ key: L, direction: be }] : [], m == null || m(Ce), Ce;
    }), ke(1);
  }, Kt = d ? s ?? at.length : at.length, bt = Math.max(1, Math.ceil(Kt / Fe)), Ge = Math.min(Math.max(1, qt), bt), Zt = ie(() => {
    if (d) return at;
    const L = (Ge - 1) * Fe;
    return at.slice(L, L + Fe);
  }, [d, at, Ge, Fe]), Ki = Kt === 0 ? 0 : (Ge - 1) * Fe + 1, Zi = Math.min(Ge * Fe, Kt), Xt = ie(
    () => Zt.filter(
      (L) => w ? w(L.row, L.index) : !0
    ),
    [Zt, w]
  ), $r = Xt.length > 0 && Xt.every((L) => xt.has(L.key)), Xi = !$r && Xt.some((L) => xt.has(L.key)), Ji = () => {
    const L = new Set(Xt.map((q) => q.key));
    if ($r)
      yt(mt.filter((q) => !L.has(q)));
    else {
      const q = new Set(mt);
      L.forEach((U) => q.add(U)), yt(Array.from(q));
    }
  }, Qi = (L) => {
    xt.has(L) ? yt(mt.filter((q) => q !== L)) : yt([...mt, L]);
  }, cn = (L) => {
    Me((q) => {
      const U = new Set(q);
      return U.has(L) ? U.delete(L) : U.add(L), U;
    });
  }, eo = ve((L, q) => {
    if (q == null) return;
    const U = String(q);
    navigator.clipboard && typeof navigator.clipboard.writeText == "function" && navigator.clipboard.writeText(U).catch(() => {
    }), Be(L), Pe.current !== null && window.clearTimeout(Pe.current), Pe.current = window.setTimeout(() => {
      Be(null);
    }, 1400);
  }, []), to = ve(
    (L) => {
      const q = V && Ye.length > 0 ? Ye : at.map((Ce) => Ce.row);
      if (q.length === 0) return;
      const U = $.replace(/\.(csv|json)$/i, "") || "export";
      if (L === "json") {
        const Ce = q.map((Ae) => {
          const _e = {};
          for (const st of Ie)
            _e[st.key] = et(Ae, st);
          return _e;
        });
        Rn(
          JSON.stringify(Ce, null, 2),
          "application/json;charset=utf-8;",
          `${U}.json`
        );
        return;
      }
      const ce = Ie.map((Ce) => Bn(Ce.label)).join(","), me = q.map(
        (Ce) => Ie.map((Ae) => Bn(et(Ce, Ae))).join(",")
      ), be = "\uFEFF" + [ce, ...me].join(`\r
`);
      Rn(be, "text/csv;charset=utf-8;", `${U}.csv`);
    },
    [V, Ye, at, Ie, $]
  ), _r = ie(
    () => Object.entries(O).filter(([, L]) => Pr(L)).map(([L, q]) => {
      var U;
      return {
        key: L,
        label: ((U = t.find((ce) => ce.key === L)) == null ? void 0 : U.label) || L,
        valueText: Us(q)
      };
    }),
    [O, t]
  ), Ke = !!re, lt = ie(
    () => Ie.some((L) => L.pinned === "left"),
    [Ie]
  ), Nr = Ie.length + (V ? 1 : 0) + (Ke ? 1 : 0), dn = (Ke ? 44 : 0) + (V ? 48 : 0), ro = [
    "eg-datagrid-container",
    R ? "eg-datagrid-container--sticky" : "",
    `eg-datagrid-container--${Se}`,
    G ? "eg-datagrid-container--mobile-cards" : "",
    ne
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { className: ro, style: K, children: [
    /* @__PURE__ */ p("div", { className: "eg-datagrid-toolbar", children: [
      /* @__PURE__ */ p("div", { className: "eg-datagrid-toolbar-left", children: [
        k && /* @__PURE__ */ p("div", { className: "eg-datagrid-search-wrap", children: [
          /* @__PURE__ */ r(
            "input",
            {
              type: "text",
              value: oe,
              onChange: Ui,
              placeholder: v,
              "aria-label": v,
              className: "eg-datagrid-search-input"
            }
          ),
          /* @__PURE__ */ p(
            "svg",
            {
              width: "16",
              height: "16",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              className: "eg-datagrid-search-icon",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ r("circle", { cx: "11", cy: "11", r: "8" }),
                /* @__PURE__ */ r("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })
              ]
            }
          ),
          oe && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              className: "eg-datagrid-search-clear",
              onClick: () => {
                ae(""), x == null || x(""), ke(1);
              },
              "aria-label": "Clear search",
              title: "Clear search",
              children: "×"
            }
          )
        ] }),
        z
      ] }),
      /* @__PURE__ */ p("div", { className: "eg-datagrid-toolbar-right", children: [
        P && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            className: "eg-datagrid-btn",
            onClick: () => {
              const L = (ar.indexOf(Se) + 1) % ar.length;
              De(ar[L]);
            },
            title: `Row density: ${Se} (click to cycle)`,
            "aria-label": `Row density: ${Se}`,
            children: [
              "Density: ",
              Se.charAt(0).toUpperCase() + Se.slice(1)
            ]
          }
        ),
        I && /* @__PURE__ */ p("div", { className: "eg-datagrid-popover-wrap", ref: $e, children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              className: "eg-datagrid-btn",
              onClick: () => We((L) => !L),
              "aria-expanded": Re,
              "aria-haspopup": "menu",
              children: [
                "Columns (",
                Ie.length,
                "/",
                t.length,
                ")"
              ]
            }
          ),
          Re && /* @__PURE__ */ p("div", { className: "eg-datagrid-popover", role: "menu", "aria-label": "Toggle visible columns", children: [
            /* @__PURE__ */ r("div", { className: "eg-datagrid-popover-title", children: "Visible Columns" }),
            t.map((L) => {
              const q = !He.has(L.key), U = q && Ie.length <= 1;
              return /* @__PURE__ */ p("label", { className: "eg-datagrid-popover-item", children: [
                /* @__PURE__ */ r(
                  "input",
                  {
                    type: "checkbox",
                    className: "eg-datagrid-checkbox",
                    checked: q,
                    disabled: U,
                    onChange: () => dt(L.key)
                  }
                ),
                /* @__PURE__ */ r("span", { children: L.label })
              ] }, L.key);
            })
          ] })
        ] }),
        /* @__PURE__ */ p("div", { className: "eg-datagrid-pagesize", children: [
          /* @__PURE__ */ r("label", { htmlFor: ye, children: "Show:" }),
          /* @__PURE__ */ r(
            "select",
            {
              id: ye,
              value: Fe,
              onChange: (L) => {
                Ue(Number(L.target.value)), ke(1);
              },
              "aria-label": "Rows per page",
              className: "eg-datagrid-select",
              children: a.map((L) => /* @__PURE__ */ r("option", { value: L, children: L }, L))
            }
          )
        ] }),
        b && C.map((L) => {
          const q = L.toUpperCase(), U = V && Ye.length > 0;
          return /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => to(L),
              disabled: at.length === 0,
              className: "eg-datagrid-btn",
              title: U ? `Export ${Ye.length} selected rows as ${q}` : `Export matching rows as ${q}`,
              children: [
                /* @__PURE__ */ p(
                  "svg",
                  {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ r("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                      /* @__PURE__ */ r("polyline", { points: "7 10 12 15 17 10" }),
                      /* @__PURE__ */ r("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                    ]
                  }
                ),
                /* @__PURE__ */ r("span", { children: U ? `Export ${q} (${Ye.length})` : `Export ${q}` })
              ]
            },
            L
          );
        })
      ] })
    ] }),
    V && Ye.length > 0 && /* @__PURE__ */ p("div", { className: "eg-datagrid-bulkbar", role: "region", "aria-label": "Bulk selection actions", children: [
      /* @__PURE__ */ p("div", { className: "eg-datagrid-bulkbar-info", children: [
        /* @__PURE__ */ p("span", { children: [
          Ye.length,
          " ",
          Ye.length === 1 ? "row" : "rows",
          " selected"
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: sn,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            children: "Clear selection"
          }
        )
      ] }),
      A && /* @__PURE__ */ r("div", { className: "eg-datagrid-bulkbar-actions", children: A(Ye, sn) })
    ] }),
    (_r.length > 0 || oe.trim().length > 0) && /* @__PURE__ */ p("div", { className: "eg-datagrid-filterchips", role: "region", "aria-label": "Active filters", children: [
      oe.trim() && /* @__PURE__ */ p("span", { className: "eg-datagrid-chip", children: [
        /* @__PURE__ */ p("span", { children: [
          "Search: ",
          /* @__PURE__ */ r("strong", { children: oe })
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            className: "eg-datagrid-chip-clear",
            onClick: () => {
              ae(""), x == null || x(""), ke(1);
            },
            "aria-label": "Remove search filter",
            children: "×"
          }
        )
      ] }),
      _r.map((L) => /* @__PURE__ */ p("span", { className: "eg-datagrid-chip", children: [
        /* @__PURE__ */ p("span", { children: [
          L.label,
          ": ",
          /* @__PURE__ */ r("strong", { children: L.valueText })
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            className: "eg-datagrid-chip-clear",
            onClick: () => Gi(L.key),
            "aria-label": `Remove filter for ${L.label}`,
            children: "×"
          }
        )
      ] }, L.key)),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: qi,
          className: "eg-datagrid-btn eg-datagrid-btn--sm",
          children: "Clear all"
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { className: "eg-datagrid-scroll", style: J ? { maxHeight: J } : void 0, children: /* @__PURE__ */ p("table", { className: "eg-datagrid-table", children: [
      /* @__PURE__ */ p("thead", { children: [
        /* @__PURE__ */ p("tr", { className: "eg-datagrid-thead-row", children: [
          Ke && /* @__PURE__ */ r(
            "th",
            {
              className: `eg-datagrid-th eg-datagrid-expand-th ${lt ? "eg-datagrid-pinned-left" : ""}`.trim(),
              style: lt ? { left: 0, boxShadow: "none" } : void 0,
              "aria-label": "Expand row"
            }
          ),
          V && /* @__PURE__ */ r(
            "th",
            {
              className: `eg-datagrid-th eg-datagrid-checkbox-th ${lt ? "eg-datagrid-pinned-left" : ""}`.trim(),
              style: lt ? { left: Ke ? "44px" : 0, boxShadow: "none" } : void 0,
              children: /* @__PURE__ */ r("label", { className: "eg-datagrid-checkbox-label", title: "Select all rows on page", children: /* @__PURE__ */ r(
                "input",
                {
                  type: "checkbox",
                  className: "eg-datagrid-checkbox",
                  checked: $r,
                  ref: (L) => {
                    L && (L.indeterminate = Xi);
                  },
                  onChange: Ji,
                  "aria-label": "Select all rows on current page"
                }
              ) })
            }
          ),
          Ie.map((L) => {
            const q = he.findIndex((Ae) => Ae.key === L.key), U = q >= 0 ? he[q] : null, ce = !!U, me = L.sortable !== !1, be = me ? (U == null ? void 0 : U.direction) === "asc" ? "ascending" : (U == null ? void 0 : U.direction) === "desc" ? "descending" : "none" : void 0, Ce = L.pinned === "left" ? "eg-datagrid-pinned-left" : L.pinned === "right" ? "eg-datagrid-pinned-right" : "";
            return /* @__PURE__ */ r(
              "th",
              {
                "aria-sort": be,
                className: `eg-datagrid-th ${ce ? "eg-datagrid-th--sorted" : ""} ${Ce}`.trim(),
                style: {
                  width: L.width,
                  textAlign: L.align || "left",
                  left: L.pinned === "left" ? `${dn}px` : void 0
                },
                children: me ? /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    onClick: (Ae) => Yi(L.key, Ae.shiftKey),
                    className: "eg-datagrid-sort-btn",
                    title: D ? `Sort by ${L.label} (Shift+Click to multi-sort)` : `Sort by ${L.label}`,
                    children: [
                      /* @__PURE__ */ r("span", { children: L.label }),
                      /* @__PURE__ */ r(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: { fontSize: "0.75rem", opacity: ce ? 1 : 0.4 },
                          children: (U == null ? void 0 : U.direction) === "asc" ? "▲" : (U == null ? void 0 : U.direction) === "desc" ? "▼" : "⇅"
                        }
                      ),
                      D && he.length > 1 && q >= 0 && /* @__PURE__ */ r("span", { className: "eg-datagrid-sort-priority", children: q + 1 })
                    ]
                  }
                ) : /* @__PURE__ */ r("span", { children: L.label })
              },
              L.key
            );
          })
        ] }),
        Oi && /* @__PURE__ */ p("tr", { className: "eg-datagrid-filter-row", children: [
          Ke && /* @__PURE__ */ r("th", { className: "eg-datagrid-filter-cell" }),
          V && /* @__PURE__ */ r("th", { className: "eg-datagrid-filter-cell" }),
          Ie.map((L) => {
            if (!L.filterable)
              return /* @__PURE__ */ r("th", { className: "eg-datagrid-filter-cell" }, `filter-${L.key}`);
            const q = L.filterType || "text", U = O[L.key];
            if (q === "select") {
              const ce = Vi[L.key] || [];
              return /* @__PURE__ */ r("th", { className: "eg-datagrid-filter-cell", children: /* @__PURE__ */ p(
                "select",
                {
                  className: "eg-datagrid-filter-input",
                  value: typeof U == "string" ? U : "",
                  onChange: (me) => Yt(L.key, me.target.value),
                  "aria-label": `Filter ${L.label}`,
                  children: [
                    /* @__PURE__ */ r("option", { value: "", children: "All" }),
                    ce.map((me) => /* @__PURE__ */ r("option", { value: me, children: me }, me))
                  ]
                }
              ) }, `filter-${L.key}`);
            }
            if (q === "number-range" || q === "date-range") {
              const ce = typeof U == "object" && U !== null ? U : {}, me = q === "date-range" ? "date" : "number";
              return /* @__PURE__ */ r("th", { className: "eg-datagrid-filter-cell", children: /* @__PURE__ */ p("div", { className: "eg-datagrid-filter-range", children: [
                /* @__PURE__ */ r(
                  "input",
                  {
                    type: me,
                    className: "eg-datagrid-filter-input",
                    placeholder: "Min",
                    value: ce.min || "",
                    onChange: (be) => Yt(L.key, {
                      ...ce,
                      min: be.target.value
                    }),
                    "aria-label": `Minimum ${L.label}`
                  }
                ),
                /* @__PURE__ */ r(
                  "input",
                  {
                    type: me,
                    className: "eg-datagrid-filter-input",
                    placeholder: "Max",
                    value: ce.max || "",
                    onChange: (be) => Yt(L.key, {
                      ...ce,
                      max: be.target.value
                    }),
                    "aria-label": `Maximum ${L.label}`
                  }
                )
              ] }) }, `filter-${L.key}`);
            }
            return /* @__PURE__ */ r("th", { className: "eg-datagrid-filter-cell", children: /* @__PURE__ */ r(
              "input",
              {
                type: "text",
                className: "eg-datagrid-filter-input",
                placeholder: L.filterPlaceholder || `Filter ${L.label}...`,
                value: typeof U == "string" ? U : "",
                onChange: (ce) => Yt(L.key, ce.target.value),
                "aria-label": `Filter ${L.label}`
              }
            ) }, `filter-${L.key}`);
          })
        ] })
      ] }),
      /* @__PURE__ */ r("tbody", { children: _ ? /* @__PURE__ */ r("tr", { children: /* @__PURE__ */ r("td", { colSpan: Nr, className: "eg-datagrid-state-td", children: /* @__PURE__ */ p("div", { className: "eg-datagrid-loading-wrap", role: "status", children: [
        /* @__PURE__ */ r("div", { className: "eg-datagrid-spinner" }),
        /* @__PURE__ */ r("span", { children: "Loading data records..." })
      ] }) }) }) : Zt.length === 0 ? /* @__PURE__ */ r("tr", { children: /* @__PURE__ */ r("td", { colSpan: Nr, className: "eg-datagrid-state-td", children: S }) }) : Zt.map(({ row: L, index: q, key: U }, ce) => {
        const me = V && xt.has(U), be = Ke && Ve.has(U), Ce = w ? w(L, q) : !0, Ae = !!(T || Ke && E);
        return /* @__PURE__ */ p(lo.Fragment, { children: [
          /* @__PURE__ */ p(
            "tr",
            {
              onClick: () => {
                Ke && E && cn(U), T == null || T(L, q);
              },
              className: `eg-datagrid-tr ${me ? "eg-datagrid-tr--selected" : ""} ${Ae ? "eg-datagrid-tr--clickable" : ""}`.trim(),
              children: [
                Ke && /* @__PURE__ */ r(
                  "td",
                  {
                    "data-label": G ? "Details" : void 0,
                    className: `eg-datagrid-td eg-datagrid-expand-td ${lt ? "eg-datagrid-pinned-left" : ""}`.trim(),
                    style: lt ? { left: 0, boxShadow: "none" } : void 0,
                    onClick: (_e) => _e.stopPropagation(),
                    children: /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        className: `eg-datagrid-expand-btn ${be ? "eg-datagrid-expand-btn--open" : ""}`.trim(),
                        onClick: () => cn(U),
                        "aria-expanded": be,
                        "aria-label": be ? "Collapse row details" : "Expand row details",
                        title: be ? "Collapse details" : "Expand details",
                        children: "▸"
                      }
                    )
                  }
                ),
                V && /* @__PURE__ */ r(
                  "td",
                  {
                    "data-label": G ? "Select" : void 0,
                    className: `eg-datagrid-td eg-datagrid-checkbox-td ${lt ? "eg-datagrid-pinned-left" : ""}`.trim(),
                    style: lt ? { left: Ke ? "44px" : 0, boxShadow: "none" } : void 0,
                    onClick: (_e) => _e.stopPropagation(),
                    children: /* @__PURE__ */ r("label", { className: "eg-datagrid-checkbox-label", children: /* @__PURE__ */ r(
                      "input",
                      {
                        type: "checkbox",
                        className: "eg-datagrid-checkbox",
                        checked: me,
                        disabled: !Ce,
                        onChange: () => Qi(U),
                        "aria-label": `Select row ${ce + 1}`
                      }
                    ) })
                  }
                ),
                Ie.map((_e) => {
                  const st = et(L, _e), pn = `${String(U)}::${_e.key}`, gn = Ee === pn, no = _e.pinned === "left" ? "eg-datagrid-pinned-left" : _e.pinned === "right" ? "eg-datagrid-pinned-right" : "";
                  return /* @__PURE__ */ r(
                    "td",
                    {
                      "data-label": G ? _e.label : void 0,
                      className: `eg-datagrid-td ${no}`.trim(),
                      style: {
                        textAlign: _e.align || "left",
                        left: _e.pinned === "left" ? `${dn}px` : void 0
                      },
                      children: /* @__PURE__ */ p("div", { className: "eg-datagrid-cell-inner", children: [
                        /* @__PURE__ */ r("span", { children: _e.render ? _e.render(L, q) : st != null ? String(st) : "—" }),
                        _e.copyable && st != null && String(st) !== "" && /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            className: `eg-datagrid-copy-btn ${gn ? "eg-datagrid-copy-btn--copied" : ""}`.trim(),
                            onClick: (io) => {
                              io.stopPropagation(), eo(pn, st);
                            },
                            "aria-label": `Copy ${_e.label}`,
                            title: `Copy ${_e.label}`,
                            children: gn ? "✓" : "Copy"
                          }
                        )
                      ] })
                    },
                    _e.key
                  );
                })
              ]
            }
          ),
          be && re && /* @__PURE__ */ r("tr", { className: "eg-datagrid-expanded-row", children: /* @__PURE__ */ r("td", { colSpan: Nr, children: re(L, q) }) })
        ] }, U);
      }) })
    ] }) }),
    /* @__PURE__ */ p("div", { className: "eg-datagrid-footer", children: [
      /* @__PURE__ */ p("div", { children: [
        "Showing ",
        /* @__PURE__ */ r("strong", { children: Ki }),
        " to ",
        /* @__PURE__ */ r("strong", { children: Zi }),
        " of",
        " ",
        /* @__PURE__ */ r("strong", { children: Kt }),
        " entries",
        (oe || _r.length > 0) && ` (filtered from ${e.length} total)`
      ] }),
      /* @__PURE__ */ p("div", { className: "eg-datagrid-pagination-controls", children: [
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => ke(1),
            disabled: Ge <= 1,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "First page",
            children: "« First"
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => ke(Math.max(1, Ge - 1)),
            disabled: Ge <= 1,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "Previous page",
            children: "‹ Prev"
          }
        ),
        /* @__PURE__ */ p("span", { className: "eg-datagrid-page-indicator", children: [
          "Page ",
          Ge,
          " of ",
          bt
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => ke(Math.min(bt, Ge + 1)),
            disabled: Ge >= bt,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "Next page",
            children: "Next ›"
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => ke(bt),
            disabled: Ge >= bt,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "Last page",
            children: "Last »"
          }
        )
      ] })
    ] })
  ] });
}
const Mt = ({
  title: e,
  value: t,
  subtitle: n,
  icon: i,
  iconBgColor: o = "rgba(16, 185, 129, 0.12)",
  iconColor: a = "var(--eg-color-primary, #10b981)",
  trend: l,
  sparkline: s,
  onClick: d,
  style: c,
  className: g = ""
}) => {
  const u = !!d;
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-stat-card ${g}`,
      onClick: d,
      style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "var(--eg-space-5, 20px)",
        background: "var(--eg-bg-secondary, #111827)",
        border: "1px solid var(--eg-border, rgba(255, 255, 255, 0.08))",
        borderRadius: "var(--eg-radius-lg, 14px)",
        boxShadow: "0 4px 16px -2px rgba(0, 0, 0, 0.2)",
        cursor: u ? "pointer" : "default",
        transition: "transform var(--eg-transition-fast, 150ms), border-color var(--eg-transition-fast, 150ms)",
        position: "relative",
        overflow: "hidden",
        minHeight: "120px",
        ...c
      },
      children: [
        /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }, children: [
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ r(
              "span",
              {
                style: {
                  fontSize: "var(--eg-text-xs, 0.8125rem)",
                  fontWeight: 600,
                  color: "var(--eg-text-muted, #9ca3af)",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em"
                },
                children: e
              }
            ),
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  fontSize: "var(--eg-text-3xl, 2rem)",
                  fontWeight: 700,
                  color: "var(--eg-text-primary, #f9fafb)",
                  marginTop: "var(--eg-space-1, 4px)",
                  lineHeight: 1.1,
                  fontFamily: "var(--eg-font-sans, inherit)"
                },
                children: typeof t == "number" ? t.toLocaleString() : t
              }
            )
          ] }),
          i && /* @__PURE__ */ r(
            "div",
            {
              style: {
                width: "44px",
                height: "44px",
                borderRadius: "var(--eg-radius-md, 10px)",
                background: o,
                color: a,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              },
              children: i
            }
          )
        ] }),
        s && /* @__PURE__ */ r("div", { style: { marginTop: "var(--eg-space-3, 12px)", width: "100%" }, children: s }),
        (n || l) && /* @__PURE__ */ p(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "var(--eg-space-3, 12px)",
              fontSize: "var(--eg-text-xs, 0.75rem)"
            },
            children: [
              l && /* @__PURE__ */ p(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "2px",
                    fontWeight: 600,
                    color: l.direction === "up" ? "#34d399" : l.direction === "down" ? "#f87171" : "var(--eg-text-muted, #9ca3af)"
                  },
                  children: [
                    l.direction === "up" ? "▲" : l.direction === "down" ? "▼" : "●",
                    " ",
                    l.value
                  ]
                }
              ),
              n && /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-muted, #9ca3af)" }, children: n })
            ]
          }
        )
      ]
    }
  );
}, dd = ({
  brandTitle: e = "Admin Portal",
  brandSubtitle: t = "Security & Control",
  logo: n,
  navItems: i,
  activeNavId: o,
  onNavSelect: a,
  user: l,
  onLogout: s,
  currentTitle: d,
  headerActions: c,
  children: g,
  style: u,
  className: h = ""
}) => {
  const [m, f] = M(!1), [x, k] = M(!1), v = (C) => {
    C.onClick && C.onClick(), a && a(C.id), k(!1);
  }, y = i.find((C) => C.id === o), b = d || (y == null ? void 0 : y.label) || e;
  return /* @__PURE__ */ p(
    "div",
    {
      className: `eg-admin-layout ${h}`,
      style: {
        display: "flex",
        minHeight: "100vh",
        background: "var(--eg-bg-primary, #030712)",
        color: "var(--eg-text-primary, #f9fafb)",
        fontFamily: "var(--eg-font-sans, inherit)",
        position: "relative",
        ...u
      },
      children: [
        x && /* @__PURE__ */ r(
          "div",
          {
            onClick: () => k(!1),
            style: {
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(4px)",
              zIndex: 99990
            }
          }
        ),
        /* @__PURE__ */ p(
          "aside",
          {
            style: {
              width: m ? "72px" : "260px",
              background: "var(--eg-bg-secondary, #111827)",
              borderRight: "1px solid var(--eg-border, rgba(255, 255, 255, 0.08))",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "width var(--eg-transition-normal, 220ms), transform var(--eg-transition-normal, 220ms)",
              zIndex: 99995,
              position: "sticky",
              top: 0,
              height: "100vh",
              flexShrink: 0,
              ...x ? {
                position: "fixed",
                left: 0,
                top: 0,
                bottom: 0,
                width: "280px",
                transform: "translateX(0)"
              } : {}
            },
            children: [
              /* @__PURE__ */ p("div", { children: [
                /* @__PURE__ */ p(
                  "div",
                  {
                    style: {
                      padding: m ? "16px 8px" : "20px 16px",
                      borderBottom: "1px solid var(--eg-border, rgba(255, 255, 255, 0.06))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: m ? "center" : "space-between",
                      gap: "12px"
                    },
                    children: [
                      /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "10px", overflow: "hidden" }, children: [
                        n ? /* @__PURE__ */ r("div", { style: { flexShrink: 0 }, children: n }) : /* @__PURE__ */ r(
                          "div",
                          {
                            style: {
                              width: "36px",
                              height: "36px",
                              borderRadius: "var(--eg-radius-md, 10px)",
                              background: "linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(56, 189, 248, 0.2))",
                              border: "1px solid rgba(16, 185, 129, 0.3)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "var(--eg-color-primary, #10b981)",
                              flexShrink: 0
                            },
                            children: /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                              /* @__PURE__ */ r("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                            ] })
                          }
                        ),
                        !m && /* @__PURE__ */ p("div", { style: { overflow: "hidden", whiteSpace: "nowrap" }, children: [
                          /* @__PURE__ */ r(
                            "div",
                            {
                              style: {
                                fontSize: "var(--eg-text-base, 1rem)",
                                fontWeight: 700,
                                color: "var(--eg-text-primary, #f9fafb)",
                                lineHeight: 1.2
                              },
                              children: e
                            }
                          ),
                          t && /* @__PURE__ */ r(
                            "div",
                            {
                              style: {
                                fontSize: "var(--eg-text-xs, 0.75rem)",
                                color: "var(--eg-text-muted, #9ca3af)"
                              },
                              children: t
                            }
                          )
                        ] })
                      ] }),
                      !x && /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => f(!m),
                          style: {
                            background: "transparent",
                            border: "none",
                            color: "var(--eg-text-muted, #9ca3af)",
                            cursor: "pointer",
                            padding: "4px",
                            display: m ? "none" : "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          },
                          title: m ? "Expand sidebar" : "Collapse sidebar",
                          children: /* @__PURE__ */ r("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ r("path", { d: "M15 18l-6-6 6-6" }) })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ r("nav", { style: { padding: "12px 8px", display: "flex", flexDirection: "column", gap: "4px" }, children: i.map((C) => {
                  const $ = C.id === o;
                  return /* @__PURE__ */ p(
                    "button",
                    {
                      type: "button",
                      onClick: () => v(C),
                      title: m ? C.label : void 0,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: m ? "center" : "space-between",
                        gap: "12px",
                        width: "100%",
                        padding: m ? "10px 0" : "10px 14px",
                        background: $ ? "var(--eg-color-emerald-glow, rgba(0, 220, 130, 0.12))" : "transparent",
                        border: "1px solid",
                        borderColor: $ ? "rgba(16, 185, 129, 0.25)" : "transparent",
                        borderRadius: "var(--eg-radius-md, 10px)",
                        color: $ ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #d1d5db)",
                        fontSize: "var(--eg-text-sm, 0.875rem)",
                        fontWeight: $ ? 600 : 500,
                        cursor: "pointer",
                        transition: "all var(--eg-transition-fast, 150ms)"
                      },
                      children: [
                        /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                          C.icon && /* @__PURE__ */ r(
                            "span",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "1.1rem"
                              },
                              children: C.icon
                            }
                          ),
                          !m && /* @__PURE__ */ r("span", { children: C.label })
                        ] }),
                        !m && C.badge != null && /* @__PURE__ */ r(
                          "span",
                          {
                            style: {
                              padding: "2px 8px",
                              borderRadius: "var(--eg-radius-pill, 9999px)",
                              fontSize: "var(--eg-text-xs, 0.75rem)",
                              fontWeight: 600,
                              background: C.badgeColor || "var(--eg-bg-tertiary, #1f2937)",
                              color: "var(--eg-text-primary, #f9fafb)"
                            },
                            children: C.badge
                          }
                        )
                      ]
                    },
                    C.id
                  );
                }) })
              ] }),
              /* @__PURE__ */ r(
                "div",
                {
                  style: {
                    padding: m ? "12px 8px" : "16px",
                    borderTop: "1px solid var(--eg-border, rgba(255, 255, 255, 0.06))"
                  },
                  children: m ? /* @__PURE__ */ r(
                    "button",
                    {
                      type: "button",
                      onClick: () => f(!1),
                      style: {
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        color: "var(--eg-text-muted, #9ca3af)",
                        cursor: "pointer",
                        padding: "8px 0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      title: "Expand sidebar",
                      children: /* @__PURE__ */ r("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ r("path", { d: "M9 18l6-6-6-6" }) })
                    }
                  ) : l ? /* @__PURE__ */ p(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px"
                      },
                      children: [
                        /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px", overflow: "hidden" }, children: [
                          l.photoURL ? /* @__PURE__ */ r(
                            "img",
                            {
                              src: l.photoURL,
                              alt: l.email,
                              style: { width: "32px", height: "32px", borderRadius: "50%" }
                            }
                          ) : /* @__PURE__ */ r(
                            "div",
                            {
                              style: {
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                background: "var(--eg-color-primary, #10b981)",
                                color: "#ffffff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "0.875rem",
                                fontWeight: 700,
                                flexShrink: 0
                              },
                              children: l.email.charAt(0).toUpperCase()
                            }
                          ),
                          /* @__PURE__ */ p("div", { style: { overflow: "hidden", whiteSpace: "nowrap" }, children: [
                            /* @__PURE__ */ r(
                              "div",
                              {
                                style: {
                                  fontSize: "var(--eg-text-xs, 0.8125rem)",
                                  fontWeight: 600,
                                  color: "var(--eg-text-primary, #f9fafb)",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden"
                                },
                                children: l.displayName || l.email.split("@")[0]
                              }
                            ),
                            /* @__PURE__ */ r(
                              "div",
                              {
                                style: {
                                  fontSize: "0.7rem",
                                  color: "var(--eg-text-muted, #9ca3af)",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden"
                                },
                                children: l.email
                              }
                            )
                          ] })
                        ] }),
                        s && /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: s,
                            style: {
                              background: "transparent",
                              border: "none",
                              color: "#f87171",
                              cursor: "pointer",
                              padding: "6px",
                              borderRadius: "var(--eg-radius-sm, 6px)"
                            },
                            title: "Sign Out",
                            children: /* @__PURE__ */ p("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ r("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
                              /* @__PURE__ */ r("polyline", { points: "16 17 21 12 16 7" }),
                              /* @__PURE__ */ r("line", { x1: "21", y1: "12", x2: "9", y2: "12" })
                            ] })
                          }
                        )
                      ]
                    }
                  ) : null
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", flex: 1, minWidth: 0, minHeight: "100vh" }, children: [
          /* @__PURE__ */ p(
            "header",
            {
              style: {
                height: "64px",
                background: "var(--eg-bg-secondary, #111827)",
                borderBottom: "1px solid var(--eg-border, rgba(255, 255, 255, 0.08))",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 var(--eg-space-6, 24px)",
                position: "sticky",
                top: 0,
                zIndex: 99980
              },
              children: [
                /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
                  /* @__PURE__ */ r(
                    "button",
                    {
                      type: "button",
                      onClick: () => k(!0),
                      style: {
                        display: "none",
                        background: "transparent",
                        border: "none",
                        color: "var(--eg-text-primary, #f9fafb)",
                        cursor: "pointer",
                        padding: "6px"
                      },
                      className: "eg-admin-mobile-toggle",
                      children: /* @__PURE__ */ p("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                        /* @__PURE__ */ r("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
                        /* @__PURE__ */ r("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
                        /* @__PURE__ */ r("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ r(
                    "h2",
                    {
                      style: {
                        fontSize: "var(--eg-text-lg, 1.125rem)",
                        fontWeight: 700,
                        color: "var(--eg-text-primary, #f9fafb)",
                        margin: 0
                      },
                      children: b
                    }
                  )
                ] }),
                /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
                  c,
                  /* @__PURE__ */ r(Vn, {}),
                  s && /* @__PURE__ */ p(
                    "button",
                    {
                      type: "button",
                      onClick: s,
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 12px",
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.25)",
                        borderRadius: "var(--eg-radius-md, 8px)",
                        color: "#f87171",
                        fontSize: "var(--eg-text-xs, 0.8125rem)",
                        fontWeight: 600,
                        cursor: "pointer"
                      },
                      children: [
                        /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                          /* @__PURE__ */ r("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
                          /* @__PURE__ */ r("polyline", { points: "16 17 21 12 16 7" }),
                          /* @__PURE__ */ r("line", { x1: "21", y1: "12", x2: "9", y2: "12" })
                        ] }),
                        /* @__PURE__ */ r("span", { children: "Sign Out" })
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ r(
            "main",
            {
              style: {
                flex: 1,
                padding: "var(--eg-space-6, 24px)",
                maxWidth: "1600px",
                width: "100%",
                boxSizing: "border-box"
              },
              children: g
            }
          )
        ] }),
        /* @__PURE__ */ r("style", { children: `
        @media (max-width: 768px) {
          .eg-admin-mobile-toggle {
            display: flex !important;
          }
          aside {
            display: ${x ? "flex !important" : "none !important"};
          }
        }
      ` })
      ]
    }
  );
}, ji = "EG_ADMIN_SALT_2026", qs = 3, Ys = 24 * 60 * 60 * 1e3, ln = "eg_admin_pin_verified_uid", Ks = 18;
async function Zs(e, t = ji) {
  if (typeof window > "u" || !window.crypto || !window.crypto.subtle)
    throw new Error("[eg-web-core] Web Crypto API is unavailable in this environment.");
  const i = new TextEncoder().encode(e + t), o = await crypto.subtle.digest("SHA-256", i);
  return Array.from(new Uint8Array(o)).map((l) => l.toString(16).padStart(2, "0")).join("");
}
async function xr() {
  if (typeof window > "u") return "unknown";
  try {
    const e = new AbortController(), t = setTimeout(() => e.abort(), 3e3), n = await fetch("https://api.ipify.org?format=json", { signal: e.signal });
    return clearTimeout(t), (await n.json()).ip || "unknown";
  } catch {
    return "unknown";
  }
}
function yr(e) {
  return e ? e.replace(/\./g, "_").replace(/[^a-zA-Z0-9_]/g, "") : "unknown";
}
async function br(e, t = {}) {
  const n = {
    locked: !1,
    unlocksAt: null,
    failCount: 0,
    hoursRemaining: 0
  };
  if (!e || e === "unknown") return n;
  try {
    const i = t.db || window.db;
    if (!i) {
      if (typeof window < "u") {
        const u = localStorage.getItem(`admin_lock_${yr(e)}`);
        if (u) {
          const h = JSON.parse(u), m = new Date(h.unlocksAt);
          if (/* @__PURE__ */ new Date() < m) {
            const f = Math.max(1, Math.ceil((m.getTime() - Date.now()) / 36e5));
            return { locked: !0, unlocksAt: m, failCount: h.failCount || 3, hoursRemaining: f };
          }
        }
      }
      return n;
    }
    const o = t.lockoutCollection || "admin_lockout", a = i.collection(o).doc(yr(e)), l = await a.get();
    if (!l.exists) return n;
    const s = l.data() || {}, d = s.failCount || 0;
    if (!s.lockedUntil)
      return { ...n, failCount: d };
    const c = s.lockedUntil.toDate ? s.lockedUntil.toDate() : new Date(s.lockedUntil), g = /* @__PURE__ */ new Date();
    if (g < c) {
      const u = c.getTime() - g.getTime(), h = Math.max(1, Math.ceil(u / 36e5));
      return {
        locked: !0,
        unlocksAt: c,
        failCount: d,
        hoursRemaining: h
      };
    } else {
      try {
        await a.update({ failCount: 0, lockedUntil: null });
      } catch {
      }
      return n;
    }
  } catch (i) {
    return console.warn("[eg-web-core] checkAdminLockout error (fail-open):", i.message), n;
  }
}
async function Hr(e, t, n, i = {}) {
  var s, d, c, g, u, h, m, f;
  const o = i.maxFailAttempts ?? qs, a = i.lockoutDurationMs ?? Ys, l = yr(e);
  try {
    const x = i.db || window.db;
    if (x) {
      const k = i.lockoutCollection || "admin_lockout", v = x.collection(k).doc(l), y = await v.get(), C = (y.exists && y.data().failCount || 0) + 1, $ = {
        ipAddress: e,
        email: t,
        failCount: C,
        lastFailAt: ((c = (d = (s = window.firebase) == null ? void 0 : s.firestore) == null ? void 0 : d.FieldValue) == null ? void 0 : c.serverTimestamp()) || /* @__PURE__ */ new Date()
      };
      if (C >= o) {
        const _ = new Date(Date.now() + a), S = (u = (g = window.firebase) == null ? void 0 : g.firestore) == null ? void 0 : u.Timestamp;
        $.lockedUntil = S ? S.fromDate(_) : _.toISOString(), $.lockedAt = ((f = (m = (h = window.firebase) == null ? void 0 : h.firestore) == null ? void 0 : m.FieldValue) == null ? void 0 : f.serverTimestamp()) || /* @__PURE__ */ new Date();
      }
      await v.set($, { merge: !0 });
    } else if (typeof window < "u") {
      const k = `admin_lock_${l}`, v = localStorage.getItem(k), b = ((v ? JSON.parse(v) : { failCount: 0 }).failCount || 0) + 1, C = { ip: e, email: t, failCount: b };
      b >= o && (C.unlocksAt = new Date(Date.now() + a).toISOString()), localStorage.setItem(k, JSON.stringify(C));
    }
    await Pi({
      email: t,
      ipAddress: e,
      outcome: n,
      userAgent: typeof navigator < "u" ? navigator.userAgent : "",
      uid: null,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }, i);
  } catch (x) {
    console.warn("[eg-web-core] recordAdminFailedAttempt warning:", x.message);
  }
}
async function Xs(e, t = {}) {
  const n = yr(e);
  try {
    const i = t.db || window.db;
    if (i) {
      const o = t.lockoutCollection || "admin_lockout";
      await i.collection(o).doc(n).delete();
    }
    typeof window < "u" && localStorage.removeItem(`admin_lock_${n}`);
  } catch {
  }
}
async function Pi(e, t = {}) {
  try {
    const n = t.db || window.db;
    if (!n) return;
    const i = t.logCollection || "admin_login_log", o = n.collection(i).doc("meta");
    await n.runTransaction(async (a) => {
      var u, h, m, f;
      const l = await a.get(o);
      let s = 1, d = 0;
      l.exists && (s = l.data().currentPage || 1, d = l.data().currentCount || 0), d >= Ks && (s++, d = 0);
      const c = n.collection(i).doc(`page_${s}`), g = window.firebase;
      a.set(
        c,
        {
          pageNum: s,
          logs: (h = (u = g == null ? void 0 : g.firestore) == null ? void 0 : u.FieldValue) != null && h.arrayUnion ? g.firestore.FieldValue.arrayUnion({
            ...e,
            timestamp: e.timestamp || (/* @__PURE__ */ new Date()).toISOString()
          }) : [{ ...e, timestamp: e.timestamp || (/* @__PURE__ */ new Date()).toISOString() }]
        },
        { merge: !0 }
      ), a.set(o, {
        currentPage: s,
        currentCount: d + 1,
        lastUpdated: ((f = (m = g == null ? void 0 : g.firestore) == null ? void 0 : m.FieldValue) == null ? void 0 : f.serverTimestamp()) || /* @__PURE__ */ new Date()
      });
    });
  } catch (n) {
    console.warn("[eg-web-core] logAdminLoginAttempt failed (non-critical):", n.message);
  }
}
function En(e, t = ln) {
  if (typeof window > "u" || !e) return !1;
  try {
    return sessionStorage.getItem(t) === e;
  } catch {
    return !1;
  }
}
function Js(e, t = ln) {
  if (!(typeof window > "u" || !e))
    try {
      sessionStorage.setItem(t, e);
    } catch {
    }
}
function Dt(e = ln) {
  if (!(typeof window > "u"))
    try {
      sessionStorage.removeItem(e);
    } catch {
    }
}
async function Qs(e = {}) {
  const t = await xr(), n = await br(t, e);
  if (n.locked)
    throw new Error(
      `Access is temporarily blocked due to repeated failed attempts. Please try again in ${n.hoursRemaining} hour(s).`
    );
  const i = await Or(e.firebaseConfig, e.appName), o = window.firebase;
  if (!i || !o || !o.auth)
    throw new Error("[eg-web-core] Firebase Authentication SDK is unavailable.");
  try {
    o.auth.Auth && o.auth.Auth.Persistence && await i.setPersistence(o.auth.Auth.Persistence.SESSION);
  } catch {
  }
  const a = new o.auth.GoogleAuthProvider();
  let l = null;
  try {
    l = await i.signInWithPopup(a);
  } catch (c) {
    throw c.code === "auth/popup-closed-by-user" ? new Error("Sign-in popup was cancelled by user.") : (await Hr(t, "unknown-google-user", "fail_google", e), c);
  }
  const s = l.user;
  if (!s || !s.email)
    throw new Error("No user profile received from Google Authentication.");
  const d = e.allowedEmails;
  if (d && d.length > 0 && !d.some((g) => g.toLowerCase() === s.email.toLowerCase()))
    throw await i.signOut(), Dt(e.sessionKey), await Hr(t, s.email, "fail_unauthorized", e), new Error(`Unauthorized account (${s.email}). Access to this administrative portal is restricted.`);
  return {
    uid: s.uid,
    email: s.email,
    displayName: s.displayName,
    photoURL: s.photoURL
  };
}
async function ec(e, t, n = {}) {
  var g, u;
  const i = n.pinLength ?? 16, o = e.replace(/\D/g, "");
  if (o.length !== i)
    return {
      success: !1,
      error: `PIN must be exactly ${i} numeric digits. Received ${o.length}.`
    };
  const a = n.ip || await xr(), l = await br(a, n);
  if (l.locked)
    return {
      success: !1,
      error: `Access blocked due to excessive failed attempts. Try again in ${l.hoursRemaining} hour(s).`
    };
  const s = n.salt || n.pinSalt || ji, d = await Zs(o, s);
  let c = !1;
  if (n.expectedPinHash)
    c = n.expectedPinHash.toLowerCase() === d.toLowerCase();
  else
    try {
      const h = n.db || await po(n.firebaseConfig), m = n.securityCollection || "admin_security", f = await h.collection(m).doc(t.uid).get();
      if (f.exists)
        c = (((g = f.data()) == null ? void 0 : g.pinHash) || "").toLowerCase() === d.toLowerCase();
      else {
        const x = await h.collection(m).doc("config").get();
        x.exists && (c = (((u = x.data()) == null ? void 0 : u.pinHash) || "").toLowerCase() === d.toLowerCase());
      }
    } catch (h) {
      return {
        success: !1,
        error: `Database error while verifying PIN: ${h.message}`
      };
    }
  return c ? (Js(t.uid, n.sessionKey), await Xs(a, n), await Pi({
    email: t.email,
    ipAddress: a,
    outcome: "success",
    userAgent: typeof navigator < "u" ? navigator.userAgent : "",
    uid: t.uid,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  }, n), { success: !0 }) : (Dt(n.sessionKey), await Hr(a, t.email, "fail_pin", n), {
    success: !1,
    error: "Incorrect security PIN. Access denied."
  });
}
async function tc(e = {}) {
  Dt(e.sessionKey);
  try {
    const t = await Or(e.firebaseConfig);
    t && typeof t.signOut == "function" && await t.signOut();
  } catch (t) {
    console.warn("[eg-web-core] adminSignOut warning:", t.message);
  }
}
function Hi(e = {}) {
  const [t, n] = M(null), [i, o] = M(!1), [a, l] = M(!0), [s, d] = M(null), [c, g] = M("unknown"), [u, h] = M({
    locked: !1,
    unlocksAt: null,
    failCount: 0,
    hoursRemaining: 0
  }), m = ve(async () => {
    try {
      const b = c !== "unknown" ? c : await xr();
      if (b !== "unknown") {
        g(b);
        const C = await br(b, e);
        h(C);
      }
    } catch {
    }
  }, [c, e]);
  fe(() => {
    let b = !0;
    async function C() {
      l(!0);
      try {
        const $ = await xr();
        if (b) {
          g($);
          const S = await br($, e);
          h(S);
        }
        const _ = await Or(e.firebaseConfig, e.appName);
        _ && typeof _.onAuthStateChanged == "function" ? _.onAuthStateChanged((S) => {
          if (b) {
            if (S && S.email) {
              if (e.allowedEmails && e.allowedEmails.length > 0 && !e.allowedEmails.some(
                (B) => B.toLowerCase() === S.email.toLowerCase()
              )) {
                Dt(e.sessionKey), n(null), o(!1), l(!1), _.signOut();
                return;
              }
              const z = {
                uid: S.uid,
                email: S.email,
                displayName: S.displayName,
                photoURL: S.photoURL
              };
              n(z);
              const T = En(S.uid, e.sessionKey);
              o(T);
            } else
              n(null), o(!1);
            l(!1);
          }
        }) : l(!1);
      } catch ($) {
        b && (d($.message || "Failed to initialize administrative security layer."), l(!1));
      }
    }
    return C(), () => {
      b = !1;
    };
  }, [e.sessionKey, e.firebaseConfig, e.appName]);
  const f = ve(async () => {
    d(null), l(!0);
    try {
      const b = await Qs(e);
      n(b);
      const C = En(b.uid, e.sessionKey);
      return o(C), await m(), l(!1), b;
    } catch (b) {
      return d(b.message || "Google authentication failed."), await m(), l(!1), null;
    }
  }, [e, m]), x = ve(
    async (b, C = {}) => {
      if (!t)
        return d("Please sign in with Google first."), !1;
      d(null), l(!0);
      try {
        const $ = await ec(b, t, {
          ...e,
          ...C,
          ip: c
        });
        return $.success ? (o(!0), d(null), await m(), l(!1), !0) : (o(!1), d($.error || "Incorrect security PIN."), await m(), l(!1), !1);
      } catch ($) {
        return o(!1), d($.message || "Failed to verify security PIN."), await m(), l(!1), !1;
      }
    },
    [t, e, c, m]
  ), k = ve(async () => {
    l(!0);
    try {
      await tc(e), n(null), o(!1), d(null);
    } finally {
      l(!1);
    }
  }, [e]), v = ve(() => {
    Dt(e.sessionKey), o(!1);
  }, [e.sessionKey]), y = ve(() => {
    d(null);
  }, []);
  return {
    user: t,
    isPinVerified: i,
    isAuthenticated: !!(t && i),
    isLoading: a,
    error: s,
    lockout: u,
    clientIP: c,
    loginWithGoogle: f,
    verifyPin: x,
    logout: k,
    resetPinPrompt: v,
    refreshLockout: m,
    clearError: y
  };
}
const rc = ({
  title: e = "Admin Portal",
  subtitle: t = "Sign in with your authorized administrator credentials",
  logo: n,
  allowedEmails: i,
  pinConfig: o,
  authConfig: a,
  onSuccess: l,
  style: s,
  className: d = ""
}) => {
  const c = {
    ...a,
    ...i ? { allowedEmails: i } : {},
    ...o != null && o.salt ? { pinSalt: o.salt } : {}
  }, {
    user: g,
    isAuthenticated: u,
    isLoading: h,
    error: m,
    lockout: f,
    loginWithGoogle: x,
    verifyPin: k,
    logout: v,
    clearError: y
  } = Hi(c), [b, C] = M(["", "", "", ""]), [$, _] = M(!1), [S, z] = M(!1), T = [
    Te(null),
    Te(null),
    Te(null),
    Te(null)
  ];
  fe(() => {
    u && g && l && l(g);
  }, [u, g, l]), fe(() => {
    g && !u && setTimeout(() => {
      var W;
      (W = T[0].current) == null || W.focus();
    }, 100);
  }, [g, u]);
  const H = (W, N) => {
    var I;
    const w = N.replace(/\D/g, "");
    if (w.length > 4) {
      D(w);
      return;
    }
    const A = [...b];
    A[W] = w, C(A), w.length === 4 && W < 3 && ((I = T[W + 1].current) == null || I.focus());
  }, B = (W, N) => {
    var w;
    N.key === "Backspace" && b[W].length === 0 && W > 0 && ((w = T[W - 1].current) == null || w.focus());
  }, D = (W) => {
    var J, Q, P, Y;
    const N = W.replace(/\D/g, "").slice(0, 16), w = N.slice(0, 4), A = N.slice(4, 8), I = N.slice(8, 12), R = N.slice(12, 16);
    C([w, A, I, R]), N.length >= 16 ? (J = T[3].current) == null || J.focus() : N.length >= 12 ? (Q = T[3].current) == null || Q.focus() : N.length >= 8 ? (P = T[2].current) == null || P.focus() : N.length >= 4 && ((Y = T[1].current) == null || Y.focus());
  }, Z = (W) => {
    W.preventDefault();
    const N = W.clipboardData.getData("text");
    D(N);
  }, V = async (W) => {
    W.preventDefault(), y();
    const N = b.join("");
    if (N.length !== 16)
      return;
    z(!0);
    const w = await k(N, o);
    z(!1), w && g && l && l(g);
  }, X = b.join("").length;
  return /* @__PURE__ */ r(
    "div",
    {
      className: `eg-admin-login-wrapper ${d}`,
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "75vh",
        padding: "var(--eg-space-4, 16px)",
        ...s
      },
      children: /* @__PURE__ */ p(
        "div",
        {
          className: "eg-admin-login-card",
          style: {
            width: "100%",
            maxWidth: "460px",
            background: "var(--eg-bg-secondary, #111827)",
            border: "1px solid var(--eg-border, rgba(255,255,255,0.08))",
            borderRadius: "var(--eg-radius-xl, 20px)",
            padding: "var(--eg-space-8, 32px)",
            boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.4)",
            position: "relative",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  position: "absolute",
                  top: "-50px",
                  right: "-50px",
                  width: "160px",
                  height: "160px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, var(--eg-color-emerald-glow, rgba(0, 220, 130, 0.15)) 0%, transparent 70%)",
                  pointerEvents: "none"
                }
              }
            ),
            /* @__PURE__ */ p("div", { style: { textAlign: "center", marginBottom: "var(--eg-space-6, 24px)" }, children: [
              n ? /* @__PURE__ */ r("div", { style: { display: "inline-flex", marginBottom: "var(--eg-space-3, 12px)" }, children: n }) : /* @__PURE__ */ r(
                "div",
                {
                  style: {
                    width: "56px",
                    height: "56px",
                    borderRadius: "var(--eg-radius-lg, 14px)",
                    background: "linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(56, 189, 248, 0.15))",
                    border: "1px solid rgba(16, 185, 129, 0.3)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--eg-color-primary, #10b981)",
                    marginBottom: "var(--eg-space-3, 12px)"
                  },
                  children: /* @__PURE__ */ p("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                    /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                    /* @__PURE__ */ r("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                  ] })
                }
              ),
              /* @__PURE__ */ r(
                "h1",
                {
                  style: {
                    fontSize: "var(--eg-text-2xl, 1.5rem)",
                    fontWeight: 700,
                    color: "var(--eg-text-primary, #f9fafb)",
                    margin: "0 0 var(--eg-space-1, 4px) 0",
                    fontFamily: "var(--eg-font-sans, inherit)"
                  },
                  children: e
                }
              ),
              /* @__PURE__ */ r(
                "p",
                {
                  style: {
                    fontSize: "var(--eg-text-sm, 0.875rem)",
                    color: "var(--eg-text-muted, #9ca3af)",
                    margin: 0
                  },
                  children: g ? "Enter your 16-digit security PIN" : t
                }
              )
            ] }),
            f.locked && /* @__PURE__ */ p(
              "div",
              {
                style: {
                  background: "rgba(239, 68, 68, 0.12)",
                  border: "1px solid rgba(239, 68, 68, 0.35)",
                  borderRadius: "var(--eg-radius-md, 10px)",
                  padding: "var(--eg-space-3, 12px) var(--eg-space-4, 16px)",
                  color: "#f87171",
                  fontSize: "var(--eg-text-sm, 0.875rem)",
                  marginBottom: "var(--eg-space-4, 16px)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                },
                children: [
                  /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", style: { flexShrink: 0 }, children: [
                    /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
                    /* @__PURE__ */ r("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
                    /* @__PURE__ */ r("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })
                  ] }),
                  /* @__PURE__ */ p("span", { children: [
                    "Too many failed attempts. Access blocked for ",
                    /* @__PURE__ */ p("strong", { children: [
                      f.hoursRemaining,
                      " hour(s)"
                    ] }),
                    "."
                  ] })
                ]
              }
            ),
            m && !f.locked && /* @__PURE__ */ p(
              "div",
              {
                style: {
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: "var(--eg-radius-md, 10px)",
                  padding: "var(--eg-space-3, 12px) var(--eg-space-4, 16px)",
                  color: "#f87171",
                  fontSize: "var(--eg-text-sm, 0.875rem)",
                  marginBottom: "var(--eg-space-4, 16px)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                },
                children: [
                  /* @__PURE__ */ r("span", { children: m }),
                  /* @__PURE__ */ r(
                    "button",
                    {
                      onClick: y,
                      style: {
                        background: "transparent",
                        border: "none",
                        color: "#f87171",
                        cursor: "pointer",
                        padding: "2px 6px",
                        fontSize: "1rem"
                      },
                      children: "✕"
                    }
                  )
                ]
              }
            ),
            !g && /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", gap: "var(--eg-space-4, 16px)" }, children: [
              /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  disabled: h || f.locked,
                  onClick: () => x(),
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    width: "100%",
                    padding: "12px 20px",
                    background: f.locked ? "var(--eg-bg-tertiary, #1f2937)" : "#ffffff",
                    color: f.locked ? "var(--eg-text-muted, #9ca3af)" : "#1f2937",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "var(--eg-radius-md, 10px)",
                    fontSize: "var(--eg-text-base, 1rem)",
                    fontWeight: 600,
                    cursor: f.locked || h ? "not-allowed" : "pointer",
                    transition: "all var(--eg-transition-normal, 220ms)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    opacity: f.locked ? 0.6 : 1
                  },
                  children: [
                    /* @__PURE__ */ p("svg", { width: "20", height: "20", viewBox: "0 0 24 24", children: [
                      /* @__PURE__ */ r(
                        "path",
                        {
                          fill: "#4285F4",
                          d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        }
                      ),
                      /* @__PURE__ */ r(
                        "path",
                        {
                          fill: "#34A853",
                          d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        }
                      ),
                      /* @__PURE__ */ r(
                        "path",
                        {
                          fill: "#FBBC05",
                          d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        }
                      ),
                      /* @__PURE__ */ r(
                        "path",
                        {
                          fill: "#EA4335",
                          d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ r("span", { children: h ? "Connecting to Google..." : "Sign in with Google" })
                  ]
                }
              ),
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    justifyContent: "center",
                    fontSize: "var(--eg-text-xs, 0.75rem)",
                    color: "var(--eg-text-muted, #9ca3af)",
                    marginTop: "var(--eg-space-2, 8px)"
                  },
                  children: [
                    /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                      /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                      /* @__PURE__ */ r("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                    ] }),
                    /* @__PURE__ */ r("span", { children: "Restricted administrator access. Two-factor challenge required." })
                  ]
                }
              )
            ] }),
            g && !u && /* @__PURE__ */ p("form", { onSubmit: V, style: { display: "flex", flexDirection: "column", gap: "var(--eg-space-4, 16px)" }, children: [
              /* @__PURE__ */ p(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 12px",
                    background: "var(--eg-bg-tertiary, #1f2937)",
                    borderRadius: "var(--eg-radius-md, 10px)",
                    border: "1px solid var(--eg-border, rgba(255,255,255,0.06))"
                  },
                  children: [
                    /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px", overflow: "hidden" }, children: [
                      g.photoURL ? /* @__PURE__ */ r(
                        "img",
                        {
                          src: g.photoURL,
                          alt: g.email,
                          style: { width: "24px", height: "24px", borderRadius: "50%" }
                        }
                      ) : /* @__PURE__ */ r(
                        "div",
                        {
                          style: {
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            background: "var(--eg-color-primary, #10b981)",
                            color: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.75rem",
                            fontWeight: 700
                          },
                          children: g.email.charAt(0).toUpperCase()
                        }
                      ),
                      /* @__PURE__ */ r(
                        "span",
                        {
                          style: {
                            fontSize: "var(--eg-text-xs, 0.8125rem)",
                            color: "var(--eg-text-primary, #f9fafb)",
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            maxWidth: "220px"
                          },
                          children: g.email
                        }
                      )
                    ] }),
                    /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => v(),
                        style: {
                          background: "none",
                          border: "none",
                          color: "var(--eg-color-sky, #38bdf8)",
                          fontSize: "var(--eg-text-xs, 0.75rem)",
                          cursor: "pointer",
                          padding: "2px 4px",
                          fontWeight: 500
                        },
                        children: "Switch"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ p("div", { children: [
                /* @__PURE__ */ p(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "var(--eg-space-2, 8px)"
                    },
                    children: [
                      /* @__PURE__ */ r(
                        "label",
                        {
                          style: {
                            fontSize: "var(--eg-text-xs, 0.75rem)",
                            fontWeight: 600,
                            color: "var(--eg-text-secondary, #d1d5db)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em"
                          },
                          children: "16-Digit Master Security PIN"
                        }
                      ),
                      /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => _(!$),
                          style: {
                            background: "none",
                            border: "none",
                            color: "var(--eg-text-muted, #9ca3af)",
                            fontSize: "var(--eg-text-xs, 0.75rem)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px"
                          },
                          children: $ ? "Hide" : "Show"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ r(
                  "div",
                  {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: "8px"
                    },
                    children: [0, 1, 2, 3].map((W) => /* @__PURE__ */ r(
                      "input",
                      {
                        ref: T[W],
                        type: $ ? "text" : "password",
                        inputMode: "numeric",
                        maxLength: 4,
                        value: b[W],
                        onChange: (N) => H(W, N.target.value),
                        onKeyDown: (N) => B(W, N),
                        onPaste: W === 0 ? Z : void 0,
                        placeholder: "••••",
                        autoComplete: "off",
                        style: {
                          width: "100%",
                          height: "48px",
                          textAlign: "center",
                          fontSize: "1.25rem",
                          fontFamily: "var(--eg-font-mono, monospace)",
                          fontWeight: 600,
                          letterSpacing: "0.15em",
                          background: "var(--eg-bg-primary, #030712)",
                          border: b[W].length === 4 ? "1px solid var(--eg-color-primary, #10b981)" : "1px solid var(--eg-border, rgba(255,255,255,0.12))",
                          borderRadius: "var(--eg-radius-md, 10px)",
                          color: "var(--eg-text-primary, #f9fafb)",
                          outline: "none",
                          transition: "border-color var(--eg-transition-fast, 150ms)",
                          boxSizing: "border-box"
                        }
                      },
                      W
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "submit",
                  disabled: X !== 16 || S || f.locked,
                  style: {
                    width: "100%",
                    padding: "12px 20px",
                    background: X === 16 && !S && !f.locked ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-tertiary, #1f2937)",
                    color: X === 16 && !S && !f.locked ? "#ffffff" : "var(--eg-text-muted, #9ca3af)",
                    border: "none",
                    borderRadius: "var(--eg-radius-md, 10px)",
                    fontSize: "var(--eg-text-base, 1rem)",
                    fontWeight: 600,
                    cursor: X === 16 && !S && !f.locked ? "pointer" : "not-allowed",
                    transition: "all var(--eg-transition-normal, 220ms)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px"
                  },
                  children: S ? /* @__PURE__ */ p(Ne, { children: [
                    /* @__PURE__ */ r(
                      "span",
                      {
                        style: {
                          width: "16px",
                          height: "16px",
                          border: "2px solid rgba(255,255,255,0.3)",
                          borderTopColor: "#ffffff",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                          display: "inline-block"
                        }
                      }
                    ),
                    /* @__PURE__ */ r("span", { children: "Verifying SHA-256 Hash..." })
                  ] }) : /* @__PURE__ */ p(Ne, { children: [
                    /* @__PURE__ */ p("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                      /* @__PURE__ */ r("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                      /* @__PURE__ */ r("path", { d: "M7 11V7a5 5 0 0 1 9.9-1" })
                    ] }),
                    /* @__PURE__ */ r("span", { children: "Verify & Unlock Portal" })
                  ] })
                }
              ),
              /* @__PURE__ */ r(
                "div",
                {
                  style: {
                    textAlign: "center",
                    fontSize: "var(--eg-text-xs, 0.75rem)",
                    color: "var(--eg-text-muted, #9ca3af)"
                  },
                  children: "3 consecutive incorrect attempts trigger a 24-hour IP block."
                }
              )
            ] })
          ]
        }
      )
    }
  );
}, pd = ({
  children: e,
  authConfig: t,
  pinConfig: n,
  loginProps: i,
  loadingFallback: o
}) => {
  const a = {
    ...t,
    ...n != null && n.salt ? { pinSalt: n.salt } : {}
  }, { user: l, isAuthenticated: s, isLoading: d, logout: c } = Hi(a);
  return d ? o ? /* @__PURE__ */ r(Ne, { children: o }) : /* @__PURE__ */ p(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        gap: "var(--eg-space-4, 16px)",
        color: "var(--eg-text-muted, #9ca3af)"
      },
      children: [
        /* @__PURE__ */ r(
          "div",
          {
            style: {
              width: "36px",
              height: "36px",
              border: "3px solid rgba(16, 185, 129, 0.2)",
              borderTopColor: "var(--eg-color-primary, #10b981)",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite"
            }
          }
        ),
        /* @__PURE__ */ r("span", { style: { fontSize: "var(--eg-text-sm, 0.875rem)", fontWeight: 500 }, children: "Verifying administrative authorization..." })
      ]
    }
  ) : !s || !l ? /* @__PURE__ */ r(
    rc,
    {
      authConfig: a,
      pinConfig: n,
      ...i
    }
  ) : typeof e == "function" ? /* @__PURE__ */ r(Ne, { children: e({ user: l, logout: c }) }) : /* @__PURE__ */ r(Ne, { children: e });
};
function zn() {
  const e = /* @__PURE__ */ new Date();
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
const gd = ({
  db: e,
  collectionName: t,
  domains: n,
  customFetcher: i,
  showCharts: o = !0,
  style: a,
  className: l = ""
}) => {
  var N;
  const s = wr(), d = t || ((N = s.collections) == null ? void 0 : N.analytics) || "visitor_analytics", [c, g] = M({
    totalVisitors: 0,
    todayCount: 0,
    todayDate: zn(),
    currentPage: 1
  }), [u, h] = M(1), [m, f] = M(1), [x, k] = M([]), [v, y] = M(!0), [b, C] = M("All Domains"), [$, _] = M(!0), [S, z] = M(null), [T, H] = M("details"), B = ve(async (w) => {
    var A, I;
    y(!0);
    try {
      if (i) {
        const G = await i();
        g(G.meta), k(G.logs), f(G.meta.currentPage || 1), y(!1);
        return;
      }
      const R = e || s.db || window.db || ((I = (A = window.firebase) == null ? void 0 : A.firestore) == null ? void 0 : I.call(A));
      if (!R) {
        y(!1);
        return;
      }
      const J = await R.collection(d).doc("meta").get();
      let Q = 1, P = 0, Y = 0;
      if (J.exists) {
        const G = J.data() || {};
        P = G.totalVisitors || 0, Q = G.currentPage || 1;
        const K = zn();
        Y = G.todayDate === K && G.todayCount || 0, g({
          totalVisitors: P,
          todayCount: Y,
          todayDate: G.todayDate || K,
          currentPage: Q
        });
      }
      f(Q);
      const E = Math.max(1, Q - (w ?? u) + 1), F = await R.collection(d).doc(`page_${E}`).get();
      if (F.exists) {
        const ne = ((F.data() || {}).logs || []).map((ee, ye) => {
          const oe = [];
          ee.city && ee.city !== "Unknown" && ee.city !== "N/A" && oe.push(ee.city), ee.region && ee.region !== "Unknown" && ee.region !== "N/A" && oe.push(ee.region), ee.country && ee.country !== "Unknown" && ee.country !== "N/A" && oe.push(ee.country);
          const ae = oe.length > 0 ? oe.join(", ") : "Unknown";
          return {
            id: ee.id || `v_log_${E}_${ye}`,
            timestamp: ee.timestamp || "",
            appName: ee.appName || "web-app",
            pageVisited: ee.pageVisited || "/",
            referrer: ee.referrer || "Direct",
            ip: ee.ip || "Unknown",
            city: ee.city || "Unknown",
            region: ee.region || "Unknown",
            country: ee.country || "Unknown",
            postal: ee.postal || "N/A",
            org: ee.org || "",
            timezone: ee.timezone || "Unknown",
            os: ee.os || "Unknown",
            browser: ee.browser || "Unknown",
            screen: ee.screen || "N/A",
            language: ee.language || "en",
            location: ae,
            raw: ee
          };
        });
        ne.reverse(), k(ne);
      } else
        k([]);
    } catch (R) {
      console.warn("[eg-web-core] loadAnalytics warning:", R.message);
    } finally {
      y(!1);
    }
  }, [e, s.db, d, i, u]);
  fe(() => {
    B();
  }, [B]);
  const D = (w) => {
    const A = Math.max(1, Math.min(w, m));
    h(A), B(A);
  }, Z = ie(() => n && n.length > 0 ? n : ["All Domains", ...Array.from(new Set(x.map((A) => A.appName).filter(Boolean)))], [n, x]), V = ie(() => b === "All Domains" ? x : x.filter((w) => w.appName.toLowerCase().includes(b.toLowerCase())), [x, b]), X = ie(() => {
    const w = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map();
    for (const P of V) {
      const Y = P.timestamp ? new Date(P.timestamp).toLocaleDateString(void 0, { month: "short", day: "numeric" }) : "Unknown";
      w.set(Y, (w.get(Y) || 0) + 1);
      const re = P.pageVisited || "/";
      A.set(re, (A.get(re) || 0) + 1);
      const E = (P.browser || "Unknown").split(" ")[0] || "Unknown";
      I.set(E, (I.get(E) || 0) + 1);
    }
    const R = Array.from(w.entries()).reverse().map(([P, Y]) => ({ label: P, value: Y })), J = Array.from(A.entries()).sort((P, Y) => Y[1] - P[1]).slice(0, 6).map(([P, Y]) => ({ label: P, value: Y })), Q = Array.from(I.entries()).sort((P, Y) => Y[1] - P[1]).slice(0, 6).map(([P, Y]) => ({ label: P, value: Y }));
    return { timeline: R, topPages: J, browsers: Q };
  }, [V]), W = [
    {
      key: "timestamp",
      label: "Timestamp",
      sortType: "date",
      width: "180px",
      render: (w) => {
        if (!w.timestamp) return "—";
        const A = new Date(w.timestamp);
        return /* @__PURE__ */ p("div", { style: { fontSize: "0.8125rem" }, children: [
          /* @__PURE__ */ r("div", { style: { fontWeight: 600 }, children: A.toLocaleDateString() }),
          /* @__PURE__ */ r("div", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.75rem" }, children: A.toLocaleTimeString() })
        ] });
      }
    },
    {
      key: "appName",
      label: "Application / Domain",
      width: "150px",
      render: (w) => /* @__PURE__ */ r(
        "span",
        {
          style: {
            padding: "3px 8px",
            borderRadius: "var(--eg-radius-sm, 6px)",
            background: "rgba(56, 189, 248, 0.12)",
            color: "var(--eg-color-sky, #38bdf8)",
            fontSize: "0.75rem",
            fontWeight: 600
          },
          children: w.appName
        }
      )
    },
    {
      key: "pageVisited",
      label: "Page Visited",
      render: (w) => /* @__PURE__ */ r(
        "span",
        {
          style: {
            fontFamily: "var(--eg-font-mono, monospace)",
            fontSize: "0.8125rem",
            color: "var(--eg-text-primary, #f9fafb)"
          },
          children: w.pageVisited
        }
      )
    },
    {
      key: "location",
      label: "Location",
      render: (w) => /* @__PURE__ */ r("span", { children: w.location || "Unknown" })
    },
    {
      key: "ip",
      label: "IP Address",
      sortType: "ip",
      width: "130px",
      render: (w) => /* @__PURE__ */ r("span", { style: { fontFamily: "var(--eg-font-mono, monospace)", fontSize: "0.8125rem" }, children: w.ip })
    },
    {
      key: "os",
      label: "OS / Device",
      width: "120px",
      render: (w) => /* @__PURE__ */ r("span", { children: w.os || "Unknown" })
    },
    {
      key: "browser",
      label: "Browser",
      width: "120px",
      render: (w) => /* @__PURE__ */ r("span", { children: w.browser || "Unknown" })
    },
    {
      key: "actions",
      label: "Action",
      sortable: !1,
      align: "center",
      width: "90px",
      render: (w) => /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: (A) => {
            A.stopPropagation(), z(w), H("details");
          },
          style: {
            padding: "4px 8px",
            background: "var(--eg-bg-tertiary, #1f2937)",
            border: "1px solid var(--eg-border, rgba(255,255,255,0.12))",
            borderRadius: "var(--eg-radius-sm, 6px)",
            color: "var(--eg-color-primary, #10b981)",
            fontSize: "0.75rem",
            fontWeight: 600,
            cursor: "pointer"
          },
          children: "View"
        }
      )
    }
  ];
  return /* @__PURE__ */ p("div", { className: `eg-admin-analytics-view ${l}`.trim(), style: a, children: [
    /* @__PURE__ */ p("div", { className: "eg-admin-analytics-view__stats", children: [
      /* @__PURE__ */ r(
        Mt,
        {
          title: "Total Unique Visitors",
          value: c.totalVisitors,
          subtitle: "Cumulative across all recorded domains",
          icon: /* @__PURE__ */ p("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ r("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
            /* @__PURE__ */ r("circle", { cx: "9", cy: "7", r: "4" }),
            /* @__PURE__ */ r("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
            /* @__PURE__ */ r("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
          ] }),
          iconBgColor: "rgba(16, 185, 129, 0.15)",
          iconColor: "var(--eg-color-primary, #10b981)"
        }
      ),
      /* @__PURE__ */ r(
        Mt,
        {
          title: "Today's Visitors",
          value: c.todayCount,
          subtitle: `Date: ${c.todayDate}`,
          trend: { value: "Active", direction: "up" },
          sparkline: X.timeline.length > 1 ? /* @__PURE__ */ r(
            Os,
            {
              data: X.timeline.map((w) => w.value),
              variant: "area",
              width: "100%",
              height: 32,
              color: "var(--eg-color-sky, #38bdf8)",
              ariaLabel: "Recent bucket visit trend"
            }
          ) : void 0,
          icon: /* @__PURE__ */ p("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ r("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
            /* @__PURE__ */ r("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
            /* @__PURE__ */ r("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
            /* @__PURE__ */ r("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
          ] }),
          iconBgColor: "rgba(56, 189, 248, 0.15)",
          iconColor: "var(--eg-color-sky, #38bdf8)"
        }
      ),
      /* @__PURE__ */ r(
        Mt,
        {
          title: "Telemetry Storage Buckets",
          value: `${u} / ${m}`,
          subtitle: "50 visitor logs per bucket page",
          icon: /* @__PURE__ */ p("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ r("ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }),
            /* @__PURE__ */ r("path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }),
            /* @__PURE__ */ r("path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" })
          ] }),
          iconBgColor: "rgba(245, 158, 11, 0.15)",
          iconColor: "var(--eg-color-amber, #f59e0b)"
        }
      )
    ] }),
    o && V.length > 0 && /* @__PURE__ */ p("div", { className: "eg-admin-analytics-view__charts-wrap", children: [
      /* @__PURE__ */ p("div", { className: "eg-admin-analytics-view__charts-header", children: [
        /* @__PURE__ */ p("h3", { className: "eg-admin-analytics-view__charts-title", children: [
          "Bucket Telemetry Breakdown (",
          V.length,
          " records)"
        ] }),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => _((w) => !w),
            className: "eg-admin-analytics-view__refresh-btn",
            "aria-expanded": $,
            children: $ ? "Hide Charts" : "Show Charts"
          }
        )
      ] }),
      $ && /* @__PURE__ */ p("div", { className: "eg-admin-analytics-view__charts-grid", children: [
        /* @__PURE__ */ r(
          Hs,
          {
            title: "Visits by Date",
            subtitle: "Current bucket distribution",
            height: 230,
            showArea: !0,
            showLegend: !1,
            data: X.timeline
          }
        ),
        /* @__PURE__ */ r(
          js,
          {
            title: "Top Visited Pages",
            subtitle: "Most frequent routes in bucket",
            layout: "horizontal",
            height: 230,
            showLegend: !1,
            data: X.topPages
          }
        ),
        /* @__PURE__ */ r(
          Fs,
          {
            title: "Browser Distribution",
            subtitle: "Detected user agents",
            variant: "donut",
            height: 230,
            centerValue: V.length,
            centerLabel: "Records",
            data: X.browsers
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r(
      Di,
      {
        data: V,
        columns: W,
        keyExtractor: (w) => w.id,
        loading: v,
        exportFileName: `analytics_bucket_${u}.csv`,
        toolbarSlot: /* @__PURE__ */ p("div", { className: "eg-admin-analytics-view__toolbar", children: [
          /* @__PURE__ */ r(
            "select",
            {
              value: b,
              onChange: (w) => C(w.target.value),
              className: "eg-admin-analytics-view__filter-select",
              children: Z.map((w) => /* @__PURE__ */ r("option", { value: w, children: w }, w))
            }
          ),
          /* @__PURE__ */ p("div", { className: "eg-admin-analytics-view__stepper", children: [
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                disabled: u <= 1 || v,
                onClick: () => D(u - 1),
                className: "eg-admin-analytics-view__stepper-btn",
                style: {
                  cursor: u <= 1 ? "not-allowed" : "pointer",
                  opacity: u <= 1 ? 0.3 : 1
                },
                title: "Newer bucket",
                children: "‹"
              }
            ),
            /* @__PURE__ */ p("span", { className: "eg-admin-analytics-view__stepper-label", children: [
              "Bucket ",
              u,
              " of ",
              m
            ] }),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                disabled: u >= m || v,
                onClick: () => D(u + 1),
                className: "eg-admin-analytics-view__stepper-btn",
                style: {
                  cursor: u >= m ? "not-allowed" : "pointer",
                  opacity: u >= m ? 0.3 : 1
                },
                title: "Older bucket",
                children: "›"
              }
            )
          ] }),
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => B(),
              disabled: v,
              className: "eg-admin-analytics-view__refresh-btn",
              style: { cursor: v ? "not-allowed" : "pointer" },
              children: [
                /* @__PURE__ */ p(
                  "svg",
                  {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    style: {
                      animation: v ? "spin 0.8s linear infinite" : "none"
                    },
                    children: [
                      /* @__PURE__ */ r("path", { d: "M23 4v6h-6" }),
                      /* @__PURE__ */ r("path", { d: "M1 20v-6h6" }),
                      /* @__PURE__ */ r("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
                    ]
                  }
                ),
                /* @__PURE__ */ r("span", { children: "Refresh" })
              ]
            }
          )
        ] })
      }
    ),
    S && /* @__PURE__ */ r(
      cr,
      {
        isOpen: !!S,
        onClose: () => z(null),
        title: /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
          /* @__PURE__ */ r("span", { children: "Visitor Telemetry Details" }),
          /* @__PURE__ */ r(
            "span",
            {
              style: {
                fontSize: "0.75rem",
                padding: "2px 6px",
                borderRadius: "4px",
                background: "rgba(56, 189, 248, 0.15)",
                color: "var(--eg-color-sky, #38bdf8)"
              },
              children: S.appName
            }
          )
        ] }),
        maxWidth: "700px",
        footer: /* @__PURE__ */ p("div", { style: { display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }, children: [
          /* @__PURE__ */ p("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => H("details"),
                style: {
                  padding: "4px 10px",
                  borderRadius: "var(--eg-radius-sm, 6px)",
                  border: "none",
                  background: T === "details" ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-tertiary, #1f2937)",
                  color: "#ffffff",
                  fontSize: "0.75rem",
                  cursor: "pointer"
                },
                children: "Formatted Details"
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => H("json"),
                style: {
                  padding: "4px 10px",
                  borderRadius: "var(--eg-radius-sm, 6px)",
                  border: "none",
                  background: T === "json" ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-tertiary, #1f2937)",
                  color: "#ffffff",
                  fontSize: "0.75rem",
                  cursor: "pointer"
                },
                children: "Raw JSON"
              }
            )
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => z(null),
              style: {
                padding: "6px 16px",
                background: "var(--eg-bg-tertiary, #1f2937)",
                border: "1px solid var(--eg-border, rgba(255,255,255,0.12))",
                borderRadius: "var(--eg-radius-md, 8px)",
                color: "var(--eg-text-primary, #f9fafb)",
                fontSize: "0.8125rem",
                cursor: "pointer"
              },
              children: "Close"
            }
          )
        ] }),
        children: T === "details" ? /* @__PURE__ */ r(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "12px",
              fontSize: "0.8125rem",
              maxHeight: "60vh",
              overflowY: "auto",
              padding: "4px"
            },
            children: [
              { label: "Timestamp", val: S.timestamp ? new Date(S.timestamp).toLocaleString() : "N/A" },
              { label: "Application", val: S.appName },
              { label: "Page Visited", val: S.pageVisited },
              { label: "Referrer", val: S.referrer || "Direct" },
              { label: "IP Address", val: S.ip },
              { label: "City", val: S.city || "Unknown" },
              { label: "Region / State", val: S.region || "Unknown" },
              { label: "Country", val: S.country || "Unknown" },
              { label: "Postal Code", val: S.postal || "N/A" },
              { label: "ISP / Organization", val: S.org || "N/A" },
              { label: "Timezone", val: S.timezone || "Unknown" },
              { label: "Operating System", val: S.os || "Unknown" },
              { label: "Browser", val: S.browser || "Unknown" },
              { label: "Screen Resolution", val: S.screen || "N/A" },
              { label: "Language", val: S.language || "en" }
            ].map((w, A) => /* @__PURE__ */ p(
              "div",
              {
                style: {
                  padding: "8px 12px",
                  background: "var(--eg-bg-primary, #030712)",
                  borderRadius: "var(--eg-radius-sm, 6px)",
                  border: "1px solid var(--eg-border, rgba(255,255,255,0.06))"
                },
                children: [
                  /* @__PURE__ */ r("div", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", textTransform: "uppercase" }, children: w.label }),
                  /* @__PURE__ */ r("div", { style: { color: "var(--eg-text-primary, #f9fafb)", marginTop: "2px", wordBreak: "break-all" }, children: w.val })
                ]
              },
              A
            ))
          }
        ) : /* @__PURE__ */ r(
          "pre",
          {
            style: {
              background: "var(--eg-bg-primary, #030712)",
              padding: "16px",
              borderRadius: "var(--eg-radius-md, 8px)",
              color: "var(--eg-color-emerald, #00dc82)",
              fontFamily: "var(--eg-font-mono, monospace)",
              fontSize: "0.75rem",
              maxHeight: "60vh",
              overflow: "auto",
              border: "1px solid var(--eg-border, rgba(255,255,255,0.08))"
            },
            children: JSON.stringify(S.raw || S, null, 2)
          }
        )
      }
    )
  ] });
};
function lr(e) {
  if (!e) return null;
  if (typeof e == "string" || typeof e == "number") {
    const t = new Date(e);
    return isNaN(t.getTime()) ? null : t;
  }
  if (typeof e == "object" && e !== null && "seconds" in e) {
    const t = Number(e.seconds);
    return new Date(t * 1e3);
  }
  return e instanceof Date ? e : null;
}
const hd = ({
  db: e,
  firebaseConfig: t,
  collectionName: n,
  customFetcher: i,
  customDeleteHandler: o,
  title: a = "Contact Inquiries & Messages",
  style: l,
  className: s = ""
}) => {
  var H, B;
  const d = wr(), c = e || d.db, g = n || ((H = d.collections) == null ? void 0 : H.messages) || "messages", [u, h] = M([]), [m, f] = M(!0), [x, k] = M(null), [v, y] = M(null), [b, C] = M(!1), $ = ve(async () => {
    var D, Z, V;
    f(!0);
    try {
      if (i) {
        const w = await i();
        h(w), f(!1);
        return;
      }
      let X = c || window.db || ((Z = (D = window.firebase) == null ? void 0 : D.firestore) == null ? void 0 : Z.call(D));
      if (!X && (t != null && t.apiKey || (V = d.config) != null && V.apiKey))
        try {
          const w = t || d.config, { db: A } = await ut(w, d.appName === "web-app" ? void 0 : d.appName);
          X = A;
        } catch (w) {
          console.warn("[AdminMessagesView] Auto-init Firebase error:", w);
        }
      if (!X) {
        f(!1);
        return;
      }
      const N = (await X.collection(g).orderBy("createdAt", "desc").limit(100).get()).docs.map((w) => {
        const A = w.data() || {};
        let I = null;
        return A.createdAt && (I = A.createdAt.toDate ? A.createdAt.toDate() : new Date(A.createdAt)), {
          id: w.id,
          name: A.name || "Anonymous",
          email: A.email || "N/A",
          contact: A.contact || "",
          message: A.message || "",
          appName: A.appName || "web-app",
          createdAt: I,
          userAgent: A.userAgent,
          ip: A.ip
        };
      });
      h(N);
    } catch (X) {
      console.warn("[eg-web-core] loadMessages warning:", X.message);
    } finally {
      f(!1);
    }
  }, [c, g, i, t, d.config, d.appName]);
  fe(() => {
    $();
  }, [$]);
  const _ = async () => {
    var D, Z;
    if (v) {
      C(!0);
      try {
        if (o)
          await o(v.id);
        else {
          const V = c || window.db || ((Z = (D = window.firebase) == null ? void 0 : D.firestore) == null ? void 0 : Z.call(D));
          V && await V.collection(g).doc(v.id).delete();
        }
        h((V) => V.filter((X) => X.id !== v.id)), (x == null ? void 0 : x.id) === v.id && k(null), y(null);
      } catch (V) {
        alert(`Failed to delete message: ${V.message}`);
      } finally {
        C(!1);
      }
    }
  }, S = u.length, z = u.filter((D) => {
    const Z = lr(D.createdAt);
    if (!Z) return !1;
    const V = /* @__PURE__ */ new Date();
    return Z.getDate() === V.getDate() && Z.getMonth() === V.getMonth() && Z.getFullYear() === V.getFullYear();
  }).length, T = [
    {
      key: "createdAt",
      label: "Received Date",
      sortType: "date",
      width: "160px",
      getValue: (D) => {
        const Z = lr(D.createdAt);
        return Z ? Z.getTime() : 0;
      },
      render: (D) => {
        const Z = lr(D.createdAt);
        return Z ? /* @__PURE__ */ p("div", { style: { fontSize: "0.8125rem" }, children: [
          /* @__PURE__ */ r("div", { style: { fontWeight: 600 }, children: Z.toLocaleDateString() }),
          /* @__PURE__ */ r("div", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.75rem" }, children: Z.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) })
        ] }) : "—";
      }
    },
    {
      key: "name",
      label: "Sender",
      width: "150px",
      render: (D) => /* @__PURE__ */ r("div", { style: { fontWeight: 600, color: "var(--eg-text-primary, #f9fafb)" }, children: D.name })
    },
    {
      key: "email",
      label: "Email",
      width: "180px",
      render: (D) => /* @__PURE__ */ r(
        "a",
        {
          href: `mailto:${D.email}?subject=Regarding%20your%20inquiry%20to%20${encodeURIComponent(D.appName || "our portal")}`,
          style: {
            color: "var(--eg-color-sky, #38bdf8)",
            textDecoration: "none",
            fontSize: "0.8125rem"
          },
          onClick: (Z) => Z.stopPropagation(),
          children: D.email
        }
      )
    },
    {
      key: "contact",
      label: "Contact / Phone",
      width: "130px",
      render: (D) => /* @__PURE__ */ r("span", { children: D.contact || "—" })
    },
    {
      key: "appName",
      label: "Application",
      width: "120px",
      render: (D) => /* @__PURE__ */ r(
        "span",
        {
          style: {
            padding: "2px 8px",
            borderRadius: "var(--eg-radius-sm, 6px)",
            background: "rgba(99, 102, 241, 0.12)",
            color: "var(--eg-color-indigo, #818cf8)",
            fontSize: "0.75rem",
            fontWeight: 600
          },
          children: D.appName || "General"
        }
      )
    },
    {
      key: "message",
      label: "Message",
      render: (D) => /* @__PURE__ */ r(
        "div",
        {
          style: {
            maxHeight: "44px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            color: "var(--eg-text-secondary, #d1d5db)",
            fontSize: "0.8125rem",
            lineHeight: 1.4
          },
          children: D.message
        }
      )
    },
    {
      key: "actions",
      label: "Actions",
      sortable: !1,
      align: "right",
      width: "140px",
      render: (D) => /* @__PURE__ */ p("div", { style: { display: "flex", gap: "6px", justifyContent: "flex-end" }, children: [
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: (Z) => {
              Z.stopPropagation(), k(D);
            },
            style: {
              padding: "4px 8px",
              background: "var(--eg-bg-tertiary, #1f2937)",
              border: "1px solid var(--eg-border, rgba(255,255,255,0.12))",
              borderRadius: "var(--eg-radius-sm, 6px)",
              color: "var(--eg-color-primary, #10b981)",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer"
            },
            title: "View message details",
            children: "View"
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: (Z) => {
              Z.stopPropagation(), y(D);
            },
            style: {
              padding: "4px 8px",
              background: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.25)",
              borderRadius: "var(--eg-radius-sm, 6px)",
              color: "#f87171",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer"
            },
            title: "Delete message",
            children: "Delete"
          }
        )
      ] })
    }
  ];
  return /* @__PURE__ */ p("div", { className: `eg-admin-messages-view ${s}`.trim(), style: l, children: [
    a && /* @__PURE__ */ r("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: /* @__PURE__ */ r("h2", { style: { fontSize: "var(--eg-text-xl, 1.25rem)", fontWeight: 700, margin: 0, color: "var(--eg-text-primary, #f9fafb)" }, children: a }) }),
    /* @__PURE__ */ p("div", { className: "eg-admin-messages-view__stats", children: [
      /* @__PURE__ */ r(
        Mt,
        {
          title: "Total Inquiries",
          value: S,
          subtitle: "All received user contact messages",
          icon: /* @__PURE__ */ p("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ r("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
            /* @__PURE__ */ r("polyline", { points: "22,6 12,13 2,6" })
          ] }),
          iconBgColor: "rgba(56, 189, 248, 0.15)",
          iconColor: "var(--eg-color-sky, #38bdf8)"
        }
      ),
      /* @__PURE__ */ r(
        Mt,
        {
          title: "Received Today",
          value: z,
          subtitle: "Messages logged in the last 24 hours",
          icon: /* @__PURE__ */ p("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ r("polyline", { points: "12 6 12 12 16 14" })
          ] }),
          iconBgColor: "rgba(16, 185, 129, 0.15)",
          iconColor: "var(--eg-color-primary, #10b981)"
        }
      )
    ] }),
    /* @__PURE__ */ r(
      Di,
      {
        data: u,
        columns: T,
        keyExtractor: (D) => D.id,
        loading: m,
        exportFileName: "contact_inquiries.csv",
        onRowClick: (D) => k(D),
        toolbarSlot: /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: () => $(),
            disabled: m,
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "7px 12px",
              background: "var(--eg-bg-primary, #030712)",
              border: "1px solid var(--eg-border, rgba(255, 255, 255, 0.12))",
              borderRadius: "var(--eg-radius-md, 8px)",
              color: "var(--eg-text-primary, #f9fafb)",
              fontSize: "var(--eg-text-xs, 0.8125rem)",
              cursor: m ? "not-allowed" : "pointer"
            },
            children: [
              /* @__PURE__ */ p(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  style: { animation: m ? "spin 0.8s linear infinite" : "none" },
                  children: [
                    /* @__PURE__ */ r("path", { d: "M23 4v6h-6" }),
                    /* @__PURE__ */ r("path", { d: "M1 20v-6h6" }),
                    /* @__PURE__ */ r("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
                  ]
                }
              ),
              /* @__PURE__ */ r("span", { children: "Refresh Messages" })
            ]
          }
        )
      }
    ),
    x && /* @__PURE__ */ r(
      cr,
      {
        isOpen: !!x,
        onClose: () => k(null),
        title: /* @__PURE__ */ r("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: /* @__PURE__ */ p("span", { children: [
          "Inquiry from ",
          x.name
        ] }) }),
        maxWidth: "640px",
        footer: /* @__PURE__ */ p("div", { style: { display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }, children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => {
                y(x);
              },
              style: {
                padding: "6px 14px",
                background: "rgba(239, 68, 68, 0.12)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: "var(--eg-radius-md, 8px)",
                color: "#f87171",
                fontSize: "0.8125rem",
                fontWeight: 600,
                cursor: "pointer"
              },
              children: "Delete"
            }
          ),
          /* @__PURE__ */ p("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ p(
              "a",
              {
                href: `mailto:${x.email}?subject=Re:%20Inquiry%20regarding%20${encodeURIComponent(x.appName || "our portal")}`,
                style: {
                  padding: "6px 16px",
                  background: "var(--eg-color-primary, #10b981)",
                  color: "#ffffff",
                  borderRadius: "var(--eg-radius-md, 8px)",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px"
                },
                children: [
                  /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                    /* @__PURE__ */ r("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
                    /* @__PURE__ */ r("polyline", { points: "22,6 12,13 2,6" })
                  ] }),
                  /* @__PURE__ */ r("span", { children: "Reply via Email" })
                ]
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => k(null),
                style: {
                  padding: "6px 16px",
                  background: "var(--eg-bg-tertiary, #1f2937)",
                  border: "1px solid var(--eg-border, rgba(255,255,255,0.12))",
                  borderRadius: "var(--eg-radius-md, 8px)",
                  color: "var(--eg-text-primary, #f9fafb)",
                  fontSize: "0.8125rem",
                  cursor: "pointer"
                },
                children: "Close"
              }
            )
          ] })
        ] }),
        children: /* @__PURE__ */ p("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: [
          /* @__PURE__ */ p(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "8px",
                background: "var(--eg-bg-primary, #030712)",
                padding: "12px",
                borderRadius: "var(--eg-radius-md, 8px)",
                border: "1px solid var(--eg-border, rgba(255,255,255,0.06))",
                fontSize: "0.8125rem"
              },
              children: [
                /* @__PURE__ */ p("div", { children: [
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Email:" }),
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-primary, #f9fafb)", fontWeight: 600 }, children: x.email })
                ] }),
                /* @__PURE__ */ p("div", { children: [
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Contact / Phone:" }),
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-primary, #f9fafb)" }, children: x.contact || "None" })
                ] }),
                /* @__PURE__ */ p("div", { children: [
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Date Received:" }),
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-primary, #f9fafb)" }, children: ((B = lr(x.createdAt)) == null ? void 0 : B.toLocaleString()) || "N/A" })
                ] }),
                /* @__PURE__ */ p("div", { children: [
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Target App:" }),
                  /* @__PURE__ */ r("span", { style: { color: "var(--eg-color-sky, #38bdf8)" }, children: x.appName || "General" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: "var(--eg-text-muted, #9ca3af)",
                  marginBottom: "6px"
                },
                children: "Inquiry Message:"
              }
            ),
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  background: "var(--eg-bg-primary, #030712)",
                  border: "1px solid var(--eg-border, rgba(255,255,255,0.08))",
                  borderRadius: "var(--eg-radius-md, 8px)",
                  padding: "16px",
                  color: "var(--eg-text-primary, #f9fafb)",
                  fontSize: "0.9375rem",
                  lineHeight: 1.6,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  maxHeight: "40vh",
                  overflowY: "auto"
                },
                children: x.message
              }
            )
          ] })
        ] })
      }
    ),
    v && /* @__PURE__ */ r(
      cr,
      {
        isOpen: !!v,
        onClose: () => y(null),
        title: "Confirm Message Deletion",
        maxWidth: "440px",
        footer: /* @__PURE__ */ p("div", { style: { display: "flex", justifyContent: "flex-end", gap: "8px", width: "100%" }, children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => y(null),
              style: {
                padding: "6px 14px",
                background: "var(--eg-bg-tertiary, #1f2937)",
                border: "1px solid var(--eg-border, rgba(255,255,255,0.12))",
                borderRadius: "var(--eg-radius-md, 8px)",
                color: "var(--eg-text-primary, #f9fafb)",
                fontSize: "0.8125rem",
                cursor: "pointer"
              },
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: b,
              onClick: _,
              style: {
                padding: "6px 14px",
                background: "#ef4444",
                border: "none",
                borderRadius: "var(--eg-radius-md, 8px)",
                color: "#ffffff",
                fontSize: "0.8125rem",
                fontWeight: 600,
                cursor: b ? "not-allowed" : "pointer"
              },
              children: b ? "Deleting..." : "Delete Permanently"
            }
          )
        ] }),
        children: /* @__PURE__ */ p("p", { style: { color: "var(--eg-text-secondary, #d1d5db)", fontSize: "0.875rem", margin: 0 }, children: [
          "Are you sure you want to permanently delete the message from ",
          /* @__PURE__ */ r("strong", { children: v.name }),
          "? This action cannot be undone."
        ] })
      }
    )
  ] });
};
function Tr(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function nc() {
  const e = /* @__PURE__ */ new Date();
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
const ud = ({
  initialMetadata: e,
  initialBody: t = "",
  categories: n = ["Programming", "Tutorial", "Architecture", "Security", "Announcements"],
  defaultAuthor: i = "Admin",
  onSave: o,
  title: a = "Blog Article Editor",
  style: l,
  className: s = ""
}) => {
  const [d, c] = M({
    title: (e == null ? void 0 : e.title) || "",
    slug: (e == null ? void 0 : e.slug) || (e != null && e.title ? Tr(e.title) : ""),
    date: (e == null ? void 0 : e.date) || nc(),
    author: (e == null ? void 0 : e.author) || i,
    category: (e == null ? void 0 : e.category) || n[0] || "General",
    tags: (e == null ? void 0 : e.tags) || ["Guide", "Web"],
    description: (e == null ? void 0 : e.description) || ""
  }), [g, u] = M(
    t || `## Overview

Introduce the core topic and key concepts.

## Getting Started

Explain the initial steps, requirements, or prerequisites.

\`\`\`ts
// Example code snippet
export function example() {
  console.log("Hello, World!");
}
\`\`\`

## Key Benefits & Architecture

Detail the design decisions and advantages.

## Conclusion

Summarize findings and next steps.`
  ), [h, m] = M(""), [f, x] = M(!0), [k, v] = M("split"), [y, b] = M(!1), [C, $] = M(!1), _ = Te(null), S = (w) => {
    c((A) => ({
      ...A,
      title: w,
      slug: f ? Tr(w) : A.slug
    }));
  }, z = (w) => {
    const A = w.trim().replace(/^#/, "");
    A && !d.tags.includes(A) && c((I) => ({
      ...I,
      tags: [...I.tags, A]
    })), m("");
  }, T = (w) => {
    c((A) => ({
      ...A,
      tags: A.tags.filter((I) => I !== w)
    }));
  }, H = (w) => {
    w.key === "Enter" || w.key === "," ? (w.preventDefault(), z(h)) : w.key === "Backspace" && !h && d.tags.length > 0 && T(d.tags[d.tags.length - 1]);
  }, B = (w, A = "") => {
    const I = _.current;
    if (!I) return;
    const R = I.selectionStart, J = I.selectionEnd, Q = I.value, P = Q.slice(R, J), Y = `${w}${P || "text"}${A}`, re = Q.slice(0, R) + Y + Q.slice(J);
    u(re), setTimeout(() => {
      I.focus(), I.setSelectionRange(R + w.length, R + w.length + (P ? P.length : 4));
    }, 50);
  }, D = ve(() => [
    "---",
    `title: "${d.title.replace(/"/g, '\\"')}"`,
    `slug: "${d.slug}"`,
    `date: "${d.date}"`,
    `author: "${d.author.replace(/"/g, '\\"')}"`,
    `category: "${d.category}"`,
    `tags: [${d.tags.map((A) => `"${A}"`).join(", ")}]`,
    `description: "${d.description.replace(/"/g, '\\"')}"`,
    "---",
    "",
    g
  ].join(`
`), [d, g]), Z = async () => {
    try {
      await navigator.clipboard.writeText(D()), b(!0), setTimeout(() => b(!1), 2200);
    } catch (w) {
      console.error("Clipboard copy failed:", w);
    }
  }, V = () => {
    const w = D(), A = new Blob([w], { type: "text/markdown;charset=utf-8" }), I = URL.createObjectURL(A), R = document.createElement("a");
    R.href = I, R.download = `${d.slug || "article"}.md`, document.body.appendChild(R), R.click(), document.body.removeChild(R), URL.revokeObjectURL(I);
  }, X = async () => {
    if (o)
      try {
        $(!0), await o(D(), d);
      } catch (w) {
        console.error("Error saving post:", w);
      } finally {
        $(!1);
      }
  }, W = d.description.length, N = W >= 120 && W <= 160;
  return /* @__PURE__ */ p("div", { className: `eg-admin-blog-editor ${s}`.trim(), style: l, children: [
    /* @__PURE__ */ p("div", { className: "eg-admin-blog-editor__top-bar", children: [
      /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
        /* @__PURE__ */ r("h2", { className: "eg-admin-blog-editor__title", children: a }),
        /* @__PURE__ */ r("div", { className: "eg-admin-blog-editor__mode-switcher", children: ["split", "edit", "preview"].map((w) => /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => v(w),
            className: `eg-admin-blog-editor__mode-btn ${k === w ? "eg-admin-blog-editor__mode-btn--active" : "eg-admin-blog-editor__mode-btn--inactive"}`,
            children: w === "split" ? "Split View" : w === "edit" ? "Editor" : "Preview"
          },
          w
        )) })
      ] }),
      /* @__PURE__ */ p("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: Z,
            className: `eg-admin-blog-editor__btn ${y ? "eg-admin-blog-editor__btn--copied" : "eg-admin-blog-editor__btn--copy"}`,
            children: [
              /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ r("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                /* @__PURE__ */ r("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
              ] }),
              /* @__PURE__ */ r("span", { children: y ? "Copied Markdown!" : "Copy Markdown" })
            ]
          }
        ),
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: V,
            className: "eg-admin-blog-editor__btn eg-admin-blog-editor__btn--download",
            children: [
              /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ r("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                /* @__PURE__ */ r("polyline", { points: "7 10 12 15 17 10" }),
                /* @__PURE__ */ r("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
              ] }),
              /* @__PURE__ */ r("span", { children: "Download .md" })
            ]
          }
        ),
        o && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            disabled: C,
            onClick: X,
            className: "eg-admin-blog-editor__btn eg-admin-blog-editor__btn--save",
            style: { cursor: C ? "not-allowed" : "pointer" },
            children: [
              /* @__PURE__ */ p("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ r("path", { d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" }),
                /* @__PURE__ */ r("polyline", { points: "17 21 17 13 7 13 7 21" }),
                /* @__PURE__ */ r("polyline", { points: "7 3 7 8 15 8" })
              ] }),
              /* @__PURE__ */ r("span", { children: C ? "Saving..." : "Save Article" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: "eg-admin-blog-editor__form-panel", children: [
      /* @__PURE__ */ p("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ r("label", { className: "eg-admin-blog-editor__label", children: "Article Title *" }),
        /* @__PURE__ */ r(
          "input",
          {
            type: "text",
            value: d.title,
            onChange: (w) => S(w.target.value),
            placeholder: "e.g. Modern Full-Stack Architecture with React & Cloud Services",
            className: "eg-admin-blog-editor__input",
            style: { fontSize: "0.9375rem", fontWeight: 600 }
          }
        )
      ] }),
      /* @__PURE__ */ p("div", { children: [
        /* @__PURE__ */ p("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }, children: [
          /* @__PURE__ */ r("label", { className: "eg-admin-blog-editor__label", style: { marginBottom: 0 }, children: "URL Slug *" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => x(!f),
              style: {
                background: "none",
                border: "none",
                color: f ? "var(--eg-color-sky, #38bdf8)" : "var(--eg-color-amber, #f59e0b)",
                fontSize: "0.7rem",
                cursor: "pointer"
              },
              children: f ? "🔒 Auto Sync" : "🔓 Custom Override"
            }
          )
        ] }),
        /* @__PURE__ */ r(
          "input",
          {
            type: "text",
            value: d.slug,
            disabled: f,
            onChange: (w) => c({ ...d, slug: Tr(w.target.value) }),
            placeholder: "article-url-slug",
            className: "eg-admin-blog-editor__input",
            style: {
              background: f ? "var(--eg-bg-tertiary, #1f2937)" : "var(--eg-bg-primary, #030712)",
              color: f ? "var(--eg-text-muted, #9ca3af)" : "var(--eg-text-primary, #f9fafb)",
              fontFamily: "var(--eg-font-mono, monospace)"
            }
          }
        )
      ] }),
      /* @__PURE__ */ p("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }, children: [
        /* @__PURE__ */ p("div", { children: [
          /* @__PURE__ */ r("label", { className: "eg-admin-blog-editor__label", children: "Category" }),
          /* @__PURE__ */ r(
            "select",
            {
              value: d.category,
              onChange: (w) => c({ ...d, category: w.target.value }),
              className: "eg-admin-blog-editor__input",
              style: { cursor: "pointer" },
              children: n.map((w) => /* @__PURE__ */ r("option", { value: w, children: w }, w))
            }
          )
        ] }),
        /* @__PURE__ */ p("div", { children: [
          /* @__PURE__ */ r("label", { className: "eg-admin-blog-editor__label", children: "Author" }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "text",
              value: d.author,
              onChange: (w) => c({ ...d, author: w.target.value }),
              className: "eg-admin-blog-editor__input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ p("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ r("label", { className: "eg-admin-blog-editor__label", children: "Tags (Press Enter or Comma to add)" }),
        /* @__PURE__ */ p("div", { className: "eg-admin-blog-editor__tags-box", children: [
          d.tags.map((w) => /* @__PURE__ */ p("span", { className: "eg-admin-blog-editor__tag-chip", children: [
            "#",
            w,
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => T(w),
                className: "eg-admin-blog-editor__tag-remove",
                children: "✕"
              }
            )
          ] }, w)),
          /* @__PURE__ */ r(
            "input",
            {
              type: "text",
              value: h,
              onChange: (w) => m(w.target.value),
              onKeyDown: H,
              placeholder: d.tags.length === 0 ? "Type tag and press Enter..." : "",
              style: {
                flex: 1,
                minWidth: "120px",
                background: "transparent",
                border: "none",
                color: "var(--eg-text-primary, #f9fafb)",
                fontSize: "0.8125rem",
                outline: "none"
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ p("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ p("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }, children: [
          /* @__PURE__ */ r("label", { className: "eg-admin-blog-editor__label", style: { marginBottom: 0 }, children: "Summary Description (for SEO Cards & Previews) *" }),
          /* @__PURE__ */ p(
            "span",
            {
              style: {
                fontSize: "0.7rem",
                fontWeight: 600,
                color: N ? "#34d399" : "var(--eg-text-muted, #9ca3af)"
              },
              children: [
                W,
                " chars (Recommended: 120-160)"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ r(
          "textarea",
          {
            rows: 2,
            value: d.description,
            onChange: (w) => c({ ...d, description: w.target.value }),
            placeholder: "A concise, compelling overview of the article topics...",
            className: "eg-admin-blog-editor__input",
            style: { lineHeight: 1.5, resize: "vertical" }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ p(
      "div",
      {
        className: "eg-admin-blog-editor__workspace",
        style: {
          gridTemplateColumns: k === "split" ? "1fr 1fr" : "1fr"
        },
        children: [
          (k === "split" || k === "edit") && /* @__PURE__ */ p("div", { className: "eg-admin-blog-editor__pane", children: [
            /* @__PURE__ */ r("div", { className: "eg-admin-blog-editor__toolbar", children: [
              { label: "B", title: "Bold", action: () => B("**", "**") },
              { label: "I", title: "Italic", action: () => B("*", "*") },
              { label: "H2", title: "Heading 2", action: () => B("## ") },
              { label: "H3", title: "Heading 3", action: () => B("### ") },
              { label: "`Code`", title: "Inline Code", action: () => B("`", "`") },
              { label: "``` Block", title: "Code Block", action: () => B("```ts\n", "\n```") },
              { label: "Quote", title: "Blockquote", action: () => B("> ") },
              { label: "List", title: "Bullet List", action: () => B("- ") },
              { label: "Link", title: "Hyperlink", action: () => B("[", "](https://example.com)") }
            ].map((w, A) => /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                title: w.title,
                onClick: w.action,
                className: "eg-admin-blog-editor__toolbar-btn",
                children: w.label
              },
              A
            )) }),
            /* @__PURE__ */ r(
              "textarea",
              {
                ref: _,
                value: g,
                onChange: (w) => u(w.target.value),
                placeholder: "Write your article in Markdown format...",
                className: "eg-admin-blog-editor__textarea"
              }
            )
          ] }),
          (k === "split" || k === "preview") && /* @__PURE__ */ p("div", { className: "eg-admin-blog-editor__pane", children: [
            /* @__PURE__ */ r(
              "div",
              {
                style: {
                  padding: "8px 16px",
                  background: "var(--eg-bg-tertiary, #1a2234)",
                  borderBottom: "1px solid var(--eg-border, rgba(255, 255, 255, 0.06))",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--eg-text-muted, #9ca3af)",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em"
                },
                children: "Live Rendered Preview"
              }
            ),
            /* @__PURE__ */ p("div", { className: "eg-admin-blog-editor__preview-pane", children: [
              /* @__PURE__ */ p("div", { style: { marginBottom: "24px", borderBottom: "1px solid var(--eg-border, rgba(255,255,255,0.08))", paddingBottom: "16px" }, children: [
                /* @__PURE__ */ r(
                  "span",
                  {
                    style: {
                      padding: "2px 8px",
                      borderRadius: "4px",
                      background: "rgba(16, 185, 129, 0.15)",
                      color: "var(--eg-color-primary, #10b981)",
                      fontSize: "0.75rem",
                      fontWeight: 600
                    },
                    children: d.category
                  }
                ),
                /* @__PURE__ */ r(
                  "h1",
                  {
                    style: {
                      fontSize: "1.75rem",
                      fontWeight: 800,
                      color: "var(--eg-text-primary, #f9fafb)",
                      margin: "12px 0 8px 0",
                      lineHeight: 1.25
                    },
                    children: d.title || "Untitled Article"
                  }
                ),
                /* @__PURE__ */ p("div", { style: { fontSize: "0.8125rem", color: "var(--eg-text-muted, #9ca3af)" }, children: [
                  "By ",
                  d.author,
                  " • ",
                  d.date
                ] }),
                d.description && /* @__PURE__ */ r(
                  "p",
                  {
                    style: {
                      fontSize: "0.9375rem",
                      color: "var(--eg-text-secondary, #d1d5db)",
                      fontStyle: "italic",
                      marginTop: "8px"
                    },
                    children: d.description
                  }
                )
              ] }),
              /* @__PURE__ */ r(on, { content: g })
            ] })
          ] })
        ]
      }
    )
  ] });
}, fd = (e = "data/apps.json") => {
  const [t, n] = M([]), [i, o] = M(!0), [a, l] = M(null), s = typeof e == "string" ? e : JSON.stringify(e), d = ie(() => typeof e == "string" ? { productsUrl: e, syncGithub: !1 } : { syncGithub: !1, ...e }, [s]), c = ve(async () => {
    try {
      o(!0);
      const g = await it.getProducts(d.productsUrl || e);
      n([...g]), d.syncGithub && it.syncGithubVersions(g, (u, h) => {
        n(
          (m) => m.map((f) => f.id === u ? { ...f, version: h } : f)
        );
      });
    } catch (g) {
      l(g instanceof Error ? g : new Error(String(g)));
    } finally {
      o(!1);
    }
  }, [s]);
  return fe(() => {
    c();
  }, [c]), { products: t, loading: i, error: a, refresh: c };
}, md = (e, t, n) => {
  const [i, o] = M([]), [a, l] = M(!0), [s, d] = M(null), c = ve(async () => {
    try {
      l(!0);
      const g = await it.getBlogs(e, t, n);
      o([...g]);
    } catch (g) {
      d(g instanceof Error ? g : new Error(String(g)));
    } finally {
      l(!1);
    }
  }, [e, t, n]);
  return fe(() => {
    c();
  }, [c]), { blogs: i, loading: a, error: s, refresh: c };
}, xd = (e) => {
  const [t, n] = M([]), [i, o] = M(!0);
  return fe(() => {
    let a = !0;
    return it.getNews(e).then((l) => {
      a && (n(l), o(!1));
    }), () => {
      a = !1;
    };
  }, [e]), { news: t, loading: i };
}, yd = (e, t) => {
  const [n, i] = M(null), [o, a] = M(!0);
  return fe(() => {
    let l = !0;
    return it.getPageContent(e, t).then((s) => {
      l && (i(s), a(!1));
    }), () => {
      l = !1;
    };
  }, [e, t]), { content: n, loading: o };
}, bd = ({
  appName: e,
  firebaseConfig: t,
  firestoreCollection: n,
  consentStorageKey: i,
  sessionStorageKey: o,
  onLogReady: a,
  enabled: l = !0,
  requireExplicitConsent: s = !1
} = {}) => {
  var x, k;
  const d = wr(), c = t || ((x = d.config) != null && x.apiKey ? d.config : void 0), g = e || (d.appName && d.appName !== "web-app" ? d.appName : typeof window < "u" && window.location.hostname ? window.location.hostname : "web-app"), u = n || ((k = d.collections) == null ? void 0 : k.analytics) || "visitor_analytics", h = i || ct, m = o || Ht, f = Te(!1);
  fe(() => {
    if (!l) return;
    let v = !0;
    const y = async () => {
      if (!en(h) && !(s && !aa(h)) && !ri(m) && !f.current) {
        f.current = !0;
        try {
          const C = await sa(g, {
            consentStorageKey: h,
            sessionStorageKey: m
          });
          if (!v || !C) {
            f.current = !1;
            return;
          }
          let $ = !0;
          if (c && c.apiKey)
            try {
              const { db: _ } = await ut(c, g === "web-app" ? void 0 : g);
              _ ? $ = await ca(_, C, {
                collectionName: u
              }) : $ = !1;
            } catch (_) {
              $ = !1, console.warn("[useVisitorTracker] Auto Firestore write warning:", _);
            }
          a && Promise.resolve(a(C)).catch((_) => {
            console.warn("[useVisitorTracker] Custom log handler error:", _);
          }), $ && la(m);
        } finally {
          f.current = !1;
        }
      }
    };
    y();
    const b = (C) => {
      C.detail === "granted" && y();
    };
    return window.addEventListener("analytics_consent_changed", b), window.addEventListener("eg_consent_changed", b), () => {
      v = !1, window.removeEventListener("analytics_consent_changed", b), window.removeEventListener("eg_consent_changed", b);
    };
  }, [g, c, u, h, m, a, l, s]);
};
function vd(e = "data/updates.json") {
  const t = typeof e == "string" ? e.includes("/") && !e.endsWith(".json") ? { githubRepo: e } : { updatesUrl: e } : e, [n, i] = M(t.initialUpdates || []), [o, a] = M(!t.initialUpdates || t.initialUpdates.length === 0), [l, s] = M(null), d = ve(async (g = !1) => {
    a(!0), s(null);
    try {
      const u = await Cs({ ...t, forceRefresh: g });
      i(u);
    } catch (u) {
      s(u instanceof Error ? u : new Error(String(u)));
    } finally {
      a(!1);
    }
  }, [t.updatesUrl, t.githubRepo, t.preferGitHub, t.cacheTtlMs]);
  fe(() => {
    d(!1);
  }, [d]);
  const c = ve(() => d(!0), [d]);
  return {
    updates: n,
    loading: o,
    error: l,
    refresh: c
  };
}
export {
  Ic as AcademicCapIcon,
  gd as AdminAnalyticsView,
  pd as AdminAuthGuard,
  ud as AdminBlogEditor,
  dd as AdminLayout,
  rc as AdminLoginForm,
  hd as AdminMessagesView,
  Bc as AnalyticsIcon,
  Ma as ArrowDownIcon,
  $a as ArrowLeftIcon,
  _a as ArrowRightIcon,
  Na as ArrowUpIcon,
  ea as BUCKET_PAGE_SIZE,
  Je as Badge,
  Ci as BalanceScaleIcon,
  js as BarChart,
  xc as BarsIcon,
  nl as BellIcon,
  ys as BlogCard,
  nd as BlogList,
  td as BlogPostView,
  rd as BlogSidebar,
  ui as BoltIcon,
  mi as BookIcon,
  Cc as BookOpenIcon,
  dl as BookmarkIcon,
  yi as BrainIcon,
  kl as BugIcon,
  Tl as BullhornIcon,
  Sc as BullseyeIcon,
  Br as Button,
  mr as CLOUD_DEV_PREFIX,
  Dr as CLOUD_EMAIL_PREFIX,
  fr as CLOUD_HWCORE_PREFIX,
  ur as CLOUD_HW_PREFIX,
  jr as CLOUD_PHONE_PREFIX,
  ct as CONSENT_STORAGE_KEY,
  bn as CacheBuster,
  ul as CalendarIcon,
  Ut as ChartContainer,
  Ir as ChartLegend,
  wi as ChartLineIcon,
  Gt as ChartTooltip,
  xl as CheckCircleIcon,
  Ea as CheckIcon,
  os as ChessBishopIcon,
  as as ChessBoardIcon,
  fa as ChessComIcon,
  ns as ChessKingIcon,
  tn as ChessKnightIcon,
  oi as ChessPawnIcon,
  rs as ChessQueenIcon,
  is as ChessRookIcon,
  Ra as ChevronDownIcon,
  Ta as ChevronLeftIcon,
  Wa as ChevronRightIcon,
  Ba as ChevronUpIcon,
  ql as ClipboardIcon,
  hl as ClockIcon,
  si as CloseIcon,
  Ll as CloudIcon,
  $i as CodeBranchIcon,
  Cl as CodeIcon,
  pi as CogIcon,
  Hl as CompassIcon,
  tl as CompressIcon,
  gc as ConsentBanner,
  hc as ConsentControl,
  ld as ContactForm,
  Kc as Container,
  $c as ControllerIcon,
  Fa as CopyIcon,
  gi as CpuIcon,
  ts as CrosshairsIcon,
  Gl as CrownIcon,
  Li as CutIcon,
  Ts as DEFAULT_CHART_COLORS,
  Fn as DEFAULT_FIREBASE_COLLECTIONS,
  jt as DEFAULT_FIREBASE_CONFIG,
  Ys as DEFAULT_LOCKOUT_DURATION_MS,
  qs as DEFAULT_MAX_FAIL_ATTEMPTS,
  ji as DEFAULT_PIN_SALT,
  ln as DEFAULT_SESSION_KEY,
  it as DataCache,
  Jo as DataCacheService,
  Di as DataGrid,
  Al as DatabaseIcon,
  Sl as DesktopIcon,
  ya as DiscordIcon,
  od as DocsViewer,
  Ni as DoorOpenIcon,
  Pa as DownloadIcon,
  cl as EditIcon,
  rn as EnvelopeIcon,
  el as ExpandIcon,
  Oa as ExternalLinkIcon,
  Vl as EyeIcon,
  Ul as EyeSlashIcon,
  pa as FacebookIcon,
  Xa as FastBackwardIcon,
  Ja as FastForwardIcon,
  Va as FilterIcon,
  vi as FireIcon,
  On as FirebaseContext,
  cc as FirebaseProvider,
  Ol as FlagIcon,
  Wc as FlameIcon,
  qc as Footer,
  Fc as ForkIcon,
  xi as GamepadIcon,
  ma as GitHubIcon,
  Mc as GlobeAsiaIcon,
  Cr as GlobeIcon,
  nn as GraduationCapIcon,
  Fl as HandshakeIcon,
  Gc as Header,
  gl as HeartIcon,
  sd as Histogram,
  Yl as HistoryIcon,
  rl as HomeIcon,
  Uc as Icon,
  Yc as ImageSlider,
  fl as InfoIcon,
  ga as InstagramIcon,
  Ql as KeyboardIcon,
  Ks as LOGS_PER_BUCKET_DOC,
  Pl as LandmarkIcon,
  Ii as LayerGroupIcon,
  Pc as LayersIcon,
  Lc as LearnIcon,
  ua as LichessIcon,
  Jl as LightbulbIcon,
  Hs as LineChart,
  xa as LinkedInIcon,
  zc as ListAltIcon,
  Si as ListIcon,
  il as LockIcon,
  ni as Logo,
  Ec as MailIcon,
  Rc as MapMarkerIcon,
  ki as MapPinIcon,
  on as MarkdownViewer,
  Aa as MastodonIcon,
  ed as MdViewer,
  Bl as MedalIcon,
  ci as MenuIcon,
  vc as MicrochipIcon,
  Nl as MicroscopeIcon,
  cr as Modal,
  ll as MoonIcon,
  Zl as NetworkWiredIcon,
  zl as NewspaperIcon,
  fo as NotificationBell,
  Xc as PageHeader,
  es as PaletteIcon,
  ai as PaperPlaneIcon,
  Nc as ParchmentIcon,
  qa as PauseIcon,
  Fs as PieChart,
  Ia as PinterestIcon,
  Ga as PlayIcon,
  ls as ProductCard,
  Qc as ProductDetail,
  Jc as ProductGrid,
  Rl as PuzzleIcon,
  bl as QuestionCircleIcon,
  El as QuoteIcon,
  wa as RedditIcon,
  ja as RedoIcon,
  di as RefreshIcon,
  $l as RobotIcon,
  _l as RocketIcon,
  Ht as SESSION_STORAGE_KEY,
  Pn as STORAGE_KEY,
  Dc as ScaleIcon,
  cd as ScatterPlot,
  Hc as ScissorsIcon,
  bi as ScrollIcon,
  za as SearchIcon,
  Zc as Section,
  fc as SendMailIcon,
  Il as ServerIcon,
  bc as SettingsIcon,
  Oc as ShareAltIcon,
  _i as ShareIcon,
  Qr as ShareModal,
  wl as ShieldCheckIcon,
  vl as ShieldIcon,
  Vc as SignOutIcon,
  Kl as SignalIcon,
  jc as SkullCrossbonesIcon,
  Ai as SkullIcon,
  Ua as SlidersIcon,
  da as SmartScrollButton,
  li as SocialIcon,
  Ml as SparklesIcon,
  Os as Sparkline,
  Qa as SpinnerIcon,
  La as SpotifyIcon,
  pl as StarIcon,
  Mt as StatCard,
  Ka as StepBackwardIcon,
  Za as StepForwardIcon,
  Ya as StopIcon,
  Xl as StopwatchIcon,
  al as SunIcon,
  yc as SyncIcon,
  hn as THEMES,
  fi as TargetIcon,
  ba as TelegramIcon,
  Hn as ThemeContext,
  lc as ThemeProvider,
  Vn as ThemeToggle,
  Ca as ThreadsIcon,
  ka as TikTokIcon,
  yl as TimesCircleIcon,
  mc as TimesIcon,
  wc as ToolsIcon,
  pc as TotemTicker,
  _c as TrainIcon,
  sl as TrashIcon,
  Wl as TrophyIcon,
  Ac as TvIcon,
  Sa as TwitchIcon,
  uc as TwitterIcon,
  Da as UndoIcon,
  ol as UnlockIcon,
  id as UpdatesTimeline,
  Ha as UploadIcon,
  Dl as UserIcon,
  jl as UsersIcon,
  ml as WarningIcon,
  va as WhatsAppIcon,
  Tc as WorldIcon,
  hi as WrenchIcon,
  ii as XTwitterIcon,
  ha as YouTubeIcon,
  kc as ZapIcon,
  tc as adminSignOut,
  sa as assembleVisitorLog,
  zi as buildLinePath,
  br as checkAdminLockout,
  _s as checkCloudContactRateLimit,
  Ri as checkContactRateLimit,
  Xs as clearAdminLockout,
  Dt as clearAdminSession,
  ad as clearContactRateLimit,
  Es as computeHistogramBins,
  zs as computeLinearRegression,
  zt as computeNiceScale,
  Zs as computePinHash,
  gs as createCustomMarkedRenderer,
  Ws as describeArcSector,
  ia as detectBrowser,
  na as detectOS,
  ws as detectPlatform,
  Bi as enhanceMarkdownContainer,
  co as ensureFirebaseAuthSDK,
  so as ensureFirebaseSDK,
  cs as ensureMermaidLoaded,
  ds as ensurePrismLoaded,
  pt as escapeHtmlEntities,
  Tn as exportSvgChart,
  ks as extractHighlightsFromMarkdown,
  oa as fetchGeoLocation,
  $n as fetchGitHubReleases,
  _n as fetchUpdatesFromJson,
  Ei as flushOfflineContactMessages,
  bs as formatBytes,
  Qe as formatCompactNumber,
  vs as formatReleaseDate,
  Ls as generateMathCaptcha,
  dc as getAppSlug,
  Qo as getBlogSlug,
  xr as getClientIP,
  Or as getFirebaseAuth,
  po as getFirestore,
  sc as getFoucPreventScript,
  Ot as getHardwareCoreFingerprint,
  Vt as getHardwareFingerprint,
  Ft as getMachineFingerprint,
  Xe as getSeriesColor,
  ra as getTodayDateString,
  Ar as getUserIdentityHashes,
  Ti as highlightCode,
  ut as initFirebase,
  En as isAdminSessionVerified,
  en as isConsentDenied,
  aa as isConsentGranted,
  ri as isSessionLogged,
  Cs as loadUpdates,
  Pi as logAdminLoginAttempt,
  la as markSessionLogged,
  Ss as normalizeCategory,
  $s as normalizeGpuRenderer,
  In as normalizeMarkdown,
  fs as openImageLightbox,
  rr as openMermaidFullscreenModal,
  Wi as parseMarkdownToHtml,
  tt as polarToCartesian,
  Hr as recordAdminFailedAttempt,
  Ns as recordCloudContactRateLimit,
  wt as recordContactSubmissionTime,
  gt as sanitizeHtml,
  yr as sanitizeIPKey,
  Le as sanitizeUrl,
  Js as setAdminSessionVerified,
  Qs as signInWithGooglePopup,
  ss as slugify,
  Ms as submitContactInquiry,
  ps as transformAlertCallouts,
  Hi as useAdminAuth,
  md as useBlogs,
  Rs as useContainerWidth,
  wr as useFirebase,
  xd as useNews,
  go as useNotifications,
  yd as usePageContent,
  fd as useProducts,
  vr as useTheme,
  vd as useUpdates,
  bd as useVisitorTracker,
  ec as verifyAdminPin,
  ca as writeVisitorLogToFirestore
};
//# sourceMappingURL=index.js.map
