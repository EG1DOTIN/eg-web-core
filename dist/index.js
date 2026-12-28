var Li = Object.defineProperty;
var Ni = (t, r, n) => r in t ? Li(t, r, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[r] = n;
var De = (t, r, n) => Ni(t, typeof r != "symbol" ? r + "" : r, n);
import { jsx as e, jsxs as a, Fragment as Ne } from "react/jsx-runtime";
import Lt, { createContext as Wr, useState as $, useCallback as fe, useEffect as ce, useContext as Tr, useMemo as ie, useId as ur, useRef as we } from "react";
import { marked as nr } from "marked";
const Yr = ["light", "light-gray", "dark", "crystal", "slate-dark", "clamui-dark"], xn = "eg_theme", bn = Wr(void 0);
function Ol() {
  const t = () => typeof window > "u" || typeof window.matchMedia != "function" ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light", [r, n] = $(t);
  return ce(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function") return;
    const i = window.matchMedia("(prefers-color-scheme: dark)"), o = (l) => n(l.matches ? "dark" : "light");
    return typeof i.addEventListener == "function" ? (i.addEventListener("change", o), () => i.removeEventListener("change", o)) : (i.addListener(o), () => i.removeListener(o));
  }, []), r;
}
function Mi(t, r) {
  if (t !== "system") return t;
  if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    if (r.includes("dark")) return "dark";
    if (r.includes("slate-dark")) return "slate-dark";
  }
  return r.includes("light") ? "light" : r.includes("light-gray") ? "light-gray" : r[0] || "light-gray";
}
const Vl = ({
  children: t,
  defaultTheme: r = "light-gray",
  storageKey: n = xn,
  allowedThemes: i = Yr,
  syncStorageKeys: o,
  onThemeChange: l
}) => {
  const [s, g] = $(() => {
    if (typeof window > "u") return r === "system" ? "light-gray" : r;
    try {
      const m = localStorage.getItem(n);
      if (m && i.includes(m))
        return m;
    } catch {
    }
    return Mi(r, i);
  }), c = (m) => m === "dark" || m === "clamui-dark" || m === "slate-dark" || m === "crystal", p = fe((m) => {
    if (typeof document > "u") return;
    document.documentElement.setAttribute("data-theme", m);
    const y = c(m);
    document.body && (document.body.setAttribute("data-theme", m), y ? (document.body.classList.add("dark-theme"), document.body.classList.remove("light-theme")) : (document.body.classList.add("light-theme"), document.body.classList.remove("dark-theme")));
    try {
      localStorage.setItem(n, m), o && o.length > 0 && o.forEach((v) => {
        localStorage.setItem(v, y ? "dark" : "light");
      });
    } catch {
    }
    l && l(m, y);
  }, [n, o, l]);
  ce(() => {
    p(s);
  }, [s, p]);
  const d = fe((m) => {
    g(m), p(m);
  }, [p]), u = fe(() => {
    g((m) => {
      let y;
      if (i && i.length === 2)
        y = m === i[0] ? i[1] : i[0];
      else {
        const v = c(m);
        i.includes("dark") && i.includes("light") ? y = v ? "light" : "dark" : y = v ? "light-gray" : "dark";
      }
      return p(y), y;
    });
  }, [i, p]), h = fe(() => {
    g((m) => {
      const y = i && i.length > 0 ? i : Yr, v = y.indexOf(m), b = y[(v + 1) % y.length];
      return p(b), b;
    });
  }, [i, p]), f = c(s);
  return /* @__PURE__ */ e(bn.Provider, { value: { theme: s, setTheme: d, toggleTheme: u, cycleTheme: h, isDark: f, allowedThemes: i }, children: t });
}, fr = () => {
  const t = Tr(bn);
  if (!t)
    throw new Error("useTheme must be used within a ThemeProvider");
  return t;
}, Ul = (t = xn, r = "light-gray") => `
(function() {
  try {
    var fallback = ${JSON.stringify(r)};
    if (fallback === 'system') {
      fallback = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    var saved = localStorage.getItem(${JSON.stringify(t)}) || fallback;
    document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', ${JSON.stringify(r === "system" ? "light-gray" : r)});
  }
})();
`.trim(), Dt = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
}, Sr = "10.5.0", Ke = {
  app: {
    url: `https://www.gstatic.com/firebasejs/${Sr}/firebase-app-compat.js`,
    integrity: "sha384-8Lblsgr3e4mEGEg6/RmhgjEDsfgw/J7Z9uUIcRXyaWTnDWJF9OWiEheVQd6NDDGt"
  },
  firestore: {
    url: `https://www.gstatic.com/firebasejs/${Sr}/firebase-firestore-compat.js`,
    integrity: "sha384-4GYBQtyiXj/1XTsMwls2GeJhAl4NI0GQHWuwoTuGXX/i/MauHmoEX/CqBOfTrCGb"
  },
  auth: {
    url: `https://www.gstatic.com/firebasejs/${Sr}/firebase-auth-compat.js`,
    integrity: "sha384-SeR4WjJ/MznxSzGN3991NbttxVVf82NO9C3yaSKFZBnNXmSfla20I31ZlMN+gbBD"
  }
};
function St(t, r) {
  return new Promise((n, i) => {
    const o = document.querySelector(`script[src="${t}"]`);
    if (o) {
      if (o.dataset.loaded === "1") {
        n();
        return;
      }
      o.addEventListener("load", () => n(), { once: !0 }), o.addEventListener("error", (s) => i(s), { once: !0 });
      return;
    }
    const l = document.createElement("script");
    l.src = t, l.async = !0, l.crossOrigin = "anonymous", l.integrity = r, l.onload = () => {
      l.dataset.loaded = "1", n();
    }, l.onerror = (s) => i(s), document.head.appendChild(l);
  });
}
let mt = null;
function $i() {
  return typeof window > "u" ? Promise.resolve(null) : window.firebase && window.firebase.firestore ? Promise.resolve(window.firebase) : mt || (mt = new Promise((t, r) => {
    St(Ke.app.url, Ke.app.integrity).then(() => St(Ke.firestore.url, Ke.firestore.integrity)).then(() => t(window.firebase)).catch((n) => {
      mt = null, r(n);
    });
  }), mt);
}
let yt = null;
function _i() {
  return typeof window > "u" ? Promise.resolve(null) : window.firebase && window.firebase.auth && window.firebase.firestore ? Promise.resolve(window.firebase) : yt || (yt = new Promise((t, r) => {
    St(Ke.app.url, Ke.app.integrity).then(() => St(Ke.firestore.url, Ke.firestore.integrity)).then(() => St(Ke.auth.url, Ke.auth.integrity)).then(() => t(window.firebase)).catch((n) => {
      yt = null, r(n);
    });
  }), yt);
}
async function dt(t = Dt, r, n = {}) {
  if (typeof window > "u")
    return { app: null, db: null, auth: null };
  n.includeAuth ? await _i() : await $i();
  const i = window.firebase;
  if (!i)
    throw new Error("[eg-web-core] Firebase SDK could not be loaded.");
  let o = null;
  if (r) {
    const g = i.apps && i.apps.find((c) => c && c.name === r);
    if (g)
      o = g;
    else if (t && t.apiKey)
      o = i.initializeApp(t, r);
    else
      throw new Error(`[eg-web-core] Cannot initialize Firebase app "${r}": valid apiKey is required.`);
  } else {
    const g = i.apps && i.apps.find((c) => c && c.name === "[DEFAULT]");
    if (g)
      o = g;
    else if (t && t.apiKey)
      o = i.initializeApp(t);
    else if (i.apps && i.apps.length > 0)
      o = i.apps[0];
    else
      throw new Error("[eg-web-core] Cannot initialize default Firebase app: valid apiKey is required.");
  }
  const l = o.firestore ? o.firestore() : null, s = n.includeAuth && o.auth || o.auth ? o.auth() : null;
  return window.firebaseApp = o, l && (window.db = l), { app: o, db: l, auth: s };
}
async function Wi(t = Dt, r) {
  const { db: n } = await dt(t, r);
  return n;
}
async function Er(t = Dt, r) {
  const { auth: n } = await dt(t, r, { includeAuth: !0 });
  return n;
}
const vn = {
  messages: "messages",
  analytics: "visitor_analytics",
  adminLockout: "admin_lockout",
  adminAuditLog: "admin_login_log"
}, wn = Wr({
  config: Dt,
  appName: "web-app",
  collections: vn,
  db: null,
  isReady: !1,
  error: null
}), Gl = ({
  children: t,
  config: r = Dt,
  appName: n = "web-app",
  collections: i,
  autoInit: o = !0
}) => {
  const [l, s] = $(null), [g, c] = $(!1), [p, d] = $(null), u = ie(() => ({
    ...vn,
    ...i || {}
  }), [i]);
  ce(() => {
    if (!o || !r.apiKey) return;
    let f = !0;
    return dt(r, n === "web-app" ? void 0 : n).then(({ db: m }) => {
      f && (s(m), c(!0));
    }).catch((m) => {
      f && (console.warn("[FirebaseProvider] Firebase auto-init warning:", m), d(m instanceof Error ? m : new Error(String(m))));
    }), () => {
      f = !1;
    };
  }, [r, n, o]);
  const h = ie(() => ({
    config: r,
    appName: n,
    collections: u,
    db: l,
    isReady: g,
    error: p
  }), [r, n, u, l, g, p]);
  return /* @__PURE__ */ e(wn.Provider, { value: h, children: t });
}, mr = () => Tr(wn), Ir = ({
  variant: t = "primary",
  size: r = "md",
  icon: n,
  children: i,
  className: o = "",
  style: l,
  disabled: s,
  ...g
}) => /* @__PURE__ */ a(
  "button",
  {
    type: "button",
    className: `eg-button eg-button--${t} eg-button--${r} eg-button-${t} eg-button-${r} ${o}`,
    disabled: s,
    style: l,
    ...g,
    children: [
      n && /* @__PURE__ */ e("span", { className: "eg-button__icon", style: { display: "inline-flex" }, children: n }),
      i
    ]
  }
), Xe = ({
  children: t,
  variant: r = "neutral",
  size: n = "md",
  className: i = "",
  style: o
}) => /* @__PURE__ */ e(
  "span",
  {
    className: `eg-badge eg-badge--${r} eg-badge--${n} eg-badge-${r} eg-badge-${n} ${i}`,
    style: o,
    children: t
  }
);
let xt = 0, Xr = "";
const Zr = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(","), Nt = ({
  isOpen: t,
  onClose: r,
  title: n,
  children: i,
  maxWidth: o = "560px",
  footer: l,
  ariaLabel: s
}) => {
  const g = ur(), c = we(null), p = we(null), d = we(r);
  return d.current = r, ce(() => {
    if (!t) return;
    p.current = document.activeElement, xt === 0 && (Xr = document.body.style.overflow, document.body.style.overflow = "hidden"), xt += 1;
    const u = setTimeout(() => {
      var m, y;
      const f = (m = c.current) == null ? void 0 : m.querySelector(Zr);
      f ? f.focus() : (y = c.current) == null || y.focus();
    }, 0), h = (f) => {
      if (f.key === "Escape") {
        d.current();
        return;
      }
      if (f.key === "Tab" && c.current) {
        const m = Array.from(
          c.current.querySelectorAll(Zr)
        );
        if (m.length === 0) {
          f.preventDefault();
          return;
        }
        const y = m[0], v = m[m.length - 1];
        f.shiftKey && document.activeElement === y ? (f.preventDefault(), v.focus()) : !f.shiftKey && document.activeElement === v && (f.preventDefault(), y.focus());
      }
    };
    return window.addEventListener("keydown", h), () => {
      var f, m;
      clearTimeout(u), window.removeEventListener("keydown", h), xt = Math.max(0, xt - 1), xt === 0 && (document.body.style.overflow = Xr), (m = (f = p.current) == null ? void 0 : f.focus) == null || m.call(f);
    };
  }, [t]), t ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": n ? g : void 0,
      "aria-label": n ? void 0 : s || "Dialog",
      className: "eg-modal-backdrop",
      onClick: (u) => {
        u.target === u.currentTarget && r();
      },
      children: /* @__PURE__ */ a(
        "div",
        {
          ref: c,
          tabIndex: -1,
          className: "eg-modal-container",
          style: { maxWidth: o },
          children: [
            n && /* @__PURE__ */ a("div", { className: "eg-modal-header", children: [
              /* @__PURE__ */ e("h3", { id: g, className: "eg-modal-header__title", children: n }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: r,
                  "aria-label": "Close modal",
                  className: "eg-modal-header__close",
                  children: /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                    /* @__PURE__ */ e("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                    /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                  ] })
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "eg-modal-body", children: i }),
            l && /* @__PURE__ */ e("div", { className: "eg-modal-footer", children: l })
          ]
        }
      )
    }
  ) : null;
}, kn = ({
  id: t = "themeToggleBtn",
  className: r = "",
  size: n = "md",
  showLabel: i = !1,
  mode: o = "auto"
}) => {
  const { theme: l, toggleTheme: s, cycleTheme: g, isDark: c, allowedThemes: p } = fr(), d = o === "toggle" || o === "auto" && p && p.length <= 2, u = d ? s : g, h = n === "sm" ? 18 : n === "lg" ? 24 : 20;
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      id: t,
      onClick: u,
      className: `eg-theme-toggle eg-theme-toggle--${n} ${r}`,
      title: d ? c ? "Switch to Light Theme" : "Switch to Dark Theme" : `Current theme: ${l}. Click to switch theme.`,
      "aria-label": d ? c ? "Switch to Light Theme" : "Switch to Dark Theme" : `Current theme: ${l}. Click to cycle themes.`,
      children: [
        l === "crystal" ? (
          // Crystal / Gem SVG
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ e("path", { d: "M6 3h12l4 6-10 12L2 9z" }),
                /* @__PURE__ */ e("path", { d: "M11 3v18" }),
                /* @__PURE__ */ e("path", { d: "M2 9h20" })
              ]
            }
          )
        ) : c ? (
          // Moon SVG
          /* @__PURE__ */ e(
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
              children: /* @__PURE__ */ e("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
            }
          )
        ) : (
          // Sun SVG
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "5" }),
                /* @__PURE__ */ e("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
                /* @__PURE__ */ e("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
                /* @__PURE__ */ e("line", { x1: "4.22", y1: "4.22", x2: "5.64", y2: "5.64" }),
                /* @__PURE__ */ e("line", { x1: "18.36", y1: "18.36", x2: "19.78", y2: "19.78" }),
                /* @__PURE__ */ e("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
                /* @__PURE__ */ e("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
                /* @__PURE__ */ e("line", { x1: "4.22", y1: "19.78", x2: "5.64", y2: "18.36" }),
                /* @__PURE__ */ e("line", { x1: "18.36", y1: "5.64", x2: "19.78", y2: "4.22" })
              ]
            }
          )
        ),
        i && /* @__PURE__ */ e("span", { style: { fontSize: "13px", textTransform: "capitalize", fontWeight: 500 }, children: l })
      ]
    }
  );
}, Ti = ({
  storageKey: t = "notifications_seen_v1",
  initialItems: r = [],
  fetchUrl: n,
  maxItems: i = 5
} = {}) => {
  const [o, l] = $(r), [s, g] = $(() => {
    if (typeof window > "u") return [];
    try {
      const f = localStorage.getItem(t);
      return f ? JSON.parse(f) : [];
    } catch {
      return [];
    }
  }), c = fe(
    (f) => {
      if (g(f), !(typeof window > "u"))
        try {
          localStorage.setItem(t, JSON.stringify(f));
        } catch (m) {
          console.warn("[useNotifications] Could not persist read notification IDs:", m);
        }
    },
    [t]
  );
  ce(() => {
    if (!n) return;
    let f = !0;
    return fetch(n).then((m) => m.ok ? m.json() : null).then((m) => {
      if (!f || !m) return;
      const y = Array.isArray(m) ? m : Array.isArray(m.news) ? m.news : Array.isArray(m.updates) ? m.updates : [];
      l(y);
    }).catch((m) => {
      console.warn("[useNotifications] Failed to fetch notification feed:", m);
    }), () => {
      f = !1;
    };
  }, [n]);
  const p = ie(() => o.slice(0, i).map((f, m) => {
    const y = f, v = f.id || String(y.version ?? f.title ?? m);
    return {
      id: v,
      title: f.title || String(y.title || "Update"),
      description: f.description || y.message || "",
      date: f.date || y.date || "",
      link: f.link || y.link || "",
      category: f.category || y.badge || "",
      read: s.includes(v)
    };
  }), [o, s, i]), d = ie(() => p.filter((f) => !f.read).length, [p]), u = fe(
    (f) => {
      s.includes(f) || c([...s, f]);
    },
    [s, c]
  ), h = fe(() => {
    const f = Array.from(/* @__PURE__ */ new Set([...s, ...o.map((m) => m.id)]));
    c(f);
  }, [o, s, c]);
  return {
    notifications: p,
    unreadCount: d,
    hasUnread: d > 0,
    markAsRead: u,
    markAllAsRead: h,
    setItems: l
  };
}, Ei = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "tel:"]), ve = (t, r = "#", n = !0) => {
  if (typeof t != "string" || !t.trim()) return r;
  const o = t.trim().replace(/[\x00-\x1F\x7F-\x9F]+/g, "").trim();
  if (!o) return r;
  if (n && /^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,[a-zA-Z0-9+/=]+$/i.test(o))
    return o;
  if (/^(javascript|vbscript|data|blob|file):/i.test(o))
    return r;
  const l = o.indexOf(":");
  if (l !== -1) {
    const s = o.slice(0, l + 1).toLowerCase();
    if (/^[a-z][a-z0-9+.-]*:$/i.test(s) && !Ei.has(s))
      return r;
  }
  return o;
}, Bi = /* @__PURE__ */ new Set([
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
]), Mt = (t) => {
  if (!t || typeof t != "string") return "";
  let r = t.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "").replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "").replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "").replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, "").replace(/<embed\b[^>]*>/gi, "").replace(/<applet\b[^<]*(?:(?!<\/applet>)<[^<]*)*<\/applet>/gi, "").replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, "").replace(/<base\b[^>]*>/gi, "").replace(/<meta\b[^>]*>/gi, "").replace(/<link\b[^>]*>/gi, "").replace(/(?:[\s/]|&[\w#]+;)+on[a-zA-Z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, "").replace(
    /(href|action|formaction|ping|xlink:href)\s*=\s*(['"])([\s\S]*?)\2/gi,
    (n, i, o, l) => `${i}=${o}${ve(l, "#", !1)}${o}`
  ).replace(
    /(src|poster|background)\s*=\s*(['"])([\s\S]*?)\2/gi,
    (n, i, o, l) => `${i}=${o}${ve(l, "#", !0)}${o}`
  );
  if (typeof window < "u" && typeof DOMParser < "u")
    try {
      const i = new DOMParser().parseFromString(r, "text/html"), o = (l) => {
        if (l.nodeType === Node.ELEMENT_NODE) {
          const g = l, c = g.tagName.toUpperCase();
          if (Bi.has(c)) {
            g.remove();
            return;
          }
          const p = Array.from(g.attributes);
          for (const d of p) {
            const u = d.name.toLowerCase(), h = d.value;
            if (u.startsWith("on")) {
              g.removeAttribute(d.name);
              continue;
            }
            if (["href", "action", "formaction", "ping", "xlink:href"].includes(u)) {
              const f = ve(h, "#", !1);
              f !== h && g.setAttribute(d.name, f);
            } else if (["src", "poster", "background"].includes(u)) {
              const f = ve(h, "#", c === "IMG");
              f !== h && g.setAttribute(d.name, f);
            } else if (u === "srcset") {
              const f = h.split(",").map((m) => {
                const y = m.trim();
                if (!y) return "";
                const [v, ...b] = y.split(/\s+/), x = ve(v, "", c === "IMG" || c === "SOURCE");
                return x ? [x, ...b].join(" ") : "";
              }).filter(Boolean).join(", ");
              f ? g.setAttribute(d.name, f) : g.removeAttribute(d.name);
            }
            u === "style" && /(expression|javascript:|url\(["']?data:)/i.test(h) && g.removeAttribute("style");
          }
        }
        let s = l.firstChild;
        for (; s; ) {
          const g = s.nextSibling;
          o(s), s = g;
        }
      };
      return o(i.body), i.body.innerHTML;
    } catch {
      return r;
    }
  return r;
}, Di = ({
  storageKey: t = "eg_seen_updates",
  fetchUrl: r = "data/updates.json",
  items: n,
  allUpdatesUrl: i = "updates",
  onNavigate: o
}) => {
  const [l, s] = $(!1), [g, c] = $({}), p = we(null), { isDark: d } = fr(), u = Ti({
    storageKey: t,
    fetchUrl: r
  }), h = n || u.notifications, f = n ? n.filter((x) => !x.read).length : u.unreadCount, m = u.markAsRead, y = u.markAllAsRead, v = () => {
    if (!p.current) return {};
    const x = p.current.getBoundingClientRect(), w = typeof window < "u" ? window.innerWidth : 1024, S = Math.min(360, w - 24);
    if (w <= 768 || x.right - 320 < 12) {
      const L = x.bottom + 8, T = Math.max(12, Math.min(w - S - 12, x.right - S));
      return {
        position: "fixed",
        top: `${L}px`,
        left: `${T}px`,
        right: "auto",
        width: `${S}px`,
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
  }, b = () => {
    l ? s(!1) : (c(v()), s(!0));
  };
  return ce(() => {
    if (!l) return;
    const x = () => {
      c(v());
    };
    return x(), window.addEventListener("resize", x), window.addEventListener("scroll", x, !0), () => {
      window.removeEventListener("resize", x), window.removeEventListener("scroll", x, !0);
    };
  }, [l]), ce(() => {
    const x = (w) => {
      p.current && !p.current.contains(w.target) && s(!1);
    };
    return l && document.addEventListener("mousedown", x), () => {
      document.removeEventListener("mousedown", x);
    };
  }, [l]), /* @__PURE__ */ a("div", { ref: p, className: "header-notify-wrapper eg-notify-wrapper", style: { position: "relative", display: "inline-block" }, children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        id: "headerNotifyBtn",
        className: "header-cta-btn cta-notify eg-notify-bell-btn",
        onClick: b,
        "aria-label": "View notifications",
        "aria-expanded": l,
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
        onMouseEnter: (x) => {
          x.currentTarget.style.borderColor = "var(--eg-border-hover, #10b981)", x.currentTarget.style.backgroundColor = "var(--eg-bg-surface-hover, rgba(255, 255, 255, 0.05))";
        },
        onMouseLeave: (x) => {
          x.currentTarget.style.borderColor = "var(--eg-border-subtle, rgba(255, 255, 255, 0.12))", x.currentTarget.style.backgroundColor = "transparent";
        },
        children: [
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ e("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
                /* @__PURE__ */ e("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
              ]
            }
          ),
          f > 0 && /* @__PURE__ */ e(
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
              children: f > 9 ? "9+" : f
            }
          )
        ]
      }
    ),
    l && /* @__PURE__ */ a(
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
          ...g,
          background: "var(--eg-bg-surface-elevated, #ffffff)",
          border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
          borderRadius: "var(--eg-radius-lg, 12px)",
          boxShadow: "var(--eg-shadow-lg, 0 12px 32px rgba(0, 0, 0, 0.15))",
          overflow: "hidden",
          fontFamily: "var(--eg-font-sans, sans-serif)"
        },
        children: [
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ e("span", { style: { fontWeight: 600, fontSize: "14px", color: "var(--eg-text-primary, #0f172a)" }, children: "What's New" }),
                f > 0 && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: y,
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
          /* @__PURE__ */ e("div", { style: { maxHeight: "340px", overflowY: "auto" }, children: h.length === 0 ? /* @__PURE__ */ e(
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
          ) : h.map((x) => /* @__PURE__ */ a(
            "div",
            {
              role: "button",
              tabIndex: 0,
              onClick: () => {
                m(x.id), o && (o(i), s(!1));
              },
              onKeyDown: (w) => {
                (w.key === "Enter" || w.key === " ") && (w.preventDefault(), m(x.id), o && (o(i), s(!1)));
              },
              style: {
                padding: "12px 16px",
                borderBottom: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.06))",
                background: x.read ? "transparent" : d ? "rgba(56, 189, 248, 0.08)" : "rgba(14, 165, 233, 0.08)",
                cursor: "pointer",
                transition: "background 0.15s ease"
              },
              onMouseEnter: (w) => {
                w.currentTarget.style.backgroundColor = "var(--eg-bg-surface-hover, rgba(0, 0, 0, 0.04))";
              },
              onMouseLeave: (w) => {
                w.currentTarget.style.backgroundColor = x.read ? "transparent" : d ? "rgba(56, 189, 248, 0.08)" : "rgba(14, 165, 233, 0.08)";
              },
              children: [
                /* @__PURE__ */ a(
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
                      /* @__PURE__ */ e(
                        "span",
                        {
                          style: {
                            fontWeight: x.read ? 500 : 700,
                            fontSize: "13px",
                            color: "var(--eg-text-primary, #0f172a)",
                            flex: 1
                          },
                          children: x.title
                        }
                      ),
                      x.category && /* @__PURE__ */ e(
                        "span",
                        {
                          style: {
                            fontSize: "10px",
                            fontWeight: 700,
                            padding: "2px 6px",
                            borderRadius: "4px",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            background: x.category.includes("ENHANC") ? d ? "rgba(168, 85, 247, 0.2)" : "rgba(168, 85, 247, 0.14)" : x.category.includes("FEAT") ? d ? "rgba(56, 189, 248, 0.2)" : "rgba(14, 165, 233, 0.14)" : x.category.includes("BUG") ? d ? "rgba(239, 68, 68, 0.2)" : "rgba(239, 68, 68, 0.14)" : x.category.includes("OPT") ? d ? "rgba(245, 158, 11, 0.2)" : "rgba(245, 158, 11, 0.14)" : d ? "rgba(16, 185, 129, 0.2)" : "rgba(16, 185, 129, 0.14)",
                            color: x.category.includes("ENHANC") ? d ? "#c084fc" : "#7e22ce" : x.category.includes("FEAT") ? d ? "#38bdf8" : "#0369a1" : x.category.includes("BUG") ? d ? "#f87171" : "#b91c1c" : x.category.includes("OPT") ? d ? "#fbbf24" : "#b45309" : d ? "#34d399" : "#047857"
                          },
                          children: x.category
                        }
                      ),
                      !x.read && /* @__PURE__ */ e(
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
                /* @__PURE__ */ e(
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
                    children: x.description
                  }
                ),
                x.date && /* @__PURE__ */ e(
                  "span",
                  {
                    style: {
                      display: "block",
                      marginTop: "4px",
                      fontSize: "11px",
                      color: "var(--eg-text-muted, #94a3b8)"
                    },
                    children: x.date
                  }
                )
              ]
            },
            x.id
          )) }),
          /* @__PURE__ */ e(
            "div",
            {
              style: {
                padding: "10px 16px",
                textAlign: "center",
                borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))",
                background: "var(--eg-bg-subtle, #f1f5f9)"
              },
              children: /* @__PURE__ */ e(
                "a",
                {
                  href: ve(i),
                  onClick: (x) => {
                    o && (x.preventDefault(), o(i), s(!1));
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
function ft() {
  if (!(typeof window > "u"))
    return window.mermaid;
}
function Ct() {
  if (!(typeof window > "u"))
    return window.Prism;
}
let bt = null, vt = null;
function At(t) {
  return t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function Ve(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Lr(t) {
  if (!t) return { meta: {}, body: "" };
  const r = t.match(/^---\s*[\r\n]+([\s\S]*?)[\r\n]+---\s*[\r\n]*([\s\S]*)$/);
  if (!r) return { meta: {}, body: t };
  const n = r[1], i = r[2] || "", o = {}, l = n.split(/\r?\n/);
  let s = null;
  for (const g of l) {
    const c = g.trim();
    if (!c || c.startsWith("#")) continue;
    const p = /^(\s{2,}|\t)/.test(g), d = g.indexOf(":");
    if (d === -1) continue;
    const u = g.slice(0, d).trim();
    let h = g.slice(d + 1).trim();
    const f = h.startsWith('"') && h.endsWith('"') || h.startsWith("'") && h.endsWith("'");
    f ? h = h.slice(1, -1) : h.startsWith("[") && h.endsWith("]") && (h = h.slice(1, -1).split(",").map((m) => m.trim().replace(/^["']|["']$/g, "")).filter(Boolean)), p && s ? ((!o[s] || typeof o[s] != "object" || Array.isArray(o[s])) && (o[s] = {}), o[s][u] = h) : h === "" && !f ? (s = u, o[s] = {}) : (s = null, o[u] = h);
  }
  return { meta: o, body: i };
}
function Sn(t, r = [2, 3]) {
  if (!t) return [];
  const n = new Set(r), i = t.split(/\r?\n/), o = [], l = /* @__PURE__ */ new Map();
  let s = null;
  for (const g of i) {
    const c = g.match(/^\s*(`{3,}|~{3,})/);
    if (c) {
      const v = c[1];
      s ? v[0] === s && (s = null) : s = v[0];
      continue;
    }
    if (s) continue;
    const p = g.match(/^(#{1,6})\s+(.*?)\s*#*$/);
    if (!p) continue;
    const d = p[1].length;
    if (!n.has(d)) continue;
    const h = p[2].trim().replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/[*_~]{1,3}([^*_~]+)[*_~]{1,3}/g, "$1").replace(/<[^>]*>/g, "").trim(), f = At(h) || "section", m = l.get(f) || 0, y = m === 0 ? f : `${f}-${m}`;
    l.set(f, m + 1), o.push({ level: d, text: h, id: y });
  }
  return o;
}
function Jr() {
  if (typeof document > "u") return !1;
  const t = document.documentElement.getAttribute("data-theme") || "";
  return t.includes("dark") || t.includes("crystal") || t === "clamui-dark";
}
function Ri() {
  if (typeof window > "u") return Promise.resolve(null);
  const t = ft();
  return t ? Promise.resolve(t) : bt || (bt = new Promise((r) => {
    const n = document.querySelector("script[data-mermaid-script]");
    if (n) {
      n.addEventListener("load", () => {
        Kt(), r(ft() || null);
      }), n.addEventListener("error", () => r(null));
      return;
    }
    const i = document.createElement("script");
    i.src = "/vendor/mermaid.min.js", i.async = !0, i.setAttribute("data-mermaid-script", "true"), i.onload = () => {
      Kt(), r(ft() || null);
    }, i.onerror = () => {
      const o = document.createElement("script");
      o.src = "vendor/mermaid.min.js", o.async = !0, o.onload = () => {
        Kt(), r(ft() || null);
      }, o.onerror = () => {
        const l = document.createElement("script");
        l.src = "https://cdn.jsdelivr.net/npm/mermaid@10.9.3/dist/mermaid.min.js", l.integrity = "sha384-R63zfMfSwJF4xCR11wXii+QUsbiBIdiDzDbtxia72oGWfkT7WHJfmD/I/eeHPJyT", l.crossOrigin = "anonymous", l.async = !0, l.onload = () => {
          Kt(), r(ft() || null);
        }, l.onerror = () => {
          console.warn("Unable to load Mermaid script."), bt = null, r(null);
        }, document.head.appendChild(l);
      }, document.head.appendChild(o);
    }, document.head.appendChild(i);
  }), bt);
}
function Kt() {
  const t = ft();
  if (t)
    try {
      t.initialize({
        startOnLoad: !1,
        theme: Jr() ? "dark" : "default",
        themeVariables: Jr() ? {
          darkMode: !0,
          background: "#0d0e12",
          primaryColor: "#1b1b24",
          primaryTextColor: "#f4f4f6",
          primaryBorderColor: "#00dc82",
          lineColor: "#38bdf8",
          secondaryColor: "#15151c",
          tertiaryColor: "#101015"
        } : void 0,
        securityLevel: "strict",
        fontFamily: "var(--eg-font-sans, -apple-system, sans-serif)"
      });
    } catch (r) {
      console.warn("Mermaid initialization warning:", r);
    }
}
function ji() {
  if (typeof window > "u") return Promise.resolve(null);
  const t = Ct();
  return t ? Promise.resolve(t) : vt || (vt = new Promise((r) => {
    const n = document.createElement("script");
    n.src = "/vendor/prism.bundle.js", n.async = !0, n.onload = () => r(Ct() || null), n.onerror = () => {
      const i = document.createElement("script");
      i.src = "vendor/prism.bundle.js", i.async = !0, i.onload = () => r(Ct() || null), i.onerror = () => {
        vt = null, r(null);
      }, document.head.appendChild(i);
    }, document.head.appendChild(n);
  }), vt);
}
const Qr = {
  NOTE: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
  TIP: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5h6.18z"></path></svg>',
  IMPORTANT: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
  WARNING: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
  CAUTION: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
};
function zi(t) {
  return t.replace(
    /<blockquote>\s*<p>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s*<br\s*\/?>)?([\s\S]*?)<\/p>\s*<\/blockquote>/gi,
    (r, n, i) => {
      const o = n.toUpperCase(), l = Qr[o] || Qr.NOTE;
      return `
        <div class="docs-alert ${o.toLowerCase()}">
          <div class="docs-alert-icon">${l}</div>
          <div class="docs-alert-content">
            <div class="docs-alert-title">${o}</div>
            <div class="docs-alert-body">${i}</div>
          </div>
        </div>
      `;
    }
  );
}
function Cn(t) {
  !t || !t.languages || !t.languages.javascript || (t.languages.typescript || (t.languages.typescript = t.languages.extend("javascript", {
    "class-name": {
      pattern: /(\b(?:class|interface|extends|implements|instanceof|new|type)\s+)[\w.\\]+/,
      lookbehind: !0
    },
    keyword: /\b(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|readonly|return|set|static|super|switch|this|throw|try|type|typeof|undefined|var|void|while|with|yield|declare|namespace|module|abstract|keyof|is|never|unknown|any|boolean|number|string)\b/
  }), t.languages.ts = t.languages.typescript), t.languages.tsx || (t.languages.tsx = t.languages.extend("javascript", {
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
  }), t.languages.jsx = t.languages.tsx));
}
function An(t, r) {
  var x;
  const n = (r || "").toLowerCase().trim();
  if (typeof window < "u") {
    const w = Ct();
    if (w) {
      Cn(w);
      const S = n === "ts" || n === "typescript" ? "typescript" : n === "tsx" ? "tsx" : n === "jsx" ? "jsx" : n === "js" ? "javascript" : n === "py" ? "python" : n === "sh" || n === "shell" ? "bash" : n, L = (x = w.languages) == null ? void 0 : x[S];
      if (L && typeof w.highlight == "function")
        try {
          return w.highlight(t, L, S);
        } catch {
        }
    }
  }
  const i = /^(python|py|python3)$/i.test(n), o = /^(c|c\+\+|cpp|cc|cxx|h|hpp|csharp|c#|cs)$/i.test(n), l = /^(bash|sh|shell|zsh)$/i.test(n), s = /^(css|scss|sass|less)$/i.test(n), g = /^(json|jsonc)$/i.test(n), c = !i && !o && !l && !s && !g, p = [];
  let d = 0;
  const u = (w, S) => {
    const L = `eghigh_${d++}`;
    return p.push({
      placeholder: L,
      html: `<span class="${w}">${Ve(S)}</span>`
    }), L;
  };
  let h = t;
  if (i || l) {
    const w = i ? /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#.*$)/gm : /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#.*$)/gm;
    h = h.replace(w, (S) => S.startsWith("#") || i && (S.startsWith('"""') || S.startsWith("'''")) ? u("hljs-comment token comment", S) : u("hljs-string token string", S));
  } else
    h = h.replace(
      /(\/\*[\s\S]*?\*\/|\/\/.*$|`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/gm,
      (w) => w.startsWith("/*") || w.startsWith("//") ? u("hljs-comment token comment", w) : u("hljs-string token string", w)
    );
  o && (h = h.replace(/^(#\s*[a-zA-Z_]+.*)$/gm, (w) => u("hljs-meta token important", w))), c && (h = h.replace(/(<\/)([a-zA-Z0-9_.-]+)(>)/g, (w, S, L, T) => u("hljs-punctuation token punctuation", S) + u("hljs-tag token tag", L) + u("hljs-punctuation token punctuation", T)), h = h.replace(/(<[A-Za-z0-9_.-]+)([^>]*?)(\/?>)/g, (w, S, L, T) => {
    const C = S.slice(1), R = u("hljs-punctuation token punctuation", "<") + u("hljs-tag token tag", C), _ = L.replace(
      /\b([a-zA-Z_:][a-zA-Z0-9_.-]*)(?=\s*=)/g,
      (E) => u("hljs-attr token attr-name", E)
    ), H = u("hljs-punctuation token punctuation", T);
    return R + _ + H;
  })), h = h.replace(
    /\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/g,
    (w) => u("hljs-number token number", w)
  );
  const f = /\b(async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|false|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|readonly|return|set|static|super|switch|this|throw|true|try|type|typeof|var|void|while|with|yield|declare|namespace|module|abstract|keyof|is)\b/g, m = /\b(and|as|assert|async|await|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield|self|cls)\b/g, y = /\b(alignas|alignof|auto|bool|break|case|catch|char|class|const|constexpr|continue|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|false|float|for|friend|goto|if|inline|int|long|mutable|namespace|new|noexcept|nullptr|operator|private|protected|public|register|reinterpret_cast|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|true|try|typedef|typeid|typename|union|unsigned|using|virtual|void|volatile|while)\b/g, v = /\b(if|then|else|elif|fi|case|esac|for|select|while|until|do|done|in|function|time|return|exit|echo|export|source|local|sudo|npm|npx|git|cd|mkdir|rm|cp|mv)\b/g;
  c ? h = h.replace(f, (w) => u("hljs-keyword token keyword", w)) : i ? h = h.replace(m, (w) => u("hljs-keyword token keyword", w)) : o ? h = h.replace(y, (w) => u("hljs-keyword token keyword", w)) : l && (h = h.replace(v, (w) => u("hljs-keyword token keyword", w))), h = h.replace(
    /\b(?!(?:eghigh|return|if|for|while|switch|catch|void|typeof|delete|await|yield)\b)([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/g,
    (w, S) => u("hljs-title function_ token function", S)
  ), c && (h = h.replace(/\b([A-Z][a-zA-Z0-9_$]*)\b/g, (w) => u("hljs-type token class-name", w)), h = h.replace(
    /\b(string|number|boolean|any|unknown|never|void)\b/g,
    (w) => u("hljs-type token class-name", w)
  )), c && (h = h.replace(
    /(=>|===|!==|==|!=|<=|>=|&&|\|\||\?\?)/g,
    (w) => u("hljs-operator token operator", w)
  )), g && (h = h.replace(/"([^"]+)"\s*(?=:)/g, (w, S) => `"${u("hljs-attr token property", S)}"`));
  let b = Ve(h);
  for (let w = p.length - 1; w >= 0; w--)
    b = b.replace(p[w].placeholder, p[w].html);
  return b;
}
function Hi() {
  const t = new nr.Renderer(), r = /* @__PURE__ */ new Map();
  return t.heading = function(n, i) {
    let o = 1, l = "";
    if (typeof n == "object" && n !== null && "tokens" in n) {
      const u = n;
      o = u.depth || 1, l = this.parser ? this.parser.parseInline(u.tokens) : u.text || "";
    } else
      l = String(n || ""), o = Number(i || 1);
    const s = l.replace(/<[^>]*>/g, "").trim(), g = At(s) || "section", c = r.get(g) || 0, p = c === 0 ? g : `${g}-${c}`;
    r.set(g, c + 1);
    const d = Ve(s);
    return `<h${o} id="${p}"><span>${l}</span><a href="#${p}" class="header-anchor" aria-label="Permalink to ${d}">#</a></h${o}>
`;
  }, t.code = function(n, i) {
    let o = "", l = "";
    if (typeof n == "object" && n !== null && "text" in n) {
      const p = n;
      o = p.text || "", l = (p.lang || "").trim().toLowerCase();
    } else
      o = String(n || ""), l = String(i || "").trim().toLowerCase();
    if (l === "mermaid" || o.startsWith("graph ") || o.startsWith("sequenceDiagram") || o.startsWith("flowchart ") || o.startsWith("classDiagram") || o.startsWith("stateDiagram") || o.startsWith("erDiagram") || o.startsWith("gantt") || o.startsWith("pie")) {
      const p = Ve(o);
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
            <pre class="mermaid" data-raw-source="${encodeURIComponent(o)}">${p}</pre>
          </div>
          <div class="mermaid-source-pane">
            <pre><code>${p}</code></pre>
          </div>
        </div>
      `;
    }
    const s = l.replace(/[^a-zA-Z0-9_-]/g, ""), g = s ? s.toUpperCase() : "CODE", c = An(o, s);
    return `
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-lang">${g}</span>
          <button type="button" class="code-copy-btn" aria-label="Copy code block">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy</span>
          </button>
        </div>
        <pre class="language-${s}"><code class="language-${s} hljs hljs-rendered">${c}</code></pre>
      </div>
    `;
  }, t.image = function(n, i, o) {
    let l = "", s = "", g = "";
    if (typeof n == "object" && n !== null && "href" in n) {
      const u = n;
      l = u.href || "", s = u.title || "", g = u.text || "";
    } else
      l = String(n || ""), s = String(i || ""), g = String(o || "");
    const c = ve(l), p = g ? ` alt="${Ve(g)}"` : "", d = s ? ` title="${Ve(s)}"` : "";
    return `
      <figure class="docs-image-figure">
        <img src="${Ve(c)}"${p}${d} class="docs-image" loading="lazy" />
        ${s ? `<figcaption class="docs-image-caption">${Ve(s)}</figcaption>` : ""}
      </figure>
    `;
  }, t.table = function(n, i) {
    if (typeof n == "object" && n !== null && "header" in n) {
      const s = n;
      let g = "";
      s.header.forEach((p) => {
        g += `<th>${this.parser ? this.parser.parseInline(p.tokens) : p.text}</th>`;
      });
      let c = "";
      return s.rows.forEach((p) => {
        c += "<tr>", p.forEach((d) => {
          c += `<td>${this.parser ? this.parser.parseInline(d.tokens) : d.text}</td>`;
        }), c += "</tr>";
      }), `
        <div class="table-responsive-wrapper">
          <table>
            <thead><tr>${g}</tr></thead>
            <tbody>${c}</tbody>
          </table>
        </div>
      `;
    }
    const o = String(n || ""), l = String(i || "");
    return `
      <div class="table-responsive-wrapper">
        <table>
          <thead>${o}</thead>
          <tbody>${l}</tbody>
        </table>
      </div>
    `;
  }, t.link = function(n, i, o) {
    let l = "", s = "", g = "";
    if (typeof n == "object" && n !== null && "href" in n) {
      const h = n;
      l = h.href || "", s = h.title || "", g = this.parser ? this.parser.parseInline(h.tokens) : h.text || "";
    } else
      l = String(n || ""), s = String(i || ""), g = String(o || "");
    if (!l) return g;
    if (l.startsWith("#"))
      return `<a href="${Ve(l)}" class="docs-internal-anchor">${g}</a>`;
    const c = ve(l, "#", !1), p = s ? ` title="${Ve(s)}"` : "", u = /^https?:\/\//i.test(c) ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${Ve(c)}"${u}${p}>${g}</a>`;
  }, t;
}
function ir(t) {
  if (!t || !t.trim()) return "";
  const r = Hi();
  let n = "";
  try {
    n = nr.parse(t, { renderer: r, gfm: !0 });
  } catch (o) {
    console.warn("Marked parsing error:", o), n = nr.parse(t);
  }
  const i = zi(n);
  return Mt(i);
}
let He = 1, wt = 0, kt = 0, Cr = !1, en = 0, tn = 0;
function Pi() {
  let t = document.getElementById("egMermaidGlobalModal");
  if (t) return t;
  t = document.createElement("div"), t.id = "egMermaidGlobalModal", t.className = "mermaid-modal-overlay", t.innerHTML = `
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
  `, document.body.appendChild(t);
  const r = t.querySelector("#egMermaidModalClose"), n = t.querySelector("#egMermaidCloseBtn2"), i = t.querySelector("#egMermaidZoomIn"), o = t.querySelector("#egMermaidZoomOut"), l = t.querySelector("#egMermaidZoomReset"), s = t.querySelector("#egMermaidModalBody"), g = () => {
    const p = t == null ? void 0 : t.querySelector("#egMermaidViewport"), d = t == null ? void 0 : t.querySelector("#egMermaidZoomBadge");
    p && (p.style.transform = `translate(${wt}px, ${kt}px) scale(${He})`), d && (d.textContent = `${Math.round(He * 100)}%`);
  }, c = () => {
    if (!t) return;
    t.classList.remove("open"), document.body.style.overflow = "";
    const p = t.querySelector("#egMermaidViewport");
    p && (p.innerHTML = "");
  };
  return r == null || r.addEventListener("click", c), n == null || n.addEventListener("click", c), t.addEventListener("click", (p) => {
    p.target === t && c();
  }), i == null || i.addEventListener("click", () => {
    He = Math.min(6, Number((He + 0.25).toFixed(2))), g();
  }), o == null || o.addEventListener("click", () => {
    He = Math.max(0.2, Number((He - 0.25).toFixed(2))), g();
  }), l == null || l.addEventListener("click", () => {
    He = 1, wt = 0, kt = 0, g();
  }), s && (s.addEventListener(
    "wheel",
    (p) => {
      const d = p;
      d.preventDefault();
      const u = d.deltaY < 0 ? 0.15 : -0.15;
      He = Math.max(0.15, Math.min(6, Number((He + u).toFixed(2)))), g();
    },
    { passive: !1 }
  ), s.addEventListener("mousedown", (p) => {
    const d = p;
    Cr = !0, en = d.clientX - wt, tn = d.clientY - kt;
  }), window.addEventListener("mouseup", () => {
    Cr = !1;
  }), s.addEventListener("mousemove", (p) => {
    if (!Cr) return;
    const d = p;
    d.preventDefault(), wt = d.clientX - en, kt = d.clientY - tn, g();
  })), document.addEventListener("keydown", (p) => {
    p.key === "Escape" && (t != null && t.classList.contains("open")) && c();
  }), t;
}
function Yt(t, r = "Architecture & Flow Diagram") {
  var w;
  const n = Pi(), i = n.querySelector("#egMermaidModalTitle"), o = n.querySelector("#egMermaidViewport"), l = n.querySelector("#egMermaidModalBody");
  if (!o || !t) return;
  const s = t.closest(".mermaid-wrapper");
  if (s) {
    const S = s.querySelector(".mermaid-container svg");
    S && (t = S);
  }
  i && (i.textContent = r), o.innerHTML = "";
  const g = t.cloneNode(!0);
  let c = 1e3, p = 600;
  const d = (w = g.viewBox) == null ? void 0 : w.baseVal;
  if (d && d.width > 0 && d.height > 0)
    c = d.width, p = d.height;
  else {
    const S = t.getBoundingClientRect();
    S.width > 0 && S.height > 0 && (c = S.width, p = S.height);
  }
  const u = t.getAttribute("viewBox");
  u ? g.setAttribute("viewBox", u) : g.setAttribute("viewBox", `0 0 ${c} ${p}`), g.setAttribute("width", `${c}`), g.setAttribute("height", `${p}`), g.style.width = `${c}px`, g.style.height = `${p}px`, g.style.minWidth = `${c}px`, g.style.maxWidth = "none", g.style.display = "block", n.classList.add("open"), document.body.style.overflow = "hidden", o.appendChild(g);
  const h = l ? l.getBoundingClientRect() : null, f = h && h.width > 0 ? h.width - 80 : 1100, m = h && h.height > 0 ? h.height - 80 : 700, y = f / c, v = m / p, b = Math.min(y, v, 1.2);
  He = Number(Math.max(0.3, b).toFixed(2)), wt = 0, kt = 0, o.style.transform = `translate(0px, 0px) scale(${He})`;
  const x = n.querySelector("#egMermaidZoomBadge");
  x && (x.textContent = `${Math.round(He * 100)}%`);
}
let Xt = null;
function Fi() {
  if (typeof document > "u") return {};
  if (Xt && document.body.contains(Xt))
    return Xt;
  const t = document.createElement("div");
  t.className = "mermaid-modal-overlay docs-image-modal-overlay", t.id = "egImageLightboxOverlay", t.setAttribute("role", "dialog"), t.setAttribute("aria-modal", "true"), t.setAttribute("aria-label", "Image Lightbox Preview"), t.innerHTML = `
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
  `, document.body.appendChild(t);
  const r = t.querySelector("#egImageModalClose"), n = () => {
    t.classList.remove("open"), document.body.style.overflow = "";
  };
  return r == null || r.addEventListener("click", n), t.addEventListener("click", (i) => {
    i.target === t && n();
  }), window.addEventListener("keydown", (i) => {
    i.key === "Escape" && t.classList.contains("open") && n();
  }), Xt = t, t;
}
function Oi(t, r) {
  if (typeof document > "u") return;
  const n = Fi(), i = n.querySelector("#egImageModalTitle"), o = n.querySelector("#egImageModalImg");
  i && (i.textContent = r || "Image Preview"), o && (o.src = t), n.classList.add("open"), document.body.style.overflow = "hidden";
}
function Vi(t) {
  if (t.dataset.dragEnabled) return;
  t.dataset.dragEnabled = "1";
  let r = !1, n = 0, i = 0;
  t.addEventListener("mousedown", (o) => {
    o.target.closest("button, a") || (r = !0, n = o.pageX - t.offsetLeft, i = t.scrollLeft);
  }), window.addEventListener("mouseup", () => {
    r = !1;
  }), t.addEventListener("mouseleave", () => {
    r = !1;
  }), t.addEventListener("mousemove", (o) => {
    if (!r) return;
    o.preventDefault();
    const s = (o.pageX - t.offsetLeft - n) * 1.5;
    t.scrollLeft = i - s;
  });
}
function In(t, r) {
  if (!t || typeof window > "u") return;
  t.querySelectorAll(".mermaid").length > 0 ? Ri().then((l) => {
    if (!l) return;
    const s = t.querySelectorAll(".mermaid");
    s.length !== 0 && (typeof l.run == "function" ? l.run({ nodes: s }).then(() => Zt(t, r)).catch(() => Zt(t, r)) : typeof l.init == "function" && (l.init(void 0, s), Zt(t, r)));
  }).catch((l) => {
    console.warn("Mermaid enhancement notice:", l);
  }) : t.querySelectorAll(".mermaid-wrapper").length > 0 && Zt(t, r), t.querySelectorAll(".code-copy-btn").forEach((l) => {
    l.dataset.bound || (l.dataset.bound = "1", l.addEventListener("click", async (s) => {
      var p;
      s.preventDefault();
      const g = (p = l.closest(".code-block-wrapper")) == null ? void 0 : p.querySelector("pre");
      if (!g) return;
      const c = g.innerText;
      try {
        await navigator.clipboard.writeText(c);
        const d = l.innerHTML;
        l.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Copied!</span>
        `, l.classList.add("copied"), setTimeout(() => {
          l.innerHTML = d, l.classList.remove("copied");
        }, 2e3);
      } catch (d) {
        console.warn("Clipboard write error:", d);
      }
    }));
  });
  const i = (l) => {
    if (l) {
      Cn(l);
      try {
        l.highlightAllUnder(t);
      } catch {
      }
    }
    t.querySelectorAll("pre code").forEach((s) => {
      if (s.closest(".mermaid-wrapper") || s.querySelector(".token, .hljs-keyword, .hljs-string, .hljs-tag")) return;
      const c = (s.className || "").match(/language-([a-zA-Z0-9_-]+)/), p = c ? c[1] : "", d = s.textContent || "";
      d && (s.innerHTML = An(d, p));
    });
  }, o = Ct();
  o ? i(o) : ji().then((l) => {
    i(l);
  }), t.querySelectorAll(".docs-image").forEach((l) => {
    l.dataset.lightboxBound || (l.dataset.lightboxBound = "1", l.style.cursor = "zoom-in", l.addEventListener("click", () => {
      Oi(l.src, l.alt || l.title || "Documentation Image Preview");
    }));
  });
}
function Zt(t, r) {
  t.dataset.mermaidDelegated || (t.dataset.mermaidDelegated = "1", t.addEventListener("click", (n) => {
    const i = n.target, o = i == null ? void 0 : i.closest(".mermaid-expand-btn");
    if (o) {
      n.preventDefault(), n.stopPropagation();
      const l = o.closest(".mermaid-wrapper"), s = l == null ? void 0 : l.querySelector(".mermaid-container svg");
      s && (r ? r(s, "Architecture & Flow Diagram") : Yt(s, "Architecture & Flow Diagram"));
    }
  }), t.addEventListener("dblclick", (n) => {
    const i = n.target, o = i == null ? void 0 : i.closest(".mermaid-container");
    if (o) {
      n.preventDefault();
      const l = o.querySelector("svg");
      l && (r ? r(l, "Architecture & Flow Diagram") : Yt(l, "Architecture & Flow Diagram"));
    }
  })), t.querySelectorAll(".mermaid-wrapper").forEach((n) => {
    var d;
    const i = n.querySelector(".mermaid-container");
    if (!i) return;
    const o = i.querySelector("svg");
    if (o) {
      const u = (d = o.viewBox) == null ? void 0 : d.baseVal;
      u && u.width > 600 && (o.style.minWidth = `${Math.max(u.width, 800)}px`);
    }
    Vi(i);
    const l = n.querySelector(".mermaid-expand-btn");
    l && !l.dataset.bound && (l.dataset.bound = "1", l.addEventListener("click", (u) => {
      u.preventDefault(), u.stopPropagation();
      const h = i.querySelector("svg");
      h && (r ? r(h, "Architecture & Flow Diagram") : Yt(h, "Architecture & Flow Diagram"));
    })), i.dataset.dblBound || (i.dataset.dblBound = "1", i.addEventListener("dblclick", () => {
      const u = i.querySelector("svg");
      u && (r ? r(u, "Architecture & Flow Diagram") : Yt(u, "Architecture & Flow Diagram"));
    }));
    const s = n.querySelector(".mermaid-source-btn"), g = n.querySelector(".mermaid-source-pane");
    s && g && !s.dataset.bound && (s.dataset.bound = "1", s.addEventListener("click", (u) => {
      u.preventDefault();
      const h = g.style.display !== "block";
      g.style.display = h ? "block" : "none", s.innerHTML = `<span>${h ? "Hide Source" : "View Source"}</span>`;
    }));
    const c = n.querySelector(".mermaid-copy-btn"), p = n.querySelector(".mermaid");
    c && p && !c.dataset.bound && (c.dataset.bound = "1", c.addEventListener("click", async (u) => {
      u.preventDefault();
      const h = p.dataset.rawSource ? decodeURIComponent(p.dataset.rawSource) : p.innerText;
      try {
        await navigator.clipboard.writeText(h), c.innerHTML = "<span>Copied!</span>", setTimeout(() => {
          c.innerHTML = "<span>Copy</span>";
        }, 2e3);
      } catch {
      }
    }));
  });
}
class Ui {
  constructor() {
    De(this, "products", null);
    De(this, "blogs", null);
    De(this, "news", null);
    De(this, "pages", null);
    De(this, "memoryTimestamps", {});
    De(this, "registeredPrefixes", /* @__PURE__ */ new Set([
      "cache_",
      "gh_version_",
      "analytics_",
      "eg_apps_cache_",
      "eg_website_content_",
      "eg_blogs_cache_",
      "eg_gh_releases_",
      "eg_gh_ratelimit_"
    ]));
    De(this, "registeredKeys", /* @__PURE__ */ new Set(["analytics_consent", "analytics_optout", "analytics_session"]));
    De(this, "CACHE_TTL_DEV", 6e4);
    // 60s
    De(this, "CACHE_TTL_PROD", 36e5);
    De(this, "KNOWN_APP_SLUGS", []);
    De(this, "KNOWN_BLOG_IDS", []);
  }
  // 1 hour
  /**
   * Registers a storage key prefix for local persistence and cache purging.
   * Consumers (e.g. eg1.in, mchess.eg1.in, av.eg1.in) register their own application prefixes.
   */
  registerStoragePrefix(r) {
    r && typeof r == "string" && this.registeredPrefixes.add(r);
  }
  /**
   * Registers a specific storage key for cache management and purging.
   */
  registerStorageKey(r) {
    r && typeof r == "string" && this.registeredKeys.add(r);
  }
  isDev() {
    if (typeof window > "u") return !1;
    const r = window.location.hostname;
    return r === "localhost" || r === "127.0.0.1" || window.location.protocol === "file:";
  }
  getTTL() {
    return this.isDev() ? this.CACHE_TTL_DEV : this.CACHE_TTL_PROD;
  }
  isMemoryFresh(r) {
    const n = this.memoryTimestamps[r];
    return typeof n == "number" && Date.now() - n < this.getTTL();
  }
  markMemoryFresh(r) {
    this.memoryTimestamps[r] = Date.now();
  }
  getPersistent(r) {
    if (typeof window > "u") return null;
    try {
      if (window.location.search.includes("nocache") || window.location.search.includes("refresh"))
        return null;
      const n = localStorage.getItem(r), i = localStorage.getItem(`${r}_time`);
      if (n && i && Date.now() - parseInt(i, 10) < this.getTTL())
        return JSON.parse(n);
    } catch (n) {
      console.warn(`[DataCache] Persistent cache read error for ${r}:`, n);
    }
    return null;
  }
  setPersistent(r, n) {
    if (!(typeof window > "u"))
      try {
        localStorage.setItem(r, JSON.stringify(n)), localStorage.setItem(`${r}_time`, Date.now().toString());
      } catch (i) {
        console.warn(`[DataCache] Persistent cache write error for ${r}:`, i);
      }
  }
  clearCache(r) {
    if (!(typeof window > "u") && (!r || r === "ALL")) {
      this.products = null, this.news = null, this.pages = null, this.blogs = null, this.memoryTimestamps = {};
      try {
        const n = Array.from(this.registeredPrefixes), i = this.registeredKeys;
        Object.keys(localStorage).filter(
          (l) => i.has(l) || n.some((s) => l.startsWith(s))
        ).forEach((l) => localStorage.removeItem(l));
      } catch (n) {
        console.warn("[DataCache] Error clearing localStorage:", n);
      }
    }
  }
  /**
   * Fetches website content JSON (news, page intros, copy)
   */
  async getWebsiteContent(r = "data/website_content.json") {
    const n = `eg_website_content_v2_${encodeURIComponent(r)}`, i = this.getPersistent(n);
    if (i) return i;
    try {
      const o = await fetch(r);
      if (!o.ok) throw new Error(`HTTP error ${o.status}`);
      const l = await o.json();
      return this.setPersistent(n, l), l;
    } catch (o) {
      return console.warn("[DataCache] Failed to fetch website_content.json:", o), null;
    }
  }
  /**
   * Fetches news items
   */
  async getNews(r = "data/website_content.json") {
    if (this.news && this.news.length > 0 && this.isMemoryFresh("news")) return this.news;
    const n = await this.getWebsiteContent(r);
    return n && Array.isArray(n.news) ? (this.news = n.news, this.markMemoryFresh("news"), this.news) : [];
  }
  /**
   * Fetches static page content snippet by key (e.g., 'about', 'contact', 'apps')
   */
  async getPageContent(r, n = "data/website_content.json") {
    const i = await this.getWebsiteContent(n);
    if (!i) return null;
    const o = i.pages || i;
    return o && o[r] ? o[r] : i[r] ? i[r] : null;
  }
  /**
   * Registers application slugs for Markdown fallback ingestion.
   */
  registerAppSlugs(r) {
    this.KNOWN_APP_SLUGS = Array.from(/* @__PURE__ */ new Set([...this.KNOWN_APP_SLUGS, ...r]));
  }
  /**
   * Helper to parse YAML frontmatter and Markdown body of an application file.
   */
  parseAppMarkdown(r, n) {
    if (!r || !/^---\s*[\r\n]+[\s\S]*?[\r\n]+---/.test(r)) return null;
    const { meta: i, body: o } = Lr(r), l = o.trim(), s = (l || "").replace(/\.\.\/\.\.\/assets\//g, "/assets/").replace(/\.\/assets\//g, "/assets/");
    let g = "";
    try {
      g = ir(s);
    } catch {
      g = ir(s.replace(/\n\n+/g, `

`));
    }
    const c = i.name || i.product_name || i.title || n || "Unknown App", p = i.slug || n || c.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-"), d = i.id || p;
    let u = "1.0.0";
    return i.version && typeof i.version == "object" ? u = i.version["version-string"] || i.version.versionString || i.version.version || "1.0.0" : typeof i.version == "string" && (u = i.version), {
      id: d,
      title: c,
      name: c,
      slug: p,
      category: i.category || i.categories || "General",
      categories: i.categories || i.category || "General",
      product_type: i.product_type || "Desktop App",
      version: u,
      rawVersion: i.version,
      active: i.active !== void 0 ? i.active : "1",
      icon: typeof i.icon == "string" && i.icon.trim() || typeof i.imageUrl == "string" && i.imageUrl.trim() || "",
      imageUrl: typeof i.imageUrl == "string" && i.imageUrl.trim() || typeof i.icon == "string" && i.icon.trim() || "",
      short_description: i.short_description || i.description || "",
      description: i.description || i.short_description || "",
      full_description: g || i.description || i.short_description || "",
      markdownBody: l,
      webapp_link: i.webapp_link || "",
      attach_upload_file_1: i.attach_upload_file_1 || "",
      button1: i.button1 || (i.product_type === "WebApp" && i.webapp_link ? { LAUNCH: i.webapp_link, sameTab: "false" } : { "VIEW DETAILS": `apps?title=${p}`, sameTab: "true" }),
      button2: i.button2 || (i.attach_upload_file_1 ? { DOWNLOAD: i.attach_upload_file_1, sameTab: "true" } : void 0),
      createdAt: i.createdAt || "",
      updatedAt: i.updatedAt || ""
    };
  }
  getRequestedAppSlug() {
    if (typeof window > "u" || !window.location || !window.location.search) return null;
    try {
      const r = new URLSearchParams(window.location.search), n = r.get("title") || r.get("id");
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
  async getProducts(r = "data/apps.json") {
    const n = typeof r == "string" ? { productsUrl: r } : r, i = n.productsUrl || "data/apps.json", o = n.mdDir ? n.mdDir.endsWith("/") ? n.mdDir : `${n.mdDir}/` : "data/apps/", l = n.filterActive !== !1;
    if (this.products && this.products.length > 0 && this.isMemoryFresh("products"))
      return l ? this.products.filter((d) => d.active === "1" || d.active === 1 || d.active === !0 || d.active === void 0) : this.products;
    const s = (n.slugs && n.slugs.length > 0 ? n.slugs : this.KNOWN_APP_SLUGS).slice(), g = this.getRequestedAppSlug();
    g && !s.includes(g) && s.unshift(g);
    const c = n.mdDir ? `eg_apps_cache_v6_md_${encodeURIComponent(o)}_${s.join("_")}` : `eg_apps_cache_v6_${encodeURIComponent(i)}`, p = this.getPersistent(c);
    if (p && Array.isArray(p) && p.length > 0)
      return this.products = p, this.markMemoryFresh("products"), l ? p.filter((d) => d.active === "1" || d.active === 1 || d.active === !0 || d.active === void 0) : p;
    try {
      const d = o.startsWith("/") || o.startsWith("http") ? o : `/${o}`, u = o.replace(/^\/+/, ""), h = s.map(async (y) => {
        try {
          const v = y.trim(), b = Array.from(
            /* @__PURE__ */ new Set([
              `${d}${v.toLowerCase()}.md`,
              `${d}${v}.md`,
              `${u}${v.toLowerCase()}.md`,
              `${u}${v}.md`
            ])
          );
          let x = null;
          for (const w of b)
            try {
              const S = await fetch(w);
              if (S.ok) {
                x = await S.text();
                break;
              }
            } catch {
            }
          return x ? this.parseAppMarkdown(x, v) : null;
        } catch {
          return null;
        }
      }), m = (await Promise.all(h)).filter((y) => y !== null);
      if (m.length > 0)
        return m.sort((y, v) => {
          const b = new Date(y.createdAt || y.updatedAt || 0).getTime(), x = new Date(v.createdAt || v.updatedAt || 0).getTime();
          return !isNaN(b) && !isNaN(x) && b !== x ? x - b : String(v.id || "").localeCompare(String(y.id || ""));
        }), this.products = m, this.markMemoryFresh("products"), this.setPersistent(c, m), l ? m.filter((y) => y.active === "1" || y.active === 1 || y.active === !0 || y.active === void 0) : m;
    } catch (d) {
      console.warn("[DataCache] Failed loading markdown apps:", d);
    }
    try {
      const d = await fetch(i);
      if (!d.ok) throw new Error(`HTTP error ${d.status}`);
      const u = await d.json();
      return u.sort((h, f) => {
        const m = new Date(h.createdAt || h.updatedAt || 0).getTime(), y = new Date(f.createdAt || f.updatedAt || 0).getTime();
        return !isNaN(m) && !isNaN(y) && m !== y ? y - m : String(f.id || "").localeCompare(String(h.id || ""));
      }), this.products = u, this.markMemoryFresh("products"), this.setPersistent(c, u), l ? u.filter((h) => h.active === "1" || h.active === 1 || h.active === !0 || h.active === void 0) : u;
    } catch (d) {
      return console.warn("[DataCache] Failed to fetch apps.json fallback:", d), [];
    }
  }
  /**
   * Extracts 'owner/repo' from GitHub URLs
   */
  extractGithubRepo(r) {
    if (!r || typeof r != "string") return null;
    const n = r.match(/github\.com\/([^/]+)\/([^/\s#?]+)/i);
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
  findGithubRepoInProduct(r) {
    if (!r) return null;
    const n = [], i = (o) => {
      o && (typeof o == "string" ? n.push(o) : typeof o == "object" && Object.values(o).forEach((l) => {
        typeof l == "string" && n.push(l);
      }));
    };
    i(r.button1), i(r.button2), typeof r.webapp_link == "string" && n.push(r.webapp_link);
    for (const o of n) {
      const l = this.extractGithubRepo(o);
      if (l) return l;
    }
    return null;
  }
  /**
   * Fetches latest release or tag version from GitHub with local caching
   */
  async getGithubVersion(r) {
    var o;
    if (!r || typeof window > "u" || !/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(r)) return null;
    const n = `gh_version_${r.replace(/[^a-zA-Z0-9_]/g, "_")}`, i = this.getPersistent(n);
    if (i) return i;
    try {
      const l = await fetch(`https://api.github.com/repos/${r}/releases/latest`, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (l.ok) {
        const g = await l.json();
        let c = g.tag_name || g.name;
        if (c)
          return c = c.trim().replace(/^v/i, ""), this.setPersistent(n, c), c;
      }
      const s = await fetch(`https://api.github.com/repos/${r}/tags?per_page=1`, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (s.ok) {
        const g = await s.json();
        if (Array.isArray(g) && g.length > 0 && ((o = g[0]) != null && o.name)) {
          const c = g[0].name.trim().replace(/^v/i, "");
          return this.setPersistent(n, c), c;
        }
      }
    } catch (l) {
      console.warn(`[DataCache] Could not fetch GitHub version for ${r}:`, l);
    }
    return null;
  }
  /**
   * Synchronizes version numbers from GitHub in background and updates elements
   */
  async syncGithubVersions(r, n) {
    if (!(!Array.isArray(r) || r.length === 0))
      for (const i of r) {
        const o = this.findGithubRepoInProduct(i);
        o && this.getGithubVersion(o).then((l) => {
          l && (i.version = l, n && n(i.id, l));
        });
      }
  }
  /**
   * Resolves display version string for a product
   */
  resolveProductVersion(r) {
    if (!r) return "1.0.0";
    const n = r.rawVersion || r.version;
    if (n && typeof n == "object") {
      const o = n["fetch-github"] === !0 || String(n["fetch-github"]).toLowerCase() === "true" || n.fetchGithub === !0 || String(n.fetchGithub).toLowerCase() === "true", l = n["version-string"] || n.versionString || n.version || "1.0.0";
      if (o) {
        const s = this.findGithubRepoInProduct(r);
        if (s && typeof window < "u") {
          const g = `gh_version_${s.replace(/[^a-zA-Z0-9_]/g, "_")}`, c = this.getPersistent(g);
          if (c) return c.trim();
        }
      }
      return String(l).trim();
    }
    if (r.version && typeof r.version == "string" && r.version.trim())
      return r.version.trim().replace(/^v/i, "");
    const i = this.findGithubRepoInProduct(r);
    if (i && typeof window < "u") {
      const o = `gh_version_${i.replace(/[^a-zA-Z0-9_]/g, "_")}`, l = this.getPersistent(o);
      if (l) return l;
    }
    return "1.0.0";
  }
  /**
   * Registers blog article IDs for Markdown fallback ingestion.
   */
  registerBlogIds(r) {
    this.KNOWN_BLOG_IDS = Array.from(/* @__PURE__ */ new Set([...this.KNOWN_BLOG_IDS, ...r]));
  }
  /**
   * Helper to parse YAML frontmatter and Markdown body of a blog post file.
   */
  parseBlogMarkdown(r, n) {
    if (!r || !/^---\s*[\r\n]+[\s\S]*?[\r\n]+---/.test(r)) return null;
    const { meta: i, body: o } = Lr(r), l = o.trim(), s = String(i.id || n || "").trim().replace(/^id/i, ""), g = i.title || i.heading || `Blog ${s}`, c = Array.isArray(i.tags) ? i.tags : i.category ? [i.category] : ["General"], p = (i.short_description || i.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(), d = p.length > 140 ? p.slice(0, 140) + "..." : p, u = (l || "").split(/\s+/).length, f = `${Math.max(1, Math.round(u / 200))} min read`;
    return {
      id: s,
      slug: i.slug || `post-${s}`,
      title: g,
      heading: i.heading || g,
      description: d,
      short_description: d,
      content: l,
      date: i.createdAt || i.release_date || i.date || "2026",
      author: i.author || "Author",
      tags: c,
      category: i.category || (c.length > 0 ? c[0] : "General"),
      readingTime: i.readingTime || f,
      output_image: i.output_image || i.imageUrl || `assets/img/blog/id${s}.webp`
    };
  }
  /**
   * Fetches blog articles dataset from blog-index.json or individual Markdown files.
   */
  async getBlogs(r = "data/blog-index.json", n = "data/blog/", i) {
    if (this.blogs && this.blogs.length > 0 && this.isMemoryFresh("blogs")) return this.blogs;
    const o = `eg_blogs_cache_v3_${encodeURIComponent(r)}`, l = this.getPersistent(o);
    if (l && Array.isArray(l) && l.length > 0)
      return this.blogs = l, l;
    try {
      const g = await fetch(r);
      if (g.ok) {
        const c = await g.json();
        if (Array.isArray(c) && c.length > 0) {
          const p = c.map((d) => {
            const u = String(d.id).trim().replace(/^id/i, ""), h = Array.isArray(d.tags) ? d.tags.flatMap((f) => f.split(",").map((m) => m.trim())).filter(Boolean) : [d.category || "General"];
            return {
              ...d,
              id: u,
              slug: d.slug || `post-${u}`,
              tags: h,
              category: d.category || (h.length > 0 ? h[0] : "General"),
              short_description: d.short_description || d.description || "",
              description: d.description || d.short_description || "",
              output_image: d.output_image || d.imageUrl || `assets/img/blog/id${u}.webp`
            };
          });
          return p.sort((d, u) => {
            const h = Number(d.id), f = Number(u.id);
            return !isNaN(h) && !isNaN(f) ? f - h : String(u.date || "").localeCompare(String(d.date || ""));
          }), this.blogs = p, this.markMemoryFresh("blogs"), this.setPersistent(o, p), p;
        }
      }
    } catch {
    }
    const s = i && i.length > 0 ? i : this.KNOWN_BLOG_IDS;
    if (s.length === 0)
      return [];
    try {
      const g = s.map(async (d) => {
        try {
          const u = await fetch(`${n}id${d}.md`);
          if (u.ok) {
            const h = await u.text();
            return this.parseBlogMarkdown(h, d);
          }
        } catch {
        }
        return null;
      }), p = (await Promise.all(g)).filter((d) => d !== null);
      if (p.sort((d, u) => {
        const h = Number(d.id), f = Number(u.id);
        return !isNaN(h) && !isNaN(f) ? f - h : String(u.date || "").localeCompare(String(d.date || ""));
      }), p.length > 0)
        return this.blogs = p, this.markMemoryFresh("blogs"), this.setPersistent(o, p), p;
    } catch (g) {
      console.warn("[DataCache] Failed to load blog markdown files:", g);
    }
    return [];
  }
}
const Je = new Ui(), ql = (t) => t.slug ? t.slug : (t.title || t.name || `app-${t.id}`).trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-"), Gi = (t) => t.slug && !/^post-\d+$/i.test(t.slug) && !/^article-\d+$/i.test(t.slug) && !/^\d+$/.test(t.slug) ? t.slug : String(t.heading || t.title || `article-${t.id}`).trim().replace(/c\+\+/gi, "cpp").replace(/c#/gi, "csharp").replace(/f#/gi, "fsharp").replace(/\.net\b/gi, "dotnet").replace(/&/g, " and ").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-") || `article-${t.id}`, rn = ({
  className: t = "",
  size: r = "md",
  showLabel: n = !1,
  customKeys: i,
  resetConsent: o = !1,
  onRefreshComplete: l
}) => {
  const [s, g] = $(!1), c = async () => {
    if (!(s || typeof window > "u")) {
      g(!0);
      try {
        Je.clearCache("ALL");
        try {
          const d = o ? null : localStorage.getItem("analytics_consent"), u = o ? null : localStorage.getItem("analytics_optout");
          localStorage.removeItem("analytics_session"), o ? (localStorage.removeItem("analytics_consent"), localStorage.removeItem("analytics_optout")) : (d !== null && localStorage.setItem("analytics_consent", d), u !== null && localStorage.setItem("analytics_optout", u)), i && Array.isArray(i) && i.forEach((h) => localStorage.removeItem(h)), sessionStorage.clear();
        } catch (d) {
          console.warn("[CacheBuster] Storage reset error:", d);
        }
        if ("caches" in window) {
          const d = await window.caches.keys();
          await Promise.all(d.map((u) => window.caches.delete(u)));
        }
        if ("serviceWorker" in navigator) {
          const d = await navigator.serviceWorker.getRegistrations();
          await Promise.all(d.map((u) => u.unregister()));
        }
      } catch (d) {
        console.warn("[CacheBuster] Cache clearance error:", d);
      }
      if (l)
        l();
      else {
        const d = new URL(window.location.href);
        d.searchParams.set("reload", Date.now().toString()), window.location.href = d.toString();
      }
    }
  }, p = r === "sm" ? 16 : r === "lg" ? 22 : 18;
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      id: "headerCacheRefreshBtn",
      onClick: c,
      disabled: s,
      title: "Clear cache and reload latest version",
      "aria-label": "Clear cache and reload latest version",
      className: `eg-cache-buster ${t}`,
      style: {
        padding: r === "sm" ? "6px" : "8px"
      },
      children: [
        /* @__PURE__ */ e(
          "svg",
          {
            width: p,
            height: p,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            className: s ? "eg-cache-buster__icon--spinning" : void 0,
            children: /* @__PURE__ */ e("path", { d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" })
          }
        ),
        n && /* @__PURE__ */ e("span", { style: { fontSize: "13px", fontWeight: 500 }, children: s ? "Refreshing..." : "Clear Cache" })
      ]
    }
  );
}, Kl = ({
  items: t,
  intervalMs: r = 4500,
  label: n = "News",
  theme: i = "auto",
  className: o = "",
  style: l = {}
}) => {
  const [s, g] = $(0), [c, p] = $(!1), { isDark: d } = fr();
  if (ce(() => {
    if (!t || t.length <= 1 || c) return;
    const x = setInterval(() => {
      g((w) => (w + 1) % t.length);
    }, r);
    return () => clearInterval(x);
  }, [t, r, c]), !t || t.length === 0) return null;
  const u = t[s], h = i === "dark" ? !0 : i === "light" ? !1 : d, f = h ? "rgba(255, 255, 255, 0.08)" : "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))", m = h ? "1px solid rgba(255, 255, 255, 0.15)" : "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))", y = h ? "#ffffff" : "var(--eg-text-primary, #0f172a)", v = h ? "#cbd5e1" : "var(--eg-text-secondary, #475569)", b = h ? "#94a3b8" : "var(--eg-text-muted, #94a3b8)";
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-totem-ticker ${o}`,
      onMouseEnter: () => p(!0),
      onMouseLeave: () => p(!1),
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "8px 16px",
        background: f,
        border: m,
        borderRadius: "var(--eg-radius-md, 8px)",
        fontSize: "13.5px",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        overflow: "hidden",
        backdropFilter: h ? "blur(8px)" : void 0,
        WebkitBackdropFilter: h ? "blur(8px)" : void 0,
        ...l
      },
      children: [
        n && /* @__PURE__ */ e(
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
        /* @__PURE__ */ e("div", { style: { flex: 1, minWidth: 0, overflow: "hidden" }, children: /* @__PURE__ */ a(
          "a",
          {
            href: ve(u.link),
            style: {
              color: y,
              textDecoration: "none",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              overflow: "hidden",
              display: "block",
              transition: "color 0.15s ease"
            },
            onMouseEnter: (x) => {
              x.currentTarget.style.color = "var(--eg-color-primary, #10b981)";
            },
            onMouseLeave: (x) => {
              x.currentTarget.style.color = y;
            },
            children: [
              /* @__PURE__ */ e("strong", { children: u.title }),
              u.description && /* @__PURE__ */ a("span", { style: { color: v, marginLeft: "8px" }, children: [
                "— ",
                u.description
              ] })
            ]
          }
        ) }),
        t.length > 1 && /* @__PURE__ */ a("div", { style: { display: "flex", gap: "4px", flexShrink: 0 }, children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => g((x) => (x - 1 + t.length) % t.length),
              "aria-label": "Previous headline",
              style: {
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: b,
                padding: "2px 4px",
                fontSize: "16px"
              },
              children: "‹"
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => g((x) => (x + 1) % t.length),
              "aria-label": "Next headline",
              style: {
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: b,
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
}, Br = ({
  isOpen: t,
  onClose: r,
  title: n,
  url: i,
  description: o = "",
  imageUrl: l
}) => {
  const [s, g] = $(!1), c = i || (typeof window < "u" ? window.location.href : ""), p = async () => {
    try {
      await navigator.clipboard.writeText(c), g(!0), setTimeout(() => g(!1), 2500);
    } catch {
    }
  }, d = encodeURIComponent(c), u = o && o.trim() && o.trim() !== n.trim() ? `${n} - ${o.trim()}` : n, h = encodeURIComponent(u), f = [
    {
      name: "WhatsApp",
      url: `https://api.whatsapp.com/send?text=${h}%20${d}`,
      color: "#25D366"
    },
    {
      name: "X (Twitter)",
      url: `https://twitter.com/intent/tweet?text=${h}&url=${d}`,
      color: "#1DA1F2"
    },
    {
      name: "LinkedIn",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${d}`,
      color: "#0A66C2"
    },
    {
      name: "Facebook",
      url: `https://www.facebook.com/sharer/sharer.php?u=${d}`,
      color: "#1877F2"
    },
    {
      name: "Telegram",
      url: `https://t.me/share/url?url=${d}&text=${h}`,
      color: "#229ED9"
    },
    {
      name: "Reddit",
      url: `https://reddit.com/submit?url=${d}&title=${h}`,
      color: "#FF4500"
    }
  ];
  return /* @__PURE__ */ e(Nt, { isOpen: t, onClose: r, title: `Share "${n}"`, maxWidth: "480px", children: /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: [
    (l || o) && /* @__PURE__ */ a(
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
          l && /* @__PURE__ */ e(
            "img",
            {
              src: l,
              alt: n,
              style: {
                width: "58px",
                height: "58px",
                objectFit: "cover",
                borderRadius: "6px",
                flexShrink: 0,
                backgroundColor: "rgba(0, 0, 0, 0.1)"
              },
              onError: (m) => {
                m.currentTarget.style.display = "none";
              }
            }
          ),
          /* @__PURE__ */ a("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e(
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
            o && o.trim() !== n.trim() && /* @__PURE__ */ e(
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
    /* @__PURE__ */ e("p", { style: { margin: 0, fontSize: "13px", color: "var(--eg-text-secondary, #cbd5e1)" }, children: "Share this link with friends, developers, or colleagues:" }),
    /* @__PURE__ */ e("div", { style: { display: "flex", flexWrap: "wrap", gap: "10px" }, children: f.map((m) => /* @__PURE__ */ e(
      "a",
      {
        href: ve(m.url),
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
        onMouseEnter: (y) => {
          y.currentTarget.style.borderColor = m.color, y.currentTarget.style.color = m.color;
        },
        onMouseLeave: (y) => {
          y.currentTarget.style.borderColor = "var(--eg-border-subtle, rgba(255, 255, 255, 0.12))", y.currentTarget.style.color = "var(--eg-text-primary, #f8fafc)";
        },
        children: m.name
      },
      m.name
    )) }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e(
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
      /* @__PURE__ */ a("div", { style: { display: "flex", gap: "8px" }, children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            readOnly: !0,
            value: c,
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
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: p,
            style: {
              padding: "8px 16px",
              background: s ? "#10b981" : "var(--eg-color-primary, #2563eb)",
              color: "#ffffff",
              border: "none",
              borderRadius: "var(--eg-radius-md, 8px)",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s ease",
              flexShrink: 0
            },
            children: s ? "Copied!" : "Copy"
          }
        )
      ] })
    ] })
  ] }) });
}, ot = "analytics_consent", Rt = "analytics_session", qi = 50, nn = 3500, or = () => {
  const t = /* @__PURE__ */ new Date(), r = t.getFullYear(), n = String(t.getMonth() + 1).padStart(2, "0"), i = String(t.getDate()).padStart(2, "0");
  return `${r}-${n}-${i}`;
}, Ki = (t) => /windows/i.test(t) ? "Windows" : /macintosh|mac os x/i.test(t) ? "macOS" : /linux/i.test(t) ? "Linux" : /android/i.test(t) ? "Android" : /iphone|ipad|ipod/i.test(t) ? "iOS" : "Unknown OS", Yi = (t) => /edg\//i.test(t) ? "Edge" : /opr\/|opera/i.test(t) ? "Opera" : /chrome|crios/i.test(t) ? "Chrome" : /firefox|fxios/i.test(t) ? "Firefox" : /safari/i.test(t) && !/chrome|crios/i.test(t) ? "Safari" : "Unknown Browser", Xi = async () => {
  const t = {
    ip: "Unknown",
    city: "Unknown",
    region: "Unknown",
    country: "Unknown",
    org: "Unknown",
    postal: "Unknown"
  };
  if (typeof window > "u") return t;
  try {
    const r = new AbortController(), n = setTimeout(() => r.abort(), nn);
    try {
      const l = await fetch("https://ipapi.co/json/", { signal: r.signal });
      if (l.ok) {
        const s = await l.json();
        return {
          ip: s.ip || "Unknown",
          city: s.city || "Unknown",
          region: s.region || "Unknown",
          country: s.country_name || s.country || "Unknown",
          org: s.org || "Unknown",
          postal: s.postal || "Unknown"
        };
      }
    } catch {
    } finally {
      clearTimeout(n);
    }
    const i = new AbortController(), o = setTimeout(() => i.abort(), nn);
    try {
      const l = await fetch("https://ipwho.is/", { signal: i.signal });
      if (l.ok) {
        const s = await l.json();
        return {
          ip: s.ip || "Unknown",
          city: s.city || "Unknown",
          region: s.region || "Unknown",
          country: s.country || "Unknown",
          org: s.connection && s.connection.isp || "Unknown",
          postal: s.postal || "Unknown"
        };
      }
    } finally {
      clearTimeout(o);
    }
  } catch {
  }
  return t;
}, Dr = (t) => {
  if (typeof window > "u") return !1;
  try {
    const r = t || ot;
    return localStorage.getItem(r) === "denied" ? !0 : localStorage.getItem("analytics_optout") === "true";
  } catch {
    return !1;
  }
}, Zi = (t) => {
  if (typeof window > "u") return !1;
  try {
    if (Dr(t)) return !1;
    const r = t || ot;
    return localStorage.getItem(r) === "granted";
  } catch {
    return !1;
  }
}, Ln = (t) => {
  if (typeof window > "u") return !1;
  try {
    const r = t || Rt;
    return !!sessionStorage.getItem(r);
  } catch {
    return !1;
  }
}, Ji = (t) => {
  if (!(typeof window > "u"))
    try {
      const r = t || Rt;
      sessionStorage.setItem(r, "1");
    } catch {
    }
}, Qi = async (t, r = {}) => {
  if (typeof window > "u" || Dr(r.consentStorageKey) || Ln(r.sessionStorageKey)) return null;
  const n = t || (typeof window < "u" && window.location.hostname ? window.location.hostname : "web-app"), i = navigator.userAgent || "", o = Ki(i), l = Yi(i), s = window.location.pathname + (window.location.search || "");
  let g = "Direct";
  if (document.referrer)
    try {
      g = new URL(document.referrer, window.location.href).hostname || "Direct";
    } catch {
      g = "Unknown";
    }
  const c = window.screen ? `${window.screen.width}x${window.screen.height}` : "Unknown", p = typeof Intl < "u" && Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown", d = navigator.language || "en", u = await Xi();
  return {
    id: typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    appName: n,
    pageVisited: s || "/",
    referrer: g,
    ip: u.ip,
    city: u.city,
    region: u.region,
    country: u.country,
    org: u.org,
    postal: u.postal,
    timezone: p,
    os: o,
    browser: l,
    screen: c,
    language: d
  };
}, eo = async (t, r, n = {}) => {
  var d, u, h, f, m, y, v;
  if (!t || !r) return !1;
  const i = n.collectionName || "visitor_analytics", o = n.pageSize || qi, l = or(), s = {};
  for (const [b, x] of Object.entries(r))
    s[b] = x == null ? "" : String(x);
  const g = typeof window < "u" && ((u = (d = window.firebase) == null ? void 0 : d.firestore) == null ? void 0 : u.FieldValue) || ((h = t == null ? void 0 : t.constructor) == null ? void 0 : h.FieldValue) || ((y = (m = (f = t == null ? void 0 : t.app) == null ? void 0 : f.firebase) == null ? void 0 : m.firestore) == null ? void 0 : y.FieldValue) || ((v = t == null ? void 0 : t.firestore) == null ? void 0 : v.FieldValue), c = g && typeof g.serverTimestamp == "function" ? g.serverTimestamp() : (/* @__PURE__ */ new Date()).toISOString(), p = t.collection(i).doc("meta");
  try {
    return await t.runTransaction(async (b) => {
      const x = await b.get(p);
      let w = 1, S = 0, L = 0, T = l, C = 0;
      if (x && (typeof x.exists == "function" ? x.exists() : x.exists)) {
        const H = x.data() || {};
        w = H.currentPage || 1, S = H.currentCount || 0, L = H.totalVisitors || 0, H.todayDate === l ? C = H.todayCount || 0 : (T = l, C = 0);
      }
      S >= o && (w++, S = 0);
      const R = t.collection(i).doc(`page_${w}`);
      let _;
      if (g && typeof g.arrayUnion == "function")
        _ = g.arrayUnion(s);
      else {
        const H = await b.get(R), E = H && (typeof H.exists == "function" ? H.exists() : H.exists) ? H.data() || {} : {};
        _ = [...Array.isArray(E.logs) ? E.logs : [], s];
      }
      b.set(
        R,
        {
          pageNum: w,
          lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
          logs: _
        },
        { merge: !0 }
      ), b.set(
        p,
        {
          currentPage: w,
          currentCount: S + 1,
          totalVisitors: L + 1,
          todayDate: T,
          todayCount: C + 1,
          lastUpdated: c
        },
        { merge: !0 }
      );
    }), !0;
  } catch (b) {
    const x = (b == null ? void 0 : b.message) || String(b);
    if ((b == null ? void 0 : b.code) === "permission-denied" || x.toLowerCase().includes("permission"))
      console.error(
        `[writeVisitorLogToFirestore] Firestore permission denied for collection "${i}". Security rules must allow create/update on page documents and read/write on meta document. Please check firestore.rules in Firebase Console. Details: ${x}`
      );
    else {
      console.warn("[writeVisitorLogToFirestore] Transaction failed, attempting direct batch fallback:", b);
      try {
        const w = await p.get();
        let S = 1, L = 0, T = 0, C = 0, R = l;
        if (w && (typeof w.exists == "function" ? w.exists() : w.exists)) {
          const E = w.data() || {};
          S = E.currentPage || 1, L = E.currentCount || 0, T = E.totalVisitors || 0, E.todayDate === l && (C = E.todayCount || 0);
        }
        L >= o && (S++, L = 0);
        const _ = t.collection(i).doc(`page_${S}`);
        let H;
        if (g && typeof g.arrayUnion == "function")
          H = g.arrayUnion(s);
        else {
          const E = await _.get(), F = E && (typeof E.exists == "function" ? E.exists() : E.exists) ? E.data() || {} : {};
          H = [...Array.isArray(F.logs) ? F.logs : [], s];
        }
        return await _.set(
          {
            pageNum: S,
            lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
            logs: H
          },
          { merge: !0 }
        ), await p.set(
          {
            currentPage: S,
            currentCount: L + 1,
            totalVisitors: T + 1,
            todayDate: R,
            todayCount: C + 1,
            lastUpdated: c
          },
          { merge: !0 }
        ), !0;
      } catch (w) {
        console.warn("[writeVisitorLogToFirestore] Direct fallback also failed:", w);
      }
    }
    return !1;
  }
}, Yl = ({
  privacyPolicyUrl: t = "privacypolicy",
  storageKey: r,
  message: n = "We collect anonymous telemetry to optimize tools & apps performance.",
  privacyPolicyLabel: i = "Privacy Policy",
  acceptLabel: o = "OK",
  declineLabel: l = "Decline",
  onConsentChange: s
}) => {
  const [g, c] = $(!1), p = r || ot, d = Lt.useCallback((h) => {
    try {
      localStorage.setItem(p, h), p !== ot && localStorage.setItem(ot, h), localStorage.setItem("analytics_consent", h), h === "denied" ? (localStorage.setItem("analytics_optout", "true"), sessionStorage.removeItem(Rt)) : localStorage.removeItem("analytics_optout");
    } catch {
    }
    c(!1), window.dispatchEvent(new CustomEvent("analytics_consent_changed", { detail: h })), window.dispatchEvent(new CustomEvent("eg_consent_changed", { detail: h })), s && s(h);
  }, [p, s]), u = Lt.useRef(d);
  return u.current = d, ce(() => {
    try {
      localStorage.getItem(p) || localStorage.getItem(ot) || localStorage.getItem("analytics_consent") || c(!0);
    } catch {
    }
    const h = () => {
      c(!0);
    }, f = (y) => {
      const v = y;
      (v.detail === "granted" || v.detail === "denied") && c(!1);
    };
    window.addEventListener("show_consent_banner", h), window.addEventListener("analytics_consent_changed", f);
    let m;
    return typeof window < "u" && (m = {
      showConsentBanner: () => {
        window.dispatchEvent(new CustomEvent("show_consent_banner"));
      },
      grantConsent: () => u.current("granted"),
      denyConsent: () => u.current("denied")
    }, window.AnalyticsTracker = m), () => {
      window.removeEventListener("show_consent_banner", h), window.removeEventListener("analytics_consent_changed", f), typeof window < "u" && window.AnalyticsTracker === m && delete window.AnalyticsTracker;
    };
  }, [p]), g ? /* @__PURE__ */ a(
    "aside",
    {
      id: "analytics-consent-banner",
      "aria-label": "Privacy and Cookie Consent",
      className: "eg-consent-banner",
      children: [
        /* @__PURE__ */ a("div", { className: "eg-consent-banner__content", children: [
          /* @__PURE__ */ e("span", { children: n }),
          " ",
          t && /* @__PURE__ */ e(
            "a",
            {
              href: ve(t),
              className: "eg-consent-banner__link",
              children: i
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { className: "eg-consent-banner__actions", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => d("denied"),
              className: "eg-consent-banner__btn-decline",
              children: l
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => d("granted"),
              className: "eg-consent-banner__btn-accept",
              children: o
            }
          )
        ] })
      ]
    }
  ) : null;
}, Xl = ({
  storageKey: t = ot,
  legacyKeys: r = [],
  sessionStorageKey: n = Rt,
  title: i = "Analytics & Telemetry Preferences",
  description: o,
  showToggle: l = !0,
  showReopenBannerBtn: s = !0,
  showResetBtn: g = !0,
  onConsentChange: c,
  className: p = "",
  style: d = {}
}) => {
  const [u, h] = $("pending"), f = fe(() => {
    try {
      const x = localStorage.getItem(t);
      if (x === "granted" || x === "denied") return x;
      if (r && r.length > 0)
        for (const w of r) {
          const S = localStorage.getItem(w);
          if (S === "denied" || S === "true") return "denied";
          if (S === "granted") return "granted";
        }
    } catch {
    }
    return "pending";
  }, [t, r]);
  ce(() => {
    h(f());
    const x = (w) => {
      const S = w;
      S.detail === "granted" || S.detail === "denied" ? h(S.detail) : h(f());
    };
    return window.addEventListener("analytics_consent_changed", x), window.addEventListener("storage", x), () => {
      window.removeEventListener("analytics_consent_changed", x), window.removeEventListener("storage", x);
    };
  }, [f]);
  const m = (x) => {
    try {
      if (localStorage.setItem(t, x), localStorage.setItem("analytics_consent", x), r && r.length > 0)
        for (const w of r)
          localStorage.setItem(w, x);
      x === "denied" ? localStorage.setItem("analytics_optout", "true") : localStorage.removeItem("analytics_optout"), x === "denied" && n && sessionStorage.removeItem(n);
    } catch {
    }
    h(x), window.dispatchEvent(new CustomEvent("analytics_consent_changed", { detail: x })), window.dispatchEvent(new CustomEvent("eg_consent_changed", { detail: x })), c && c(x);
  }, y = () => {
    try {
      localStorage.removeItem(t), localStorage.removeItem("analytics_consent"), localStorage.removeItem("analytics_optout"), r.forEach((x) => localStorage.removeItem(x)), n && sessionStorage.removeItem(n);
    } catch {
    }
    h("pending"), window.dispatchEvent(new CustomEvent("show_consent_banner")), window.dispatchEvent(new CustomEvent("eg_show_consent_banner"));
  }, v = () => {
    window.dispatchEvent(new CustomEvent("show_consent_banner")), window.dispatchEvent(new CustomEvent("eg_show_consent_banner"));
  }, b = u === "granted";
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-consent-control-card ${p}`,
      style: {
        background: "var(--eg-bg-surface-elevated, var(--eg-bg-surface, #ffffff))",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.12))",
        borderRadius: "var(--eg-radius-lg, 12px)",
        padding: "24px",
        margin: "28px 0",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.05))",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        color: "var(--eg-text-primary, #0f172a)",
        ...d
      },
      children: [
        /* @__PURE__ */ a(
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
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ e("h3", { style: { margin: 0, fontSize: "1.2rem", fontWeight: 700 }, children: i }),
                o && /* @__PURE__ */ e(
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
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ e(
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
        /* @__PURE__ */ e(
          "p",
          {
            style: {
              fontSize: "13.5px",
              lineHeight: 1.65,
              color: "var(--eg-text-secondary, #334155)",
              margin: "0 0 20px"
            },
            children: u === "granted" ? /* @__PURE__ */ a(Ne, { children: [
              /* @__PURE__ */ e("strong", { children: "Telemetry is currently active:" }),
              " Non-invasive, anonymous performance metrics (operating system, browser family, approximate location) are collected via our 50-record Batched Bucket Pattern to maintain service performance. No personal identification, message content, or precise GPS coordinates are ever recorded."
            ] }) : u === "denied" ? /* @__PURE__ */ a(Ne, { children: [
              /* @__PURE__ */ e("strong", { children: "Telemetry is completely blocked:" }),
              " You have opted out of all usage telemetry. An opt-out flag is preserved in your browser's local storage, preventing any diagnostic tracking on this and future visits."
            ] }) : /* @__PURE__ */ a(Ne, { children: [
              /* @__PURE__ */ e("strong", { children: "Default consent state:" }),
              " No preference has been recorded yet. The floating consent notice will be displayed until you choose to accept or decline."
            ] })
          }
        ),
        /* @__PURE__ */ a(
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
              l && /* @__PURE__ */ a(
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
                    /* @__PURE__ */ a(
                      "div",
                      {
                        style: {
                          position: "relative",
                          width: "46px",
                          height: "24px",
                          borderRadius: "12px",
                          background: b ? "#10b981" : "var(--eg-bg-toggle-off, #cbd5e1)",
                          transition: "background 0.2s ease"
                        },
                        children: [
                          /* @__PURE__ */ e(
                            "input",
                            {
                              type: "checkbox",
                              checked: b,
                              onChange: (x) => m(x.target.checked ? "granted" : "denied"),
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
                          /* @__PURE__ */ e(
                            "span",
                            {
                              style: {
                                position: "absolute",
                                top: "3px",
                                left: b ? "24px" : "3px",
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
                    /* @__PURE__ */ e("span", { children: b ? "Allow Anonymous Telemetry (Enabled)" : "Opt Out of Telemetry (Disabled)" })
                  ]
                }
              ),
              /* @__PURE__ */ a("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: [
                s && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    id: "btnReopenConsent",
                    onClick: v,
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
                    onMouseEnter: (x) => {
                      x.currentTarget.style.background = "rgba(0, 0, 0, 0.1)";
                    },
                    onMouseLeave: (x) => {
                      x.currentTarget.style.background = "rgba(0, 0, 0, 0.05)";
                    },
                    children: "Show Floating Banner"
                  }
                ),
                g && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: y,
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
                    onMouseEnter: (x) => {
                      x.currentTarget.style.color = "var(--eg-color-danger, #ef4444)", x.currentTarget.style.borderColor = "var(--eg-color-danger, #ef4444)";
                    },
                    onMouseLeave: (x) => {
                      x.currentTarget.style.color = "var(--eg-text-muted, #64748b)", x.currentTarget.style.borderColor = "var(--eg-border-default, rgba(0, 0, 0, 0.2))";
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
}, Nn = ({
  mainText: t = "BRAND",
  textColor: r,
  domainText: n = "",
  hoverRevealDomain: i = !0,
  domainColor: o,
  domainHoverColor: l,
  bylineText: s = "",
  showByline: g = !!s,
  hoverRevealByline: c = !0,
  bylineColor: p,
  bylineHoverColor: d,
  badgeBg: u,
  badgeHoverBg: h,
  ringBorder: f,
  ringHoverBorder: m,
  icon: y,
  fontFamily: v = "inherit",
  fontSize: b,
  size: x = 80,
  shape: w = "circle",
  innerRing: S = w === "circle",
  ringOnHoverOnly: L = !1,
  theme: T = "auto",
  dataInfo: C,
  onClick: R,
  className: _ = "",
  style: H = {}
}) => {
  const [E, F] = $(!1), { isDark: q } = fr(), D = T === "dark" ? !0 : T === "light" ? !1 : q, Z = b || Math.round(x * 0.38), J = Math.round(x * 0.135), B = Math.max(7, Math.round(x * 0.075)), k = Math.max(3, Math.round(x * 0.045)), A = L ? E : !0, M = w === "none" || L && !E ? "transparent" : D ? E ? "var(--eg-bg-surface-hover, rgba(255, 255, 255, 0.08))" : "var(--eg-bg-surface, rgba(255, 255, 255, 0.04))" : E ? "var(--eg-bg-surface-hover, rgba(0, 0, 0, 0.04))" : "var(--eg-bg-surface, rgba(0, 0, 0, 0.02))", G = w === "none" || L && !E ? "transparent" : E ? h || u || M : u || M, ne = L && !E ? "transparent" : D ? E ? "var(--eg-border-hover, rgba(255, 255, 255, 0.35))" : "var(--eg-border-default, rgba(255, 255, 255, 0.15))" : E ? "var(--eg-border-hover, rgba(0, 0, 0, 0.25))" : "var(--eg-border-default, rgba(0, 0, 0, 0.12))", N = L && !E ? "transparent" : E ? m || f || ne : f || ne, W = r || (D ? "#ffffff" : "var(--eg-text-primary, #0f172a)"), z = D ? i ? E ? "var(--eg-text-primary, #ffffff)" : "var(--eg-text-secondary, rgba(255, 255, 255, 0.45))" : "var(--eg-text-primary, #ffffff)" : i ? E ? "var(--eg-text-primary, #0f172a)" : "var(--eg-text-secondary, rgba(0, 0, 0, 0.45))" : "var(--eg-text-primary, #0f172a)", Y = E ? l || o || z : o || z, j = D ? c ? E ? "var(--eg-text-secondary, rgba(255, 255, 255, 0.6))" : "var(--eg-text-muted, rgba(255, 255, 255, 0.25))" : "var(--eg-text-secondary, rgba(255, 255, 255, 0.6))" : c ? E ? "var(--eg-text-secondary, rgba(0, 0, 0, 0.6))" : "var(--eg-text-muted, rgba(0, 0, 0, 0.25))" : "var(--eg-text-secondary, rgba(0, 0, 0, 0.6))", P = E ? d || p || j : p || j, V = w === "circle" ? "50%" : w === "rounded" ? `${Math.max(6, Math.round(x * 0.18))}px` : w === "square" ? "4px" : "0";
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-logo-badge ${_}`,
      onClick: R,
      onMouseEnter: () => F(!0),
      onMouseLeave: () => F(!1),
      style: {
        width: `${x}px`,
        height: `${x}px`,
        borderRadius: V,
        background: G,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        userSelect: "none",
        boxShadow: w !== "none" && A ? D ? "0 2px 10px rgba(0, 0, 0, 0.25)" : "0 2px 8px rgba(0, 0, 0, 0.04)" : "none",
        transition: "background 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        cursor: R ? "pointer" : "default",
        overflow: "visible",
        // Prevents cursive clipping
        boxSizing: "border-box",
        flexShrink: 0,
        ...H
      },
      children: [
        S && w !== "none" && /* @__PURE__ */ e(
          "div",
          {
            style: {
              position: "absolute",
              top: `${k}px`,
              left: `${k}px`,
              right: `${k}px`,
              bottom: `${k}px`,
              border: `1.5px solid ${N}`,
              borderRadius: V,
              pointerEvents: "none",
              opacity: A ? 1 : 0,
              transition: "opacity 0.25s ease, border-color 0.25s ease"
            }
          }
        ),
        /* @__PURE__ */ a(
          "div",
          {
            className: "eg-logo-content",
            style: {
              position: "relative",
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              marginTop: g ? `${-Math.round(x * 0.04)}px` : "0",
              zIndex: 2,
              overflow: "visible",
              maxWidth: "100%",
              padding: "0 4px"
            },
            children: [
              y && /* @__PURE__ */ e("span", { style: { marginRight: t ? "6px" : "0" }, children: y }),
              t && /* @__PURE__ */ e(
                "span",
                {
                  className: "eg-logo-main-text",
                  style: {
                    fontFamily: v,
                    color: W,
                    fontSize: `${Z}px`,
                    lineHeight: 1.15,
                    fontWeight: v.includes("cursive") || v.includes("Vibes") ? 300 : 700,
                    whiteSpace: "nowrap",
                    letterSpacing: "-0.5px",
                    padding: "0 2px",
                    WebkitFontSmoothing: "antialiased",
                    textShadow: D && E ? "0 0 10px rgba(255, 255, 255, 0.2)" : "none",
                    transition: "color 0.25s ease"
                  },
                  children: t
                }
              ),
              n && /* @__PURE__ */ e(
                "span",
                {
                  className: "eg-logo-domain-text",
                  style: {
                    fontFamily: 'var(--eg-font-sans, "Plus Jakarta Sans", sans-serif)',
                    fontSize: `${J}px`,
                    fontWeight: 500,
                    color: Y,
                    marginLeft: "2.5px",
                    position: "relative",
                    top: `${-Math.round(x * 0.03)}px`,
                    lineHeight: 1,
                    transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  },
                  children: n
                }
              )
            ]
          }
        ),
        g && s && /* @__PURE__ */ e(
          "span",
          {
            className: "eg-logo-byline",
            "data-info": C,
            style: {
              position: "absolute",
              bottom: `${Math.round(x * 0.1)}px`,
              fontFamily: 'var(--eg-font-sans, "Plus Jakarta Sans", sans-serif)',
              fontSize: `${B}px`,
              fontStyle: "italic",
              fontWeight: 300,
              color: P,
              letterSpacing: "0.3px",
              pointerEvents: "none",
              whiteSpace: "nowrap",
              zIndex: 2,
              transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            },
            children: s
          }
        )
      ]
    }
  );
}, to = ({
  variant: t = "primary",
  preset: r,
  id: n = "backToTopBtn",
  threshold: i,
  backgroundColor: o,
  hoverBackgroundColor: l,
  color: s,
  bottom: g = "25px",
  right: c = "25px",
  className: p = "",
  style: d = {}
}) => {
  const [u, h] = $(!1), [f, m] = $("down"), [y, v] = $(!1), b = r === "mchess" || r === "accent" ? "accent" : t, x = fe(() => {
    const C = window.scrollY || document.documentElement.scrollTop || 0, R = document.documentElement.scrollHeight || document.body.scrollHeight || 0, _ = window.innerHeight || document.documentElement.clientHeight || 0, H = R - _;
    if (H <= 80) {
      h(!1);
      return;
    }
    const E = Math.min(Math.max(H / 2, 300), 800), F = i !== void 0 ? i : E;
    h(!0), m(C < F ? "down" : "up");
  }, [i]);
  ce(() => (x(), window.addEventListener("scroll", x, { passive: !0 }), window.addEventListener("resize", x, { passive: !0 }), () => {
    window.removeEventListener("scroll", x), window.removeEventListener("resize", x);
  }), [x]);
  const w = () => {
    if (f === "down") {
      const C = document.documentElement.scrollHeight || document.body.scrollHeight || 0;
      window.scrollTo({ top: C, behavior: "smooth" });
    } else
      window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (!u) return null;
  const S = f === "down" ? "Scroll to Bottom" : "Scroll to Top", L = `eg-smart-scroll-btn--${b}`, T = {
    bottom: g,
    right: c,
    ...o ? { backgroundColor: y && l ? l : o } : {},
    ...s ? { color: s } : {},
    ...d
  };
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      id: n,
      className: `back-to-top-btn eg-smart-scroll-btn ${L} ${p}`.trim(),
      onClick: w,
      onMouseEnter: () => v(!0),
      onMouseLeave: () => v(!1),
      title: S,
      "aria-label": S,
      "data-direction": f,
      style: T,
      children: /* @__PURE__ */ e(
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
            transform: f === "down" ? "translateY(1px)" : "translateY(-1px)"
          },
          children: f === "down" ? /* @__PURE__ */ e("polyline", { points: "6 9 12 15 18 9" }) : /* @__PURE__ */ e("polyline", { points: "18 15 12 9 6 15" })
        }
      )
    }
  );
}, ro = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 320 512",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" })
  }
), no = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" })
  }
), Mn = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
  }
), Zl = Mn, io = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" })
  }
), Rr = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 384 512",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M19 272.47c-11.2 -4.98 -19 -16.2 -19 -29.24v-0.02v-137.21c0 -0.02 0 -0.04 0 -0.06 0 -6.61 2.68 -12.6 7 -16.94l9 -9l-14.21 -28.42c-1.14 -2.27 -1.79 -4.86 -1.79 -7.57v-0.01c0 -6.62 5.38 -12 12 -12h147.94c106 0 191.92 86 191.92 192v192h-319.86v-14.52c0 -0.01 -0.08 0.03 -0.08 0.02 0 -31.31 18.03 -58.45 44.27 -71.58l57.22 -28.65c15.75 -7.88 26.53 -24.13 26.53 -42.93v-0.01v-50.33l-22.12 11.08c-6.19 3.1 -10.84 8.79 -12.55 15.65l-9.22 30.65c-2.81 9.36 -9.77 16.9 -18.76 20.5l-12.78 5.12c-3.67 1.47 -7.72 2.27 -11.91 2.27c-4.62 0 -9.01 -0.98 -12.97 -2.74zM52 128c-11.04 0 -20 8.96 -20 20s8.96 20 20 20 20 -8.96 20 -20 -8.96 -20 -20 -20zM368 448c8.83 0 16 7.17 16 16v32c0 8.83 -7.17 16 -16 16h-352c-8.83 0 -16 -7.17 -16 -16v-32c0 -8.83 7.17 -16 16 -16h352z" })
  }
), oo = Rr, $n = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 320 512",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M105.10 224.00c-29.39 -18.38 -49.10 -50.78 -49.10 -88.00c0.00 -57.40 46.60 -104.00 104.00 -104.00s104.00 46.60 104.00 104.00c0.00 37.22 -19.71 69.62 -49.10 88.00h25.10c8.83 -0.00 16.00 7.17 16.00 16.00v32.00c0.00 8.83 -7.17 16.00 -16.00 16.00h-16.00v5.49c0.00 44.00 4.11 86.60 24.00 122.51h-176.00c19.86 -35.91 24.00 -78.51 24.00 -122.51v-5.49h-16.00c-8.83 -0.00 -16.00 -7.17 -16.00 -16.00v-32.00c0.00 -8.83 7.17 -16.00 16.00 -16.00h25.10zM304.00 448.00c8.83 -0.00 16.00 7.17 16.00 16.00v32.00c0.00 8.83 -7.17 16.00 -16.00 16.00h-288.00c-8.83 -0.00 -16.00 -7.17 -16.00 -16.00v-32.00c0.00 -8.83 7.17 -16.00 16.00 -16.00h288.00z" })
  }
), ao = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 2a3.5 3.5 0 0 0-3.5 3.5c0 1.25.66 2.34 1.64 2.95C8.36 9.47 7 11.58 7 14.07v1.43c0 .83.67 1.5 1.5 1.5h7c.83 0 1.5-.67 1.5-1.5v-1.43c0-2.49-1.36-4.6-3.14-5.62A3.49 3.49 0 0 0 15.5 5.5 3.5 3.5 0 0 0 12 2zm-6 17a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H6z" })
  }
), _n = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 512 512",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432c3.2-18.7-14.7-32.7-35.6-24.8z" })
  }
), Jl = _n, lo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" })
  }
), so = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" })
  }
), co = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" })
  }
), go = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" })
  }
), po = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" })
  }
), ho = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.56 8 13.25c0 .688.56 1.25 1.25 1.25.688 0 1.25-.562 1.25-1.25 0-.69-.562-1.25-1.25-1.25zm5.5 0c-.688 0-1.25.56-1.25 1.25 0 .688.562 1.25 1.25 1.25.69 0 1.25-.562 1.25-1.25 0-.69-.56-1.25-1.25-1.25zm-5.465 4.417a.364.364 0 0 0-.046.513c.738.868 2.062 1.07 2.76 1.07.7 0 2.023-.202 2.761-1.07a.364.364 0 0 0-.047-.513.364.364 0 0 0-.512.047c-.51.6-.1.498-2.202.732-1.704 0-1.692-.132-2.202-.732a.364.364 0 0 0-.512-.047z" })
  }
), uo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.77 1.81-.07 3.25-1.55 3.32-3.36.07-2.61.03-5.23.03-7.85 0-3.33-.02-6.66-.02-9.98z" })
  }
), fo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M2.149 0L.537 4.119v16.836h5.731V24h3.224l3.045-3.045h4.657l6.269-6.269V0H2.149zm19.164 13.612l-3.582 3.582H12l-3.045 3.045v-3.045H4.119V2.149h17.194v11.463zm-3.582-7.343v6.269h-2.149V6.269h2.149zm-5.731 0v6.269H9.851V6.269h2.15z" })
  }
), mo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.26 18.3 1.5 15.342 1.5 11.696c0-3.834.81-6.834 2.408-8.916C5.584.815 8.48 0 12.186 0c3.785 0 6.697.834 8.653 2.48 1.944 1.635 3.011 4.07 3.172 7.237h-3.46c-.15-2.222-.84-3.874-2.05-4.912-1.34-1.148-3.414-1.745-6.166-1.745-2.825 0-4.98.618-6.406 1.837-1.402 1.2-2.144 3.078-2.144 5.799 0 2.766.713 4.67 2.12 5.658 1.34 1.034 3.42 1.558 6.18 1.558 2.05 0 3.73-.34 5.03-1.01.69-.356 1.25-.844 1.67-1.455.45-.65.74-1.46.86-2.418H12.18V9.897h10.32c.11.83.16 1.7.16 2.6 0 3.48-.96 6.37-2.85 8.58C17.96 23.08 15.36 24 12.186 24z" })
  }
), yo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.511.914 5.086.322 7.702.25 10.993.25 11.45c0 2.222.067 4.444.2 6.666.19 3.056 1.785 5.777 4.887 6.185 2.58.337 5.088-.04 7.42-1.111l-.16-2.217c-2.02.664-4.22.756-6.28.172-.88-.248-1.75-.724-1.92-1.684a4.42 4.42 0 0 1-.08-.916h.05c1.88.75 3.86 1.13 5.86 1.13h.1c2.81 0 5.46-.35 8.16-1.04 2.87-.73 4.49-3.27 4.67-6.23.23-3.79.16-7.14-.07-9.092zm-4.32 8.625h-2.5v-6.5c0-1.37-.58-2.07-1.73-2.07-1.27 0-1.9.82-1.9 2.45v3.52h-2.5v-3.52c0-1.63-.63-2.45-1.9-2.45-1.15 0-1.73.7-1.73 2.07v6.5H6.07v-6.7c0-1.37.35-2.46 1.05-3.26.72-.8 1.66-1.22 2.83-1.22 1.35 0 2.4.52 3.11 1.57l.63 1.06.63-1.06c.71-1.05 1.76-1.57 3.11-1.57 1.17 0 2.11.42 2.83 1.22.7.8 1.05 1.89 1.05 3.26v6.7z" })
  }
), xo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.332 1.365-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" })
  }
), bo = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.508 17.308a.747.747 0 0 1-1.026.248c-2.809-1.716-6.345-2.105-10.51-1.153a.75.75 0 1 1-.334-1.463c4.561-1.041 8.486-.604 11.622 1.312a.748.748 0 0 1 .248 1.056zm1.47-3.268a.936.936 0 0 1-1.288.308c-3.216-1.977-8.118-2.548-11.922-1.393a.936.936 0 1 1-.548-1.79c4.347-1.319 9.74-.683 13.45 1.597a.936.936 0 0 1 .308 1.278zm.126-3.41c-3.856-2.29-10.222-2.502-13.916-1.381a1.124 1.124 0 1 1-.652-2.152c4.25-1.29 11.28-1.042 15.728 1.594a1.124 1.124 0 0 1-1.16 1.939z" })
  }
), jr = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" })
  }
), yr = ({
  size: t = 18,
  color: r = "currentColor",
  className: n = "",
  style: i,
  ...o
}) => /* @__PURE__ */ e(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 24 24",
    fill: r,
    className: n,
    style: { display: "inline-block", verticalAlign: "middle", ...i },
    "aria-hidden": "true",
    ...o,
    children: /* @__PURE__ */ e("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" })
  }
), Wn = ({ name: t, ...r }) => {
  const n = (t || "").toLowerCase().trim();
  switch (n) {
    case "facebook":
    case "facebook-f":
    case "fb":
      return /* @__PURE__ */ e(ro, { ...r });
    case "instagram":
    case "ig":
    case "insta":
      return /* @__PURE__ */ e(no, { ...r });
    case "x":
    case "twitter":
    case "x-twitter":
    case "x (twitter)":
      return /* @__PURE__ */ e(Mn, { ...r });
    case "youtube":
    case "yt":
      return /* @__PURE__ */ e(io, { ...r });
    case "lichess":
      return /* @__PURE__ */ e(oo, { ...r });
    case "chess-knight":
    case "knight":
      return /* @__PURE__ */ e(Rr, { ...r });
    case "chess-pawn":
    case "pawn":
      return /* @__PURE__ */ e($n, { ...r });
    case "chesscom":
    case "chess.com":
      return /* @__PURE__ */ e(ao, { ...r });
    case "github":
    case "gh":
      return /* @__PURE__ */ e(lo, { ...r });
    case "linkedin":
      return /* @__PURE__ */ e(so, { ...r });
    case "discord":
      return /* @__PURE__ */ e(co, { ...r });
    case "telegram":
    case "tg":
      return /* @__PURE__ */ e(go, { ...r });
    case "whatsapp":
    case "wa":
      return /* @__PURE__ */ e(po, { ...r });
    case "reddit":
      return /* @__PURE__ */ e(ho, { ...r });
    case "tiktok":
      return /* @__PURE__ */ e(uo, { ...r });
    case "twitch":
      return /* @__PURE__ */ e(fo, { ...r });
    case "threads":
      return /* @__PURE__ */ e(mo, { ...r });
    case "mastodon":
      return /* @__PURE__ */ e(yo, { ...r });
    case "pinterest":
      return /* @__PURE__ */ e(xo, { ...r });
    case "spotify":
      return /* @__PURE__ */ e(bo, { ...r });
    case "paper-plane":
    case "paperplane":
    case "send":
    case "send-message":
      return /* @__PURE__ */ e(_n, { ...r });
    case "email":
    case "mail":
    case "envelope":
      return /* @__PURE__ */ e(jr, { ...r });
    case "globe":
    case "web":
    case "website":
      return /* @__PURE__ */ e(yr, { ...r });
    default:
      return n.length > 0 ? /* @__PURE__ */ e(
        "span",
        {
          style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: r.size || 18,
            height: r.size || 18,
            fontSize: "12px",
            fontWeight: 700,
            textTransform: "uppercase"
          },
          children: n[0]
        }
      ) : null;
  }
}, vo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "19", y1: "12", x2: "5", y2: "12" }),
  /* @__PURE__ */ e("polyline", { points: "12 19 5 12 12 5" })
] }), wo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "5", y1: "12", x2: "19", y2: "12" }),
  /* @__PURE__ */ e("polyline", { points: "12 5 19 12 12 19" })
] }), ko = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "12", y1: "19", x2: "12", y2: "5" }),
  /* @__PURE__ */ e("polyline", { points: "5 12 12 5 19 12" })
] }), So = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
  /* @__PURE__ */ e("polyline", { points: "19 12 12 19 5 12" })
] }), Co = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polyline", { points: "15 18 9 12 15 6" }) }), Ao = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polyline", { points: "9 18 15 12 9 6" }) }), Io = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polyline", { points: "18 15 12 9 6 15" }) }), Lo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polyline", { points: "6 9 12 15 18 9" }) }), No = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polyline", { points: "20 6 9 17 4 12" }) }), Tn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
] }), Ql = Tn, Mo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ e("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })
] }), En = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
] }), es = En, Bn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M21.5 2v6h-6" }),
  /* @__PURE__ */ e("path", { d: "M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" })
] }), ts = Bn, $o = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polyline", { points: "1 4 1 10 7 10" }),
  /* @__PURE__ */ e("path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" })
] }), _o = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polyline", { points: "23 4 23 10 17 10" }),
  /* @__PURE__ */ e("path", { d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10" })
] }), Wo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ e("polyline", { points: "7 10 12 15 17 10" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
] }), To = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ e("polyline", { points: "17 8 12 3 7 8" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
] }), Eo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
] }), Bo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
  /* @__PURE__ */ e("polyline", { points: "15 3 21 3 21 9" }),
  /* @__PURE__ */ e("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
] }), Do = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" }) }), Ro = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "4", y1: "21", x2: "4", y2: "14" }),
  /* @__PURE__ */ e("line", { x1: "4", y1: "10", x2: "4", y2: "3" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "21", x2: "12", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "8", x2: "12", y2: "3" }),
  /* @__PURE__ */ e("line", { x1: "20", y1: "21", x2: "20", y2: "16" }),
  /* @__PURE__ */ e("line", { x1: "20", y1: "12", x2: "20", y2: "3" }),
  /* @__PURE__ */ e("line", { x1: "1", y1: "14", x2: "7", y2: "14" }),
  /* @__PURE__ */ e("line", { x1: "9", y1: "8", x2: "15", y2: "8" }),
  /* @__PURE__ */ e("line", { x1: "17", y1: "16", x2: "23", y2: "16" })
] }), jo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polygon", { points: "5 3 19 12 5 21 5 3" }) }), zo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }),
  /* @__PURE__ */ e("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" })
] }), Ho = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("rect", { x: "5", y: "5", width: "14", height: "14", rx: "2" }) }), Po = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polygon", { points: "19 20 9 12 19 4 19 20" }),
  /* @__PURE__ */ e("line", { x1: "5", y1: "19", x2: "5", y2: "5", stroke: r, strokeWidth: "2.5", strokeLinecap: "round" })
] }), Fo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polygon", { points: "5 4 15 12 5 20 5 4" }),
  /* @__PURE__ */ e("line", { x1: "19", y1: "5", x2: "19", y2: "19", stroke: r, strokeWidth: "2.5", strokeLinecap: "round" })
] }), Oo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polygon", { points: "11 19 2 12 11 5 11 19" }),
  /* @__PURE__ */ e("polygon", { points: "22 19 13 12 22 5 22 19" })
] }), Vo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polygon", { points: "13 19 22 12 13 5 13 19" }),
  /* @__PURE__ */ e("polygon", { points: "2 19 11 12 2 5 2 19" })
] }), Uo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2.5", strokeLinecap: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" }) }), Go = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polyline", { points: "15 3 21 3 21 9" }),
  /* @__PURE__ */ e("polyline", { points: "9 21 3 21 3 15" }),
  /* @__PURE__ */ e("line", { x1: "21", y1: "3", x2: "14", y2: "10" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
] }), qo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polyline", { points: "4 14 10 14 10 20" }),
  /* @__PURE__ */ e("polyline", { points: "20 10 14 10 14 4" }),
  /* @__PURE__ */ e("line", { x1: "14", y1: "10", x2: "21", y2: "3" }),
  /* @__PURE__ */ e("line", { x1: "10", y1: "14", x2: "3", y2: "21" })
] }), Ko = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
  /* @__PURE__ */ e("polyline", { points: "9 22 9 12 15 12 15 22" })
] }), Yo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
  /* @__PURE__ */ e("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
] }), Xo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
] }), Zo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("path", { d: "M7 11V7a5 5 0 0 1 9.9-1" })
] }), Jo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "5" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
  /* @__PURE__ */ e("line", { x1: "4.22", y1: "4.22", x2: "5.64", y2: "5.64" }),
  /* @__PURE__ */ e("line", { x1: "18.36", y1: "18.36", x2: "19.78", y2: "19.78" }),
  /* @__PURE__ */ e("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "4.22", y1: "19.78", x2: "5.64", y2: "18.36" }),
  /* @__PURE__ */ e("line", { x1: "18.36", y1: "5.64", x2: "19.78", y2: "4.22" })
] }), Qo = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" }) }), ea = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polyline", { points: "3 6 5 6 21 6" }),
  /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), ta = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
  /* @__PURE__ */ e("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
] }), ra = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" }) }), na = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, stroke: r, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }) }), ia = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, stroke: r, strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" }) }), oa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("polyline", { points: "12 6 12 12 16 14" })
] }), aa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
] }), la = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "16", x2: "12", y2: "12", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "8", x2: "12.01", y2: "8", strokeWidth: "3" })
] }), sa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "9", x2: "12", y2: "13", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "17", x2: "12.01", y2: "17", strokeWidth: "3" })
] }), ca = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
  /* @__PURE__ */ e("polyline", { points: "22 4 12 14.01 9 11.01", strokeWidth: "2.5" })
] }), da = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "15", y1: "9", x2: "9", y2: "15", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "9", y1: "9", x2: "15", y2: "15", strokeWidth: "2.5" })
] }), ga = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "17", x2: "12.01", y2: "17", strokeWidth: "3" })
] }), Dn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" }),
  /* @__PURE__ */ e("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
] }), rs = Dn, pa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }) }), ha = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
  /* @__PURE__ */ e("polyline", { points: "9 12 11 14 15 10", strokeWidth: "2.5" })
] }), ua = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "6", y: "8", width: "12", height: "12", rx: "6" }),
  /* @__PURE__ */ e("path", { d: "M12 2v6M4 11h4M16 11h4M4 17h4M16 17h4M7 5l2.5 3M17 5l-2.5 3" })
] }), fa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "21", x2: "16", y2: "21" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "17", x2: "12", y2: "21" })
] }), ma = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polyline", { points: "16 18 22 12 16 6" }),
  /* @__PURE__ */ e("polyline", { points: "8 6 2 12 8 18" })
] }), ya = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }),
  /* @__PURE__ */ e("path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }),
  /* @__PURE__ */ e("path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" })
] }), xa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "2", y: "2", width: "20", height: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("rect", { x: "2", y: "14", width: "20", height: "8", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "6.01", y2: "6", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "18", x2: "6.01", y2: "18", strokeWidth: "2.5" })
] }), ba = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" }) }), Rn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "4", y: "4", width: "16", height: "16", rx: "2" }),
  /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "6", height: "6", fill: r }),
  /* @__PURE__ */ e("line", { x1: "9", y1: "1", x2: "9", y2: "4" }),
  /* @__PURE__ */ e("line", { x1: "15", y1: "1", x2: "15", y2: "4" }),
  /* @__PURE__ */ e("line", { x1: "9", y1: "20", x2: "9", y2: "23" }),
  /* @__PURE__ */ e("line", { x1: "15", y1: "20", x2: "15", y2: "23" }),
  /* @__PURE__ */ e("line", { x1: "20", y1: "9", x2: "23", y2: "9" }),
  /* @__PURE__ */ e("line", { x1: "20", y1: "15", x2: "23", y2: "15" }),
  /* @__PURE__ */ e("line", { x1: "1", y1: "9", x2: "4", y2: "9" }),
  /* @__PURE__ */ e("line", { x1: "1", y1: "15", x2: "4", y2: "15" })
] }), ns = Rn, va = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "10", rx: "2" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "5", r: "2" }),
  /* @__PURE__ */ e("path", { d: "M12 7v4" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "16", x2: "8.01", y2: "16", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "16", y1: "16", x2: "16.01", y2: "16", strokeWidth: "2.5" })
] }), wa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }),
  /* @__PURE__ */ e("path", { d: "M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" })
] }), ka = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2" }),
  /* @__PURE__ */ e("rect", { x: "7", y: "4", width: "4", height: "8", rx: "1" })
] }), jn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }) }), is = jn, zn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" }) }), os = zn, Sa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" }) }), Ca = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M2 10v4a2 2 0 0 0 2 2h4l6 4V4L8 8H4a2 2 0 0 0-2 2z" }),
  /* @__PURE__ */ e("path", { d: "M18 8a5 5 0 0 1 0 8M21 5a9 9 0 0 1 0 14" })
] }), Aa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2M6 3h12v7a6 6 0 0 1-12 0V3zM9 21h6M12 16v5" }) }), Ia = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "14", r: "7" }),
  /* @__PURE__ */ e("polyline", { points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88" })
] }), Hn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "6" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "2", fill: r })
] }), as = Hn, La = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v4h1.5a2.5 2.5 0 0 1 0 5H2v4a2 2 0 0 0 2 2h4v-1.5a2.5 2.5 0 0 1 5 0V21h4a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z" }) }), Na = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 0 4-1 6-1 8zm13 0c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 0 4-1 6-1 8z" }) }), Pn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" }) }), ls = Pn, Ma = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2M18 14h-8M15 18h-5M10 6h8v4h-8V6z" }) }), $a = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "7", r: "4" })
] }), _a = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ e("circle", { cx: "9", cy: "7", r: "4" }),
  /* @__PURE__ */ e("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
  /* @__PURE__ */ e("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
] }), Wa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "2", y1: "22", x2: "22", y2: "22" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "2", x2: "2", y2: "7" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "2", x2: "22", y2: "7" }),
  /* @__PURE__ */ e("line", { x1: "2", y1: "7", x2: "22", y2: "7" }),
  /* @__PURE__ */ e("line", { x1: "5", y1: "10", x2: "5", y2: "18" }),
  /* @__PURE__ */ e("line", { x1: "9", y1: "10", x2: "9", y2: "18" }),
  /* @__PURE__ */ e("line", { x1: "15", y1: "10", x2: "15", y2: "18" }),
  /* @__PURE__ */ e("line", { x1: "19", y1: "10", x2: "19", y2: "18" })
] }), Ta = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76", fill: r })
] }), Ea = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M11 17l-5-5a2.828 2.828 0 1 1 4-4l1 1 1-1a2.828 2.828 0 1 1 4 4l-5 5z" }),
  /* @__PURE__ */ e("path", { d: "M12 11l4 4 5-5M2 13l4-4" })
] }), Ba = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" }) }), ss = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "2", y: "7", width: "20", height: "15", rx: "2", ry: "2" }),
  /* @__PURE__ */ e("polyline", { points: "17 2 12 7 7 2" })
] }), zr = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }),
  /* @__PURE__ */ e("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })
] }), cs = zr, ds = zr, Fn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "2", y: "6", width: "20", height: "12", rx: "6" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "12", x2: "10", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "10", x2: "8", y2: "14" }),
  /* @__PURE__ */ e("line", { x1: "15", y1: "13", x2: "15.01", y2: "13", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "18", y1: "11", x2: "18.01", y2: "11", strokeWidth: "2.5" })
] }), gs = Fn, On = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M9.5 2A4.5 4.5 0 0 0 5 6.5c0 .3.03.6.09.89A4.5 4.5 0 0 0 3 11a4.5 4.5 0 0 0 2.5 4 4.5 4.5 0 0 0 4 4.5V2zm5 0A4.5 4.5 0 0 1 19 6.5c0 .3-.03.6-.09.89A4.5 4.5 0 0 1 21 11a4.5 4.5 0 0 1-2.5 4 4.5 4.5 0 0 1-4 4.5V2z" }),
  /* @__PURE__ */ e("path", { d: "M9.5 12h5" })
] }), ps = On, Vn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M8 2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 0-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h2z" }),
  /* @__PURE__ */ e("path", { d: "M4 18a2 2 0 0 0 2 2h13" }),
  /* @__PURE__ */ e("path", { d: "M8 7h8M8 11h6" })
] }), hs = Vn, us = yr, fs = yr, Da = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
] }), Ra = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" }),
  /* @__PURE__ */ e("line", { x1: "1", y1: "1", x2: "23", y2: "23" })
] }), ja = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M2 4l3 12h14l3-12-6 7-4-11-4 11-6-7z", fill: r, fillOpacity: "0.2" }),
  /* @__PURE__ */ e("path", { d: "M2 4l3 12h14l3-12-6 7-4-11-4 11-6-7z" }),
  /* @__PURE__ */ e("rect", { x: "4", y: "18", width: "16", height: "3", rx: "1", fill: r })
] }), Un = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" }) }), ms = Un, Gn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M3 3v18h18" }),
  /* @__PURE__ */ e("polyline", { points: "19 9 14 14 10 10 7 13" })
] }), ys = Gn, za = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }),
  /* @__PURE__ */ e("rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" })
] }), qn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }),
  /* @__PURE__ */ e("circle", { cx: "12", cy: "10", r: "3" })
] }), xs = qn, bs = jr, Kn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "8", y1: "6", x2: "21", y2: "6" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "12", x2: "21", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "18", x2: "21", y2: "18" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "6", x2: "3.01", y2: "6", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "12", x2: "3.01", y2: "12", strokeWidth: "2.5" }),
  /* @__PURE__ */ e("line", { x1: "3", y1: "18", x2: "3.01", y2: "18", strokeWidth: "2.5" })
] }), vs = Kn, Ha = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "9" }),
  /* @__PURE__ */ e("polyline", { points: "12 7 12 12 15 15" })
] }), Pa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4" }) }), Fa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "9", y: "2", width: "6", height: "4", rx: "1" }),
  /* @__PURE__ */ e("rect", { x: "2", y: "18", width: "6", height: "4", rx: "1" }),
  /* @__PURE__ */ e("rect", { x: "16", y: "18", width: "6", height: "4", rx: "1" }),
  /* @__PURE__ */ e("path", { d: "M12 6v6m0 0H5v6m7-6h7v6" })
] }), Yn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "12", y1: "3", x2: "12", y2: "21" }),
  /* @__PURE__ */ e("line", { x1: "4", y1: "7", x2: "20", y2: "7" }),
  /* @__PURE__ */ e("path", { d: "M4 7l-2 7a3 3 0 0 0 6 0L6 7zm14 0l-2 7a3 3 0 0 0 6 0L20 7z" }),
  /* @__PURE__ */ e("line", { x1: "8", y1: "21", x2: "16", y2: "21" })
] }), ws = Yn, Xn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "9", cy: "11", r: "1.5", fill: r }),
  /* @__PURE__ */ e("circle", { cx: "15", cy: "11", r: "1.5", fill: r }),
  /* @__PURE__ */ e("path", { d: "M12 2a8 8 0 0 0-8 8c0 3 1.5 5 2.5 6.5V19a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2.5c1-1.5 2.5-3.5 2.5-6.5a8 8 0 0 0-8-8z" }),
  /* @__PURE__ */ e("line", { x1: "10", y1: "18", x2: "10", y2: "21" }),
  /* @__PURE__ */ e("line", { x1: "14", y1: "18", x2: "14", y2: "21" })
] }), ks = Xn, Oa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "13", r: "8" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
  /* @__PURE__ */ e("path", { d: "M12 2v3M10 2h4M19 6l-1.5 1.5" })
] }), Va = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5" }) }), Ua = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "8", x2: "6.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ e("line", { x1: "10", y1: "8", x2: "10.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ e("line", { x1: "14", y1: "8", x2: "14.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ e("line", { x1: "18", y1: "8", x2: "18.01", y2: "8", strokeWidth: "2" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "12", x2: "6.01", y2: "12", strokeWidth: "2" }),
  /* @__PURE__ */ e("line", { x1: "18", y1: "12", x2: "18.01", y2: "12", strokeWidth: "2" }),
  /* @__PURE__ */ e("line", { x1: "9", y1: "16", x2: "15", y2: "16" })
] }), Zn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }),
  /* @__PURE__ */ e("polyline", { points: "2 12 12 17 22 12" }),
  /* @__PURE__ */ e("polyline", { points: "2 17 12 22 22 17" })
] }), Ss = Zn, Ga = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "13.5", cy: "6.5", r: ".8", fill: r }),
  /* @__PURE__ */ e("circle", { cx: "17.5", cy: "10.5", r: ".8", fill: r }),
  /* @__PURE__ */ e("circle", { cx: "8.5", cy: "7.5", r: ".8", fill: r }),
  /* @__PURE__ */ e("circle", { cx: "6.5", cy: "12.5", r: ".8", fill: r }),
  /* @__PURE__ */ e("path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.24-.28-.39-.63-.39-1.02 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.97-4.48-9-10-9z" })
] }), qa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "22", y1: "12", x2: "18", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "6", y1: "12", x2: "2", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "6", x2: "12", y2: "2" }),
  /* @__PURE__ */ e("line", { x1: "12", y1: "22", x2: "12", y2: "18" })
] }), Jn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "6", cy: "6", r: "3" }),
  /* @__PURE__ */ e("circle", { cx: "6", cy: "18", r: "3" }),
  /* @__PURE__ */ e("line", { x1: "20", y1: "4", x2: "8.12", y2: "15.88" }),
  /* @__PURE__ */ e("line", { x1: "14.47", y1: "14.48", x2: "20", y2: "20" }),
  /* @__PURE__ */ e("line", { x1: "8.12", y1: "8.12", x2: "12", y2: "12" })
] }), Cs = Jn, Qn = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("line", { x1: "6", y1: "3", x2: "6", y2: "15" }),
  /* @__PURE__ */ e("circle", { cx: "18", cy: "6", r: "3" }),
  /* @__PURE__ */ e("circle", { cx: "6", cy: "18", r: "3" }),
  /* @__PURE__ */ e("path", { d: "M18 9a9 9 0 0 1-9 9" })
] }), As = Qn, ei = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" }),
  /* @__PURE__ */ e("circle", { cx: "6", cy: "12", r: "3" }),
  /* @__PURE__ */ e("circle", { cx: "18", cy: "19", r: "3" }),
  /* @__PURE__ */ e("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
  /* @__PURE__ */ e("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
] }), Is = ei, ti = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: r, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" }) }), Ls = ti, Ka = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 512 512", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M501.97 187.35l-71.09 177.72c-2.45 6.13-7.51 10.74-13.8 12.59l-42.92 12.63c-3.15.93-6.49.52-9.33-1.15l-108.83-64-108.83 64c-2.84 1.67-6.18 2.08-9.33 1.15l-42.92-12.63c-6.29-1.85-11.35-6.46-13.8-12.59L10.03 187.35C4.25 172.9 14.86 157.5 30.41 157.5c6.51 0 12.82 2.76 17.26 7.56l72.97 78.85 41.56-173.18C165.26 56.44 178.69 48 193.28 48h125.44c14.59 0 28.02 8.44 31.08 22.73l41.56 173.18 72.97-78.85c4.44-4.8 10.75-7.56 17.26-7.56 15.55 0 26.16 15.4 20.38 29.85zM448 432H64c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h384c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), Ya = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 448 512", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M384 432H64c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h320c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zm48-272h-40.42c-1.35-25.13-13.43-47.53-31.95-63.02L382.72 48H320V16c0-8.84-7.16-16-16-16h-32c-8.84 0-16 7.16-16 16v32h-64V16c0-8.84-7.16-16-16-16h-32c-8.84 0-16 7.16-16 16v32H65.28l23.09 48.98C69.85 112.47 57.77 134.87 56.42 160H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h34.61c16.29 88.58 87.27 160 173.39 160s157.1-71.42 173.39-160H432c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), Xa = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 384 512", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M384 128V48c0-8.84-7.16-16-16-16h-48c-8.84 0-16 7.16-16 16v32h-64V48c0-8.84-7.16-16-16-16h-48c-8.84 0-16 7.16-16 16v32H96V48c0-8.84-7.16-16-16-16H32c-8.84 0-16 7.16-16 16v80c0 14.59 9.87 27.08 24 30.65v146.7c-14.13 3.57-24 16.06-24 30.65 0 17.67 14.33 32 32 32h288c17.67 0 32-14.33 32-32 0-14.59-9.87-27.08-24-30.65V158.65c14.13-3.57 24-16.06 24-30.65zM352 432H32c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h320c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), Za = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ e("svg", { width: t, height: t, viewBox: "0 0 320 512", fill: r, className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: /* @__PURE__ */ e("path", { d: "M160 0c-44.18 0-80 35.82-80 80 0 16.27 4.95 31.33 13.31 44.07C64.95 145.45 48 181.76 48 224c0 38.64 14.19 72.44 37.66 96H48c-26.51 0-48 21.49-48 48v16h320v-16c0-26.51-21.49-48-48-48h-37.66C257.81 296.44 272 262.64 272 224c0-42.24-16.95-78.55-45.31-99.93C235.05 111.33 240 96.27 240 80c0-44.18-35.82-80-80-80zm128 432H32c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h256c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z" }) }), Ja = ({ size: t = 18, color: r = "currentColor", className: n = "", style: i, ...o }) => /* @__PURE__ */ a("svg", { width: t, height: t, viewBox: "0 0 24 24", className: n, style: { display: "inline-block", verticalAlign: "middle", ...i }, "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", stroke: r, strokeWidth: "2", fill: "none" }),
  /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "12", y: "3", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "7.5", y: "7.5", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "16.5", y: "7.5", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "3", y: "12", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "12", y: "12", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "7.5", y: "16.5", width: "4.5", height: "4.5", fill: r }),
  /* @__PURE__ */ e("rect", { x: "16.5", y: "16.5", width: "4.5", height: "4.5", fill: r })
] }), Ns = ({ name: t, ...r }) => {
  const n = (t || "").toLowerCase().trim().replace(/^fa[srbld]?\s+fa-/, "").replace(/^fa-/, "").replace(/\s+/g, "-");
  switch (n) {
    case "arrow-left":
    case "long-arrow-left":
    case "arrowleft":
      return /* @__PURE__ */ e(vo, { ...r });
    case "arrow-right":
    case "long-arrow-right":
    case "arrowright":
      return /* @__PURE__ */ e(wo, { ...r });
    case "arrow-up":
    case "arrowup":
      return /* @__PURE__ */ e(ko, { ...r });
    case "arrow-down":
    case "arrowdown":
      return /* @__PURE__ */ e(So, { ...r });
    case "chevron-left":
    case "angle-left":
      return /* @__PURE__ */ e(Co, { ...r });
    case "chevron-right":
    case "angle-right":
      return /* @__PURE__ */ e(Ao, { ...r });
    case "chevron-up":
    case "angle-up":
      return /* @__PURE__ */ e(Io, { ...r });
    case "chevron-down":
    case "angle-down":
      return /* @__PURE__ */ e(Lo, { ...r });
    case "check":
      return /* @__PURE__ */ e(No, { ...r });
    case "close":
    case "times":
      return /* @__PURE__ */ e(Tn, { ...r });
    case "search":
      return /* @__PURE__ */ e(Mo, { ...r });
    case "menu":
    case "bars":
      return /* @__PURE__ */ e(En, { ...r });
    case "refresh":
    case "sync":
    case "sync-alt":
    case "redo-alt":
      return /* @__PURE__ */ e(Bn, { ...r });
    case "undo":
      return /* @__PURE__ */ e($o, { ...r });
    case "redo":
      return /* @__PURE__ */ e(_o, { ...r });
    case "download":
      return /* @__PURE__ */ e(Wo, { ...r });
    case "upload":
      return /* @__PURE__ */ e(To, { ...r });
    case "copy":
      return /* @__PURE__ */ e(Eo, { ...r });
    case "external-link":
    case "external-link-alt":
      return /* @__PURE__ */ e(Bo, { ...r });
    case "filter":
      return /* @__PURE__ */ e(Do, { ...r });
    case "sliders":
    case "sliders-h":
      return /* @__PURE__ */ e(Ro, { ...r });
    case "play":
      return /* @__PURE__ */ e(jo, { ...r });
    case "pause":
      return /* @__PURE__ */ e(zo, { ...r });
    case "stop":
      return /* @__PURE__ */ e(Ho, { ...r });
    case "step-backward":
      return /* @__PURE__ */ e(Po, { ...r });
    case "step-forward":
      return /* @__PURE__ */ e(Fo, { ...r });
    case "fast-backward":
      return /* @__PURE__ */ e(Oo, { ...r });
    case "fast-forward":
      return /* @__PURE__ */ e(Vo, { ...r });
    case "spinner":
      return /* @__PURE__ */ e(Uo, { ...r });
    case "expand":
      return /* @__PURE__ */ e(Go, { ...r });
    case "compress":
      return /* @__PURE__ */ e(qo, { ...r });
    case "home":
      return /* @__PURE__ */ e(Ko, { ...r });
    case "bell":
      return /* @__PURE__ */ e(Yo, { ...r });
    case "lock":
      return /* @__PURE__ */ e(Xo, { ...r });
    case "unlock":
    case "unlock-alt":
      return /* @__PURE__ */ e(Zo, { ...r });
    case "sun":
      return /* @__PURE__ */ e(Jo, { ...r });
    case "moon":
      return /* @__PURE__ */ e(Qo, { ...r });
    case "trash":
      return /* @__PURE__ */ e(ea, { ...r });
    case "edit":
      return /* @__PURE__ */ e(ta, { ...r });
    case "bookmark":
      return /* @__PURE__ */ e(ra, { ...r });
    case "star":
      return /* @__PURE__ */ e(na, { ...r });
    case "heart":
      return /* @__PURE__ */ e(ia, { ...r });
    case "clock":
      return /* @__PURE__ */ e(oa, { ...r });
    case "calendar":
    case "calendar-alt":
    case "calendar-day":
    case "calendar-check":
      return /* @__PURE__ */ e(aa, { ...r });
    case "info":
    case "info-circle":
      return /* @__PURE__ */ e(la, { ...r });
    case "warning":
    case "exclamation-triangle":
      return /* @__PURE__ */ e(sa, { ...r });
    case "check-circle":
      return /* @__PURE__ */ e(ca, { ...r });
    case "times-circle":
      return /* @__PURE__ */ e(da, { ...r });
    case "question":
    case "question-circle":
      return /* @__PURE__ */ e(ga, { ...r });
    case "cog":
    case "cogs":
    case "settings":
      return /* @__PURE__ */ e(Dn, { ...r });
    case "shield":
    case "shield-alt":
    case "user-shield":
      return /* @__PURE__ */ e(pa, { ...r });
    case "shield-check":
      return /* @__PURE__ */ e(ha, { ...r });
    case "bug":
    case "virus":
      return /* @__PURE__ */ e(ua, { ...r });
    case "desktop":
    case "tv":
      return /* @__PURE__ */ e(fa, { ...r });
    case "code":
    case "laptop-code":
    case "terminal":
      return /* @__PURE__ */ e(ma, { ...r });
    case "database":
      return /* @__PURE__ */ e(ya, { ...r });
    case "server":
      return /* @__PURE__ */ e(xa, { ...r });
    case "cloud":
      return /* @__PURE__ */ e(ba, { ...r });
    case "cpu":
    case "microchip":
      return /* @__PURE__ */ e(Rn, { ...r });
    case "robot":
      return /* @__PURE__ */ e(va, { ...r });
    case "rocket":
      return /* @__PURE__ */ e(wa, { ...r });
    case "microscope":
    case "vial":
      return /* @__PURE__ */ e(ka, { ...r });
    case "wrench":
    case "tools":
      return /* @__PURE__ */ e(jn, { ...r });
    case "bolt":
    case "zap":
    case "lightning":
      return /* @__PURE__ */ e(zn, { ...r });
    case "sparkles":
    case "magic":
      return /* @__PURE__ */ e(Sa, { ...r });
    case "bullhorn":
      return /* @__PURE__ */ e(Ca, { ...r });
    case "trophy":
      return /* @__PURE__ */ e(Aa, { ...r });
    case "medal":
      return /* @__PURE__ */ e(Ia, { ...r });
    case "target":
    case "bullseye":
      return /* @__PURE__ */ e(Hn, { ...r });
    case "puzzle":
    case "puzzle-piece":
      return /* @__PURE__ */ e(La, { ...r });
    case "quote":
    case "quote-left":
    case "quote-right":
      return /* @__PURE__ */ e(Na, { ...r });
    case "book":
    case "book-open":
      return /* @__PURE__ */ e(Pn, { ...r });
    case "newspaper":
    case "blog":
      return /* @__PURE__ */ e(Ma, { ...r });
    case "user":
      return /* @__PURE__ */ e($a, { ...r });
    case "users":
    case "user-friends":
      return /* @__PURE__ */ e(_a, { ...r });
    case "landmark":
      return /* @__PURE__ */ e(Wa, { ...r });
    case "compass":
      return /* @__PURE__ */ e(Ta, { ...r });
    case "handshake":
    case "hands-helping":
      return /* @__PURE__ */ e(Ea, { ...r });
    case "flag":
    case "flag-checkered":
      return /* @__PURE__ */ e(Ba, { ...r });
    case "graduation-cap":
    case "academic-cap":
    case "learn":
    case "chalkboard-teacher":
      return /* @__PURE__ */ e(zr, { ...r });
    case "gamepad":
    case "controller":
      return /* @__PURE__ */ e(Fn, { ...r });
    case "brain":
    case "train":
      return /* @__PURE__ */ e(On, { ...r });
    case "scroll":
    case "parchment":
      return /* @__PURE__ */ e(Vn, { ...r });
    case "globe":
    case "globe-asia":
    case "world":
    case "online":
      return /* @__PURE__ */ e(yr, { ...r });
    case "eye":
    case "watch":
    case "view":
      return /* @__PURE__ */ e(Da, { ...r });
    case "eye-slash":
      return /* @__PURE__ */ e(Ra, { ...r });
    case "crown":
      return /* @__PURE__ */ e(ja, { ...r });
    case "fire":
    case "flame":
    case "hot":
      return /* @__PURE__ */ e(Un, { ...r });
    case "chart-line":
    case "graph":
    case "analytics":
      return /* @__PURE__ */ e(Gn, { ...r });
    case "clipboard":
    case "clipboard-check":
      return /* @__PURE__ */ e(za, { ...r });
    case "map-marker":
    case "map-marker-alt":
    case "pin":
      return /* @__PURE__ */ e(qn, { ...r });
    case "envelope":
    case "mail":
    case "email":
      return /* @__PURE__ */ e(jr, { ...r });
    case "list":
    case "list-alt":
    case "list-ol":
    case "list-ul":
      return /* @__PURE__ */ e(Kn, { ...r });
    case "history":
      return /* @__PURE__ */ e(Ha, { ...r });
    case "signal":
    case "wifi":
      return /* @__PURE__ */ e(Pa, { ...r });
    case "network-wired":
      return /* @__PURE__ */ e(Fa, { ...r });
    case "balance-scale":
    case "scale":
    case "justice":
      return /* @__PURE__ */ e(Yn, { ...r });
    case "skull":
    case "skull-crossbones":
      return /* @__PURE__ */ e(Xn, { ...r });
    case "stopwatch":
      return /* @__PURE__ */ e(Oa, { ...r });
    case "lightbulb":
      return /* @__PURE__ */ e(Va, { ...r });
    case "keyboard":
      return /* @__PURE__ */ e(Ua, { ...r });
    case "layer-group":
    case "layers":
      return /* @__PURE__ */ e(Zn, { ...r });
    case "palette":
      return /* @__PURE__ */ e(Ga, { ...r });
    case "crosshairs":
      return /* @__PURE__ */ e(qa, { ...r });
    case "cut":
    case "scissors":
      return /* @__PURE__ */ e(Jn, { ...r });
    case "code-branch":
    case "fork":
      return /* @__PURE__ */ e(Qn, { ...r });
    case "share":
    case "share-alt":
      return /* @__PURE__ */ e(ei, { ...r });
    case "door-open":
    case "sign-out-alt":
    case "logout":
      return /* @__PURE__ */ e(ti, { ...r });
    case "chess":
    case "chess-board":
      return /* @__PURE__ */ e(Ja, { ...r });
    case "chess-queen":
    case "queen":
      return /* @__PURE__ */ e(Ka, { ...r });
    case "chess-king":
    case "king":
      return /* @__PURE__ */ e(Ya, { ...r });
    case "chess-knight":
    case "knight":
      return /* @__PURE__ */ e(Rr, { ...r });
    case "chess-pawn":
    case "pawn":
      return /* @__PURE__ */ e($n, { ...r });
    case "chess-rook":
    case "rook":
      return /* @__PURE__ */ e(Xa, { ...r });
    case "chess-bishop":
    case "bishop":
      return /* @__PURE__ */ e(Za, { ...r });
    default:
      return /* @__PURE__ */ e(Wn, { name: n, ...r });
  }
}, ri = Wr(void 0), Ms = ({
  children: t,
  position: r = "bottom-right",
  maxToasts: n = 5
}) => {
  const [i, o] = $([]), l = we(/* @__PURE__ */ new Map()), s = we(0), g = fe((f) => {
    const m = l.current.get(f);
    m && (clearTimeout(m), l.current.delete(f)), o((y) => y.filter((v) => v.id !== f));
  }, []), c = fe(
    (f, m) => {
      if (m <= 0) return;
      const y = l.current.get(f);
      y && clearTimeout(y);
      const v = setTimeout(() => g(f), m);
      l.current.set(f, v);
    },
    [g]
  ), p = fe((f) => {
    const m = l.current.get(f);
    m && (clearTimeout(m), l.current.delete(f));
  }, []), d = fe(
    (f) => {
      const m = typeof f == "string" ? { message: f } : f, y = `eg_toast_${++s.current}`, v = m.duration ?? 4e3, b = {
        id: y,
        message: m.message,
        title: m.title,
        variant: m.variant || "info",
        duration: v
      };
      return o((x) => [...x.slice(-(n - 1)), b]), c(y, v), y;
    },
    [n, c]
  ), u = fe(() => {
    l.current.forEach((f) => clearTimeout(f)), l.current.clear(), o([]);
  }, []);
  ce(() => () => {
    l.current.forEach((f) => clearTimeout(f)), l.current.clear();
  }, []);
  const h = ie(
    () => ({ showToast: d, dismissToast: g, clearToasts: u }),
    [d, g, u]
  );
  return /* @__PURE__ */ a(ri.Provider, { value: h, children: [
    t,
    /* @__PURE__ */ e(
      "div",
      {
        className: `eg-toast-container eg-toast-container--${r}`,
        "aria-live": "polite",
        "aria-atomic": "false",
        children: i.map((f) => /* @__PURE__ */ a(
          "div",
          {
            role: f.variant === "error" ? "alert" : "status",
            className: `eg-toast eg-toast--${f.variant}`,
            onMouseEnter: () => p(f.id),
            onMouseLeave: () => c(f.id, f.duration),
            children: [
              /* @__PURE__ */ a("div", { className: "eg-toast__body", children: [
                f.title && /* @__PURE__ */ e("div", { className: "eg-toast__title", children: f.title }),
                /* @__PURE__ */ e("div", { children: f.message })
              ] }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "eg-toast__close",
                  "aria-label": "Dismiss notification",
                  onClick: () => g(f.id),
                  children: "×"
                }
              )
            ]
          },
          f.id
        ))
      }
    )
  ] });
};
function $s() {
  const t = Tr(ri);
  if (!t)
    throw new Error("useToast must be used within a ToastProvider");
  return t;
}
class _s extends Lt.Component {
  constructor() {
    super(...arguments);
    De(this, "state", { error: null });
    De(this, "handleReset", () => {
      this.setState({ error: null });
    });
    De(this, "handleClearCacheReload", () => {
      try {
        Je.clearCache("ALL");
      } catch {
      }
      typeof window < "u" && window.location.reload();
    });
  }
  static getDerivedStateFromError(n) {
    return { error: n };
  }
  componentDidCatch(n, i) {
    var o, l;
    (l = (o = this.props).onError) == null || l.call(o, n, i);
  }
  render() {
    const { error: n } = this.state;
    if (!n) return this.props.children;
    const { fallback: i, title: o, description: l } = this.props;
    return typeof i == "function" ? i(n, this.handleReset) : i !== void 0 ? i : /* @__PURE__ */ a("div", { role: "alert", className: "eg-error-boundary", children: [
      /* @__PURE__ */ e("h2", { className: "eg-error-boundary__title", children: o || "Something went wrong" }),
      /* @__PURE__ */ e("p", { className: "eg-error-boundary__message", children: l || "An unexpected rendering error occurred. You can retry or clear cached data and reload." }),
      /* @__PURE__ */ a("div", { className: "eg-error-boundary__actions", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "eg-error-boundary__btn eg-error-boundary__btn--primary",
            onClick: this.handleReset,
            children: "Try Again"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "eg-error-boundary__btn",
            onClick: this.handleClearCacheReload,
            children: "Clear Cache & Reload"
          }
        )
      ] })
    ] });
  }
}
const rr = ({
  width: t = "100%",
  height: r = 16,
  circle: n = !1,
  className: i = "",
  style: o
}) => /* @__PURE__ */ e(
  "span",
  {
    "aria-hidden": "true",
    className: `eg-skeleton ${n ? "eg-skeleton--circle" : ""} ${i}`.trim(),
    style: { width: t, height: r, ...o }
  }
), Ws = ({
  lines: t = 3,
  showImage: r = !1,
  className: n = ""
}) => /* @__PURE__ */ a("div", { className: `eg-skeleton-card ${n}`.trim(), role: "status", "aria-label": "Loading content", children: [
  r && /* @__PURE__ */ e(rr, { height: 160 }),
  /* @__PURE__ */ e(rr, { width: "72%", height: 20 }),
  Array.from({ length: t }).map((i, o) => /* @__PURE__ */ e(rr, { width: o === t - 1 ? "55%" : "100%", height: 14 }, o))
] }), Ts = ({
  rows: t = 5,
  columns: r = 4,
  className: n = ""
}) => /* @__PURE__ */ e("div", { className: `eg-skeleton-table ${n}`.trim(), role: "status", "aria-label": "Loading table", children: Array.from({ length: t }).map((i, o) => /* @__PURE__ */ e(
  "div",
  {
    className: "eg-skeleton-table__row",
    style: { gridTemplateColumns: `repeat(${r}, minmax(0, 1fr))` },
    children: Array.from({ length: r }).map((l, s) => /* @__PURE__ */ e(rr, { height: o === 0 ? 22 : 16 }, s))
  },
  o
)) }), Es = ({
  items: t,
  isOpen: r,
  onOpenChange: n,
  enableShortcut: i = !0,
  placeholder: o = "Search commands, pages, or docs...",
  emptyMessage: l = "No matching commands found."
}) => {
  const [s, g] = $(!1), [c, p] = $(""), [d, u] = $(0), h = r !== void 0 ? r : s, f = (b) => {
    r === void 0 && g(b), n == null || n(b), b || (p(""), u(0));
  };
  ce(() => {
    if (!i) return;
    const b = (x) => {
      (x.ctrlKey || x.metaKey) && x.key.toLowerCase() === "k" && (x.preventDefault(), f(!h));
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [i, h]);
  const m = ie(() => {
    const b = c.trim().toLowerCase();
    return b ? t.filter((x) => [
      x.label,
      x.description || "",
      x.group || "",
      ...x.keywords || []
    ].join(" ").toLowerCase().includes(b)) : t;
  }, [t, c]);
  ce(() => {
    u(0);
  }, [c, h]);
  const y = (b) => {
    f(!1), b.onSelect();
  };
  return /* @__PURE__ */ a(Nt, { isOpen: h, onClose: () => f(!1), ariaLabel: "Command palette", maxWidth: "580px", children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "text",
        className: "eg-cmd-input",
        placeholder: o,
        value: c,
        onChange: (b) => p(b.target.value),
        onKeyDown: (b) => {
          if (m.length !== 0) {
            if (b.key === "ArrowDown")
              b.preventDefault(), u((x) => (x + 1) % m.length);
            else if (b.key === "ArrowUp")
              b.preventDefault(), u((x) => (x - 1 + m.length) % m.length);
            else if (b.key === "Enter") {
              b.preventDefault();
              const x = m[d];
              x && y(x);
            }
          }
        },
        "aria-label": "Search commands"
      }
    ),
    /* @__PURE__ */ e("div", { className: "eg-cmd-list", role: "listbox", "aria-label": "Command results", children: m.length === 0 ? /* @__PURE__ */ e("div", { className: "eg-cmd-empty", children: l }) : m.map((b, x) => {
      const w = x > 0 ? m[x - 1].group : void 0, S = b.group && b.group !== w;
      return /* @__PURE__ */ a(Lt.Fragment, { children: [
        S && /* @__PURE__ */ e("div", { className: "eg-cmd-group", children: b.group }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": x === d,
            className: `eg-cmd-item ${x === d ? "eg-cmd-item--active" : ""}`.trim(),
            onMouseEnter: () => u(x),
            onClick: () => y(b),
            children: /* @__PURE__ */ a("span", { children: [
              /* @__PURE__ */ e("span", { children: b.label }),
              b.description && /* @__PURE__ */ e("span", { className: "eg-cmd-item__desc", children: b.description })
            ] })
          }
        )
      ] }, b.id);
    }) })
  ] });
}, Bs = ({
  preset: t = "generic",
  brandLogo: r,
  logoComponent: n,
  logoSize: i,
  logoTheme: o,
  brandTitle: l,
  brandSubtitle: s,
  brandUrl: g = "index.html",
  navLinks: c,
  githubUrl: p,
  currentPath: d = "index.html",
  showForkRibbon: u = !1,
  forkRibbonUrl: h,
  forkRibbonText: f = "FORK ME",
  forkRibbonPosition: m = "right",
  showNotificationBell: y = !0,
  notificationFetchUrl: v,
  notificationStorageKey: b = "notifications_seen_updates",
  showThemeToggle: x = !0,
  showCacheBuster: w = !0,
  quickAction: S,
  customControls: L,
  containerMaxWidth: T = "var(--eg-container-max, min(1536px, 94%))",
  containerPadding: C = "0 clamp(16px, 2.5vw, 32px)",
  onNavigate: R,
  className: _ = "",
  style: H = {}
}) => {
  const [E, F] = $(!1), [q, D] = $(null), Z = we(null);
  ce(() => {
    const M = (G) => {
      Z.current && !Z.current.contains(G.target) && D(null);
    };
    return document.addEventListener("mousedown", M), () => document.removeEventListener("mousedown", M);
  }, []);
  const J = [
    { label: "HOME", href: "index.html" }
  ], B = c && c.length > 0 ? c : J, k = (M, G, ne) => {
    if (!(ne || G.startsWith("http://") || G.startsWith("https://"))) {
      if (G === "#" || G === "javascript:void(0);") {
        M.preventDefault();
        return;
      }
      R && (M.preventDefault(), R(G), F(!1), D(null));
    }
  }, A = (M) => {
    if (M.active) return !0;
    const G = d.replace(/^\/+/, "").split("?")[0].split("#")[0].toLowerCase().replace(/\.html$/, "") || "index", ne = M.href.replace(/^\/+/, "").split("?")[0].split("#")[0].toLowerCase().replace(/\.html$/, "");
    return G === ne || (ne === "index" || ne === "") && (G === "" || G === "index") ? !0 : M.children ? M.children.some((N) => A(N)) : !1;
  };
  return /* @__PURE__ */ a(
    "header",
    {
      className: `eg-header ${_}`,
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
        u && h && /* @__PURE__ */ e(
          "div",
          {
            className: "github-fork-ribbon-wrapper",
            style: {
              position: "absolute",
              top: 0,
              ...m === "right" ? { right: 0 } : { left: 0 },
              width: "115px",
              height: "115px",
              overflow: "hidden",
              zIndex: 10005,
              pointerEvents: "none"
            },
            children: /* @__PURE__ */ a(
              "a",
              {
                href: ve(h, "#", !1),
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
                  ...m === "right" ? { right: "-38px", transform: "rotate(45deg)" } : { left: "-38px", transform: "rotate(-45deg)" },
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
                onMouseEnter: (M) => {
                  M.currentTarget.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)", M.currentTarget.style.color = "#ffffff", M.currentTarget.style.boxShadow = "0 6px 18px rgba(16, 185, 129, 0.5)";
                },
                onMouseLeave: (M) => {
                  M.currentTarget.style.background = "linear-gradient(135deg, #24292e 0%, #161b22 100%)", M.currentTarget.style.color = "#ffffff", M.currentTarget.style.boxShadow = "0 4px 14px rgba(0, 0, 0, 0.45)";
                },
                children: [
                  /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" }) }),
                  f !== "" && /* @__PURE__ */ e("span", { children: f || "FORK ME" })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            className: "eg-header-container",
            style: {
              maxWidth: T,
              margin: "0 auto",
              padding: C
            },
            children: /* @__PURE__ */ a(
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
                  /* @__PURE__ */ e(
                    "div",
                    {
                      className: "eg-header-left-brand",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        flexShrink: 0,
                        marginRight: "20px",
                        marginLeft: u && m === "left" ? "48px" : "0"
                      },
                      children: /* @__PURE__ */ e(
                        "a",
                        {
                          href: g,
                          onClick: (M) => k(M, g),
                          style: { textDecoration: "none", display: "flex", alignItems: "center" },
                          title: l || "Home",
                          children: r || n ? r || n : l ? /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column" }, children: [
                            /* @__PURE__ */ e(
                              "span",
                              {
                                style: {
                                  fontWeight: 800,
                                  fontSize: "20px",
                                  letterSpacing: "-0.3px",
                                  color: "var(--eg-text-primary, #0f172a)"
                                },
                                children: l
                              }
                            ),
                            s && /* @__PURE__ */ e(
                              "span",
                              {
                                style: {
                                  fontSize: "11px",
                                  color: "var(--eg-text-muted, #94a3b8)",
                                  fontWeight: 500
                                },
                                children: s
                              }
                            )
                          ] }) : /* @__PURE__ */ e(Nn, { size: i || 56, theme: o || "auto", mainText: "APP" })
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ e(
                    "nav",
                    {
                      ref: Z,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "20px"
                      },
                      className: "eg-desktop-nav",
                      children: B.map((M) => {
                        const G = A(M), ne = M.children && M.children.length > 0, N = q === M.label;
                        return ne ? /* @__PURE__ */ a("div", { style: { position: "relative" }, children: [
                          /* @__PURE__ */ a(
                            "button",
                            {
                              type: "button",
                              onClick: () => D(N ? null : M.label),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                background: "transparent",
                                border: "none",
                                color: G ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #475569)",
                                fontWeight: G ? 700 : 600,
                                fontSize: "13.5px",
                                padding: "8px 6px",
                                cursor: "pointer",
                                borderBottom: G ? "2px solid var(--eg-color-primary, #10b981)" : "2px solid transparent",
                                letterSpacing: "0.5px"
                              },
                              children: [
                                M.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: M.icon }),
                                /* @__PURE__ */ e("span", { children: M.label }),
                                /* @__PURE__ */ e("span", { style: { fontSize: "10px", transform: N ? "rotate(180deg)" : "none", transition: "transform 0.15s ease" }, children: "▼" })
                              ]
                            }
                          ),
                          N && /* @__PURE__ */ e(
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
                              children: M.children.map((W) => {
                                const z = A(W);
                                return /* @__PURE__ */ a(
                                  "a",
                                  {
                                    href: ve(W.href),
                                    target: W.external ? "_blank" : void 0,
                                    rel: W.external ? "noopener noreferrer" : void 0,
                                    onClick: (Y) => k(Y, W.href, W.external),
                                    style: {
                                      padding: "8px 12px",
                                      borderRadius: "6px",
                                      textDecoration: "none",
                                      fontSize: "13px",
                                      fontWeight: z ? 700 : 500,
                                      color: z ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-primary, #0f172a)",
                                      background: z ? "rgba(16, 185, 129, 0.12)" : "transparent",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                      gap: "8px",
                                      transition: "all 0.15s ease"
                                    },
                                    onMouseEnter: (Y) => {
                                      z || (Y.currentTarget.style.background = "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))");
                                    },
                                    onMouseLeave: (Y) => {
                                      z || (Y.currentTarget.style.background = "transparent");
                                    },
                                    children: [
                                      /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                                        W.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: W.icon }),
                                        /* @__PURE__ */ e("span", { children: W.label })
                                      ] }),
                                      W.external && /* @__PURE__ */ e("span", { style: { fontSize: "11px", opacity: 0.7 }, children: "↗" })
                                    ]
                                  },
                                  W.label
                                );
                              })
                            }
                          )
                        ] }, M.label) : /* @__PURE__ */ a(
                          "a",
                          {
                            href: ve(M.href),
                            target: M.external ? "_blank" : void 0,
                            rel: M.external ? "noopener noreferrer" : void 0,
                            onClick: (W) => k(W, M.href, M.external),
                            style: M.highlight ? {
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
                              color: G ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #475569)",
                              textDecoration: "none",
                              fontWeight: G ? 700 : 600,
                              fontSize: "13.5px",
                              padding: "8px 6px",
                              borderBottom: G ? "2px solid var(--eg-color-primary, #10b981)" : "2px solid transparent",
                              transition: "all 0.15s ease",
                              letterSpacing: "0.5px"
                            },
                            children: [
                              M.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: M.icon }),
                              /* @__PURE__ */ e("span", { children: M.label })
                            ]
                          },
                          M.href
                        );
                      })
                    }
                  ),
                  /* @__PURE__ */ a(
                    "div",
                    {
                      className: "eg-header-right-controls",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        flexShrink: 0,
                        marginLeft: "20px",
                        marginRight: u && m === "right" ? "48px" : "0"
                      },
                      children: [
                        y && /* @__PURE__ */ e(
                          Di,
                          {
                            onNavigate: R,
                            fetchUrl: v,
                            storageKey: b
                          }
                        ),
                        S,
                        p && /* @__PURE__ */ e(
                          "a",
                          {
                            href: p,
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
                            children: /* @__PURE__ */ e("svg", { width: "18", height: "18", viewBox: "0 0 16 16", fill: "currentColor", children: /* @__PURE__ */ e("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" }) })
                          }
                        ),
                        x && /* @__PURE__ */ e(kn, {}),
                        w && /* @__PURE__ */ e("span", { className: "eg-header-control-desktop-only", children: /* @__PURE__ */ e(rn, {}) }),
                        L,
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: () => F(!E),
                            className: "eg-mobile-toggle",
                            "aria-label": "Toggle navigation menu",
                            "aria-expanded": E,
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
                            children: /* @__PURE__ */ e("span", { style: { fontSize: "18px" }, children: E ? "✕" : "☰" })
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
        /* @__PURE__ */ e("style", { children: `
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
        E && /* @__PURE__ */ a(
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
              B.map((M) => {
                const G = A(M);
                return M.children && M.children.length > 0 ? /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column", gap: "4px" }, children: [
                  /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "var(--eg-text-muted, #94a3b8)", padding: "6px 0" }, children: [
                    M.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: M.icon }),
                    /* @__PURE__ */ e("span", { children: M.label })
                  ] }),
                  M.children.map((N) => /* @__PURE__ */ a(
                    "a",
                    {
                      href: ve(N.href),
                      onClick: (W) => k(W, N.href, N.external),
                      style: {
                        padding: "8px 12px",
                        borderRadius: "6px",
                        textDecoration: "none",
                        color: A(N) ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-primary, #0f172a)",
                        fontWeight: 600,
                        fontSize: "14px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                      },
                      children: [
                        N.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: N.icon }),
                        /* @__PURE__ */ e("span", { children: N.label })
                      ]
                    },
                    N.label
                  ))
                ] }, M.label) : /* @__PURE__ */ a(
                  "a",
                  {
                    href: ve(M.href),
                    onClick: (N) => k(N, M.href, M.external),
                    style: M.highlight ? {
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
                      color: G ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-primary, #0f172a)",
                      background: G ? "rgba(16, 185, 129, 0.12)" : "transparent",
                      fontWeight: 600,
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    },
                    children: [
                      M.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: M.icon }),
                      /* @__PURE__ */ e("span", { children: M.label })
                    ]
                  },
                  M.href
                );
              }),
              /* @__PURE__ */ a(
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
                    w && /* @__PURE__ */ e(rn, {}),
                    p && /* @__PURE__ */ a(
                      "a",
                      {
                        href: ve(p),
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
                          /* @__PURE__ */ e("span", { children: "GitHub Repository" }),
                          /* @__PURE__ */ e("span", { children: "↗" })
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
}, Ds = ({
  preset: t = "generic",
  brandLogo: r,
  logoComponent: n,
  logoSize: i = 96,
  logoTheme: o = "dark",
  brandTitle: l,
  brandSubtitle: s,
  aboutText: g,
  aboutReadMoreUrl: c = "about",
  socialLinks: p,
  socialAlignment: d = "left",
  contactAlignment: u = "left",
  followLabel: h = "Follow",
  contactLabel: f = "Contact",
  contactButtonText: m = "Send Message",
  contactUrl: y = "contact",
  sections: v,
  copyrightText: b,
  privacyPolicyUrl: x = "privacypolicy",
  developedByText: w,
  developedByUrl: S,
  developedByPrefix: L,
  showBackToTop: T = !1,
  containerMaxWidth: C = "var(--eg-container-max, min(1536px, 94%))",
  containerPadding: R = "0 clamp(16px, 2.5vw, 32px)",
  onNavigate: _,
  className: H = "",
  style: E = {}
}) => {
  const [F, q] = $(g || "");
  ce(() => {
    if (g) return;
    let B = !0;
    return Je.getPageContent("about").then((k) => {
      if (!B || !k) return;
      const A = (G) => {
        if (!G) return "";
        try {
          if (typeof document < "u") {
            const ne = document.createElement("div");
            return ne.innerHTML = G, ne.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((W) => W.remove()), (ne.textContent || ne.innerText || "").replace(/\s+/g, " ").replace(/^ABOUT\s*[^:\n-]+\s*[:-]?\s*/i, "").trim();
          }
        } catch {
        }
        return G.replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi, "").replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").replace(/^ABOUT\s*[^:\n-]+\s*[:-]?\s*/i, "").trim();
      };
      let M = A(k.title || "");
      if (!M && k.content && (M = A(k.content)), M) {
        let G = M;
        if (M.length > 135) {
          const ne = M.slice(0, 135), N = ne.lastIndexOf(" ");
          G = (N > 0 ? ne.slice(0, N) : ne).trim() + "...";
        }
        q(G);
      }
    }), () => {
      B = !1;
    };
  }, [g, t]);
  const D = (B, k, A) => {
    A || k.startsWith("http://") || k.startsWith("https://") || _ && (B.preventDefault(), _(k));
  }, Z = v || [], J = (/* @__PURE__ */ new Date()).getFullYear();
  return /* @__PURE__ */ a(
    "footer",
    {
      className: `eg-footer ${H}`,
      style: {
        background: "var(--eg-bg-footer, #1e2229)",
        color: "var(--eg-text-footer, #cbd5e1)",
        borderTop: "1px solid var(--eg-border-footer, rgba(255, 255, 255, 0.08))",
        padding: "52px 20px 24px",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        ...E
      },
      children: [
        /* @__PURE__ */ a(
          "div",
          {
            style: {
              maxWidth: C,
              margin: "0 auto",
              padding: R
            },
            children: [
              /* @__PURE__ */ a(
                "div",
                {
                  className: "eg-footer-grid",
                  style: {
                    gap: "40px",
                    marginBottom: "40px"
                  },
                  children: [
                    /* @__PURE__ */ a("div", { className: "eg-footer-col eg-footer-col-about", children: [
                      /* @__PURE__ */ e("div", { style: { marginBottom: "14px" }, children: r || n ? r || n : l ? /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ e("span", { style: { fontSize: "20px", fontWeight: 800, color: "var(--eg-text-footer-title, #ffffff)" }, children: l }),
                        s && /* @__PURE__ */ e("span", { style: { fontSize: "11px", color: "var(--eg-text-footer-muted, #94a3b8)" }, children: s })
                      ] }) : /* @__PURE__ */ e(Nn, { size: i, theme: o || "dark", mainText: "APP" }) }),
                      /* @__PURE__ */ a(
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
                            /* @__PURE__ */ e("span", { children: F }),
                            c && /* @__PURE__ */ a(Ne, { children: [
                              " ",
                              /* @__PURE__ */ e(
                                "a",
                                {
                                  href: c,
                                  onClick: (B) => D(B, c),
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
                    p && !v ? /* @__PURE__ */ a(Ne, { children: [
                      /* @__PURE__ */ a(
                        "div",
                        {
                          className: "eg-footer-col eg-footer-col-social",
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: d === "center" ? "center" : d === "right" ? "flex-end" : "flex-start",
                            textAlign: d
                          },
                          children: [
                            /* @__PURE__ */ e(
                              "h4",
                              {
                                style: {
                                  fontSize: "14px",
                                  fontWeight: 700,
                                  color: "var(--eg-text-footer-title, #ffffff)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.8px",
                                  margin: "0 0 16px",
                                  textAlign: d,
                                  width: "100%"
                                },
                                children: h
                              }
                            ),
                            /* @__PURE__ */ e(
                              "div",
                              {
                                className: "eg-footer-social-wrap",
                                style: {
                                  display: "flex",
                                  gap: "10px",
                                  justifyContent: d === "center" ? "center" : d === "right" ? "flex-end" : "flex-start",
                                  flexWrap: "wrap"
                                },
                                children: (p || []).map((B) => /* @__PURE__ */ e(
                                  "a",
                                  {
                                    href: ve(B.url),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    title: B.name,
                                    "aria-label": B.name,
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
                                    onMouseEnter: (k) => {
                                      k.currentTarget.style.color = "#10b981", k.currentTarget.style.borderColor = "#10b981", k.currentTarget.style.background = "rgba(16, 185, 129, 0.15)";
                                    },
                                    onMouseLeave: (k) => {
                                      k.currentTarget.style.color = "var(--eg-text-footer, #cbd5e1)", k.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)", k.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                                    },
                                    children: B.icon || /* @__PURE__ */ e(Wn, { name: B.name, size: 18 })
                                  },
                                  B.name
                                ))
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ a(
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
                            /* @__PURE__ */ e(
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
                                children: f
                              }
                            ),
                            /* @__PURE__ */ a(
                              "a",
                              {
                                href: y,
                                onClick: (B) => D(B, y),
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
                                onMouseEnter: (B) => {
                                  B.currentTarget.style.background = "#10b981", B.currentTarget.style.color = "#064e3b";
                                },
                                onMouseLeave: (B) => {
                                  B.currentTarget.style.background = "rgba(16, 185, 129, 0.15)", B.currentTarget.style.color = "#10b981";
                                },
                                children: [
                                  /* @__PURE__ */ e("span", { children: "✉" }),
                                  /* @__PURE__ */ e("span", { children: m })
                                ]
                              }
                            )
                          ]
                        }
                      )
                    ] }) : Z.map((B) => /* @__PURE__ */ a("div", { className: "eg-footer-col", children: [
                      /* @__PURE__ */ e(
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
                          children: B.title
                        }
                      ),
                      B.customContent ? B.customContent : B.links ? /* @__PURE__ */ e("ul", { style: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }, children: B.links.map((k) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a(
                        "a",
                        {
                          href: ve(k.href),
                          target: k.external ? "_blank" : void 0,
                          rel: k.external ? "noopener noreferrer" : void 0,
                          onClick: (A) => D(A, k.href, k.external),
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
                            k.icon && /* @__PURE__ */ e("span", { style: { display: "inline-flex", alignItems: "center" }, children: k.icon }),
                            /* @__PURE__ */ e("span", { children: k.label }),
                            k.external && "↗"
                          ]
                        }
                      ) }, k.label)) }) : null
                    ] }, B.title))
                  ]
                }
              ),
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ e("div", { children: b || `© ${J} ${l || "Application"}. All rights reserved.` }),
                    /* @__PURE__ */ a("div", { style: { display: "flex", gap: "14px", alignItems: "center" }, children: [
                      /* @__PURE__ */ e(
                        "a",
                        {
                          href: x,
                          onClick: (B) => D(B, x),
                          style: { color: "inherit", textDecoration: "none" },
                          children: "Privacy Policy"
                        }
                      ),
                      w && /* @__PURE__ */ a(Ne, { children: [
                        /* @__PURE__ */ e("span", { children: "•" }),
                        /* @__PURE__ */ a("span", { children: [
                          L ? `${L} ` : "Developed By: ",
                          /* @__PURE__ */ e(
                            "a",
                            {
                              href: S,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              style: { color: "var(--eg-color-primary, #10b981)", textDecoration: "none" },
                              children: w
                            }
                          )
                        ] })
                      ] })
                    ] }),
                    T && /* @__PURE__ */ e(to, { variant: t === "mchess" ? "accent" : "primary" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e("style", { children: `
        .eg-footer-grid {
          display: grid;
          grid-template-columns: ${p && !v ? "minmax(280px, 1.3fr) 1fr 1fr" : "repeat(auto-fit, minmax(220px, 1fr))"};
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
}, Rs = ({
  slides: t,
  intervalMs: r = 5e3,
  autoPlay: n = !0,
  className: i = "",
  onButtonClick: o
}) => {
  const s = t || [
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
  ], [g, c] = $(0);
  ce(() => {
    if (!n || s.length <= 1) return;
    const u = setInterval(() => {
      c((h) => (h + 1) % s.length);
    }, r);
    return () => clearInterval(u);
  }, [n, s.length, r]);
  const p = s[g], d = `crystal-theme-${p.crystalThemeIndex || g % 6 + 1}`;
  return /* @__PURE__ */ a(
    "div",
    {
      id: "mainContentHeaderslide",
      className: `eg-image-slider ${d} ${i}`,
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
        /* @__PURE__ */ a("div", { style: { maxWidth: "780px", zIndex: 2, animation: "egSliderFade 0.6s ease" }, children: [
          p.badge && /* @__PURE__ */ e(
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
              children: p.badge
            }
          ),
          /* @__PURE__ */ e(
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
              children: p.title
            }
          ),
          p.subtitle && /* @__PURE__ */ e(
            "p",
            {
              style: {
                fontSize: "var(--eg-text-lg, 1.15rem)",
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.9)",
                margin: "0 auto 28px",
                maxWidth: "620px"
              },
              children: p.subtitle
            }
          ),
          p.buttonLabel && /* @__PURE__ */ a(
            "a",
            {
              href: ve(p.buttonHref),
              onClick: (u) => {
                o && (u.preventDefault(), o(p));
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
                p.buttonLabel,
                " →"
              ]
            }
          )
        ] }),
        s.length > 1 && /* @__PURE__ */ e(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "16px",
              display: "flex",
              gap: "8px",
              zIndex: 3
            },
            children: s.map((u, h) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => c(h),
                "aria-label": `Go to slide ${h + 1}`,
                style: {
                  width: h === g ? "28px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: h === g ? "#ffffff" : "rgba(255, 255, 255, 0.4)",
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
        /* @__PURE__ */ e("style", { children: `
        @keyframes egSliderFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` })
      ]
    }
  );
}, js = ({
  children: t,
  narrow: r = !1,
  wide: n = !1,
  fluid: i = !1,
  className: o = "",
  style: l
}) => /* @__PURE__ */ e(
  "div",
  {
    className: `eg-container ${i ? "eg-container--fluid" : n ? "eg-container--wide" : r ? "eg-container--narrow" : "eg-container--default"} ${o}`,
    style: l,
    children: t
  }
), zs = ({
  children: t,
  id: r,
  className: n = "",
  style: i,
  padded: o = !0
}) => /* @__PURE__ */ e(
  "section",
  {
    id: r,
    className: `eg-section ${o ? "eg-section--padded" : "eg-section--unpadded"} ${n}`,
    style: i,
    children: t
  }
), Hs = ({
  title: t,
  subtitle: r,
  badge: n,
  className: i = "",
  style: o
}) => /* @__PURE__ */ a(
  "div",
  {
    className: `eg-page-header ${i}`,
    style: o,
    children: [
      n && /* @__PURE__ */ e("span", { className: "eg-page-header__badge", children: n }),
      /* @__PURE__ */ e("h1", { className: "eg-page-header__title", children: t }),
      r && /* @__PURE__ */ e("p", { className: "eg-page-header__subtitle", children: r })
    ]
  }
), on = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%231e293b'/><text x='50%' y='63%' font-family='sans-serif' font-weight='bold' font-size='38' fill='%2338bdf8' text-anchor='middle'>APP</text></svg>", Qa = ({ product: t, onSelect: r }) => {
  const [n, i] = $(!1), o = Je.resolveProductVersion(t), l = (u) => {
    if (!u || typeof u != "string" || !u.trim()) return on;
    let h = u.trim();
    return h.startsWith("../../assets/") ? h = "/" + h.slice(6) : h.startsWith("./assets/") ? h = "/" + h.slice(2) : h.startsWith("assets/") ? h = "/" + h : h.startsWith("./img/") ? h = "/assets/" + h.slice(2) : h.startsWith("img/") && (h = "/assets/" + h), h;
  }, s = (u, h) => {
    if (!u) return null;
    let f = h, m = "#", y = "";
    if (typeof u == "string")
      m = u;
    else if (typeof u == "object" && u !== null) {
      const b = u;
      if (b.label && b.url)
        f = String(b.label), m = String(b.url);
      else {
        const x = ["sametab", "target", "icon", "class", "btnclass", "rel"];
        for (const [w, S] of Object.entries(b))
          if (!x.includes(w.toLowerCase()) && typeof S == "string") {
            f = w, m = S;
            break;
          }
      }
      b.icon && typeof b.icon == "string" && (y = b.icon);
    }
    if (!m || m === "#") return null;
    const v = m.startsWith("http://") || m.startsWith("https://");
    return {
      label: f,
      url: ve(m),
      isExternal: v,
      icon: y
    };
  }, g = s(
    t.button1,
    t.product_type === "WebApp" ? "Launch" : "View Details"
  ) || (t.webapp_link ? { label: "Launch", url: ve(t.webapp_link), isExternal: !0 } : null), c = s(
    t.button2,
    t.attach_upload_file_1 ? "Download" : "Source Code"
  ), p = g && (g.label.toUpperCase().includes("DETAIL") || g.url.includes("title=") || g.url.includes("id=") || !g.isExternal);
  return /* @__PURE__ */ a(
    "article",
    {
      className: "eg-product-card",
      onClick: (u) => {
        const h = u.target;
        h.closest("a") || h.closest("button") || r && r(t);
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
        cursor: r ? "pointer" : "default"
      },
      onMouseEnter: (u) => {
        u.currentTarget.style.transform = "translateY(-4px)", u.currentTarget.style.boxShadow = "var(--eg-shadow-md, 0 8px 24px rgba(0, 0, 0, 0.12))", u.currentTarget.style.borderColor = "var(--eg-color-primary, #10b981)";
      },
      onMouseLeave: (u) => {
        u.currentTarget.style.transform = "translateY(0)", u.currentTarget.style.boxShadow = "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))", u.currentTarget.style.borderColor = "var(--eg-border-default, rgba(0, 0, 0, 0.1))";
      },
      children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ e(
                  "img",
                  {
                    src: l(t.icon || t.imageUrl || t.image),
                    alt: t.title || t.name || "App icon",
                    onError: (u) => {
                      u.currentTarget.onerror = null, u.currentTarget.src = on;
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
                /* @__PURE__ */ a("div", { style: { flex: "1 1 auto", minWidth: 0 }, children: [
                  /* @__PURE__ */ a(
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
                        /* @__PURE__ */ e(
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
                            children: t.title || t.name
                          }
                        ),
                        /* @__PURE__ */ a("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", flexShrink: 0 }, children: [
                          t.category && /* @__PURE__ */ e(Xe, { variant: "neutral", size: "sm", children: t.category }),
                          /* @__PURE__ */ a(Xe, { variant: "primary", size: "sm", children: [
                            "v",
                            o
                          ] })
                        ] })
                      ]
                    }
                  ),
                  t.subtitle && /* @__PURE__ */ e("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)", fontWeight: 500, display: "block", marginTop: "2px" }, children: t.subtitle })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e(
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
              children: t.short_description || t.description
            }
          )
        ] }),
        /* @__PURE__ */ a(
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
              /* @__PURE__ */ a("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", flex: "1 1 auto" }, children: [
                g && (p && r ? /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => r(t),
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
                    children: g.label
                  }
                ) : /* @__PURE__ */ e(
                  "a",
                  {
                    href: g.url,
                    target: g.isExternal ? "_blank" : void 0,
                    rel: g.isExternal ? "noopener noreferrer" : void 0,
                    onClick: (u) => {
                      !g.isExternal && r && (u.preventDefault(), r(t));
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
                    children: g.label
                  }
                )),
                c && /* @__PURE__ */ e(
                  "a",
                  {
                    href: c.url,
                    target: c.isExternal ? "_blank" : void 0,
                    rel: c.isExternal ? "noopener noreferrer" : void 0,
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
                    children: c.label
                  }
                )
              ] }),
              /* @__PURE__ */ e(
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
                  children: /* @__PURE__ */ a("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                    /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" }),
                    /* @__PURE__ */ e("circle", { cx: "6", cy: "12", r: "3" }),
                    /* @__PURE__ */ e("circle", { cx: "18", cy: "19", r: "3" }),
                    /* @__PURE__ */ e("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                    /* @__PURE__ */ e("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e(
          Br,
          {
            isOpen: n,
            onClose: () => i(!1),
            title: t.title || t.name || "Application",
            description: t.short_description || t.description
          }
        )
      ]
    }
  );
}, Ps = ({ products: t, onSelect: r }) => /* @__PURE__ */ e("div", { className: "eg-product-grid", children: t.map((n) => /* @__PURE__ */ e(Qa, { product: n, onSelect: r }, n.id)) }), an = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%231e293b'/><text x='50%' y='63%' font-family='sans-serif' font-weight='bold' font-size='38' fill='%2338bdf8' text-anchor='middle'>APP</text></svg>", Fs = ({
  product: t,
  onBack: r,
  backLabel: n = "← Back to all applications",
  customActions: i,
  className: o = "",
  style: l
}) => {
  const [s, g] = $(!1), c = Je.resolveProductVersion(t), p = (y) => {
    if (!y || typeof y != "string" || !y.trim()) return an;
    let v = y.trim();
    return v.startsWith("../../assets/") ? v = "/" + v.slice(6) : v.startsWith("./assets/") ? v = "/" + v.slice(2) : v.startsWith("assets/") ? v = "/" + v : v.startsWith("./img/") ? v = "/assets/" + v.slice(2) : v.startsWith("img/") && (v = "/assets/" + v), v;
  }, u = (() => {
    const y = [], v = (w, S) => {
      if (!w) return null;
      let L = S, T = "#", C = "";
      if (typeof w == "string")
        T = w;
      else if (typeof w == "object" && w !== null) {
        const H = w;
        if (H.label && H.url)
          L = String(H.label), T = String(H.url);
        else {
          const E = ["sametab", "target", "icon", "class", "btnclass", "rel"];
          for (const [F, q] of Object.entries(H))
            if (!E.includes(F.toLowerCase()) && typeof q == "string") {
              L = F, T = q;
              break;
            }
        }
        H.icon && typeof H.icon == "string" && (C = H.icon);
      }
      if (!T || T === "#") return null;
      const R = L.toUpperCase().trim();
      if (R === "VIEW DETAILS" || R === "DETAILS" || R === "VIEW APP" || T.includes(`title=${t.slug}`) || T.includes(`id=${t.id}`))
        return null;
      const _ = T.startsWith("http://") || T.startsWith("https://");
      return {
        label: L,
        url: ve(T),
        isExternal: _,
        icon: C
      };
    }, b = v(
      t.button1,
      t.product_type === "WebApp" ? "Launch WebApp" : "Open Website"
    );
    b && y.push(b);
    const x = v(t.button2, "Download");
    return x && y.push(x), y.length === 0 && t.webapp_link && y.push({
      label: "Launch Application",
      url: ve(t.webapp_link),
      isExternal: !0
    }), y;
  })(), f = (t.full_description || t.description || t.short_description || "No detailed description available.").replace(/\.\.\/\.\.\/assets\//g, "/assets/").replace(/\.\/assets\//g, "/assets/"), m = Mt(
    f.includes("<") ? f : `<p>${f.replace(/\n\n+/g, "</p><p>")}</p>`
  );
  return /* @__PURE__ */ a(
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
        ...l
      },
      children: [
        /* @__PURE__ */ a(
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
              /* @__PURE__ */ e(
                "img",
                {
                  src: p(t.icon || t.imageUrl || t.image),
                  alt: t.title || t.name || "Application Icon",
                  onError: (y) => {
                    y.currentTarget.onerror = null, y.currentTarget.src = an;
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
              /* @__PURE__ */ a("div", { style: { flex: "1 1 300px", minWidth: 0 }, children: [
                /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }, children: [
                  /* @__PURE__ */ e(
                    "h1",
                    {
                      style: {
                        margin: 0,
                        fontSize: "clamp(1.5rem, 3vw, 2rem)",
                        fontWeight: 700,
                        color: "var(--eg-text-primary, #0f172a)",
                        lineHeight: 1.25
                      },
                      children: t.title || t.name
                    }
                  ),
                  /* @__PURE__ */ a("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" }, children: [
                    t.category && /* @__PURE__ */ e(Xe, { variant: "neutral", size: "sm", children: t.category }),
                    t.product_type && /* @__PURE__ */ e(Xe, { variant: "neutral", size: "sm", children: t.product_type }),
                    /* @__PURE__ */ a(Xe, { variant: "primary", size: "sm", children: [
                      "v",
                      c
                    ] })
                  ] })
                ] }),
                t.subtitle && /* @__PURE__ */ e(
                  "p",
                  {
                    style: {
                      margin: "0 0 12px 0",
                      fontSize: "14px",
                      color: "var(--eg-text-muted, #64748b)",
                      fontWeight: 500
                    },
                    children: t.subtitle
                  }
                ),
                /* @__PURE__ */ a("div", { style: { display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px" }, children: [
                  u.map((y, v) => /* @__PURE__ */ a(
                    "a",
                    {
                      href: y.url,
                      target: y.isExternal ? "_blank" : void 0,
                      rel: y.isExternal ? "noopener noreferrer" : void 0,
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
                        backgroundColor: v === 0 ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-subtle, rgba(0, 0, 0, 0.05))",
                        color: v === 0 ? "#ffffff" : "var(--eg-text-primary, #0f172a)",
                        border: v === 0 ? "1px solid transparent" : "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.15))",
                        boxShadow: v === 0 ? "0 4px 12px rgba(16, 185, 129, 0.3)" : "none"
                      },
                      children: [
                        /* @__PURE__ */ e("span", { children: y.label }),
                        y.isExternal && /* @__PURE__ */ a("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: [
                          /* @__PURE__ */ e("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
                          /* @__PURE__ */ e("polyline", { points: "15 3 21 3 21 9" }),
                          /* @__PURE__ */ e("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
                        ] })
                      ]
                    },
                    v
                  )),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      onClick: () => g(!0),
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
                        /* @__PURE__ */ a("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                          /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ e("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ e("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ e("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ e("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] }),
                        /* @__PURE__ */ e("span", { children: "Share" })
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("style", { children: `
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
        /* @__PURE__ */ e(
          "div",
          {
            className: "eg-product-detail-body",
            dangerouslySetInnerHTML: { __html: m },
            style: {
              fontSize: "15px",
              lineHeight: 1.7,
              color: "var(--eg-text-primary, #0f172a)"
            }
          }
        ),
        i && /* @__PURE__ */ e("div", { style: { marginTop: "24px" }, children: i }),
        /* @__PURE__ */ e(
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
            children: r ? /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: r,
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
                children: /* @__PURE__ */ e("span", { children: n })
              }
            ) : /* @__PURE__ */ e(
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
                children: /* @__PURE__ */ e("span", { children: n })
              }
            )
          }
        ),
        /* @__PURE__ */ e(
          Br,
          {
            isOpen: s,
            onClose: () => g(!1),
            title: t.title || t.name || "Application",
            description: t.description || t.short_description,
            imageUrl: t.imageUrl || t.iconUrl || void 0
          }
        )
      ]
    }
  );
};
function ln(t) {
  if (!t) return "";
  let r = t.replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, "");
  r = r.replace(/<!--\[endif\]-->/gi, "");
  const n = r.split(`
`);
  let i = !1;
  return n.map((l) => l.trim().startsWith("```") ? (i = !i, l) : (i || (l = l.replace(/^(\s*\d+\.)\s+\d+\.\s*/, "$1 "), l = l.replace(/^(\s*\d+\.)\s+\d+\.\*\*/, "$1 **"), l = l.replace(/\u00a0/g, " "), l = l.replace(/\*\*([^\*\n]+?)\*\*/g, (s, g) => {
    const c = g.trim();
    if (!c) return s;
    const p = /^\s/.test(g) ? " " : "", d = /\s$/.test(g) ? " " : "";
    return p + "**" + c + "**" + d;
  }), l = l.replace(new RegExp("(?<!\\*)\\*([^\\*\\n]+?)\\*(?!\\*)", "g"), (s, g) => {
    const c = g.trim();
    if (!c) return s;
    const p = /^\s/.test(g) ? " " : "", d = /\s$/.test(g) ? " " : "";
    return p + "*" + c + "*" + d;
  })), l)).join(`
`);
}
const Hr = ({
  content: t,
  url: r,
  metadata: n = {},
  title: i,
  author: o,
  date: l,
  category: s,
  tags: g,
  readingTime: c,
  imageUrl: p,
  description: d,
  short_description: u,
  textAlign: h = "justify",
  onBack: f,
  backLabel: m = "Back",
  showShare: y = !0,
  shareUrl: v,
  showRaw: b = !0,
  showToc: x = !1,
  showReadingProgress: w = !1,
  headerExtra: S,
  footerExtra: L,
  className: T = "",
  style: C
}) => {
  const [R, _] = $(""), [H, E] = $(!!(r && !t)), [F, q] = $(null), [D, Z] = $(!1), [J, B] = $(!1), [k, A] = $(!1), [M, G] = $(0), ne = we(null);
  ce(() => {
    if (!w || typeof window > "u") return;
    const O = () => {
      const re = document.documentElement, de = window.scrollY || re.scrollTop, pe = Math.max(1, re.scrollHeight - window.innerHeight);
      G(Math.min(100, Math.max(0, de / pe * 100)));
    };
    return O(), window.addEventListener("scroll", O, { passive: !0 }), () => window.removeEventListener("scroll", O);
  }, [w]), ce(() => {
    if (!r || t) return;
    let O = !0;
    return E(!0), q(null), fetch(r).then((re) => {
      if (!re.ok) throw new Error(`Failed to load markdown: HTTP ${re.status}`);
      return re.text();
    }).then((re) => {
      O && (_(re), E(!1));
    }).catch((re) => {
      O && (q(re instanceof Error ? re.message : String(re)), E(!1));
    }), () => {
      O = !1;
    };
  }, [r, t]);
  const { parsedMeta: N, markdownBody: W } = ie(() => {
    const O = t !== void 0 ? t : R, { meta: re, body: de } = Lr(O);
    return { parsedMeta: re, markdownBody: de };
  }, [t, R]), z = i || n.title || n.heading || N.title || N.heading || "", Y = o || n.author || N.author || "", j = l || n.date || N.date || N.createdAt || "", P = s || n.category || N.category || (Array.isArray(N.tags) && N.tags.length > 0 ? N.tags[0] : "") || "", V = ie(() => g && g.length > 0 ? g : n.tags && n.tags.length > 0 ? n.tags : Array.isArray(N.tags) ? N.tags : typeof N.tags == "string" ? [N.tags] : [], [g, n.tags, N.tags]), U = p || n.output_image || n.imageUrl || N.output_image || N.imageUrl || "", ee = d || u || n.short_description || n.description || (typeof N.short_description == "string" ? N.short_description : void 0) || (typeof N.description == "string" ? N.description : void 0) || "", ae = v || (typeof window < "u" ? window.location.href : ""), xe = ie(() => U ? U.startsWith("http://") || U.startsWith("https://") ? U : typeof window < "u" ? `${window.location.origin}/${U.replace(/^\//, "")}` : U : "", [U]), le = async () => {
    const O = ee && ee.trim() && ee.trim() !== z.trim() ? `${z} - ${ee.trim()}` : z;
    if (typeof navigator < "u" && typeof navigator.share == "function")
      try {
        await navigator.share({
          title: z,
          text: O,
          url: ae
        });
        return;
      } catch (re) {
        if (re && re.name === "AbortError")
          return;
      }
    Z(!0);
  }, oe = ie(() => ln(W), [W]), ue = ie(() => {
    if (!ee.trim()) return "";
    try {
      const O = nr.parseInline(ln(ee));
      return Mt(O);
    } catch {
      return Mt(ee);
    }
  }, [ee]), te = ie(() => {
    if (c) return c;
    if (n.readingTime) return n.readingTime;
    if (N.readingTime) return N.readingTime;
    const O = (oe || "").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(O / 200))} min read`;
  }, [c, n.readingTime, N.readingTime, oe]), Q = ie(() => oe.trim() ? ir(oe) : "", [oe]), se = ie(() => !x || !oe ? [] : Sn(oe, [2, 3]), [x, oe]);
  return ce(() => {
    ne.current && In(ne.current);
  }, [Q]), H ? /* @__PURE__ */ e("div", { style: { textAlign: "center", padding: "60px 20px", color: "var(--eg-text-muted, #94a3b8)" }, children: /* @__PURE__ */ e("p", { style: { fontSize: "15px", fontWeight: 600 }, children: "Loading document..." }) }) : F ? /* @__PURE__ */ a(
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
        /* @__PURE__ */ e("p", { style: { fontWeight: 700, margin: "0 0 6px" }, children: "Failed to load Markdown document" }),
        /* @__PURE__ */ e("p", { style: { fontSize: "13.5px", margin: 0 }, children: F }),
        f && /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: f,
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
              m
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ a(
    "article",
    {
      className: `eg-markdown-viewer ${T}`,
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "var(--eg-radius-lg, 14px)",
        padding: "clamp(16px, 3.5vw, 36px)",
        boxShadow: "var(--eg-shadow-sm, 0 1px 4px rgba(0, 0, 0, 0.06))",
        boxSizing: "border-box",
        maxWidth: "100%",
        overflow: "hidden",
        ...C
      },
      children: [
        w && /* @__PURE__ */ e(
          "div",
          {
            className: "eg-reading-progress",
            role: "progressbar",
            "aria-valuenow": Math.round(M),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-label": "Reading progress",
            style: {
              position: "fixed",
              top: 0,
              left: 0,
              height: "3px",
              width: `${M}%`,
              background: "var(--eg-color-primary, #10b981)",
              zIndex: 1e4,
              transition: "width 80ms linear",
              pointerEvents: "none"
            }
          }
        ),
        /* @__PURE__ */ a(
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
              f ? /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: f,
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
                    /* @__PURE__ */ e("span", { children: "←" }),
                    /* @__PURE__ */ e("span", { children: m })
                  ]
                }
              ) : /* @__PURE__ */ e("div", {}),
              /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                y && /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    onClick: le,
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
                      /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                        /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" }),
                        /* @__PURE__ */ e("circle", { cx: "6", cy: "12", r: "3" }),
                        /* @__PURE__ */ e("circle", { cx: "18", cy: "19", r: "3" }),
                        /* @__PURE__ */ e("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                        /* @__PURE__ */ e("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                      ] }),
                      /* @__PURE__ */ e("span", { children: "Share" })
                    ]
                  }
                ),
                b && /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    onClick: () => B(!0),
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
                      /* @__PURE__ */ a("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                        /* @__PURE__ */ e("polyline", { points: "16 18 22 12 16 6" }),
                        /* @__PURE__ */ e("polyline", { points: "8 6 2 12 8 18" })
                      ] }),
                      /* @__PURE__ */ e("span", { children: "View Raw" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        (z || P || Y || j) && /* @__PURE__ */ a(
          "header",
          {
            style: {
              marginBottom: "28px",
              borderBottom: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.08))",
              paddingBottom: "20px"
            },
            children: [
              (P || V.length > 0) && /* @__PURE__ */ a("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }, children: [
                P && /* @__PURE__ */ e(Xe, { variant: "neutral", size: "sm", children: P }),
                V.filter((O) => O.toLowerCase() !== P.toLowerCase()).map((O) => /* @__PURE__ */ a(Xe, { variant: "neutral", size: "sm", children: [
                  "#",
                  O
                ] }, O))
              ] }),
              z && /* @__PURE__ */ e(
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
                  children: z
                }
              ),
              /* @__PURE__ */ a(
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
                    Y && /* @__PURE__ */ a("span", { children: [
                      "By ",
                      /* @__PURE__ */ e("strong", { children: Y })
                    ] }),
                    Y && j && /* @__PURE__ */ e("span", { children: "•" }),
                    j && /* @__PURE__ */ e("span", { children: j }),
                    te && /* @__PURE__ */ a(Ne, { children: [
                      /* @__PURE__ */ e("span", { children: "•" }),
                      /* @__PURE__ */ e("span", { children: te })
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        U && /* @__PURE__ */ e(
          "div",
          {
            style: {
              marginBottom: "28px",
              borderRadius: "10px",
              overflow: "hidden",
              maxHeight: "420px",
              background: "var(--eg-bg-canvas, #f8fafc)"
            },
            children: /* @__PURE__ */ e(
              "img",
              {
                src: ve(U),
                alt: z || "Featured",
                style: { width: "100%", height: "auto", display: "block", objectFit: "contain" },
                onError: (O) => {
                  O.currentTarget.parentElement.style.display = "none";
                }
              }
            )
          }
        ),
        ue && /* @__PURE__ */ e(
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
            dangerouslySetInnerHTML: { __html: ue }
          }
        ),
        se.length > 0 && /* @__PURE__ */ a(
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
              /* @__PURE__ */ e(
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
              /* @__PURE__ */ e("ul", { style: { margin: 0, paddingLeft: "18px", listStyleType: "disc" }, children: se.map((O) => /* @__PURE__ */ e(
                "li",
                {
                  style: {
                    marginLeft: O.level === 3 ? "16px" : "0",
                    marginBottom: "4px",
                    fontSize: "13.5px"
                  },
                  children: /* @__PURE__ */ e(
                    "a",
                    {
                      href: `#${O.id}`,
                      onClick: (re) => {
                        re.preventDefault();
                        const de = document.getElementById(O.id);
                        de && (de.scrollIntoView({ behavior: "smooth", block: "start" }), typeof window < "u" && window.history.replaceState && window.history.replaceState(null, "", `#${O.id}`));
                      },
                      style: { color: "var(--eg-color-primary, #b8860b)", textDecoration: "none" },
                      children: O.text
                    }
                  )
                },
                O.id
              )) })
            ]
          }
        ),
        S,
        /* @__PURE__ */ e("style", { children: `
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
        /* @__PURE__ */ e(
          "div",
          {
            ref: ne,
            className: "eg-article-markdown-body",
            dangerouslySetInnerHTML: { __html: Q }
          }
        ),
        L,
        f && /* @__PURE__ */ e("div", { style: { marginTop: "36px", paddingTop: "20px", borderTop: "1px solid var(--eg-border-subtle, rgba(0,0,0,0.08))" }, children: /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: f,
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
              /* @__PURE__ */ e("span", { children: "←" }),
              /* @__PURE__ */ e("span", { children: m })
            ]
          }
        ) }),
        y && /* @__PURE__ */ e(
          Br,
          {
            isOpen: D,
            onClose: () => Z(!1),
            title: z,
            url: ae,
            description: ee,
            imageUrl: xe
          }
        ),
        b && J && /* @__PURE__ */ e(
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
            onClick: () => B(!1),
            children: /* @__PURE__ */ a(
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
                onClick: (O) => O.stopPropagation(),
                children: [
                  /* @__PURE__ */ a(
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
                        /* @__PURE__ */ a("span", { children: [
                          "Raw Markdown Source (",
                          z || "Document",
                          ")"
                        ] }),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: () => B(!1),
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
                  /* @__PURE__ */ e("div", { style: { flex: 1, padding: "16px", overflowY: "auto" }, children: /* @__PURE__ */ e(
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
                      value: oe
                    }
                  ) }),
                  /* @__PURE__ */ a(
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
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: () => B(!1),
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
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: async () => {
                              try {
                                await navigator.clipboard.writeText(oe), A(!0), setTimeout(() => A(!1), 2e3);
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
                            children: k ? "Copied!" : "Copy Markdown"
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
}, Os = Hr, sn = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 120' fill='none'><rect width='200' height='120' fill='%231e293b'/><path d='M60 40h80M60 60h60M60 80h40' stroke='%2394a3b8' stroke-width='4' stroke-linecap='round'/><circle cx='155' cy='75' r='12' fill='%2338bdf8' opacity='0.7'/></svg>", el = ({
  post: t,
  onSelect: r,
  showExcerpt: n = !1,
  fallbackImageUrl: i,
  className: o = "",
  style: l
}) => {
  const s = t.output_image || t.imageUrl || i || sn, g = t.category || (t.tags && t.tags.length > 0 ? t.tags[0] : "General"), c = t.short_description || t.description || "";
  return /* @__PURE__ */ a(
    "article",
    {
      className: `eg-blog-card ${o}`,
      onClick: () => r && r(t),
      style: {
        background: "var(--eg-bg-surface, #ffffff)",
        border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
        borderRadius: "var(--eg-radius-lg, 12px)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: r ? "pointer" : "default",
        transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
        boxShadow: "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))",
        ...l
      },
      onMouseEnter: (p) => {
        r && (p.currentTarget.style.transform = "translateY(-3px)", p.currentTarget.style.boxShadow = "var(--eg-shadow-md, 0 8px 24px rgba(0, 0, 0, 0.12))", p.currentTarget.style.borderColor = "var(--eg-color-primary, #b8860b)");
      },
      onMouseLeave: (p) => {
        r && (p.currentTarget.style.transform = "translateY(0)", p.currentTarget.style.boxShadow = "var(--eg-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08))", p.currentTarget.style.borderColor = "var(--eg-border-default, rgba(0, 0, 0, 0.1))");
      },
      children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { style: { width: "100%", height: "180px", overflow: "hidden", background: "var(--eg-bg-canvas, #f1f5f9)" }, children: /* @__PURE__ */ e(
            "img",
            {
              src: s,
              alt: t.title,
              loading: "lazy",
              onError: (p) => {
                p.currentTarget.onerror = null, p.currentTarget.src = i || sn;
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
          /* @__PURE__ */ a("div", { style: { padding: "20px 20px 16px" }, children: [
            /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginBottom: "10px" }, children: [
              /* @__PURE__ */ e(Xe, { variant: "neutral", size: "sm", children: g }),
              /* @__PURE__ */ e("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)", fontWeight: 500 }, children: t.date })
            ] }),
            /* @__PURE__ */ e(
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
                children: t.title
              }
            ),
            n && c && /* @__PURE__ */ e(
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
                children: c
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a(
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
              /* @__PURE__ */ e("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)" }, children: t.readingTime || "2 min read" }),
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ e("span", { children: "Read more" }),
                    /* @__PURE__ */ e("span", { children: "→" })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}, Vs = ({
  post: t,
  onBack: r,
  textAlign: n = "justify",
  showToc: i = !0,
  showShare: o = !0,
  shareUrl: l,
  className: s = "",
  style: g
}) => {
  const c = Gi(t), p = l || (typeof window < "u" ? `${window.location.origin}${window.location.pathname.endsWith(".html") ? "/blog.html" : "/blog"}?title=${c}` : ""), d = t.output_image || t.imageUrl || `assets/img/blog/id${t.id}.webp`;
  return /* @__PURE__ */ e(
    Hr,
    {
      content: t.content || t.full_description,
      url: !t.content && !t.full_description ? `data/blog/id${t.id}.md` : void 0,
      description: t.short_description || t.description,
      textAlign: n,
      showToc: i,
      showShare: o,
      shareUrl: p,
      imageUrl: d,
      metadata: {
        id: t.id,
        title: t.title || t.heading,
        author: t.author,
        date: t.date,
        category: t.category,
        tags: t.tags,
        readingTime: t.readingTime,
        imageUrl: d,
        output_image: d,
        short_description: t.short_description || t.description,
        description: t.description || t.short_description
      },
      onBack: r,
      backLabel: "Back to Blog Articles",
      className: s,
      style: g
    }
  );
}, Us = ({
  categories: t,
  recentPosts: r,
  selectedCategory: n,
  searchQuery: i = "",
  onSearchChange: o,
  onCategorySelect: l,
  onPostSelect: s
}) => /* @__PURE__ */ a("aside", { className: "eg-blog-sidebar", style: { display: "flex", flexDirection: "column", gap: "24px" }, children: [
  o && /* @__PURE__ */ a(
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
        /* @__PURE__ */ e(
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
        /* @__PURE__ */ e(
          "input",
          {
            id: "sidebarSearchInput",
            type: "text",
            placeholder: "search blog here",
            value: i,
            onChange: (g) => o(g.target.value),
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
  t && t.length > 0 && /* @__PURE__ */ a(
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
        /* @__PURE__ */ e(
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
        /* @__PURE__ */ a("ul", { style: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }, children: [
          /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => l && l(null),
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
              children: /* @__PURE__ */ e("span", { children: "All Topics" })
            }
          ) }),
          t.map((g) => {
            const c = (n == null ? void 0 : n.toLowerCase()) === g.name.toLowerCase();
            return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: () => l && l(g.name),
                style: {
                  width: "100%",
                  textAlign: "left",
                  background: c ? "var(--eg-bg-subtle, rgba(0, 0, 0, 0.06))" : "transparent",
                  border: "none",
                  borderRadius: "6px",
                  padding: "7px 10px",
                  fontSize: "13.5px",
                  fontWeight: c ? 700 : 500,
                  color: c ? "var(--eg-color-primary, #b8860b)" : "var(--eg-text-primary, #0f172a)",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                },
                children: [
                  /* @__PURE__ */ e("span", { children: g.name }),
                  /* @__PURE__ */ e(
                    "span",
                    {
                      style: {
                        fontSize: "11px",
                        background: "var(--eg-bg-subtle, rgba(0, 0, 0, 0.06))",
                        padding: "2px 7px",
                        borderRadius: "999px",
                        color: "var(--eg-text-muted, #64748b)"
                      },
                      children: g.count
                    }
                  )
                ]
              }
            ) }, g.name);
          })
        ] })
      ]
    }
  ),
  r && r.length > 0 && /* @__PURE__ */ a(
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
        /* @__PURE__ */ e(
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
        /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "12px" }, children: r.slice(0, 5).map((g) => /* @__PURE__ */ e(
          "div",
          {
            onClick: () => s && s(g),
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
              cursor: s ? "pointer" : "default",
              textDecoration: "none"
            },
            children: /* @__PURE__ */ a("div", { style: { flex: "1 1 auto" }, children: [
              /* @__PURE__ */ e(
                "h5",
                {
                  style: {
                    margin: "0 0 4px",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--eg-text-primary, #0f172a)",
                    lineHeight: 1.35
                  },
                  children: g.title
                }
              ),
              /* @__PURE__ */ e("span", { style: { fontSize: "11.5px", color: "var(--eg-text-muted, #94a3b8)" }, children: g.date })
            ] })
          },
          g.id
        )) })
      ]
    }
  )
] }), Gs = ({
  posts: t,
  pageSize: r = 6,
  currentPage: n,
  showExcerpt: i = !1,
  fallbackImageUrl: o,
  onPageChange: l,
  onSelectPost: s
}) => {
  const [g, c] = $(1), p = n !== void 0 ? n : g, d = Math.max(1, Math.ceil(t.length / r)), u = (m) => {
    const y = Math.max(1, Math.min(d, m));
    l ? l(y) : c(y);
  }, h = ie(() => {
    const m = (p - 1) * r;
    return t.slice(m, m + r);
  }, [t, p, r]), f = ie(() => {
    if (d <= 5)
      return Array.from({ length: d }, (y, v) => v + 1);
    const m = [];
    return p <= 3 ? m.push(1, 2, 3, "...", d) : p >= d - 2 ? m.push(1, "...", d - 2, d - 1, d) : m.push(1, "...", p, "...", d), m;
  }, [d, p]);
  return /* @__PURE__ */ a("div", { children: [
    h.length === 0 ? /* @__PURE__ */ e("div", { style: { padding: "60px 20px", textAlign: "center", color: "var(--eg-text-muted, #94a3b8)" }, children: "No articles match your criteria." }) : /* @__PURE__ */ e(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
          gap: "clamp(16px, 2.5vw, 24px)"
        },
        children: h.map((m) => /* @__PURE__ */ e(
          el,
          {
            post: m,
            showExcerpt: i,
            fallbackImageUrl: o,
            onSelect: s
          },
          m.id
        ))
      }
    ),
    d > 1 && /* @__PURE__ */ a(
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
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: p === 1,
              onClick: () => u(p - 1),
              style: {
                padding: "7px 12px",
                borderRadius: "6px",
                border: "1px solid var(--eg-border-default, rgba(0,0,0,0.12))",
                background: "var(--eg-bg-surface, #ffffff)",
                color: "var(--eg-text-primary, #0f172a)",
                fontSize: "13px",
                fontWeight: 600,
                cursor: p === 1 ? "not-allowed" : "pointer",
                opacity: p === 1 ? 0.5 : 1
              },
              children: "« Prev"
            }
          ),
          f.map((m, y) => {
            if (m === "...")
              return /* @__PURE__ */ e(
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
                `ellipsis-${y}`
              );
            const v = Number(m), b = v === p;
            return /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => u(v),
                style: {
                  minWidth: "34px",
                  height: "34px",
                  padding: "0 8px",
                  borderRadius: "6px",
                  border: b ? "1px solid var(--eg-color-primary, #b8860b)" : "1px solid var(--eg-border-default, rgba(0,0,0,0.12))",
                  background: b ? "var(--eg-color-primary, #b8860b)" : "var(--eg-bg-surface, #ffffff)",
                  color: b ? "#ffffff" : "var(--eg-text-primary, #0f172a)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer"
                },
                children: v
              },
              v
            );
          }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: p === d,
              onClick: () => u(p + 1),
              style: {
                padding: "7px 12px",
                borderRadius: "6px",
                border: "1px solid var(--eg-border-default, rgba(0,0,0,0.12))",
                background: "var(--eg-bg-surface, #ffffff)",
                color: "var(--eg-text-primary, #0f172a)",
                fontSize: "13px",
                fontWeight: 600,
                cursor: p === d ? "not-allowed" : "pointer",
                opacity: p === d ? 0.5 : 1
              },
              children: "Next »"
            }
          )
        ]
      }
    )
  ] });
};
function tl(t) {
  if (t == null || isNaN(t) || t <= 0) return "";
  const r = ["B", "KB", "MB", "GB"], n = Math.floor(Math.log(t) / Math.log(1024));
  return `${(t / Math.pow(1024, n)).toFixed(n === 0 ? 0 : 1)} ${r[n] || "MB"}`;
}
function rl(t) {
  if (!t) return "Recent";
  try {
    const r = new Date(t);
    return isNaN(r.getTime()) ? t : r.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  } catch {
    return t;
  }
}
function nl(t) {
  const r = t.toLowerCase();
  return r.endsWith(".exe") || r.endsWith(".msi") || r.endsWith(".zip") && (r.includes("win") || r.includes("windows")) ? "windows" : r.endsWith(".appimage") || r.endsWith(".tar.gz") || r.endsWith(".deb") || r.endsWith(".rpm") ? "linux" : r.endsWith(".dmg") || r.endsWith(".zip") && (r.includes("mac") || r.includes("darwin")) ? "macos" : r.includes("checksum") || r.includes("sha256") || r.endsWith(".txt") || r.endsWith(".asc") ? "checksum" : r.endsWith(".zip") ? "windows" : "other";
}
function il(t) {
  if (!t) return [];
  const r = t.split(/\r?\n/), n = [];
  for (const i of r) {
    const o = i.trim(), l = o.match(/^[-*•]\s+(.*)$/) || o.match(/^\d+\.\s+(.*)$/);
    if (l && l[1]) {
      const s = l[1].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim();
      s.length > 5 && !s.startsWith("http") && n.push(s);
    }
    if (n.length >= 8) break;
  }
  return n;
}
function ol(t) {
  const r = (t || "").trim().toUpperCase();
  return r.includes("ENHANC") ? "ENHANCEMENT" : r.includes("OPT") ? "OPTIMIZATION" : r.includes("FEAT") ? "FEATURE" : r.includes("BUG") || r.includes("FIX") || r.includes("REPAIR") ? "BUG-FIX" : r.includes("SEC") ? "SECURITY" : r.includes("APP") ? "APP" : r.includes("MAINT") ? "MAINTENANCE" : "ENHANCEMENT";
}
async function cn(t, r = {}) {
  const n = t.replace(/^https?:\/\/github\.com\//, "").replace(/\/$/, ""), i = n.replace(/[^a-zA-Z0-9_-]/g, "_"), o = r.cacheKey || `eg_gh_releases_${i}`, l = `${o}_time`, s = `eg_gh_ratelimit_${i}`, g = r.cacheTtlMs ?? 15 * 60 * 1e3;
  if (!r.forceRefresh && typeof window < "u") {
    try {
      const c = localStorage.getItem(l), p = localStorage.getItem(o);
      if (c && p && Date.now() - Number(c) < g) {
        const d = JSON.parse(p);
        if (Array.isArray(d) && d.length > 0)
          return d;
      }
    } catch {
    }
    try {
      const c = localStorage.getItem(s);
      if (c && Date.now() < Number(c)) {
        const p = localStorage.getItem(o);
        if (p) {
          const d = JSON.parse(p);
          if (Array.isArray(d) && d.length > 0) return d;
        }
      }
    } catch {
    }
  }
  try {
    const c = await fetch(`https://api.github.com/repos/${n}/releases`, {
      headers: { Accept: "application/vnd.github.v3+json" }
    });
    if (c.ok) {
      const p = await c.json();
      if (Array.isArray(p)) {
        const u = (r.filterPrereleases ? p.filter((h) => !h.prerelease) : p).map((h, f) => {
          const m = h.tag_name || "", y = m.replace(/^v/, ""), v = il(h.body), b = Array.isArray(h.assets) ? h.assets.map((S) => {
            const L = nl(S.name), T = S.name.toLowerCase().endsWith(".exe") || S.name.toLowerCase().endsWith(".msi") || S.name.toLowerCase().endsWith(".dmg") || S.name.toLowerCase().endsWith(".appimage"), C = S.name.toLowerCase().endsWith(".zip") || S.name.toLowerCase().endsWith(".tar.gz");
            return {
              name: S.name,
              size: S.size,
              browser_download_url: S.browser_download_url,
              contentType: S.content_type,
              platform: L,
              isInstaller: T,
              isArchive: C
            };
          }) : [], x = n.split("/")[1] || n, w = (h.body || "").replace(/<!--[\s\S]*?-->/g, "").trim();
          return {
            id: String(h.id || m),
            version: y,
            title: h.name || `${x} ${m}`,
            date: rl(h.published_at || h.created_at),
            timestamp: h.published_at ? new Date(h.published_at).getTime() : Date.now(),
            type: "release",
            category: f === 0 ? "FEATURE" : "ENHANCEMENT",
            badge: f === 0 ? "Latest Release" : "Release",
            description: w ? w.slice(0, 260) + (w.length > 260 ? "..." : "") : `Official GitHub release for ${x} ${m}.`,
            highlights: v,
            link: h.html_url,
            linkText: "View on GitHub →",
            rawBody: w,
            assets: b,
            htmlUrl: h.html_url,
            isLatest: f === 0,
            prerelease: h.prerelease
          };
        });
        if (typeof window < "u" && u.length > 0)
          try {
            localStorage.setItem(o, JSON.stringify(u)), localStorage.setItem(l, String(Date.now())), localStorage.removeItem(s);
          } catch {
          }
        return u;
      }
    } else if ((c.status === 403 || c.status === 429) && typeof window < "u")
      try {
        localStorage.setItem(s, String(Date.now() + 15 * 60 * 1e3));
      } catch {
      }
  } catch (c) {
    console.warn(`[updatesService] Live GitHub releases fetch failed for ${n}:`, c);
  }
  if (typeof window < "u")
    try {
      const c = localStorage.getItem(o);
      if (c) {
        const p = JSON.parse(c);
        if (Array.isArray(p) && p.length > 0) return p;
      }
    } catch {
    }
  return [];
}
async function dn(t, r = {}) {
  try {
    const n = r.forceRefresh ? `${t}${t.includes("?") ? "&" : "?"}_t=${Date.now()}` : t, i = await fetch(n);
    if (!i.ok)
      throw new Error(`Failed to fetch updates JSON: HTTP ${i.status}`);
    const o = await i.json();
    return (Array.isArray(o) ? o : o && Array.isArray(o.updates) ? o.updates : []).map((s, g) => {
      const c = String(s.id || `update-${g}`), p = (s.type || "website").toLowerCase(), d = ol(s.category || s.badge), u = typeof s.link == "string" && s.link.startsWith("http");
      let h = "Release Notes →";
      return p === "app" ? h = u ? "Open Application ↗" : "Open Application →" : p === "website" && (h = "Release Notes →"), {
        id: c,
        version: s.version ? String(s.version).replace(/^v/, "") : void 0,
        title: s.title || `Update ${c}`,
        date: s.date || "Recent",
        type: p,
        category: d,
        icon: s.icon || (d === "BUG-FIX" ? "tool" : d === "FEATURE" ? "star" : d === "OPTIMIZATION" ? "speedometer" : d === "APP" ? "grid" : "sparkles"),
        badge: s.badge || (g === 0 ? "New" : void 0),
        description: s.description || "",
        highlights: Array.isArray(s.highlights) ? s.highlights : void 0,
        link: s.link || "#",
        linkText: s.linkText || h,
        target: s.target,
        rawBody: s.rawBody || s.description,
        isLatest: g === 0
      };
    });
  } catch (n) {
    return console.warn(`[updatesService] Failed to load updates JSON from ${t}:`, n), [];
  }
}
async function al(t) {
  const { updatesUrl: r, githubRepo: n, preferGitHub: i = !1, cacheTtlMs: o, forceRefresh: l } = t;
  if (i && n) {
    const s = await cn(n, { cacheTtlMs: o, forceRefresh: l });
    return s.length > 0 ? s : r ? dn(r, { forceRefresh: l }) : [];
  }
  if (r) {
    const s = await dn(r, { forceRefresh: l });
    if (s.length > 0) return s;
  }
  return n ? cn(n, { cacheTtlMs: o, forceRefresh: l }) : [];
}
function ll(t, r) {
  const n = (t || r || "").toLowerCase();
  return n.includes("enhanc") || n.includes("spark") ? /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }),
    /* @__PURE__ */ e("path", { d: "M20 3v4" }),
    /* @__PURE__ */ e("path", { d: "M22 5h-4" }),
    /* @__PURE__ */ e("path", { d: "M4 17v2" }),
    /* @__PURE__ */ e("path", { d: "M5 18H3" })
  ] }) : n.includes("opt") || n.includes("speed") || n.includes("gauge") ? /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("path", { d: "m12 14 4-4" }),
    /* @__PURE__ */ e("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
  ] }) : n.includes("feat") || n.includes("star") ? /* @__PURE__ */ e("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }) }) : n.includes("bug") || n.includes("fix") || n.includes("tool") || n.includes("wrench") ? /* @__PURE__ */ e("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }) }) : n.includes("app") || n.includes("grid") ? /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1.5" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1.5" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1.5" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1.5" })
  ] }) : n.includes("sec") || n.includes("shield") ? /* @__PURE__ */ e("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }) }) : /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("line", { x1: "12", y1: "16", x2: "12", y2: "12" }),
    /* @__PURE__ */ e("line", { x1: "12", y1: "8", x2: "12.01", y2: "8" })
  ] });
}
function sl(t) {
  const r = (t || "").toUpperCase();
  return r.includes("ENHANC") ? { color: "#0284c7", bg: "rgba(2, 132, 199, 0.12)", border: "rgba(2, 132, 199, 0.28)" } : r.includes("OPT") ? { color: "#2563eb", bg: "rgba(37, 99, 235, 0.12)", border: "rgba(37, 99, 235, 0.28)" } : r.includes("FEAT") ? { color: "#d97706", bg: "rgba(217, 119, 6, 0.12)", border: "rgba(217, 119, 6, 0.28)" } : r.includes("BUG") || r.includes("FIX") ? { color: "#059669", bg: "rgba(5, 150, 105, 0.12)", border: "rgba(5, 150, 105, 0.28)" } : r.includes("SEC") ? { color: "#dc2626", bg: "rgba(220, 38, 38, 0.12)", border: "rgba(220, 38, 38, 0.28)" } : r.includes("APP") ? { color: "#7c3aed", bg: "rgba(124, 58, 237, 0.12)", border: "rgba(124, 58, 237, 0.28)" } : { color: "#64748b", bg: "rgba(100, 116, 139, 0.12)", border: "rgba(100, 116, 139, 0.28)" };
}
const qs = ({
  updates: t,
  title: r,
  subtitle: n,
  filterTabs: i,
  defaultFilter: o = "all",
  showFilterCounts: l = !0,
  showSearch: s = !0,
  searchPlaceholder: g = "Search updates & releases...",
  onNavigate: c,
  onUpdateClick: p,
  seenStorageKey: d = "eg_seen_updates",
  emptyMessage: u = "No updates found matching your criteria.",
  getActionLabel: h,
  className: f = "",
  style: m = {}
}) => {
  const [y, v] = $(o), [b, x] = $(""), w = ie(() => {
    if (i && i.length > 0) return i;
    const C = t.some((_) => (_.type || "").toLowerCase() === "website"), R = t.some((_) => (_.type || "").toLowerCase() === "app");
    return C || R ? [
      { id: "all", label: "All Updates", filter: () => !0 },
      { id: "website", label: "Website", filter: (_) => (_.type || "").toLowerCase() === "website" },
      { id: "app", label: "Apps", filter: (_) => (_.type || "").toLowerCase() === "app" }
    ] : [{ id: "all", label: "All Updates", filter: () => !0 }];
  }, [i, t]), S = ie(() => {
    const C = {};
    return w.forEach((R) => {
      R.id === "all" ? C[R.id] = t.length : R.filter ? C[R.id] = t.filter(R.filter).length : C[R.id] = t.filter((_) => (_.type || _.category || "").toLowerCase() === R.id.toLowerCase()).length;
    }), C;
  }, [w, t]), L = ie(() => {
    let C = t;
    const R = w.find((_) => _.id === y);
    if (R && R.id !== "all" && (R.filter ? C = C.filter(R.filter) : C = C.filter((_) => (_.type || _.category || "").toLowerCase() === R.id.toLowerCase())), b.trim()) {
      const _ = b.toLowerCase();
      C = C.filter(
        (H) => H.title.toLowerCase().includes(_) || H.version && H.version.toLowerCase().includes(_) || H.description && H.description.toLowerCase().includes(_) || H.category && H.category.toLowerCase().includes(_) || Array.isArray(H.highlights) && H.highlights.some((E) => E.toLowerCase().includes(_))
      );
    }
    return C;
  }, [t, w, y, b]), T = fe(
    (C, R) => {
      if (p && p(R), typeof window < "u" && R.id)
        try {
          const H = localStorage.getItem(d), E = H ? JSON.parse(H) : [];
          E.includes(R.id) || (E.push(R.id), localStorage.setItem(d, JSON.stringify(E)));
        } catch {
        }
      const _ = R.link;
      _ && !_.startsWith("http://") && !_.startsWith("https://") && c && (C.preventDefault(), c(_));
    },
    [c, p, d]
  );
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-updates-timeline-container ${f}`,
      style: {
        maxWidth: "920px",
        margin: "0 auto",
        fontFamily: "var(--eg-font-sans, sans-serif)",
        ...m
      },
      children: [
        (r || n) && /* @__PURE__ */ a("div", { style: { textAlign: "center", marginBottom: "32px" }, children: [
          r && /* @__PURE__ */ e(
            "h1",
            {
              style: {
                fontSize: "var(--eg-text-3xl, 2.2rem)",
                fontWeight: 800,
                color: "var(--eg-text-primary, #0f172a)",
                margin: "0 0 10px",
                letterSpacing: "-0.5px"
              },
              children: r
            }
          ),
          n && /* @__PURE__ */ e(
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
        /* @__PURE__ */ a(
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
              /* @__PURE__ */ e("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" }, role: "tablist", children: w.map((C) => {
                const R = y === C.id, _ = S[C.id];
                return /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": R,
                    onClick: () => v(C.id),
                    style: {
                      padding: "7px 15px",
                      borderRadius: "9999px",
                      fontSize: "13.5px",
                      fontWeight: R ? 700 : 600,
                      border: R ? "1px solid var(--eg-color-primary, #10b981)" : "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))",
                      background: R ? "var(--eg-color-primary, #10b981)" : "transparent",
                      color: R ? "#ffffff" : "var(--eg-text-secondary, #475569)",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.18s ease",
                      boxShadow: R ? "0 2px 8px rgba(16, 185, 129, 0.28)" : "none"
                    },
                    children: [
                      /* @__PURE__ */ e("span", { children: C.label }),
                      l && _ !== void 0 && /* @__PURE__ */ a(
                        "span",
                        {
                          style: {
                            fontSize: "11.5px",
                            opacity: R ? 0.92 : 0.65,
                            fontWeight: 600
                          },
                          children: [
                            "(",
                            _,
                            ")"
                          ]
                        }
                      )
                    ]
                  },
                  C.id
                );
              }) }),
              s && /* @__PURE__ */ a("div", { style: { position: "relative", minWidth: "220px", flex: "1 1 220px", maxWidth: "320px" }, children: [
                /* @__PURE__ */ a(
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
                      /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" }),
                      /* @__PURE__ */ e("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "text",
                    value: b,
                    onChange: (C) => x(C.target.value),
                    placeholder: g,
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
        L.length === 0 && /* @__PURE__ */ a(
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
              /* @__PURE__ */ a("svg", { width: "40", height: "40", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", style: { margin: "0 auto 12px", opacity: 0.5 }, children: [
                /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
                /* @__PURE__ */ e("line", { x1: "8", y1: "12", x2: "16", y2: "12" })
              ] }),
              /* @__PURE__ */ e("p", { style: { margin: 0, fontSize: "15px", fontWeight: 600 }, children: u })
            ]
          }
        ),
        /* @__PURE__ */ a("div", { style: { position: "relative", paddingLeft: "32px" }, children: [
          L.length > 0 && /* @__PURE__ */ e(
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
          L.map((C, R) => {
            const _ = sl(C.category || C.badge), H = ll(C.category, C.icon), E = !!(C.link && C.link.startsWith("http"));
            let F = C.linkText;
            if (h)
              F = h(C);
            else if (!F) {
              const q = (C.type || "").toLowerCase();
              q === "app" ? F = E ? "Open Application ↗" : "Open Application →" : q === "website" ? F = "Release Notes →" : F = E ? "View on GitHub →" : "View Details →";
            }
            return /* @__PURE__ */ a(
              "article",
              {
                id: C.version ? `v-${C.version}` : void 0,
                style: {
                  position: "relative",
                  marginBottom: "36px",
                  zIndex: 1
                },
                children: [
                  /* @__PURE__ */ e(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        left: "-32px",
                        top: "16px",
                        width: "26px",
                        height: "26px",
                        borderRadius: "50%",
                        background: _.bg,
                        color: _.color,
                        border: `2px solid ${_.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 0 4px var(--eg-bg-canvas, #f8fafc)",
                        zIndex: 2
                      },
                      children: /* @__PURE__ */ e("div", { style: { transform: "scale(0.65)" }, children: H })
                    }
                  ),
                  /* @__PURE__ */ a(
                    "div",
                    {
                      style: {
                        background: "var(--eg-bg-surface, #ffffff)",
                        border: C.isLatest ? "1.5px solid var(--eg-color-primary, #10b981)" : "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.08))",
                        borderRadius: "var(--eg-radius-xl, 16px)",
                        padding: "24px 28px",
                        boxShadow: C.isLatest ? "0 6px 20px rgba(16, 185, 129, 0.08)" : "var(--eg-shadow-sm, 0 2px 6px rgba(0, 0, 0, 0.03))",
                        transition: "transform 0.2s ease, box-shadow 0.2s ease"
                      },
                      children: [
                        /* @__PURE__ */ a(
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
                              /* @__PURE__ */ a("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }, children: [
                                /* @__PURE__ */ e(
                                  "span",
                                  {
                                    style: {
                                      padding: "3px 10px",
                                      borderRadius: "6px",
                                      fontSize: "11px",
                                      fontWeight: 700,
                                      textTransform: "uppercase",
                                      letterSpacing: "0.6px",
                                      color: _.color,
                                      background: _.bg,
                                      border: `1px solid ${_.border}`
                                    },
                                    children: C.category || "UPDATE"
                                  }
                                ),
                                C.version && /* @__PURE__ */ a(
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
                                      C.version
                                    ]
                                  }
                                ),
                                C.isLatest && /* @__PURE__ */ e(Xe, { variant: "success", size: "sm", children: "Latest Release" }),
                                C.type && /* @__PURE__ */ a(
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
                                      C.type === "website" ? "Core Website" : C.type === "app" ? "Application" : C.type
                                    ]
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ a(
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
                                    /* @__PURE__ */ a("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                                      /* @__PURE__ */ e("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
                                      /* @__PURE__ */ e("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
                                      /* @__PURE__ */ e("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
                                      /* @__PURE__ */ e("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
                                    ] }),
                                    C.date
                                  ]
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ e(
                          "h3",
                          {
                            style: {
                              fontSize: "1.25rem",
                              fontWeight: 700,
                              color: "var(--eg-text-primary, #0f172a)",
                              margin: "0 0 10px",
                              lineHeight: 1.4
                            },
                            children: C.title
                          }
                        ),
                        C.description && /* @__PURE__ */ e(
                          "p",
                          {
                            style: {
                              fontSize: "14px",
                              color: "var(--eg-text-secondary, #475569)",
                              lineHeight: 1.65,
                              margin: "0 0 16px"
                            },
                            children: C.description
                          }
                        ),
                        Array.isArray(C.highlights) && C.highlights.length > 0 && /* @__PURE__ */ e(
                          "div",
                          {
                            style: {
                              background: "var(--eg-bg-canvas, rgba(0, 0, 0, 0.02))",
                              borderRadius: "8px",
                              padding: "12px 18px",
                              marginBottom: "16px",
                              border: "1px solid var(--eg-border-default, rgba(0, 0, 0, 0.05))"
                            },
                            children: /* @__PURE__ */ e(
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
                                children: C.highlights.map((q, D) => /* @__PURE__ */ e("li", { children: q }, D))
                              }
                            )
                          }
                        ),
                        Array.isArray(C.assets) && C.assets.length > 0 && /* @__PURE__ */ a(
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
                              /* @__PURE__ */ a("span", { style: { fontSize: "12px", fontWeight: 700, color: "var(--eg-text-muted, #94a3b8)" }, children: [
                                "Download Binaries (",
                                C.version ? `v${C.version}` : "Release",
                                "):"
                              ] }),
                              /* @__PURE__ */ e("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px" }, children: C.assets.map((q) => {
                                const D = tl(q.size), J = q.platform === "windows" ? "primary" : q.platform === "checksum" ? "neutral" : "info";
                                return /* @__PURE__ */ e(
                                  "a",
                                  {
                                    href: ve(q.browser_download_url),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    style: { textDecoration: "none" },
                                    children: /* @__PURE__ */ a(Xe, { variant: J, size: "sm", children: [
                                      /* @__PURE__ */ e("span", { children: q.name }),
                                      D && /* @__PURE__ */ a("span", { style: { opacity: 0.75, fontSize: "10.5px" }, children: [
                                        "(",
                                        D,
                                        ")"
                                      ] })
                                    ] })
                                  },
                                  q.name
                                );
                              }) })
                            ]
                          }
                        ),
                        C.link && /* @__PURE__ */ e("div", { style: { display: "flex", justifyContent: "flex-start", marginTop: "12px" }, children: /* @__PURE__ */ e(
                          "a",
                          {
                            href: ve(C.link),
                            target: E ? "_blank" : void 0,
                            rel: E ? "noopener noreferrer" : void 0,
                            onClick: (q) => T(q, C),
                            style: { textDecoration: "none" },
                            children: /* @__PURE__ */ e(Ir, { variant: "secondary", size: "sm", children: F })
                          }
                        ) })
                      ]
                    }
                  )
                ]
              },
              C.id || R
            );
          })
        ] })
      ]
    }
  );
}, Ks = ({
  articles: t,
  defaultArticleId: r,
  syncUrl: n = !1,
  showReadingProgress: i = !1,
  className: o = "",
  style: l = {}
}) => {
  const s = () => {
    var N;
    if (n && typeof window < "u")
      try {
        const W = new URLSearchParams(window.location.search).get("doc");
        if (W && t.some((z) => z.id === W))
          return W;
      } catch {
      }
    return r || ((N = t[0]) == null ? void 0 : N.id) || "";
  }, [g, c] = $(s), [p, d] = $(""), [u, h] = $(0), [f, m] = $(""), [y, v] = $({}), [b, x] = $(!1), [w, S] = $(!1), [L, T] = $(!1), [C, R] = $(null), _ = we(null), H = we(null), E = (N) => {
    H.current && clearTimeout(H.current), R(N), H.current = setTimeout(() => {
      R(null), H.current = null;
    }, 2500);
  };
  ce(() => () => {
    H.current && clearTimeout(H.current);
  }, []), ce(() => {
    const N = () => {
      window.innerWidth > 900 && T(!1);
    };
    return window.addEventListener("resize", N), () => window.removeEventListener("resize", N);
  }, []), ce(() => {
    const N = (W) => {
      W.key === "Escape" && (T(!1), S(!1));
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, []), ce(() => {
    if (L) {
      const N = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = N;
      };
    }
  }, [L]);
  const F = ie(() => {
    const N = {};
    return t.forEach((W) => {
      const z = W.category || "General";
      N[z] || (N[z] = []), N[z].push(W);
    }), N;
  }, [t]), q = t.findIndex((N) => N.id === g), D = t[q] || t[0], Z = q > 0 ? t[q - 1] : null, J = q < t.length - 1 ? t[q + 1] : null, B = ie(() => D != null && D.content ? Sn(D.content, [2, 3]) : [], [D]);
  ce(() => {
    if (!(!n || typeof window > "u" || !g))
      try {
        const N = new URL(window.location.href);
        N.searchParams.get("doc") !== g && (N.searchParams.set("doc", g), window.history.replaceState(null, "", N.toString()));
      } catch {
      }
  }, [n, g]), ce(() => {
    if (!n || typeof window > "u") return;
    const N = () => {
      const W = new URLSearchParams(window.location.search).get("doc");
      W && t.some((z) => z.id === W) && c(W);
    };
    return window.addEventListener("popstate", N), () => window.removeEventListener("popstate", N);
  }, [n, t]);
  const k = ie(() => D != null && D.content ? Mt(ir(D.content)) : "", [D]);
  ce(() => {
    d(""), h(0);
  }, [g]), ce(() => {
    if (!_.current || B.length === 0 || typeof IntersectionObserver > "u")
      return;
    const N = (Y) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(Y) : Y.replace(/[^a-zA-Z0-9_-]/g, "\\$&"), W = B.map((Y) => {
      var j;
      return (j = _.current) == null ? void 0 : j.querySelector(`#${N(Y.id)}`);
    }).filter((Y) => !!Y);
    if (W.length === 0) return;
    const z = new IntersectionObserver(
      (Y) => {
        var P, V;
        const j = Y.filter((U) => U.isIntersecting).sort((U, ee) => U.boundingClientRect.top - ee.boundingClientRect.top);
        (V = (P = j[0]) == null ? void 0 : P.target) != null && V.id && d(j[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0.1 }
    );
    return W.forEach((Y) => z.observe(Y)), () => z.disconnect();
  }, [k, B]), ce(() => {
    if (!i || typeof window > "u") return;
    const N = () => {
      const W = document.documentElement, z = window.scrollY || W.scrollTop, Y = Math.max(1, W.scrollHeight - window.innerHeight);
      h(Math.min(100, Math.max(0, z / Y * 100)));
    };
    return N(), window.addEventListener("scroll", N, { passive: !0 }), () => window.removeEventListener("scroll", N);
  }, [i]), ce(() => {
    In(_.current);
  }, [k, g]);
  const A = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href), E("Documentation link copied to clipboard!");
    } catch {
      E("Failed to copy link.");
    }
  }, M = async () => {
    if (D)
      try {
        await navigator.clipboard.writeText(D.content), x(!0), E("Raw markdown copied to clipboard!"), setTimeout(() => x(!1), 2e3);
      } catch {
        E("Failed to copy raw markdown.");
      }
  }, G = (N) => {
    v((W) => ({ ...W, [N]: !W[N] }));
  }, ne = (N) => /* @__PURE__ */ a(Ne, { children: [
    /* @__PURE__ */ e("div", { style: { marginBottom: "16px" }, children: /* @__PURE__ */ e(
      "input",
      {
        type: "text",
        placeholder: "Search documentation...",
        value: f,
        onChange: (W) => m(W.target.value),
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
    /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: Object.entries(F).map(([W, z]) => {
      const Y = z.filter(
        (P) => P.title.toLowerCase().includes(f.toLowerCase()) || P.category.toLowerCase().includes(f.toLowerCase()) || P.tags && P.tags.some((V) => V.toLowerCase().includes(f.toLowerCase()))
      );
      if (Y.length === 0) return null;
      const j = y[W];
      return /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => G(W),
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
              /* @__PURE__ */ e("span", { children: W }),
              /* @__PURE__ */ e("span", { style: { fontSize: "10px" }, children: j ? "▶" : "▼" })
            ]
          }
        ),
        !j && /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "3px", marginTop: "6px" }, children: Y.map((P) => {
          const V = P.id === g;
          return /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => {
                c(P.id), N && T(!1), window.scrollTo({ top: 0, behavior: "smooth" });
              },
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid transparent",
                background: V ? "rgba(16, 185, 129, 0.12)" : "transparent",
                color: V ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #475569)",
                fontWeight: V ? 600 : 500,
                fontSize: "13px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s ease"
              },
              children: [
                /* @__PURE__ */ e("span", { children: P.title }),
                P.readingTime && /* @__PURE__ */ e("span", { style: { fontSize: "10px", opacity: 0.7 }, children: P.readingTime })
              ]
            },
            P.id
          );
        }) })
      ] }, W);
    }) })
  ] });
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-docs-viewer-root ${o}`.trim(),
      style: l,
      children: [
        i && /* @__PURE__ */ e(
          "div",
          {
            className: "eg-reading-progress",
            role: "progressbar",
            "aria-valuenow": Math.round(u),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-label": "Reading progress",
            style: {
              position: "fixed",
              top: 0,
              left: 0,
              height: "3px",
              width: `${u}%`,
              background: "var(--eg-color-primary, #10b981)",
              zIndex: 1e4,
              transition: "width 80ms linear",
              pointerEvents: "none"
            }
          }
        ),
        L && /* @__PURE__ */ e(
          "div",
          {
            className: "eg-docs-drawer-backdrop",
            onClick: () => T(!1),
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
        /* @__PURE__ */ a(
          "aside",
          {
            className: `eg-docs-mobile-drawer ${L ? "open" : ""}`,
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
              display: L ? "flex" : "none",
              flexDirection: "column",
              overflow: "hidden"
            },
            children: [
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                      /* @__PURE__ */ e("span", { style: { fontSize: "18px" }, children: "📑" }),
                      /* @__PURE__ */ e("span", { style: { fontWeight: 800, fontSize: "15px", color: "var(--eg-text-primary, #0f172a)" }, children: "Documentation" })
                    ] }),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: () => T(!1),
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
              /* @__PURE__ */ a("div", { style: { flex: 1, overflowY: "auto", padding: "16px 18px", boxSizing: "border-box" }, children: [
                ne(!0),
                B.length > 0 && /* @__PURE__ */ a("div", { style: { marginTop: "24px", paddingTop: "16px", borderTop: "1px solid var(--eg-border-subtle, rgba(0, 0, 0, 0.08))" }, children: [
                  /* @__PURE__ */ e(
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
                  /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: B.map((N, W) => /* @__PURE__ */ e(
                    "a",
                    {
                      href: `#${N.id}`,
                      onClick: () => T(!1),
                      style: {
                        fontSize: N.level === 2 ? "12.5px" : "11.5px",
                        padding: "4px 8px",
                        paddingLeft: N.level === 2 ? "8px" : "18px",
                        color: "var(--eg-text-secondary, #64748b)",
                        textDecoration: "none",
                        lineHeight: 1.4,
                        borderRadius: "4px"
                      },
                      children: N.text
                    },
                    W
                  )) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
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
            children: ne(!1)
          }
        ),
        /* @__PURE__ */ e(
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
            children: D ? /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ e("div", { className: "eg-docs-mobile-bar", style: { display: "none", marginBottom: "18px" }, children: /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => T(!0),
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
                    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px", minWidth: 0, overflow: "hidden" }, children: [
                      /* @__PURE__ */ a("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", style: { color: "var(--eg-color-primary, #10b981)", flexShrink: 0 }, children: [
                        /* @__PURE__ */ e("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
                        /* @__PURE__ */ e("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
                        /* @__PURE__ */ e("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
                      ] }),
                      /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "6px", minWidth: 0, overflow: "hidden" }, children: [
                        /* @__PURE__ */ e("span", { style: { fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.6px", color: "var(--eg-text-muted, #94a3b8)", flexShrink: 0, fontWeight: 700 }, children: "Topic:" }),
                        /* @__PURE__ */ e("span", { style: { fontWeight: 700, color: "var(--eg-color-primary, #10b981)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: (D == null ? void 0 : D.title) || "Select Article" })
                      ] })
                    ] }),
                    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: 600, color: "var(--eg-text-secondary, #475569)", flexShrink: 0 }, children: [
                      /* @__PURE__ */ e("span", { children: "Menu" }),
                      /* @__PURE__ */ e("span", { style: { fontSize: "10px" }, children: "▼" })
                    ] })
                  ]
                }
              ) }),
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ a(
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
                          /* @__PURE__ */ e("span", { children: "Docs" }),
                          /* @__PURE__ */ e("span", { children: "/" }),
                          /* @__PURE__ */ e("span", { children: D.category }),
                          /* @__PURE__ */ e("span", { children: "/" }),
                          /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-primary, #10b981)", fontWeight: 600 }, children: D.title })
                        ]
                      }
                    ),
                    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          onClick: A,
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
                            /* @__PURE__ */ a("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ e("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                              /* @__PURE__ */ e("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                            ] }),
                            /* @__PURE__ */ e("span", { children: "Share" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          onClick: () => S(!0),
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
                            /* @__PURE__ */ a("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ e("polyline", { points: "16 18 22 12 16 6" }),
                              /* @__PURE__ */ e("polyline", { points: "8 6 2 12 8 18" })
                            ] }),
                            /* @__PURE__ */ e("span", { children: "View Raw" })
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ e(
                "div",
                {
                  ref: _,
                  className: "eg-markdown-content",
                  dangerouslySetInnerHTML: { __html: k },
                  style: {
                    fontSize: "15.5px",
                    lineHeight: 1.75,
                    color: "var(--eg-text-secondary, #334155)"
                  }
                }
              ),
              /* @__PURE__ */ a(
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
                    Z ? /* @__PURE__ */ a(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          c(Z.id), window.scrollTo({ top: 0, behavior: "smooth" });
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
                          /* @__PURE__ */ e("div", { style: { fontSize: "11px", color: "#94a3b8", textTransform: "uppercase" }, children: "← Previous" }),
                          /* @__PURE__ */ e("div", { style: { fontSize: "13.5px", fontWeight: 700, color: "var(--eg-color-primary, #10b981)" }, children: Z.title })
                        ]
                      }
                    ) : /* @__PURE__ */ e("div", {}),
                    J ? /* @__PURE__ */ a(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          c(J.id), window.scrollTo({ top: 0, behavior: "smooth" });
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
                          /* @__PURE__ */ e("div", { style: { fontSize: "11px", color: "#94a3b8", textTransform: "uppercase" }, children: "Next →" }),
                          /* @__PURE__ */ e("div", { style: { fontSize: "13.5px", fontWeight: 700, color: "var(--eg-color-primary, #10b981)" }, children: J.title })
                        ]
                      }
                    ) : /* @__PURE__ */ e("div", {})
                  ]
                }
              )
            ] }) : /* @__PURE__ */ e("p", { style: { color: "var(--eg-text-muted, #94a3b8)" }, children: "No article selected." })
          }
        ),
        /* @__PURE__ */ a(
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
              /* @__PURE__ */ e(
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
              B.length === 0 ? /* @__PURE__ */ e("span", { style: { fontSize: "12px", color: "#94a3b8" }, children: "Overview" }) : /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: B.map((N, W) => {
                const z = p === N.id;
                return /* @__PURE__ */ e(
                  "a",
                  {
                    href: `#${N.id}`,
                    "aria-current": z ? "location" : void 0,
                    style: {
                      fontSize: N.level === 2 ? "12.5px" : "11.5px",
                      paddingLeft: N.level === 2 ? "8px" : "18px",
                      borderLeft: z ? "2px solid var(--eg-color-primary, #10b981)" : "2px solid transparent",
                      color: z ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #64748b)",
                      fontWeight: z ? 600 : 400,
                      textDecoration: "none",
                      lineHeight: 1.4,
                      transition: "color 0.15s ease, border-color 0.15s ease"
                    },
                    children: N.text
                  },
                  W
                );
              }) })
            ]
          }
        ),
        w && D && /* @__PURE__ */ e(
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
            onClick: () => S(!1),
            children: /* @__PURE__ */ a(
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
                onClick: (N) => N.stopPropagation(),
                children: [
                  /* @__PURE__ */ a(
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
                        /* @__PURE__ */ a("span", { children: [
                          "Raw Markdown Source (",
                          D.title,
                          ")"
                        ] }),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: () => S(!1),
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
                  /* @__PURE__ */ e("div", { style: { flex: 1, padding: "16px", overflowY: "auto" }, children: /* @__PURE__ */ e(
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
                      value: D.content
                    }
                  ) }),
                  /* @__PURE__ */ a(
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
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: () => S(!1),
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
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: M,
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
                            children: b ? "Copied!" : "Copy Markdown"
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
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => T(!0),
            className: "eg-docs-floating-menu-btn",
            "aria-label": "Open documentation topics",
            children: [
              /* @__PURE__ */ a("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ e("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
                /* @__PURE__ */ e("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
                /* @__PURE__ */ e("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
              ] }),
              /* @__PURE__ */ e("span", { children: "Topics" })
            ]
          }
        ),
        C && /* @__PURE__ */ e(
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
            children: C
          }
        )
      ]
    }
  );
};
function cl() {
  const t = ["+", "-", "*"], r = t[Math.floor(Math.random() * t.length)];
  let n = Math.floor(Math.random() * 9) + 1, i = Math.floor(Math.random() * 9) + 1;
  if (r === "-" && n < i) {
    const s = n;
    n = i, i = s;
  }
  let o = 0;
  return r === "+" ? o = n + i : r === "-" ? o = n - i : r === "*" && (o = n * i), {
    num1: n,
    num2: i,
    op: r,
    expected: o,
    prompt: `What is ${n} ${{ "+": "+", "-": "−", "*": "×" }[r]} ${i}?`
  };
}
function st(t) {
  let r = 2166136261;
  for (let n = 0; n < t.length; n++)
    r ^= t.charCodeAt(n), r = Math.imul(r, 16777619);
  return (r >>> 0).toString(16);
}
function jt() {
  if (typeof window > "u") return "unknown_machine";
  try {
    let t = "";
    try {
      t = localStorage.getItem("eg_client_guid") || sessionStorage.getItem("eg_client_guid") || "", t || (t = "cg_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36), localStorage.setItem("eg_client_guid", t), sessionStorage.setItem("eg_client_guid", t));
    } catch {
    }
    const r = window.screen ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth}` : "", n = typeof Intl < "u" && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : "", i = [
      navigator.userAgent || "",
      navigator.platform || "",
      navigator.language || "",
      r,
      n,
      navigator.hardwareConcurrency || "",
      t
    ].join("###");
    return st(i);
  } catch {
    return "fallback_machine";
  }
}
function dl(t) {
  return t ? t.replace(/^angle\s*\([^,]*,\s*/i, "").replace(/,\s*opengl\s*[\d.]*\s*\)$/i, "").replace(/\b(direct3d\d*|opengl|vs_\d_\d|ps_\d_\d|d3d\d*|\/pcie\/sse\d*)\b/gi, "").replace(/\([rR]\)|\([tT][mM]\)|[®™]/g, "").replace(/[(),]/g, " ").replace(/\s+/g, " ").trim().toLowerCase() : "";
}
function zt() {
  if (typeof window > "u") return "unknown_core_hardware";
  try {
    const t = window.screen ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth || 24}` : "", r = typeof Intl < "u" && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : "", n = (/* @__PURE__ */ new Date()).getTimezoneOffset(), i = typeof navigator < "u" ? (navigator.platform || "").replace(/\s+/g, "").toLowerCase() : "", o = typeof navigator < "u" && navigator.hardwareConcurrency || 0, l = typeof navigator < "u" && navigator.maxTouchPoints || 0, s = [t, r, n, i, o, l].join("###");
    return st(s);
  } catch {
    return "fallback_core_hardware";
  }
}
let Jt = null;
function Ht() {
  if (typeof window > "u") return "unknown_hardware";
  if (Jt) return Jt;
  try {
    const t = window.screen ? `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth || 24}` : "", r = typeof Intl < "u" && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : "", n = (/* @__PURE__ */ new Date()).getTimezoneOffset(), i = typeof navigator < "u" ? (navigator.platform || "").replace(/\s+/g, "").toLowerCase() : "", o = typeof navigator < "u" && navigator.hardwareConcurrency || 0, l = typeof navigator < "u" && navigator.maxTouchPoints || 0;
    let s = "";
    try {
      if (typeof document < "u") {
        const c = document.createElement("canvas"), p = c.getContext("webgl") || c.getContext("experimental-webgl");
        if (p) {
          const d = p.getExtension("WEBGL_debug_renderer_info");
          if (d) {
            const h = String(p.getParameter(d.UNMASKED_RENDERER_WEBGL) || "");
            s = dl(h);
          }
          const u = p.getExtension("WEBGL_lose_context");
          u && typeof u.loseContext == "function" && u.loseContext();
        }
      }
    } catch {
    }
    const g = [t, r, n, i, o, l, s].join("###");
    return Jt = st(g), Jt;
  } catch {
    return "fallback_hardware";
  }
}
async function ar(t, r) {
  var n;
  if (!t) return "";
  if (typeof window < "u" && ((n = window.crypto) != null && n.subtle))
    try {
      const i = new TextEncoder().encode(`eg_rl_v2:${r}:${t}`), o = await window.crypto.subtle.digest("SHA-256", i);
      return Array.from(new Uint8Array(o)).map((l) => l.toString(16).padStart(2, "0")).join("").slice(0, 32);
    } catch {
    }
  return st(`${r}:${t}`);
}
function ni(t, r, n) {
  const i = (r || "").trim().toLowerCase(), o = (n || "").replace(/\D/g, ""), l = (t || "").trim().toLowerCase();
  return {
    emailHash: i ? st(i) : "",
    phoneHash: o ? st(o) : "",
    nameHash: l ? st(l) : ""
  };
}
const lr = "eg_contact_submissions_v2", $t = "eg_rl_dev_", _t = "eg_rl_hw_", Wt = "eg_rl_hwcore_", Tt = "eg_rl_em_", Et = "eg_rl_ph_", sr = "c_rl_hw_", cr = "c_rl_hwcore_", dr = "c_rl_dev_", Nr = "c_rl_em_", Mr = "c_rl_ph_";
function ii(t = "lastMessageTime", r = 24, n = !1) {
  if (typeof window > "u") return { allowed: !0 };
  const i = typeof t == "string" ? { rateLimitKey: t, rateLimitHours: r, allowLocalhostBypass: n } : t, o = i.rateLimitHours ?? 24;
  if (o <= 0) return { allowed: !0 };
  if (i.allowLocalhostBypass) {
    const y = window.location.hostname;
    if (y === "localhost" || y === "127.0.0.1" || y === "[::1]")
      return { allowed: !0 };
  }
  const l = Date.now(), s = o * 60 * 60 * 1e3, g = i.rateLimitKey || "lastMessageTime", c = jt(), p = Ht(), d = zt(), { emailHash: u, phoneHash: h } = ni(i.name, i.email, i.contact);
  let f = 0, m = "general";
  try {
    const y = localStorage.getItem(g) || sessionStorage.getItem(g);
    if (y) {
      const v = parseInt(y, 10);
      !isNaN(v) && l - v < s && v > f && (f = v, m = "general");
    }
  } catch {
  }
  try {
    const y = `${$t}${c}`, v = localStorage.getItem(y) || sessionStorage.getItem(y);
    if (v) {
      const b = parseInt(v, 10);
      !isNaN(b) && l - b < s && b > f && (f = b, m = "machine");
    }
  } catch {
  }
  try {
    const y = `${_t}${p}`, v = localStorage.getItem(y) || sessionStorage.getItem(y);
    if (v) {
      const b = parseInt(v, 10);
      !isNaN(b) && l - b < s && b > f && (f = b, m = "machine");
    }
  } catch {
  }
  try {
    const y = `${Wt}${d}`, v = localStorage.getItem(y) || sessionStorage.getItem(y);
    if (v) {
      const b = parseInt(v, 10);
      !isNaN(b) && l - b < s && b > f && (f = b, m = "machine");
    }
  } catch {
  }
  if (u)
    try {
      const y = `${Tt}${u}`, v = localStorage.getItem(y) || sessionStorage.getItem(y);
      if (v) {
        const b = parseInt(v, 10);
        !isNaN(b) && l - b < s && b > f && (f = b, m = "email");
      }
    } catch {
    }
  if (h)
    try {
      const y = `${Et}${h}`, v = localStorage.getItem(y) || sessionStorage.getItem(y);
      if (v) {
        const b = parseInt(v, 10);
        !isNaN(b) && l - b < s && b > f && (f = b, m = "contact");
      }
    } catch {
    }
  try {
    const y = localStorage.getItem(lr);
    if (y) {
      const v = JSON.parse(y);
      if (Array.isArray(v))
        for (const b of v)
          !b.timestamp || l - b.timestamp >= s || ((b.machineHash && b.machineHash === c || b.hardwareHash && b.hardwareHash === p || b.hardwareCoreHash && b.hardwareCoreHash === d) && b.timestamp > f && (f = b.timestamp, m = "machine"), u && b.emailHash && b.emailHash === u && b.timestamp > f && (f = b.timestamp, m = "email"), h && b.phoneHash && b.phoneHash === h && b.timestamp > f && (f = b.timestamp, m = "contact"));
    }
  } catch {
  }
  if (f > 0) {
    const y = l - f, v = s - y, b = Math.max(1, Math.ceil(v / (60 * 60 * 1e3))), x = Math.max(1, Math.ceil(v / (60 * 1e3)));
    let w = `You have already sent a message recently. To minimize spam, please wait approximately ${b} hour${b === 1 ? "" : "s"} before sending again.`;
    return m === "email" ? w = `A message was already submitted using this email address recently. Please wait approximately ${b} hour${b === 1 ? "" : "s"} before sending another message.` : m === "contact" ? w = `A message was already submitted using this contact number recently. Please wait approximately ${b} hour${b === 1 ? "" : "s"} before sending another message.` : m === "machine" && (w = `A message was already sent from this device/browser recently. To minimize spam, please wait approximately ${b} hour${b === 1 ? "" : "s"} before sending again.`), {
      allowed: !1,
      hoursRemaining: b,
      minutesRemaining: x,
      reason: m,
      message: w
    };
  }
  return { allowed: !0 };
}
async function gl(t, r = {}) {
  if (!t || typeof t.collection != "function")
    return { allowed: !0 };
  const n = r.rateLimitHours ?? 24;
  if (n <= 0) return { allowed: !0 };
  const i = r.analyticsCollection || "visitor_analytics", o = Date.now(), l = n * 60 * 60 * 1e3, s = Ht(), g = zt(), c = jt(), p = (r.email || "").trim().toLowerCase(), d = (r.contact || "").replace(/\D/g, ""), [u, h] = await Promise.all([
    p ? ar(p, "email") : Promise.resolve(""),
    d ? ar(d, "phone") : Promise.resolve("")
  ]), f = t.collection(i), m = [
    { key: `${sr}${s}`, reason: "machine", promise: f.doc(`${sr}${s}`).get().catch(() => null) },
    { key: `${cr}${g}`, reason: "machine", promise: f.doc(`${cr}${g}`).get().catch(() => null) },
    { key: `${dr}${c}`, reason: "machine", promise: f.doc(`${dr}${c}`).get().catch(() => null) }
  ];
  u && m.push({
    key: `${Nr}${u}`,
    reason: "email",
    promise: f.doc(`${Nr}${u}`).get().catch(() => null)
  }), h && m.push({
    key: `${Mr}${h}`,
    reason: "contact",
    promise: f.doc(`${Mr}${h}`).get().catch(() => null)
  });
  let y = 0, v = "machine";
  try {
    const b = await Promise.all(m.map((x) => x.promise));
    for (let x = 0; x < b.length; x++) {
      const w = b[x];
      if (w && (typeof w.exists == "function" ? w.exists() : w.exists)) {
        const S = w.data() || {}, L = typeof S.timestamp == "number" ? S.timestamp : 0;
        L > 0 && o - L < l && L > y && (y = L, v = m[x].reason);
      }
    }
  } catch {
    return { allowed: !0 };
  }
  if (y > 0) {
    const b = o - y, x = l - b, w = Math.max(1, Math.ceil(x / (60 * 60 * 1e3))), S = Math.max(1, Math.ceil(x / (60 * 1e3)));
    let L = `You have already sent a message recently. To minimize spam, please wait approximately ${w} hour${w === 1 ? "" : "s"} before sending again.`;
    v === "email" ? L = `A message was already submitted using this email address recently. Please wait approximately ${w} hour${w === 1 ? "" : "s"} before sending another message.` : v === "contact" ? L = `A message was already submitted using this contact number recently. Please wait approximately ${w} hour${w === 1 ? "" : "s"} before sending another message.` : v === "machine" && (L = `A message was already sent from this device/browser recently. To minimize spam, please wait approximately ${w} hour${w === 1 ? "" : "s"} before sending again.`);
    try {
      lt({
        name: r.name,
        email: r.email,
        contact: r.contact
      });
    } catch {
    }
    return {
      allowed: !1,
      hoursRemaining: w,
      minutesRemaining: S,
      reason: v,
      message: L
    };
  }
  return { allowed: !0 };
}
async function pl(t, r = {}) {
  if (!t || typeof t.collection != "function") return;
  const n = r.analyticsCollection || "visitor_analytics", i = Ht(), o = zt(), l = jt(), s = (r.email || "").trim().toLowerCase(), g = (r.contact || "").replace(/\D/g, ""), [c, p] = await Promise.all([
    s ? ar(s, "email") : Promise.resolve(""),
    g ? ar(g, "phone") : Promise.resolve("")
  ]), d = Date.now(), u = {
    timestamp: d,
    type: "contact_rate_limit",
    appName: r.appName || (typeof window < "u" ? window.location.hostname : "web-app"),
    createdAt: new Date(d).toISOString()
  }, h = t.collection(n), f = [
    h.doc(`${sr}${i}`).set(u).catch(() => {
    }),
    h.doc(`${cr}${o}`).set(u).catch(() => {
    }),
    h.doc(`${dr}${l}`).set(u).catch(() => {
    })
  ];
  c && f.push(h.doc(`${Nr}${c}`).set(u).catch(() => {
  })), p && f.push(h.doc(`${Mr}${p}`).set(u).catch(() => {
  }));
  try {
    await Promise.allSettled(f);
  } catch {
  }
}
function lt(t = "lastMessageTime") {
  if (typeof window > "u") return;
  const r = typeof t == "string" ? { rateLimitKey: t } : t || {}, n = r.rateLimitKey || "lastMessageTime", i = Date.now(), o = i.toString(), l = jt(), s = Ht(), g = zt(), { emailHash: c, phoneHash: p, nameHash: d } = ni(r.name, r.email, r.contact);
  try {
    localStorage.setItem(n, o), sessionStorage.setItem(n, o), localStorage.setItem(`${$t}${l}`, o), sessionStorage.setItem(`${$t}${l}`, o), localStorage.setItem(`${_t}${s}`, o), sessionStorage.setItem(`${_t}${s}`, o), localStorage.setItem(`${Wt}${g}`, o), sessionStorage.setItem(`${Wt}${g}`, o), c && (localStorage.setItem(`${Tt}${c}`, o), sessionStorage.setItem(`${Tt}${c}`, o)), p && (localStorage.setItem(`${Et}${p}`, o), sessionStorage.setItem(`${Et}${p}`, o));
    const u = localStorage.getItem(lr);
    let h = [];
    if (u)
      try {
        h = JSON.parse(u), Array.isArray(h) || (h = []);
      } catch {
        h = [];
      }
    const f = i - 48 * 60 * 60 * 1e3;
    h = h.filter((m) => m.timestamp && m.timestamp > f), h.push({
      timestamp: i,
      machineHash: l,
      hardwareHash: s,
      hardwareCoreHash: g,
      emailHash: c || void 0,
      phoneHash: p || void 0,
      nameHash: d || void 0
    }), localStorage.setItem(lr, JSON.stringify(h.slice(-30)));
  } catch {
  }
}
async function Ys(t = "lastMessageTime", r, n = "visitor_analytics") {
  if (!(typeof window > "u"))
    try {
      localStorage.removeItem(t), sessionStorage.removeItem(t), localStorage.removeItem(lr);
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const o = localStorage.key(i);
        o && (o.startsWith($t) || o.startsWith(_t) || o.startsWith(Wt) || o.startsWith(Tt) || o.startsWith(Et)) && localStorage.removeItem(o);
      }
      for (let i = sessionStorage.length - 1; i >= 0; i--) {
        const o = sessionStorage.key(i);
        o && (o.startsWith($t) || o.startsWith(_t) || o.startsWith(Wt) || o.startsWith(Tt) || o.startsWith(Et)) && sessionStorage.removeItem(o);
      }
      if (r && typeof r.collection == "function") {
        const i = Ht(), o = zt(), l = jt(), s = r.collection(n);
        await Promise.allSettled([
          s.doc(`${sr}${i}`).delete().catch(() => {
          }),
          s.doc(`${cr}${o}`).delete().catch(() => {
          }),
          s.doc(`${dr}${l}`).delete().catch(() => {
          })
        ]);
      }
    } catch {
    }
}
function gn(t, r, n, i, o, l) {
  if (!(typeof window > "u"))
    try {
      const s = "eg_offline_contact_messages", g = JSON.parse(localStorage.getItem(s) || "[]");
      g.push({
        ...t,
        name: r,
        email: n,
        contact: i,
        message: o,
        appName: l.appName || t.appName || (typeof window < "u" ? window.location.hostname : "web-app"),
        id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        userAgent: typeof navigator < "u" ? navigator.userAgent : ""
      }), localStorage.setItem(s, JSON.stringify(g.slice(-20)));
    } catch {
    }
}
async function oi(t, r = "messages", n) {
  var i, o;
  if (!t || typeof t.collection != "function" || typeof window > "u") return 0;
  try {
    const l = "eg_offline_contact_messages", s = localStorage.getItem(l);
    if (!s) return 0;
    const g = JSON.parse(s);
    if (!Array.isArray(g) || g.length === 0) return 0;
    let c = 0;
    const p = [], d = typeof window < "u" ? window.firebase : null, u = (o = (i = d == null ? void 0 : d.firestore) == null ? void 0 : i.FieldValue) != null && o.serverTimestamp ? d.firestore.FieldValue.serverTimestamp() : /* @__PURE__ */ new Date();
    for (const h of g)
      try {
        const f = n ? n({ ...h, createdAt: u }) : {
          name: h.name || "Anonymous",
          email: h.email || "",
          contact: h.contact || "",
          message: h.message || "",
          createdAt: u
        };
        await t.collection(r).add(f), c++;
      } catch {
        p.push(h);
      }
    return p.length === 0 ? localStorage.removeItem(l) : localStorage.setItem(l, JSON.stringify(p)), c;
  } catch {
    return 0;
  }
}
async function hl(t, r = {}) {
  var x, w, S, L, T;
  const n = r.collectionName || "messages", i = r.rateLimitKey || "lastMessageTime", o = r.rateLimitHours ?? 24, l = r.allowLocalhostBypass ?? !1, s = ii({
    name: t.name,
    email: t.email,
    contact: t.contact,
    rateLimitKey: i,
    rateLimitHours: o,
    allowLocalhostBypass: l
  });
  if (!s.allowed)
    return {
      success: !1,
      rateLimited: !0,
      message: s.message || "You have sent a message recently. Please try again tomorrow."
    };
  const g = (t.name || "").trim(), c = (t.email || "").trim(), p = (t.contact || "").trim(), d = (t.message || "").trim();
  if (!g || !c || !d)
    return {
      success: !1,
      message: "Please fill in all required fields (Name, Email, Message)."
    };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || c.length > 255)
    return {
      success: !1,
      message: "Please enter a valid email address."
    };
  const h = g.slice(0, 100), f = c.slice(0, 255), m = p.slice(0, 50), y = d.slice(0, 5e3);
  if (r.onSubmit)
    try {
      const C = await r.onSubmit({
        ...t,
        name: h,
        email: f,
        contact: m,
        message: y,
        appName: r.appName || t.appName || (typeof window < "u" ? window.location.hostname : "web-app")
      });
      return C && typeof C == "object" && "success" in C ? (C.success && lt({
        name: h,
        email: f,
        contact: m,
        rateLimitKey: i
      }), C) : (lt({
        name: h,
        email: f,
        contact: m,
        rateLimitKey: i
      }), {
        success: !0,
        message: "Thank you for reaching out! Your message has been received and we will get back to you shortly."
      });
    } catch (C) {
      return {
        success: !1,
        message: (C == null ? void 0 : C.message) || "Failed to submit inquiry via custom handler."
      };
    }
  let v = r.db;
  if (!v && r.firebaseConfig && r.firebaseConfig.apiKey)
    try {
      v = (await dt(r.firebaseConfig, r.appName)).db;
    } catch (C) {
      console.warn("[contactService] Failed to initialize Firebase with provided config:", C);
    }
  if (!v && typeof window < "u" && (v = window.db || ((w = (x = window.firebase) == null ? void 0 : x.firestore) == null ? void 0 : w.call(x)), !v && ((S = window.firebaseApp) != null && S.firestore) && (v = window.firebaseApp.firestore())), v && typeof v.collection == "function")
    try {
      const C = typeof window < "u" ? window.firebase : null, R = (T = (L = C == null ? void 0 : C.firestore) == null ? void 0 : L.FieldValue) != null && T.serverTimestamp ? C.firestore.FieldValue.serverTimestamp() : /* @__PURE__ */ new Date(), _ = {
        name: h,
        email: f,
        contact: m,
        message: y,
        appName: r.appName || t.appName || (typeof window < "u" ? window.location.hostname : "web-app"),
        createdAt: R
      }, H = r.transformPayload ? r.transformPayload(_) : {
        name: h,
        email: f,
        contact: m,
        message: y,
        createdAt: R
      }, E = await gl(v, {
        name: h,
        email: f,
        contact: m,
        rateLimitHours: o,
        analyticsCollection: r.analyticsCollection || "visitor_analytics"
      });
      if (!E.allowed)
        return {
          success: !1,
          rateLimited: !0,
          message: E.message || "You have sent a message recently. Please try again tomorrow."
        };
      const F = await v.collection(n).add(H);
      return lt({
        name: h,
        email: f,
        contact: m,
        rateLimitKey: i
      }), pl(v, {
        name: h,
        email: f,
        contact: m,
        appName: r.appName || t.appName,
        analyticsCollection: r.analyticsCollection || "visitor_analytics"
      }).catch(() => {
      }), oi(v, n, r.transformPayload).catch(() => {
      }), {
        success: !0,
        docId: (F == null ? void 0 : F.id) || "submitted",
        message: "Thank you for reaching out! Your message has been received and we will get back to you shortly."
      };
    } catch (C) {
      return console.error("[contactService] Firestore write failed:", C), typeof navigator < "u" && !navigator.onLine ? (gn(t, h, f, m, y, r), lt({
        name: h,
        email: f,
        contact: m,
        rateLimitKey: i
      }), {
        success: !0,
        offlineFallback: !0,
        message: "You appear to be offline. Your message has been saved and will be sent automatically once reconnected."
      }) : {
        success: !1,
        message: C != null && C.message ? `Failed to deliver message: ${C.message}` : "Failed to deliver message to server. Please try again later."
      };
    }
  return typeof navigator < "u" && !navigator.onLine ? (gn(t, h, f, m, y, r), lt({
    name: h,
    email: f,
    contact: m,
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
const Xs = ({
  title: t = "Any message?",
  subtitle: r,
  submitButtonText: n = "Send Enquiry ⮠",
  requireContactNumber: i = !0,
  enableCaptcha: o = !0,
  lazyCaptcha: l = !0,
  rateLimitHours: s = 24,
  rateLimitKey: g = "lastMessageTime",
  maxMessageLength: c = 2e3,
  firestoreCollection: p,
  analyticsCollection: d,
  db: u,
  firebaseConfig: h,
  appName: f,
  allowLocalhostBypass: m = !1,
  transformPayload: y,
  onSubmit: v,
  channels: b,
  channelsTitle: x = "Connect on Other Platforms",
  channelsSubtitle: w,
  successTitle: S = "Thank You for Contacting Us!",
  successMessage: L = "Your message has been received. We will get back to you shortly.",
  className: T = "",
  style: C
}) => {
  var te, Q, se;
  const R = mr(), _ = u || R.db, H = h || ((te = R.config) != null && te.apiKey ? R.config : void 0), E = f || (R.appName !== "web-app" ? R.appName : "web-app"), F = p || ((Q = R.collections) == null ? void 0 : Q.messages) || "messages", q = d || ((se = R.collections) == null ? void 0 : se.analytics) || "visitor_analytics", [D, Z] = $(""), [J, B] = $(""), [k, A] = $(""), [M, G] = $(""), [ne, N] = $(""), [W, z] = $(null), [Y, j] = $(!l), [P, V] = $(!1), [U, ee] = $(null), [ae, xe] = $(!1);
  ce(() => {
    let O = !0;
    async function re() {
      try {
        let de = _;
        !de && (H != null && H.apiKey) && (de = (await dt(H, E === "web-app" ? void 0 : E)).db), O && de && await oi(de, F, y);
      } catch {
      }
    }
    return re(), () => {
      O = !1;
    };
  }, [_, H, E, F, y]);
  const le = fe(() => {
    z(cl()), N("");
  }, []), oe = () => {
    o && !Y && (j(!0), W || le());
  };
  ce(() => {
    o && Y && !W && le();
  }, [o, Y, W, le]);
  const ue = async (O) => {
    O.preventDefault(), ee(null);
    const re = ii({
      name: D.trim(),
      email: J.trim(),
      contact: k.trim(),
      rateLimitKey: g,
      rateLimitHours: s,
      allowLocalhostBypass: m
    });
    if (!re.allowed) {
      ee({
        type: "error",
        message: re.message || "You have sent a message recently. Please try again tomorrow."
      });
      return;
    }
    if (o) {
      if (!W) {
        le(), ee({ type: "error", message: "Please complete the anti-spam verification challenge." });
        return;
      }
      const pe = parseInt(ne.trim(), 10);
      if (isNaN(pe) || pe !== W.expected) {
        ee({ type: "error", message: "Incorrect anti-spam verification answer. Please try again." }), le();
        return;
      }
    }
    if (!D.trim() || !J.trim() || !M.trim()) {
      ee({ type: "error", message: "Please fill in all required fields (Name, Email, Message)." });
      return;
    }
    if (i && !k.trim()) {
      ee({ type: "error", message: "Please provide a valid contact phone number." });
      return;
    }
    V(!0);
    const de = {
      name: D.trim(),
      email: J.trim(),
      contact: k.trim(),
      message: M.trim(),
      appName: E
    };
    try {
      let pe;
      v ? (pe = await v(de), pe.success && lt({
        name: D.trim(),
        email: J.trim(),
        contact: k.trim(),
        rateLimitKey: g
      })) : pe = await hl(de, {
        collectionName: F,
        analyticsCollection: q,
        rateLimitKey: g,
        rateLimitHours: s,
        db: _,
        firebaseConfig: H,
        appName: E,
        allowLocalhostBypass: m,
        transformPayload: y
      }), pe.success ? (xe(!0), ee({
        type: "success",
        message: pe.message || L
      }), Z(""), B(""), A(""), G(""), N(""), l && j(!1)) : (ee({
        type: "error",
        message: pe.message || "Failed to submit inquiry. Please try again later."
      }), o && le());
    } catch (pe) {
      ee({
        type: "error",
        message: (pe == null ? void 0 : pe.message) || "An unexpected error occurred. Please try again later."
      }), o && le();
    } finally {
      V(!1);
    }
  };
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-contact-portal ${T}`,
      style: {
        display: "grid",
        gridTemplateColumns: b && b.length > 0 ? "minmax(0, 1.4fr) minmax(0, 1fr)" : "1fr",
        gap: "32px",
        alignItems: "start",
        ...C
      },
      children: [
        /* @__PURE__ */ a("div", { className: "eg-contact-portal-card", children: [
          t && /* @__PURE__ */ e(
            "h3",
            {
              style: {
                margin: "0 0 6px",
                fontSize: "22px",
                fontWeight: 700,
                color: "var(--eg-text-primary, #0f172a)",
                letterSpacing: "-0.01em"
              },
              children: t
            }
          ),
          r && /* @__PURE__ */ e(
            "p",
            {
              style: {
                margin: "0 0 24px",
                fontSize: "14px",
                color: "var(--eg-text-muted, #64748b)",
                lineHeight: 1.55
              },
              children: r
            }
          ),
          U && /* @__PURE__ */ a(
            "div",
            {
              style: {
                padding: "12px 16px",
                borderRadius: "8px",
                marginBottom: "22px",
                fontSize: "14px",
                lineHeight: 1.5,
                fontWeight: 500,
                background: U.type === "success" ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)",
                border: `1px solid ${U.type === "success" ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
                color: U.type === "success" ? "var(--eg-color-success, #15803d)" : "var(--eg-color-danger, #b91c1c)"
              },
              children: [
                U.type === "success" ? "✓ " : "⚠️ ",
                U.message
              ]
            }
          ),
          ae ? /* @__PURE__ */ a("div", { style: { textAlign: "center", padding: "24px 0" }, children: [
            /* @__PURE__ */ e(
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
            /* @__PURE__ */ e("h4", { style: { margin: "0 0 8px", fontSize: "19px", fontWeight: 700, color: "var(--eg-text-primary, #0f172a)" }, children: S }),
            /* @__PURE__ */ e("p", { style: { margin: "0 0 24px", color: "var(--eg-text-secondary, #475569)", fontSize: "14.5px", lineHeight: 1.6 }, children: L }),
            /* @__PURE__ */ e(
              Ir,
              {
                variant: "outline",
                size: "md",
                onClick: () => {
                  xe(!1), ee(null), o && le();
                },
                children: "Send Another Enquiry"
              }
            )
          ] }) : /* @__PURE__ */ a("form", { id: "contactForm", onSubmit: ue, children: [
            /* @__PURE__ */ a("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ a("label", { htmlFor: "txtname", className: "eg-contact-input-label", children: [
                "Name ",
                /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
              ] }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: "txtname",
                  name: "name",
                  type: "text",
                  required: !0,
                  value: D,
                  onFocus: oe,
                  onChange: (O) => Z(O.target.value),
                  placeholder: "Your full name",
                  className: "eg-contact-input"
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ a("label", { htmlFor: "txtemail", className: "eg-contact-input-label", children: [
                "Email Address ",
                /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
              ] }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: "txtemail",
                  name: "email",
                  type: "email",
                  required: !0,
                  value: J,
                  onFocus: oe,
                  onChange: (O) => B(O.target.value),
                  placeholder: "name@example.com",
                  className: "eg-contact-input"
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ a("label", { htmlFor: "txtcontact", className: "eg-contact-input-label", children: [
                "Contact Number ",
                i ? /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" }) : /* @__PURE__ */ e("span", { style: { fontWeight: 400, color: "var(--eg-text-muted, #94a3b8)" }, children: "(Optional)" })
              ] }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: "txtcontact",
                  name: "contact",
                  type: "tel",
                  required: i,
                  maxLength: 15,
                  pattern: "[0-9+ -]*",
                  value: k,
                  onFocus: oe,
                  onChange: (O) => A(O.target.value),
                  placeholder: "Phone or mobile number",
                  className: "eg-contact-input"
                }
              )
            ] }),
            o && Y && W && /* @__PURE__ */ a("div", { className: "eg-contact-captcha-box", id: "botCheckContainer", children: [
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ a(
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
                      W.prompt,
                      " ",
                      /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ e("span", { style: { fontSize: "11.5px", color: "var(--eg-text-muted, #94a3b8)" }, children: "Solve the arithmetic problem above to verify you are human" })
              ] }),
              /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    id: "txtbot",
                    name: "botAnswer",
                    type: "number",
                    required: !0,
                    value: ne,
                    onChange: (O) => N(O.target.value),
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
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: le,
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
                    children: /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", children: /* @__PURE__ */ e("path", { d: "M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" }) })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ a("div", { className: "eg-contact-input-group", children: [
              /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "7px" }, children: [
                /* @__PURE__ */ a("label", { htmlFor: "txtenq", className: "eg-contact-input-label", style: { marginBottom: 0 }, children: [
                  "Your Message ",
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-danger, #ef4444)" }, children: "*" })
                ] }),
                c && /* @__PURE__ */ a("span", { style: { fontSize: "12px", color: "var(--eg-text-muted, #94a3b8)", fontWeight: 500 }, children: [
                  M.length,
                  " / ",
                  c
                ] })
              ] }),
              /* @__PURE__ */ e(
                "textarea",
                {
                  id: "txtenq",
                  name: "message",
                  required: !0,
                  rows: 5,
                  maxLength: c,
                  value: M,
                  onFocus: oe,
                  onChange: (O) => G(O.target.value),
                  placeholder: "Write your comments, feedback, or feature request here...",
                  className: "eg-contact-input",
                  style: { resize: "vertical" }
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: "26px" }, children: /* @__PURE__ */ e(
              Ir,
              {
                type: "submit",
                id: "btnsend",
                variant: "primary",
                size: "md",
                disabled: P,
                style: { width: "100%", justifyContent: "center" },
                children: P ? "Sending Enquiry..." : n
              }
            ) })
          ] })
        ] }),
        b && b.length > 0 && /* @__PURE__ */ a("div", { className: "eg-contact-portal-card", children: [
          /* @__PURE__ */ e(
            "h3",
            {
              style: {
                margin: "0 0 6px",
                fontSize: "20px",
                fontWeight: 700,
                color: "var(--eg-text-primary, #0f172a)",
                letterSpacing: "-0.01em"
              },
              children: x
            }
          ),
          w && /* @__PURE__ */ e(
            "p",
            {
              style: {
                margin: "0 0 20px",
                fontSize: "13.5px",
                color: "var(--eg-text-muted, #64748b)",
                lineHeight: 1.5
              },
              children: w
            }
          ),
          /* @__PURE__ */ e("div", { style: { marginTop: "16px" }, children: b.map((O) => {
            const re = /* @__PURE__ */ a(Ne, { children: [
              O.icon && /* @__PURE__ */ e(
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
                  children: O.icon
                }
              ),
              /* @__PURE__ */ a("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ e("div", { style: { fontSize: "14px", fontWeight: 600, color: "var(--eg-text-primary, #0f172a)" }, children: O.label }),
                /* @__PURE__ */ e(
                  "div",
                  {
                    style: {
                      fontSize: "13px",
                      color: O.href ? "var(--eg-color-primary, #b8860b)" : "var(--eg-text-secondary, #475569)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    },
                    children: O.value
                  }
                ),
                O.description && /* @__PURE__ */ e("div", { style: { fontSize: "11.5px", color: "var(--eg-text-muted, #94a3b8)", marginTop: "2px" }, children: O.description })
              ] }),
              O.href && /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-muted, #94a3b8)", fontSize: "15px" }, children: "↗" })
            ] });
            return O.href ? /* @__PURE__ */ e(
              "a",
              {
                href: ve(O.href),
                target: "_blank",
                rel: "noopener noreferrer",
                className: "eg-contact-channel-item",
                children: re
              },
              O.id
            ) : /* @__PURE__ */ e("div", { className: "eg-contact-channel-item", children: re }, O.id);
          }) })
        ] })
      ]
    }
  );
}, ul = [
  "var(--eg-color-primary, #10b981)",
  "var(--eg-color-sky, #38bdf8)",
  "var(--eg-color-amber, #f59e0b)",
  "var(--eg-color-indigo, #6366f1)",
  "var(--eg-color-crimson, #ef4444)",
  "#14b8a6",
  "#ec4899",
  "#8b5cf6"
];
function Ye(t, r, n) {
  if (r) return r;
  const i = n && n.length > 0 ? n : ul;
  return i[t % i.length];
}
function Bt(t, r, n = 5, i = !0) {
  let o = Number.isFinite(t) ? t : 0, l = Number.isFinite(r) ? r : 10;
  i && (o > 0 && (o = 0), l < 0 && (l = 0)), o === l && (o === 0 ? l = 10 : o > 0 ? (o = i ? 0 : o * 0.8, l = l * 1.2) : (o = o * 1.2, l = i ? 0 : l * 0.8));
  const s = pn(l - o, !1), g = Math.max(2, n), c = pn(s / (g - 1), !0), p = Math.floor(o / c) * c, d = Math.ceil(l / c) * c, u = [], h = Math.min(20, Math.round((d - p) / c));
  for (let f = 0; f <= h; f++) {
    const m = Number((p + f * c).toFixed(10));
    u.push(Object.is(m, -0) ? 0 : m);
  }
  return {
    min: p,
    max: u[u.length - 1] ?? d,
    step: c,
    ticks: u
  };
}
function pn(t, r) {
  const n = t <= 0 ? 1 : t, i = Math.floor(Math.log10(n)), o = n / Math.pow(10, i);
  let l;
  return r ? o < 1.5 ? l = 1 : o < 3 ? l = 2 : o < 7 ? l = 5 : l = 10 : o <= 1 ? l = 1 : o <= 2 ? l = 2 : o <= 5 ? l = 5 : l = 10, l * Math.pow(10, i);
}
function Ze(t) {
  if (!Number.isFinite(t)) return "0";
  const r = Math.abs(t);
  return r >= 1e9 ? `${Qt((t / 1e9).toFixed(2))}B` : r >= 1e6 ? `${Qt((t / 1e6).toFixed(2))}M` : r >= 1e4 ? `${Qt((t / 1e3).toFixed(1))}K` : Number.isInteger(t) ? t.toLocaleString() : Qt(t.toFixed(2));
}
function Qt(t) {
  return t.replace(/\.0+$|(\.\d*[1-9])0+$/, "$1");
}
function ai(t, r = !0) {
  if (t.length === 0) return "";
  if (t.length === 1) return `M ${t[0].x.toFixed(2)} ${t[0].y.toFixed(2)}`;
  if (!r || t.length === 2)
    return t.map((o, l) => `${l === 0 ? "M" : "L"} ${o.x.toFixed(2)} ${o.y.toFixed(2)}`).join(" ");
  const n = 0.2;
  let i = `M ${t[0].x.toFixed(2)} ${t[0].y.toFixed(2)}`;
  for (let o = 0; o < t.length - 1; o++) {
    const l = t[o === 0 ? o : o - 1], s = t[o], g = t[o + 1], c = t[o + 2 < t.length ? o + 2 : o + 1], p = s.x + (g.x - l.x) * n, d = s.y + (g.y - l.y) * n, u = g.x - (c.x - s.x) * n, h = g.y - (c.y - s.y) * n;
    i += ` C ${p.toFixed(2)} ${d.toFixed(2)}, ${u.toFixed(2)} ${h.toFixed(2)}, ${g.x.toFixed(2)} ${g.y.toFixed(2)}`;
  }
  return i;
}
function et(t, r, n, i) {
  const o = (i - 90) * Math.PI / 180;
  return {
    x: t + n * Math.cos(o),
    y: r + n * Math.sin(o)
  };
}
function fl(t, r, n, i, o, l) {
  const s = l - o;
  if (s <= 0) return "";
  if (s >= 359.99) {
    const h = o + 180, f = et(t, r, n, o), m = et(t, r, n, h);
    if (i <= 0)
      return [
        `M ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
        `A ${n} ${n} 0 1 1 ${m.x.toFixed(2)} ${m.y.toFixed(2)}`,
        `A ${n} ${n} 0 1 1 ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
        "Z"
      ].join(" ");
    const y = et(t, r, i, o), v = et(t, r, i, h);
    return [
      `M ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
      `A ${n} ${n} 0 1 1 ${m.x.toFixed(2)} ${m.y.toFixed(2)}`,
      `A ${n} ${n} 0 1 1 ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
      `M ${y.x.toFixed(2)} ${y.y.toFixed(2)}`,
      `A ${i} ${i} 0 1 0 ${v.x.toFixed(2)} ${v.y.toFixed(2)}`,
      `A ${i} ${i} 0 1 0 ${y.x.toFixed(2)} ${y.y.toFixed(2)}`,
      "Z"
    ].join(" ");
  }
  const g = et(t, r, n, o), c = et(t, r, n, l), p = s > 180 ? 1 : 0;
  if (i <= 0)
    return [
      `M ${t.toFixed(2)} ${r.toFixed(2)}`,
      `L ${g.x.toFixed(2)} ${g.y.toFixed(2)}`,
      `A ${n} ${n} 0 ${p} 1 ${c.x.toFixed(2)} ${c.y.toFixed(2)}`,
      "Z"
    ].join(" ");
  const d = et(t, r, i, l), u = et(t, r, i, o);
  return [
    `M ${g.x.toFixed(2)} ${g.y.toFixed(2)}`,
    `A ${n} ${n} 0 ${p} 1 ${c.x.toFixed(2)} ${c.y.toFixed(2)}`,
    `L ${d.x.toFixed(2)} ${d.y.toFixed(2)}`,
    `A ${i} ${i} 0 ${p} 0 ${u.x.toFixed(2)} ${u.y.toFixed(2)}`,
    "Z"
  ].join(" ");
}
function ml(t) {
  const r = t.cloneNode(!0), n = getComputedStyle(document.documentElement), i = (g) => !g || !g.includes("var(") ? g : g.replace(/var\(\s*(--[^,\s)]+)\s*(?:,\s*([^)]+))?\)/g, (c, p, d) => n.getPropertyValue(p).trim() || (d ? d.trim() : "#64748b")), o = ["fill", "stroke", "color", "stop-color"], l = [r, ...Array.from(r.querySelectorAll("*"))];
  for (const g of l) {
    for (const p of o) {
      const d = g.getAttribute(p), u = i(d);
      u !== null && u !== d && g.setAttribute(p, u);
    }
    const c = g.getAttribute("style");
    if (c) {
      const p = i(c);
      p !== null && g.setAttribute("style", p);
    }
  }
  const s = n.getPropertyValue("--eg-bg-surface").trim() || "#ffffff";
  return r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.style.background = s, r;
}
function hn(t, r, n = "chart") {
  if (!t) return;
  const i = ml(t), l = new XMLSerializer().serializeToString(i), s = n.replace(/[^a-zA-Z0-9_-]+/g, "_") || "chart";
  if (r === "svg") {
    const m = new Blob([l], { type: "image/svg+xml;charset=utf-8" });
    un(m, `${s}.svg`);
    return;
  }
  const g = t.getBoundingClientRect(), c = Math.max(1, Math.round(g.width || 640)), p = Math.max(1, Math.round(g.height || 320)), d = 2, u = new Blob([l], { type: "image/svg+xml;charset=utf-8" }), h = URL.createObjectURL(u), f = new Image();
  f.onload = () => {
    const m = document.createElement("canvas");
    m.width = c * d, m.height = p * d;
    const y = m.getContext("2d");
    if (y) {
      const v = getComputedStyle(document.documentElement);
      y.fillStyle = v.getPropertyValue("--eg-bg-surface").trim() || "#ffffff", y.fillRect(0, 0, m.width, m.height), y.scale(d, d), y.drawImage(f, 0, 0, c, p), m.toBlob((b) => {
        b && un(b, `${s}.png`), URL.revokeObjectURL(h);
      }, "image/png");
    } else
      URL.revokeObjectURL(h);
  }, f.onerror = () => URL.revokeObjectURL(h), f.src = h;
}
function un(t, r) {
  const n = URL.createObjectURL(t), i = document.createElement("a");
  i.href = n, i.download = r, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(n);
}
function yl(t, r = 600) {
  const [n, i] = $(r);
  return ce(() => {
    const o = t.current;
    if (!o) return;
    const l = () => {
      const s = Math.round(o.getBoundingClientRect().width);
      s > 0 && i((g) => g !== s ? s : g);
    };
    if (l(), typeof ResizeObserver < "u") {
      const s = new ResizeObserver(() => l());
      return s.observe(o), () => s.disconnect();
    }
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [t]), n;
}
function xl(t, r, n, i = Ze) {
  const o = t.filter((f) => Number.isFinite(f)).sort((f, m) => f - m);
  if (o.length === 0)
    return { bins: [], min: 0, max: 0, mean: 0, median: 0 };
  const l = o.length, s = o[0], g = o[l - 1], c = o.reduce((f, m) => f + m, 0) / l, p = l % 2 === 1 ? o[(l - 1) / 2] : (o[l / 2 - 1] + o[l / 2]) / 2;
  if (s === g) {
    const f = Math.abs(s) > 0 ? Math.abs(s) * 0.1 : 1, m = s - f / 2, y = g + f / 2;
    return {
      bins: [
        {
          start: m,
          end: y,
          label: `${i(s)}`,
          count: l,
          percent: 100
        }
      ],
      min: m,
      max: y,
      mean: c,
      median: p
    };
  }
  let d = r && r > 0 ? Math.min(50, Math.round(r)) : Math.max(5, Math.min(20, Math.ceil(Math.log2(l) + 1))), u = (g - s) / d;
  n && n > 0 && (u = n, d = Math.max(1, Math.min(60, Math.ceil((g - s) / u))));
  const h = Array.from({ length: d }, (f, m) => {
    const y = s + m * u, v = m === d - 1 ? Math.max(g, y + u) : s + (m + 1) * u;
    return {
      start: y,
      end: v,
      label: `${i(y)}–${i(v)}`,
      count: 0,
      percent: 0
    };
  });
  for (const f of o) {
    let m = Math.floor((f - s) / u);
    m < 0 && (m = 0), m >= d && (m = d - 1), h[m].count += 1;
  }
  for (const f of h)
    f.percent = Number((f.count / l * 100).toFixed(1));
  return {
    bins: h,
    min: h[0].start,
    max: h[h.length - 1].end,
    mean: c,
    median: p
  };
}
function bl(t) {
  const r = t.filter((m) => Number.isFinite(m.x) && Number.isFinite(m.y));
  if (r.length < 2) return null;
  const n = r.length;
  let i = 0, o = 0, l = 0, s = 0;
  for (const m of r)
    i += m.x, o += m.y, l += m.x * m.y, s += m.x * m.x;
  const g = n * s - i * i;
  if (Math.abs(g) < 1e-12) return null;
  const c = (n * l - i * o) / g, p = (o - c * i) / n, d = o / n;
  let u = 0, h = 0;
  for (const m of r) {
    const y = c * m.x + p;
    u += (m.y - d) ** 2, h += (m.y - y) ** 2;
  }
  const f = u > 0 ? 1 - h / u : 1;
  return { slope: c, intercept: p, r2: f };
}
const Pt = ({
  title: t,
  subtitle: r,
  height: n = 300,
  loading: i = !1,
  isEmpty: o = !1,
  emptyMessage: l = "No chart data available.",
  exportable: s = !1,
  exportFileName: g = "chart",
  headerAction: c,
  legend: p,
  svgRef: d,
  children: u,
  style: h,
  className: f = ""
}) => {
  const m = we(null), y = yl(m, 600), v = !!(t || r || c || s);
  return /* @__PURE__ */ a(
    "section",
    {
      className: `eg-chart-container ${f}`.trim(),
      style: h,
      "aria-label": t || "Chart",
      children: [
        v && /* @__PURE__ */ a("div", { className: "eg-chart-header", children: [
          /* @__PURE__ */ a("div", { className: "eg-chart-title-group", children: [
            t && /* @__PURE__ */ e("h3", { className: "eg-chart-title", children: t }),
            r && /* @__PURE__ */ e("p", { className: "eg-chart-subtitle", children: r })
          ] }),
          (c || s) && /* @__PURE__ */ a("div", { className: "eg-chart-actions", children: [
            c,
            s && d && !i && !o && /* @__PURE__ */ a(Ne, { children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "eg-chart-export-btn",
                  onClick: () => hn(d.current, "svg", g),
                  title: "Download chart as SVG",
                  "aria-label": "Download chart as SVG",
                  children: "SVG"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "eg-chart-export-btn",
                  onClick: () => hn(d.current, "png", g),
                  title: "Download chart as PNG",
                  "aria-label": "Download chart as PNG",
                  children: "PNG"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { ref: m, className: "eg-chart-canvas-wrap", children: i ? /* @__PURE__ */ a("div", { className: "eg-chart-state", style: { height: `${n}px` }, role: "status", children: [
          /* @__PURE__ */ e("div", { className: "eg-chart-spinner" }),
          /* @__PURE__ */ e("span", { children: "Loading chart data..." })
        ] }) : o ? /* @__PURE__ */ e("div", { className: "eg-chart-state", style: { height: `${n}px` }, role: "status", children: /* @__PURE__ */ e("span", { children: l }) }) : u(y) }),
        !i && !o && p
      ]
    }
  );
}, Ft = ({ tooltip: t, containerWidth: r }) => {
  if (!t) return null;
  const n = 190, o = t.x + n + 20 > r ? Math.max(8, t.x - n - 12) : Math.min(Math.max(8, t.x + 14), Math.max(8, r - n - 8)), l = Math.max(8, t.y - 16);
  return /* @__PURE__ */ a(
    "div",
    {
      className: "eg-chart-tooltip",
      role: "status",
      "aria-live": "polite",
      style: { left: `${o}px`, top: `${l}px` },
      children: [
        /* @__PURE__ */ e("div", { className: "eg-chart-tooltip-title", children: t.title }),
        /* @__PURE__ */ e("div", { className: "eg-chart-tooltip-list", children: t.items.map((s, g) => /* @__PURE__ */ a("div", { className: "eg-chart-tooltip-row", children: [
          /* @__PURE__ */ a("span", { className: "eg-chart-tooltip-label-wrap", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "eg-chart-tooltip-dot",
                style: { backgroundColor: s.color }
              }
            ),
            /* @__PURE__ */ e("span", { children: s.label })
          ] }),
          /* @__PURE__ */ e("span", { className: "eg-chart-tooltip-value", children: s.value })
        ] }, `${s.label}-${g}`)) }),
        t.footer && /* @__PURE__ */ e("div", { className: "eg-chart-tooltip-footer", children: t.footer })
      ]
    }
  );
}, xr = ({
  items: t,
  interactive: r = !0,
  onToggle: n
}) => t.length === 0 ? null : /* @__PURE__ */ e("div", { className: "eg-chart-legend", role: "list", "aria-label": "Chart legend", children: t.map((i) => r && !!n ? /* @__PURE__ */ a(
  "button",
  {
    type: "button",
    className: `eg-chart-legend-item ${i.hidden ? "eg-chart-legend-item--hidden" : ""}`.trim(),
    onClick: () => n == null ? void 0 : n(i.key),
    "aria-pressed": !i.hidden,
    title: i.hidden ? `Show ${i.label}` : `Hide ${i.label}`,
    children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: "eg-chart-legend-swatch",
          style: { backgroundColor: i.color }
        }
      ),
      /* @__PURE__ */ e("span", { children: i.label })
    ]
  },
  i.key
) : /* @__PURE__ */ a(
  "div",
  {
    role: "listitem",
    className: "eg-chart-legend-item eg-chart-legend-item--static",
    children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: "eg-chart-legend-swatch",
          style: { backgroundColor: i.color }
        }
      ),
      /* @__PURE__ */ e("span", { children: i.label })
    ]
  },
  i.key
)) }), Pr = ({
  width: t,
  height: r,
  padding: n,
  orientation: i = "vertical",
  showGrid: o = !0,
  numericTicks: l,
  numericMin: s,
  numericMax: g,
  categories: c,
  xAxisLabel: p,
  yAxisLabel: d,
  valueFormatter: u = Ze
}) => {
  const h = Math.max(10, t - n.left - n.right), f = Math.max(10, r - n.top - n.bottom), m = g - s || 1, y = Math.max(2, Math.floor(h / 64)), v = c.length > y ? Math.ceil(c.length / y) : 1;
  if (i === "horizontal") {
    const x = c.length > 0 ? f / c.length : f;
    return /* @__PURE__ */ a("g", { className: "eg-chart-axes", children: [
      l.map((w) => {
        const S = (w - s) / m, L = n.left + S * h;
        return /* @__PURE__ */ a("g", { children: [
          o && /* @__PURE__ */ e(
            "line",
            {
              x1: L,
              y1: n.top,
              x2: L,
              y2: n.top + f,
              className: "eg-chart-gridline"
            }
          ),
          /* @__PURE__ */ e(
            "text",
            {
              x: L,
              y: n.top + f + 18,
              textAnchor: "middle",
              className: "eg-chart-axis-label",
              children: u(w)
            }
          )
        ] }, `x-num-${w}`);
      }),
      c.map((w, S) => {
        const L = n.top + S * x + x / 2, T = w.length > 14 ? `${w.slice(0, 13)}…` : w;
        return /* @__PURE__ */ e(
          "text",
          {
            x: n.left - 10,
            y: L,
            dy: "0.35em",
            textAnchor: "end",
            className: "eg-chart-axis-label",
            children: T
          },
          `y-cat-${S}`
        );
      }),
      /* @__PURE__ */ e(
        "line",
        {
          x1: n.left,
          y1: n.top,
          x2: n.left,
          y2: n.top + f,
          className: "eg-chart-axis-line"
        }
      ),
      /* @__PURE__ */ e(
        "line",
        {
          x1: n.left,
          y1: n.top + f,
          x2: n.left + h,
          y2: n.top + f,
          className: "eg-chart-axis-line"
        }
      ),
      p && /* @__PURE__ */ e(
        "text",
        {
          x: n.left + h / 2,
          y: r - 6,
          textAnchor: "middle",
          className: "eg-chart-axis-title",
          children: p
        }
      )
    ] });
  }
  const b = c.length > 0 ? h / c.length : h;
  return /* @__PURE__ */ a("g", { className: "eg-chart-axes", children: [
    l.map((x) => {
      const w = (x - s) / m, S = n.top + f - w * f;
      return /* @__PURE__ */ a("g", { children: [
        o && /* @__PURE__ */ e(
          "line",
          {
            x1: n.left,
            y1: S,
            x2: n.left + h,
            y2: S,
            className: "eg-chart-gridline"
          }
        ),
        /* @__PURE__ */ e(
          "text",
          {
            x: n.left - 10,
            y: S,
            dy: "0.35em",
            textAnchor: "end",
            className: "eg-chart-axis-label",
            children: u(x)
          }
        )
      ] }, `y-num-${x}`);
    }),
    c.map((x, w) => {
      if (w % v !== 0 && w !== c.length - 1) return null;
      const S = n.left + w * b + b / 2, L = x.length > 14 ? `${x.slice(0, 13)}…` : x;
      return /* @__PURE__ */ e(
        "text",
        {
          x: S,
          y: n.top + f + 18,
          textAnchor: "middle",
          className: "eg-chart-axis-label",
          children: L
        },
        `x-cat-${w}`
      );
    }),
    /* @__PURE__ */ e(
      "line",
      {
        x1: n.left,
        y1: n.top,
        x2: n.left,
        y2: n.top + f,
        className: "eg-chart-axis-line"
      }
    ),
    /* @__PURE__ */ e(
      "line",
      {
        x1: n.left,
        y1: n.top + f,
        x2: n.left + h,
        y2: n.top + f,
        className: "eg-chart-axis-line"
      }
    ),
    p && /* @__PURE__ */ e(
      "text",
      {
        x: n.left + h / 2,
        y: r - 6,
        textAnchor: "middle",
        className: "eg-chart-axis-title",
        children: p
      }
    ),
    d && /* @__PURE__ */ e(
      "text",
      {
        x: 14,
        y: n.top + f / 2,
        textAnchor: "middle",
        transform: `rotate(-90, 14, ${n.top + f / 2})`,
        className: "eg-chart-axis-title",
        children: d
      }
    )
  ] });
}, vl = [{ key: "value", label: "Value" }];
function wl({
  data: t,
  xKey: r = "label",
  series: n = vl,
  layout: i = "vertical",
  variant: o = "grouped",
  title: l,
  subtitle: s,
  height: g = 300,
  colors: c,
  loading: p = !1,
  emptyMessage: d = "No bar chart data available.",
  showGrid: u = !0,
  showValues: h = !1,
  showLegend: f = !0,
  interactiveLegend: m = !0,
  barRadius: y = 5,
  exportable: v = !1,
  exportFileName: b = "bar-chart",
  headerAction: x,
  xAxisLabel: w,
  yAxisLabel: S,
  valueFormatter: L = Ze,
  onBarClick: T,
  ariaLabel: C,
  style: R,
  className: _ = ""
}) {
  const H = we(null), [E, F] = $(/* @__PURE__ */ new Set()), [q, D] = $(null), [Z, J] = $(null), B = ie(
    () => n.filter((z) => !E.has(z.key)),
    [n, E]
  ), k = ie(
    () => t.map((z) => String(z[r] ?? "")),
    [t, r]
  ), A = ie(() => {
    let z = 0, Y = 0;
    if (t.length > 0 && B.length > 0)
      if (o === "stacked")
        for (const j of t) {
          let P = 0, V = 0;
          for (const U of B) {
            const ee = Number(j[U.key]) || 0;
            ee >= 0 ? P += ee : V += ee;
          }
          P > Y && (Y = P), V < z && (z = V);
        }
      else
        for (const j of t)
          for (const P of B) {
            const V = Number(j[P.key]) || 0;
            V > Y && (Y = V), V < z && (z = V);
          }
    return Bt(z, Y, 5, !0);
  }, [t, B, o]), M = (z) => {
    F((Y) => {
      const j = new Set(Y);
      return j.has(z) ? j.delete(z) : j.add(z), j;
    });
  }, G = ie(
    () => n.map((z, Y) => ({
      key: z.key,
      label: z.label,
      color: Ye(Y, z.color, c),
      hidden: E.has(z.key)
    })),
    [n, c, E]
  ), ne = f && n.length > 1, N = i === "horizontal", W = ie(
    () => ({
      top: 18,
      right: 20,
      bottom: w ? 46 : 34,
      left: N ? 104 : S ? 64 : 52
    }),
    [N, w, S]
  );
  return /* @__PURE__ */ e(
    Pt,
    {
      title: l,
      subtitle: s,
      height: g,
      loading: p,
      isEmpty: t.length === 0,
      emptyMessage: d,
      exportable: v,
      exportFileName: b,
      headerAction: x,
      svgRef: H,
      style: R,
      className: _,
      legend: ne ? /* @__PURE__ */ e(
        xr,
        {
          items: G,
          interactive: m,
          onToggle: M
        }
      ) : void 0,
      children: (z) => {
        const Y = Math.max(40, z - W.left - W.right), j = Math.max(40, g - W.top - W.bottom), P = A.max - A.min || 1, V = (0 - A.min) / P, U = Math.max(1, t.length), ee = Math.max(1, B.length), ae = (le, oe, ue) => {
          const te = t[le];
          if (!te) return;
          const Q = B.map((O) => {
            const re = n.findIndex((he) => he.key === O.key), de = Number(te[O.key]) || 0, pe = n.length === 1 && te.color ? String(te.color) : O.color;
            return {
              label: O.label,
              value: L(de),
              color: Ye(re >= 0 ? re : 0, pe, c)
            };
          }), se = B.length > 1 ? B.reduce((O, re) => O + (Number(te[re.key]) || 0), 0) : null;
          J(le), D({
            x: oe,
            y: ue,
            title: k[le] || `Item ${le + 1}`,
            items: Q,
            footer: se !== null ? `Total: ${L(se)}` : void 0
          });
        }, xe = () => {
          J(null), D(null);
        };
        return /* @__PURE__ */ a(Ne, { children: [
          /* @__PURE__ */ a(
            "svg",
            {
              ref: H,
              width: z,
              height: g,
              viewBox: `0 0 ${z} ${g}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": C || l || "Bar chart",
              onMouseLeave: xe,
              children: [
                /* @__PURE__ */ e(
                  Pr,
                  {
                    width: z,
                    height: g,
                    padding: W,
                    orientation: i,
                    showGrid: u,
                    numericTicks: A.ticks,
                    numericMin: A.min,
                    numericMax: A.max,
                    categories: k,
                    xAxisLabel: w,
                    yAxisLabel: S,
                    valueFormatter: L
                  }
                ),
                t.map((le, oe) => {
                  const ue = Z === oe, te = Z !== null && !ue;
                  if (N) {
                    const he = j / U, Ee = Math.min(12, he * 0.22), Pe = Math.max(4, he - Ee * 2), Me = W.left + V * Y;
                    let je = 0, Ue = 0;
                    return /* @__PURE__ */ a("g", { children: [
                      /* @__PURE__ */ e(
                        "rect",
                        {
                          x: W.left,
                          y: W.top + oe * he,
                          width: Y,
                          height: he,
                          fill: ue ? "var(--eg-bg-surface-hover, rgba(148, 163, 184, 0.08))" : "transparent",
                          onMouseMove: (ke) => {
                            var Ie;
                            const Be = (Ie = ke.currentTarget.ownerSVGElement) == null ? void 0 : Ie.getBoundingClientRect(), We = Be ? ke.clientX - Be.left : Me, $e = W.top + oe * he + he / 2;
                            ae(oe, We, $e);
                          }
                        }
                      ),
                      B.map((ke, Be) => {
                        const We = n.findIndex((be) => be.key === ke.key), $e = Number(le[ke.key]) || 0, Ie = Ye(
                          We >= 0 ? We : Be,
                          n.length === 1 && le.color ? String(le.color) : ke.color,
                          c
                        );
                        let Te = Me, _e = 0, Re = W.top + oe * he + Ee, ze = Pe;
                        if (o === "stacked") {
                          const be = $e >= 0 ? je : Ue, Fe = be + $e;
                          $e >= 0 ? je = Fe : Ue = Fe;
                          const Ae = W.left + (be - A.min) / P * Y, at = W.left + (Fe - A.min) / P * Y;
                          Te = Math.min(Ae, at), _e = Math.max(0, Math.abs(at - Ae));
                        } else {
                          const be = Pe / ee, Fe = ee > 1 ? Math.min(4, be * 0.15) : 0;
                          ze = Math.max(2, be - Fe), Re += Be * be + Fe / 2;
                          const Ae = W.left + ($e - A.min) / P * Y;
                          Te = Math.min(Me, Ae), _e = Math.max(0, Math.abs(Ae - Me));
                        }
                        const Ot = Math.min(y, _e / 2, ze / 2);
                        return /* @__PURE__ */ a("g", { children: [
                          /* @__PURE__ */ e(
                            "rect",
                            {
                              x: Te,
                              y: Re,
                              width: _e,
                              height: ze,
                              rx: Ot,
                              ry: Ot,
                              fill: Ie,
                              opacity: te ? 0.45 : 1,
                              className: "eg-chart-interactive",
                              style: { cursor: T ? "pointer" : "default" },
                              tabIndex: T ? 0 : void 0,
                              role: T ? "button" : void 0,
                              "aria-label": `${k[oe]} ${ke.label}: ${L($e)}`,
                              onMouseMove: (be) => {
                                var at;
                                const Fe = (at = be.currentTarget.ownerSVGElement) == null ? void 0 : at.getBoundingClientRect(), Ae = Fe ? be.clientX - Fe.left : Te + _e;
                                ae(oe, Ae, Re);
                              },
                              onFocus: () => ae(oe, Te + _e, Re),
                              onBlur: xe,
                              onClick: () => T == null ? void 0 : T(le, ke.key, oe),
                              onKeyDown: (be) => {
                                T && (be.key === "Enter" || be.key === " ") && (be.preventDefault(), T(le, ke.key, oe));
                              }
                            }
                          ),
                          h && _e > 0 && o === "grouped" && /* @__PURE__ */ e(
                            "text",
                            {
                              x: $e >= 0 ? Te + _e + 6 : Te - 6,
                              y: Re + ze / 2,
                              dy: "0.35em",
                              textAnchor: $e >= 0 ? "start" : "end",
                              className: "eg-chart-value-label",
                              children: L($e)
                            }
                          )
                        ] }, `bar-${oe}-${ke.key}`);
                      })
                    ] }, `bar-row-${oe}`);
                  }
                  const Q = Y / U, se = Math.min(18, Q * 0.22), O = Math.max(4, Q - se * 2), re = W.top + j - V * j;
                  let de = 0, pe = 0;
                  return /* @__PURE__ */ a("g", { children: [
                    /* @__PURE__ */ e(
                      "rect",
                      {
                        x: W.left + oe * Q,
                        y: W.top,
                        width: Q,
                        height: j,
                        fill: ue ? "var(--eg-bg-surface-hover, rgba(148, 163, 184, 0.08))" : "transparent",
                        onMouseMove: (he) => {
                          var je;
                          const Ee = (je = he.currentTarget.ownerSVGElement) == null ? void 0 : je.getBoundingClientRect(), Pe = W.left + oe * Q + Q / 2, Me = Ee ? he.clientY - Ee.top : W.top + 40;
                          ae(oe, Pe, Me);
                        }
                      }
                    ),
                    B.map((he, Ee) => {
                      const Pe = n.findIndex((Ie) => Ie.key === he.key), Me = Number(le[he.key]) || 0, je = Ye(
                        Pe >= 0 ? Pe : Ee,
                        n.length === 1 && le.color ? String(le.color) : he.color,
                        c
                      );
                      let Ue = W.left + oe * Q + se, ke = O, Be = re, We = 0;
                      if (o === "stacked") {
                        const Ie = Me >= 0 ? de : pe, Te = Ie + Me;
                        Me >= 0 ? de = Te : pe = Te;
                        const _e = W.top + j - (Ie - A.min) / P * j, Re = W.top + j - (Te - A.min) / P * j;
                        Be = Math.min(_e, Re), We = Math.max(0, Math.abs(_e - Re));
                      } else {
                        const Ie = O / ee, Te = ee > 1 ? Math.min(5, Ie * 0.16) : 0;
                        ke = Math.max(2, Ie - Te), Ue += Ee * Ie + Te / 2;
                        const _e = W.top + j - (Me - A.min) / P * j;
                        Be = Math.min(re, _e), We = Math.max(0, Math.abs(re - _e));
                      }
                      const $e = Math.min(y, ke / 2, We / 2);
                      return /* @__PURE__ */ a("g", { children: [
                        /* @__PURE__ */ e(
                          "rect",
                          {
                            x: Ue,
                            y: Be,
                            width: ke,
                            height: We,
                            rx: $e,
                            ry: $e,
                            fill: je,
                            opacity: te ? 0.45 : 1,
                            className: "eg-chart-interactive",
                            style: { cursor: T ? "pointer" : "default" },
                            tabIndex: T ? 0 : void 0,
                            role: T ? "button" : void 0,
                            "aria-label": `${k[oe]} ${he.label}: ${L(Me)}`,
                            onMouseMove: () => ae(oe, Ue + ke / 2, Be),
                            onFocus: () => ae(oe, Ue + ke / 2, Be),
                            onBlur: xe,
                            onClick: () => T == null ? void 0 : T(le, he.key, oe),
                            onKeyDown: (Ie) => {
                              T && (Ie.key === "Enter" || Ie.key === " ") && (Ie.preventDefault(), T(le, he.key, oe));
                            }
                          }
                        ),
                        h && We > 0 && o === "grouped" && /* @__PURE__ */ e(
                          "text",
                          {
                            x: Ue + ke / 2,
                            y: Me >= 0 ? Be - 6 : Be + We + 12,
                            textAnchor: "middle",
                            className: "eg-chart-value-label",
                            children: L(Me)
                          }
                        )
                      ] }, `bar-${oe}-${he.key}`);
                    })
                  ] }, `bar-col-${oe}`);
                })
              ]
            }
          ),
          /* @__PURE__ */ e(Ft, { tooltip: q, containerWidth: z })
        ] });
      }
    }
  );
}
const kl = [{ key: "value", label: "Value" }];
function Sl({
  data: t,
  xKey: r = "label",
  series: n = kl,
  curve: i = "smooth",
  showArea: o = !1,
  showDots: l = !0,
  showGrid: s = !0,
  strokeWidth: g = 2.5,
  referenceLines: c = [],
  title: p,
  subtitle: d,
  height: u = 300,
  colors: h,
  loading: f = !1,
  emptyMessage: m = "No line chart data available.",
  showLegend: y = !0,
  interactiveLegend: v = !0,
  exportable: b = !1,
  exportFileName: x = "line-chart",
  headerAction: w,
  xAxisLabel: S,
  yAxisLabel: L,
  includeZero: T = !0,
  valueFormatter: C = Ze,
  onPointClick: R,
  ariaLabel: _,
  style: H,
  className: E = ""
}) {
  const F = ur().replace(/:/g, ""), q = we(null), [D, Z] = $(/* @__PURE__ */ new Set()), [J, B] = $(null), [k, A] = $(null), M = ie(
    () => n.filter((j) => !D.has(j.key)),
    [n, D]
  ), G = ie(
    () => t.map((j) => String(j[r] ?? "")),
    [t, r]
  ), ne = ie(() => {
    let j = 1 / 0, P = -1 / 0;
    for (const V of t)
      for (const U of M) {
        const ee = Number(V[U.key]);
        Number.isFinite(ee) && (ee < j && (j = ee), ee > P && (P = ee));
      }
    for (const V of c)
      Number.isFinite(V.value) && (V.value < j && (j = V.value), V.value > P && (P = V.value));
    return (!Number.isFinite(j) || !Number.isFinite(P)) && (j = 0, P = 10), Bt(j, P, 5, T);
  }, [t, M, c, T]), N = (j) => {
    Z((P) => {
      const V = new Set(P);
      return V.has(j) ? V.delete(j) : V.add(j), V;
    });
  }, W = ie(
    () => n.map((j, P) => ({
      key: j.key,
      label: j.label,
      color: Ye(P, j.color, h),
      hidden: D.has(j.key)
    })),
    [n, h, D]
  ), z = y && n.length > 1, Y = ie(
    () => ({
      top: 18,
      right: 22,
      bottom: S ? 46 : 34,
      left: L ? 64 : 52
    }),
    [S, L]
  );
  return /* @__PURE__ */ e(
    Pt,
    {
      title: p,
      subtitle: d,
      height: u,
      loading: f,
      isEmpty: t.length === 0,
      emptyMessage: m,
      exportable: b,
      exportFileName: x,
      headerAction: w,
      svgRef: q,
      style: H,
      className: E,
      legend: z ? /* @__PURE__ */ e(
        xr,
        {
          items: W,
          interactive: v,
          onToggle: N
        }
      ) : void 0,
      children: (j) => {
        const P = Math.max(40, j - Y.left - Y.right), V = Math.max(40, u - Y.top - Y.bottom), U = ne.max - ne.min || 1, ee = t.length > 0 ? P / t.length : P, ae = Y.top + V, xe = (Q) => Y.left + Q * ee + ee / 2, le = (Q) => Y.top + V - (Q - ne.min) / U * V, oe = M.map((Q) => {
          const se = n.findIndex((de) => de.key === Q.key), O = Ye(se >= 0 ? se : 0, Q.color, h), re = t.map((de, pe) => {
            const he = Number(de[Q.key]) || 0;
            return { x: xe(pe), y: le(he), value: he };
          });
          return { series: Q, color: O, pts: re };
        }), ue = (Q, se) => {
          if (!t[Q]) return;
          const re = xe(Q), de = oe.map(({ series: he, color: Ee, pts: Pe }) => {
            var Me;
            return {
              label: he.label,
              value: C(((Me = Pe[Q]) == null ? void 0 : Me.value) ?? 0),
              color: Ee
            };
          }), pe = se ?? Math.min(...oe.map((he) => {
            var Ee;
            return ((Ee = he.pts[Q]) == null ? void 0 : Ee.y) ?? Y.top + 30;
          }));
          B(Q), A({
            x: re,
            y: pe,
            title: G[Q] || `Point ${Q + 1}`,
            items: de
          });
        }, te = () => {
          B(null), A(null);
        };
        return /* @__PURE__ */ a(Ne, { children: [
          /* @__PURE__ */ a(
            "svg",
            {
              ref: q,
              width: j,
              height: u,
              viewBox: `0 0 ${j} ${u}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": _ || p || "Line chart",
              onMouseLeave: te,
              children: [
                /* @__PURE__ */ e("defs", { children: oe.map(({ series: Q, color: se }) => /* @__PURE__ */ a(
                  "linearGradient",
                  {
                    id: `eg-line-area-${F}-${Q.key}`,
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      /* @__PURE__ */ e("stop", { offset: "0%", stopColor: se, stopOpacity: "0.28" }),
                      /* @__PURE__ */ e("stop", { offset: "100%", stopColor: se, stopOpacity: "0.02" })
                    ]
                  },
                  `grad-${Q.key}`
                )) }),
                /* @__PURE__ */ e(
                  Pr,
                  {
                    width: j,
                    height: u,
                    padding: Y,
                    orientation: "vertical",
                    showGrid: s,
                    numericTicks: ne.ticks,
                    numericMin: ne.min,
                    numericMax: ne.max,
                    categories: G,
                    xAxisLabel: S,
                    yAxisLabel: L,
                    valueFormatter: C
                  }
                ),
                c.map((Q, se) => {
                  const O = le(Q.value), re = Q.color || "var(--eg-color-amber, #f59e0b)";
                  return /* @__PURE__ */ a("g", { children: [
                    /* @__PURE__ */ e(
                      "line",
                      {
                        x1: Y.left,
                        y1: O,
                        x2: Y.left + P,
                        y2: O,
                        stroke: re,
                        strokeWidth: 1.5,
                        strokeDasharray: Q.dashed !== !1 ? "5 4" : void 0
                      }
                    ),
                    Q.label && /* @__PURE__ */ e(
                      "text",
                      {
                        x: Y.left + P - 4,
                        y: O - 5,
                        textAnchor: "end",
                        fill: re,
                        fontSize: "11",
                        fontWeight: "600",
                        children: Q.label
                      }
                    )
                  ] }, `ref-line-${se}`);
                }),
                J !== null && t[J] && /* @__PURE__ */ e(
                  "line",
                  {
                    x1: xe(J),
                    y1: Y.top,
                    x2: xe(J),
                    y2: ae,
                    stroke: "var(--eg-border-hover, rgba(148, 163, 184, 0.45))",
                    strokeWidth: 1,
                    strokeDasharray: "4 4"
                  }
                ),
                oe.map(({ series: Q, color: se, pts: O }) => {
                  const re = ai(O, i === "smooth"), de = o && O.length > 1 ? `${re} L ${O[O.length - 1].x.toFixed(2)} ${ae.toFixed(2)} L ${O[0].x.toFixed(2)} ${ae.toFixed(2)} Z` : "";
                  return /* @__PURE__ */ a("g", { children: [
                    o && de && /* @__PURE__ */ e(
                      "path",
                      {
                        d: de,
                        fill: `url(#eg-line-area-${F}-${Q.key})`,
                        stroke: "none"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "path",
                      {
                        d: re,
                        fill: "none",
                        stroke: se,
                        strokeWidth: g,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeDasharray: Q.dashed ? "6 4" : void 0
                      }
                    )
                  ] }, `series-${Q.key}`);
                }),
                t.map((Q, se) => /* @__PURE__ */ e(
                  "rect",
                  {
                    x: Y.left + se * ee,
                    y: Y.top,
                    width: ee,
                    height: V,
                    fill: "transparent",
                    onMouseMove: (O) => {
                      var pe;
                      const re = (pe = O.currentTarget.ownerSVGElement) == null ? void 0 : pe.getBoundingClientRect(), de = re ? O.clientY - re.top : void 0;
                      ue(se, de);
                    }
                  },
                  `hit-${se}`
                )),
                oe.map(
                  ({ series: Q, color: se, pts: O }) => O.map((re, de) => {
                    const pe = J === de;
                    return !l && !pe ? null : /* @__PURE__ */ e(
                      "circle",
                      {
                        cx: re.x,
                        cy: re.y,
                        r: pe ? 5.5 : 3.5,
                        fill: pe ? se : "var(--eg-bg-surface, #ffffff)",
                        stroke: se,
                        strokeWidth: 2,
                        className: "eg-chart-interactive",
                        style: { cursor: R ? "pointer" : "default" },
                        tabIndex: R ? 0 : void 0,
                        role: R ? "button" : void 0,
                        "aria-label": `${G[de]} ${Q.label}: ${C(re.value)}`,
                        onMouseEnter: () => ue(de, re.y),
                        onFocus: () => ue(de, re.y),
                        onBlur: te,
                        onClick: () => R == null ? void 0 : R(t[de], Q.key, de),
                        onKeyDown: (he) => {
                          R && (he.key === "Enter" || he.key === " ") && (he.preventDefault(), R(t[de], Q.key, de));
                        }
                      },
                      `dot-${Q.key}-${de}`
                    );
                  })
                )
              ]
            }
          ),
          /* @__PURE__ */ e(Ft, { tooltip: k, containerWidth: j })
        ] });
      }
    }
  );
}
const Cl = ({
  data: t,
  variant: r = "pie",
  innerRadiusRatio: n,
  labelMode: i = "percent",
  centerValue: o,
  centerLabel: l,
  title: s,
  subtitle: g,
  height: c = 300,
  colors: p,
  loading: d = !1,
  emptyMessage: u = "No distribution data available.",
  showLegend: h = !0,
  interactiveLegend: f = !0,
  exportable: m = !1,
  exportFileName: y = "pie-chart",
  headerAction: v,
  valueFormatter: b = Ze,
  onSliceClick: x,
  ariaLabel: w,
  style: S,
  className: L = ""
}) => {
  const T = we(null), [C, R] = $(/* @__PURE__ */ new Set()), [_, H] = $(null), [E, F] = $(null), q = ie(
    () => t.map((A, M) => ({
      ...A,
      sliceKey: A.id || `${A.label}-${M}`,
      safeValue: Math.max(0, Number(A.value) || 0),
      resolvedColor: Ye(M, A.color, p)
    })),
    [t, p]
  ), D = ie(
    () => q.filter((A) => !C.has(A.sliceKey) && A.safeValue > 0),
    [q, C]
  ), Z = ie(
    () => D.reduce((A, M) => A + M.safeValue, 0),
    [D]
  ), J = (A) => {
    R((M) => {
      const G = new Set(M);
      return G.has(A) ? G.delete(A) : G.add(A), G;
    });
  }, B = ie(
    () => q.map((A) => ({
      key: A.sliceKey,
      label: A.label,
      color: A.resolvedColor,
      hidden: C.has(A.sliceKey)
    })),
    [q, C]
  ), k = ie(() => typeof n == "number" ? Math.min(0.85, Math.max(0, n)) : r === "donut" ? 0.62 : 0, [n, r]);
  return /* @__PURE__ */ e(
    Pt,
    {
      title: s,
      subtitle: g,
      height: c,
      loading: d,
      isEmpty: t.length === 0 || q.every((A) => A.safeValue <= 0),
      emptyMessage: u,
      exportable: m,
      exportFileName: y,
      headerAction: v,
      svgRef: T,
      style: S,
      className: L,
      legend: h ? /* @__PURE__ */ e(
        xr,
        {
          items: B,
          interactive: f,
          onToggle: J
        }
      ) : void 0,
      children: (A) => {
        const M = Math.min(A, c), G = A / 2, ne = c / 2, N = Math.max(36, M / 2 - 22), W = N * k;
        let z = 0;
        const Y = D.map((U, ee) => {
          const ae = Z > 0 ? U.safeValue / Z : 0, xe = ae * 360, le = z, oe = z + xe, ue = le + xe / 2;
          return z = oe, {
            ...U,
            idx: ee,
            share: ae,
            percentText: `${(ae * 100).toFixed((ae * 100 >= 10, 1))}%`,
            startAngle: le,
            endAngle: oe,
            midAngle: ue
          };
        }), j = k >= 0.4 && (o !== void 0 || l !== void 0), P = (U, ee, ae) => {
          H(U.idx), F({
            x: ee,
            y: ae,
            title: U.label,
            items: [
              {
                label: "Value",
                value: b(U.safeValue),
                color: U.resolvedColor
              },
              {
                label: "Share",
                value: U.percentText,
                color: U.resolvedColor
              }
            ],
            footer: `Total: ${b(Z)}`
          });
        }, V = () => {
          H(null), F(null);
        };
        return /* @__PURE__ */ a("div", { className: "eg-chart-pie-wrap", children: [
          /* @__PURE__ */ e(
            "svg",
            {
              ref: T,
              width: A,
              height: c,
              viewBox: `0 0 ${A} ${c}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": w || s || (r === "donut" ? "Donut chart" : "Pie chart"),
              onMouseLeave: V,
              children: Y.map((U) => {
                const ee = _ === U.idx, ae = _ !== null && !ee, le = fl(
                  G,
                  ne,
                  N + (ee ? 5 : 0),
                  W,
                  U.startAngle,
                  U.endAngle
                ), oe = W > 0 ? (N + W) / 2 : N * 0.65, ue = et(G, ne, oe, U.midAngle), te = i !== "none" && U.share >= 0.06;
                let Q = U.percentText;
                return i === "value" ? Q = b(U.safeValue) : i === "label" && (Q = U.label), /* @__PURE__ */ a("g", { children: [
                  /* @__PURE__ */ e(
                    "path",
                    {
                      d: le,
                      fill: U.resolvedColor,
                      stroke: "var(--eg-bg-surface, #ffffff)",
                      strokeWidth: Y.length > 1 ? 2 : 0,
                      opacity: ae ? 0.55 : 1,
                      className: "eg-chart-interactive",
                      style: { cursor: x ? "pointer" : "default" },
                      tabIndex: x ? 0 : void 0,
                      role: x ? "button" : void 0,
                      "aria-label": `${U.label}: ${b(U.safeValue)} (${U.percentText})`,
                      onMouseMove: (se) => {
                        var pe;
                        const O = (pe = se.currentTarget.ownerSVGElement) == null ? void 0 : pe.getBoundingClientRect(), re = O ? se.clientX - O.left : ue.x, de = O ? se.clientY - O.top : ue.y;
                        P(U, re, de);
                      },
                      onFocus: () => P(U, ue.x, ue.y),
                      onBlur: V,
                      onClick: () => x == null ? void 0 : x(U, U.idx),
                      onKeyDown: (se) => {
                        x && (se.key === "Enter" || se.key === " ") && (se.preventDefault(), x(U, U.idx));
                      }
                    }
                  ),
                  te && /* @__PURE__ */ e(
                    "text",
                    {
                      x: ue.x,
                      y: ue.y,
                      dy: "0.35em",
                      textAnchor: "middle",
                      fill: "#ffffff",
                      fontSize: "11.5",
                      fontWeight: "700",
                      style: {
                        pointerEvents: "none",
                        textShadow: "0 1px 2px rgba(0,0,0,0.45)"
                      },
                      children: Q
                    }
                  )
                ] }, U.sliceKey);
              })
            }
          ),
          j && /* @__PURE__ */ a(
            "div",
            {
              className: "eg-chart-donut-center",
              style: { maxWidth: `${Math.max(70, W * 1.75)}px` },
              children: [
                o !== void 0 && /* @__PURE__ */ e("div", { className: "eg-chart-donut-center-value", children: o }),
                l !== void 0 && /* @__PURE__ */ e("div", { className: "eg-chart-donut-center-label", children: l })
              ]
            }
          ),
          /* @__PURE__ */ e(Ft, { tooltip: E, containerWidth: A })
        ] });
      }
    }
  );
}, Zs = ({
  data: t,
  bins: r,
  binWidth: n,
  mode: i = "count",
  barColor: o,
  barRadius: l = 4,
  showGrid: s = !0,
  showValues: g = !1,
  showMean: c = !1,
  showMedian: p = !1,
  title: d,
  subtitle: u,
  height: h = 300,
  colors: f,
  loading: m = !1,
  emptyMessage: y = "No numeric samples available for histogram.",
  exportable: v = !1,
  exportFileName: b = "histogram",
  headerAction: x,
  xAxisLabel: w,
  yAxisLabel: S,
  valueFormatter: L = Ze,
  onBinClick: T,
  ariaLabel: C,
  style: R,
  className: _ = ""
}) => {
  const H = we(null), [E, F] = $(null), [q, D] = $(null), Z = ie(
    () => xl(t, r, n, L),
    [t, r, n, L]
  ), J = ie(() => {
    const G = Z.bins.reduce((ne, N) => {
      const W = i === "percent" ? N.percent : N.count;
      return W > ne ? W : ne;
    }, 0);
    return Bt(0, G, 5, !0);
  }, [Z.bins, i]), B = ie(
    () => Z.bins.map((G) => G.label),
    [Z.bins]
  ), k = Ye(0, o, f), A = ie(
    () => ({
      top: 22,
      right: 20,
      bottom: w ? 46 : 34,
      left: S ? 64 : 52
    }),
    [w, S]
  ), M = (G) => i === "percent" ? `${G}%` : Ze(G);
  return /* @__PURE__ */ e(
    Pt,
    {
      title: d,
      subtitle: u,
      height: h,
      loading: m,
      isEmpty: Z.bins.length === 0,
      emptyMessage: y,
      exportable: v,
      exportFileName: b,
      headerAction: x,
      svgRef: H,
      style: R,
      className: _,
      children: (G) => {
        const ne = Math.max(40, G - A.left - A.right), N = Math.max(40, h - A.top - A.bottom), W = J.max - J.min || 1, z = Z.max - Z.min || 1, Y = ne / Math.max(1, Z.bins.length), j = Math.min(4, Y * 0.08), P = Math.max(2, Y - j), V = (ee) => A.left + (ee - Z.min) / z * ne, U = () => {
          F(null), D(null);
        };
        return /* @__PURE__ */ a(Ne, { children: [
          /* @__PURE__ */ a(
            "svg",
            {
              ref: H,
              width: G,
              height: h,
              viewBox: `0 0 ${G} ${h}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": C || d || "Histogram",
              onMouseLeave: U,
              children: [
                /* @__PURE__ */ e(
                  Pr,
                  {
                    width: G,
                    height: h,
                    padding: A,
                    orientation: "vertical",
                    showGrid: s,
                    numericTicks: J.ticks,
                    numericMin: J.min,
                    numericMax: J.max,
                    categories: B,
                    xAxisLabel: w,
                    yAxisLabel: S,
                    valueFormatter: M
                  }
                ),
                Z.bins.map((ee, ae) => {
                  const xe = i === "percent" ? ee.percent : ee.count, le = Math.max(0, (xe - J.min) / W * N), oe = A.left + ae * Y + j / 2, ue = A.top + N - le, te = Math.min(l, P / 2, le / 2), se = E !== null && !(E === ae), O = () => {
                    F(ae), D({
                      x: oe + P / 2,
                      y: ue,
                      title: `Range: ${ee.label}`,
                      items: [
                        {
                          label: "Count",
                          value: `${ee.count}`,
                          color: k
                        },
                        {
                          label: "Share",
                          value: `${ee.percent}%`,
                          color: k
                        }
                      ],
                      footer: `Sample size: ${t.length}`
                    });
                  };
                  return /* @__PURE__ */ a("g", { children: [
                    /* @__PURE__ */ e(
                      "rect",
                      {
                        x: oe,
                        y: ue,
                        width: P,
                        height: le,
                        rx: te,
                        ry: te,
                        fill: k,
                        opacity: se ? 0.5 : 0.9,
                        className: "eg-chart-interactive",
                        style: { cursor: T ? "pointer" : "default" },
                        tabIndex: T ? 0 : void 0,
                        role: T ? "button" : void 0,
                        "aria-label": `Bin ${ee.label}: ${ee.count} (${ee.percent}%)`,
                        onMouseMove: O,
                        onFocus: O,
                        onBlur: U,
                        onClick: () => T == null ? void 0 : T(ee, ae),
                        onKeyDown: (re) => {
                          T && (re.key === "Enter" || re.key === " ") && (re.preventDefault(), T(ee, ae));
                        }
                      }
                    ),
                    g && le > 0 && /* @__PURE__ */ e(
                      "text",
                      {
                        x: oe + P / 2,
                        y: ue - 6,
                        textAnchor: "middle",
                        className: "eg-chart-value-label",
                        children: M(xe)
                      }
                    )
                  ] }, `hist-bin-${ae}`);
                }),
                c && /* @__PURE__ */ a("g", { children: [
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: V(Z.mean),
                      y1: A.top,
                      x2: V(Z.mean),
                      y2: A.top + N,
                      stroke: "var(--eg-color-amber, #f59e0b)",
                      strokeWidth: 1.75,
                      strokeDasharray: "5 4"
                    }
                  ),
                  /* @__PURE__ */ a(
                    "text",
                    {
                      x: V(Z.mean),
                      y: A.top - 6,
                      textAnchor: "middle",
                      fill: "var(--eg-color-amber, #f59e0b)",
                      fontSize: "11",
                      fontWeight: "700",
                      children: [
                        "Mean (",
                        L(Z.mean),
                        ")"
                      ]
                    }
                  )
                ] }),
                p && /* @__PURE__ */ a("g", { children: [
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: V(Z.median),
                      y1: A.top,
                      x2: V(Z.median),
                      y2: A.top + N,
                      stroke: "var(--eg-color-sky, #38bdf8)",
                      strokeWidth: 1.75,
                      strokeDasharray: "3 3"
                    }
                  ),
                  /* @__PURE__ */ a(
                    "text",
                    {
                      x: V(Z.median),
                      y: A.top + 12,
                      textAnchor: "middle",
                      fill: "var(--eg-color-sky, #38bdf8)",
                      fontSize: "11",
                      fontWeight: "700",
                      children: [
                        "Median (",
                        L(Z.median),
                        ")"
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e(Ft, { tooltip: q, containerWidth: G })
        ] });
      }
    }
  );
}, Js = ({
  data: t,
  pointRadius: r = 5,
  minBubbleRadius: n = 4,
  maxBubbleRadius: i = 16,
  showTrendline: o = !1,
  showGrid: l = !0,
  title: s,
  subtitle: g,
  height: c = 300,
  colors: p,
  loading: d = !1,
  emptyMessage: u = "No scatter plot points available.",
  showLegend: h = !0,
  interactiveLegend: f = !0,
  exportable: m = !1,
  exportFileName: y = "scatter-plot",
  headerAction: v,
  xAxisLabel: b,
  yAxisLabel: x,
  xFormatter: w = Ze,
  yFormatter: S = Ze,
  zFormatter: L = Ze,
  onPointClick: T,
  ariaLabel: C,
  style: R,
  className: _ = ""
}) => {
  const H = we(null), [E, F] = $(/* @__PURE__ */ new Set()), [q, D] = $(null), [Z, J] = $(null), B = ie(() => {
    const P = [];
    for (const V of t) {
      const U = V.group || "Observations";
      P.includes(U) || P.push(U);
    }
    return P;
  }, [t]), k = ie(
    () => t.map((P, V) => {
      const U = P.group || "Observations", ee = Math.max(0, B.indexOf(U));
      return {
        ...P,
        origIdx: V,
        groupName: U,
        resolvedColor: Ye(ee, P.color, p)
      };
    }),
    [t, B, p]
  ), A = ie(
    () => k.filter((P) => !E.has(P.groupName)),
    [k, E]
  ), M = ie(() => {
    const P = A.map((ee) => ee.x).filter(Number.isFinite), V = P.length > 0 ? Math.min(...P) : 0, U = P.length > 0 ? Math.max(...P) : 10;
    return Bt(V, U, 6, !1);
  }, [A]), G = ie(() => {
    const P = A.map((ee) => ee.y).filter(Number.isFinite), V = P.length > 0 ? Math.min(...P) : 0, U = P.length > 0 ? Math.max(...P) : 10;
    return Bt(V, U, 5, !1);
  }, [A]), ne = ie(() => {
    const P = A.map((V) => V.z).filter((V) => typeof V == "number" && Number.isFinite(V));
    return P.length === 0 ? null : { min: Math.min(...P), max: Math.max(...P) };
  }, [A]), N = ie(
    () => o ? bl(A) : null,
    [o, A]
  ), W = (P) => {
    F((V) => {
      const U = new Set(V);
      return U.has(P) ? U.delete(P) : U.add(P), U;
    });
  }, z = ie(
    () => B.map((P, V) => ({
      key: P,
      label: P,
      color: Ye(V, void 0, p),
      hidden: E.has(P)
    })),
    [B, p, E]
  ), Y = h && B.length > 1, j = ie(
    () => ({
      top: 18,
      right: 22,
      bottom: b ? 46 : 34,
      left: x ? 64 : 52
    }),
    [b, x]
  );
  return /* @__PURE__ */ e(
    Pt,
    {
      title: s,
      subtitle: g,
      height: c,
      loading: d,
      isEmpty: t.length === 0,
      emptyMessage: u,
      exportable: m,
      exportFileName: y,
      headerAction: v,
      svgRef: H,
      style: R,
      className: _,
      legend: Y ? /* @__PURE__ */ e(
        xr,
        {
          items: z,
          interactive: f,
          onToggle: W
        }
      ) : void 0,
      children: (P) => {
        const V = Math.max(40, P - j.left - j.right), U = Math.max(40, c - j.top - j.bottom), ee = M.max - M.min || 1, ae = G.max - G.min || 1, xe = (te) => j.left + (te - M.min) / ee * V, le = (te) => j.top + U - (te - G.min) / ae * U, oe = (te) => {
          if (typeof te != "number" || !ne) return r;
          const Q = ne.max - ne.min;
          if (Q <= 0) return (n + i) / 2;
          const se = (te - ne.min) / Q;
          return n + se * (i - n);
        }, ue = () => {
          D(null), J(null);
        };
        return /* @__PURE__ */ a(Ne, { children: [
          /* @__PURE__ */ a(
            "svg",
            {
              ref: H,
              width: P,
              height: c,
              viewBox: `0 0 ${P} ${c}`,
              className: "eg-chart-svg",
              role: "img",
              "aria-label": C || s || "Scatter plot",
              onMouseLeave: ue,
              children: [
                G.ticks.map((te) => {
                  const Q = le(te);
                  return /* @__PURE__ */ a("g", { children: [
                    l && /* @__PURE__ */ e(
                      "line",
                      {
                        x1: j.left,
                        y1: Q,
                        x2: j.left + V,
                        y2: Q,
                        className: "eg-chart-gridline"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "text",
                      {
                        x: j.left - 10,
                        y: Q,
                        dy: "0.35em",
                        textAnchor: "end",
                        className: "eg-chart-axis-label",
                        children: S(te)
                      }
                    )
                  ] }, `y-${te}`);
                }),
                M.ticks.map((te) => {
                  const Q = xe(te);
                  return /* @__PURE__ */ a("g", { children: [
                    l && /* @__PURE__ */ e(
                      "line",
                      {
                        x1: Q,
                        y1: j.top,
                        x2: Q,
                        y2: j.top + U,
                        className: "eg-chart-gridline"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "text",
                      {
                        x: Q,
                        y: j.top + U + 18,
                        textAnchor: "middle",
                        className: "eg-chart-axis-label",
                        children: w(te)
                      }
                    )
                  ] }, `x-${te}`);
                }),
                /* @__PURE__ */ e(
                  "line",
                  {
                    x1: j.left,
                    y1: j.top,
                    x2: j.left,
                    y2: j.top + U,
                    className: "eg-chart-axis-line"
                  }
                ),
                /* @__PURE__ */ e(
                  "line",
                  {
                    x1: j.left,
                    y1: j.top + U,
                    x2: j.left + V,
                    y2: j.top + U,
                    className: "eg-chart-axis-line"
                  }
                ),
                b && /* @__PURE__ */ e(
                  "text",
                  {
                    x: j.left + V / 2,
                    y: c - 6,
                    textAnchor: "middle",
                    className: "eg-chart-axis-title",
                    children: b
                  }
                ),
                x && /* @__PURE__ */ e(
                  "text",
                  {
                    x: 14,
                    y: j.top + U / 2,
                    textAnchor: "middle",
                    transform: `rotate(-90, 14, ${j.top + U / 2})`,
                    className: "eg-chart-axis-title",
                    children: x
                  }
                ),
                N && /* @__PURE__ */ a("g", { children: [
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: xe(M.min),
                      y1: Math.max(
                        j.top,
                        Math.min(
                          j.top + U,
                          le(N.slope * M.min + N.intercept)
                        )
                      ),
                      x2: xe(M.max),
                      y2: Math.max(
                        j.top,
                        Math.min(
                          j.top + U,
                          le(N.slope * M.max + N.intercept)
                        )
                      ),
                      stroke: "var(--eg-text-muted, #64748b)",
                      strokeWidth: 1.75,
                      strokeDasharray: "6 4"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "text",
                    {
                      x: j.left + V - 4,
                      y: j.top + 12,
                      textAnchor: "end",
                      className: "eg-chart-axis-label",
                      children: `R² = ${N.r2.toFixed(2)}`
                    }
                  )
                ] }),
                A.map((te) => {
                  const Q = xe(te.x), se = le(te.y), O = oe(te.z), re = q === te.origIdx, de = q !== null && !re, pe = () => {
                    const he = [
                      { label: b || "X", value: w(te.x), color: te.resolvedColor },
                      { label: x || "Y", value: S(te.y), color: te.resolvedColor }
                    ];
                    typeof te.z == "number" && he.push({
                      label: "Size",
                      value: L(te.z),
                      color: te.resolvedColor
                    }), D(te.origIdx), J({
                      x: Q,
                      y: se - O,
                      title: te.label || te.groupName,
                      items: he,
                      footer: te.label && te.group ? `Group: ${te.group}` : void 0
                    });
                  };
                  return /* @__PURE__ */ e(
                    "circle",
                    {
                      cx: Q,
                      cy: se,
                      r: re ? O + 2 : O,
                      fill: te.resolvedColor,
                      fillOpacity: de ? 0.25 : 0.78,
                      stroke: te.resolvedColor,
                      strokeWidth: re ? 2.5 : 1.5,
                      className: "eg-chart-interactive",
                      style: { cursor: T ? "pointer" : "default" },
                      tabIndex: T ? 0 : void 0,
                      role: T ? "button" : void 0,
                      "aria-label": `${te.label || te.groupName}: (${w(te.x)}, ${S(te.y)})`,
                      onMouseEnter: pe,
                      onFocus: pe,
                      onBlur: ue,
                      onClick: () => T == null ? void 0 : T(te, te.origIdx),
                      onKeyDown: (he) => {
                        T && (he.key === "Enter" || he.key === " ") && (he.preventDefault(), T(te, te.origIdx));
                      }
                    },
                    `pt-${te.origIdx}`
                  );
                })
              ]
            }
          ),
          /* @__PURE__ */ e(Ft, { tooltip: Z, containerWidth: P })
        ] });
      }
    }
  );
}, Al = ({
  data: t,
  variant: r = "line",
  width: n = 120,
  height: i = 36,
  color: o = "var(--eg-color-primary, #10b981)",
  strokeWidth: l = 2,
  curve: s = "smooth",
  showLastDot: g = !0,
  showMinMaxDots: c = !1,
  ariaLabel: p = "Trend sparkline",
  className: d = "",
  style: u
}) => {
  const h = ur().replace(/:/g, ""), f = typeof n == "number" ? n : 120, m = 4, y = ie(() => {
    const _ = t.filter((k) => Number.isFinite(k));
    if (_.length === 0) return null;
    const H = Math.min(..._), E = Math.max(..._), F = E - H || 1, q = Math.max(8, f - m * 2), D = Math.max(8, i - m * 2), Z = _.map((k, A) => {
      const M = _.length === 1 ? m + q / 2 : m + A / (_.length - 1) * q, G = m + D - (k - H) / F * D;
      return { x: M, y: G, val: k, idx: A };
    }), J = _.indexOf(H), B = _.indexOf(E);
    return { clean: _, min: H, max: E, innerW: q, innerH: D, points: Z, minIdx: J, maxIdx: B };
  }, [t, f, i]);
  if (!y)
    return null;
  const { clean: v, points: b, innerW: x, innerH: w, minIdx: S, maxIdx: L } = y, T = ai(b, s === "smooth"), C = m + w, R = b.length > 1 ? `${T} L ${b[b.length - 1].x.toFixed(2)} ${C.toFixed(2)} L ${b[0].x.toFixed(2)} ${C.toFixed(2)} Z` : "";
  return /* @__PURE__ */ a(
    "svg",
    {
      width: n,
      height: i,
      viewBox: `0 0 ${f} ${i}`,
      preserveAspectRatio: "none",
      className: `eg-sparkline ${d}`.trim(),
      style: { display: "inline-block", verticalAlign: "middle", overflow: "visible", ...u },
      role: "img",
      "aria-label": p,
      children: [
        /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ a("linearGradient", { id: `eg-spark-grad-${h}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ e("stop", { offset: "0%", stopColor: o, stopOpacity: "0.32" }),
          /* @__PURE__ */ e("stop", { offset: "100%", stopColor: o, stopOpacity: "0.02" })
        ] }) }),
        r === "bar" ? (() => {
          const _ = x / v.length, H = Math.min(2, _ * 0.2), E = Math.max(2, _ - H), F = Math.min(0, y.min), q = y.max - F || 1;
          return v.map((D, Z) => {
            const J = Math.max(2, (D - F) / q * w), B = m + Z * _ + H / 2, k = m + w - J;
            return /* @__PURE__ */ e(
              "rect",
              {
                x: B,
                y: k,
                width: E,
                height: J,
                rx: 1.5,
                fill: o,
                opacity: Z === v.length - 1 ? 1 : 0.72
              },
              Z
            );
          });
        })() : /* @__PURE__ */ a(Ne, { children: [
          r === "area" && R && /* @__PURE__ */ e("path", { d: R, fill: `url(#eg-spark-grad-${h})`, stroke: "none" }),
          /* @__PURE__ */ e(
            "path",
            {
              d: T,
              fill: "none",
              stroke: o,
              strokeWidth: l,
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          c && b[S] && /* @__PURE__ */ e(
            "circle",
            {
              cx: b[S].x,
              cy: b[S].y,
              r: 2.8,
              fill: "var(--eg-color-crimson, #ef4444)"
            }
          ),
          c && b[L] && /* @__PURE__ */ e(
            "circle",
            {
              cx: b[L].x,
              cy: b[L].y,
              r: 2.8,
              fill: "var(--eg-color-emerald, #00dc82)"
            }
          ),
          g && b.length > 0 && /* @__PURE__ */ e(
            "circle",
            {
              cx: b[b.length - 1].x,
              cy: b[b.length - 1].y,
              r: 3,
              fill: o
            }
          )
        ] })
      ]
    }
  );
};
function Qe(t, r) {
  return r.getValue ? r.getValue(t) : t[r.key];
}
function Il(t, r, n = "string") {
  if (t == null && r == null) return 0;
  if (t == null) return -1;
  if (r == null) return 1;
  switch (n) {
    case "number": {
      const i = Number(t), o = Number(r);
      return Number.isNaN(i) && Number.isNaN(o) ? 0 : Number.isNaN(i) ? -1 : Number.isNaN(o) ? 1 : i - o;
    }
    case "date": {
      const i = new Date(t).getTime() || 0, o = new Date(r).getTime() || 0;
      return i - o;
    }
    case "ip": {
      const i = String(t).trim().split(".").map((l) => parseInt(l, 10) || 0), o = String(r).trim().split(".").map((l) => parseInt(l, 10) || 0);
      for (let l = 0; l < 4; l++) {
        const s = (i[l] || 0) - (o[l] || 0);
        if (s !== 0) return s;
      }
      return 0;
    }
    case "string":
    default:
      return String(t).localeCompare(String(r), void 0, {
        sensitivity: "base",
        numeric: !0
      });
  }
}
function fn(t) {
  if (t == null) return '""';
  let r = String(t);
  return /^[=+\-@\t\r]/.test(r) && (r = `'${r}`), (r.includes('"') || r.includes(",") || r.includes(`
`) || r.includes("\r")) && (r = `"${r.replace(/"/g, '""')}"`), r;
}
function mn(t, r, n) {
  const i = new Blob([t], { type: r }), o = URL.createObjectURL(i), l = document.createElement("a");
  l.href = o, l.setAttribute("download", n), document.body.appendChild(l), l.click(), document.body.removeChild(l), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
function $r(t) {
  return t ? typeof t == "string" ? t.trim().length > 0 : !!(t.min && t.min.trim() || t.max && t.max.trim()) : !1;
}
function Ll(t) {
  var i, o;
  if (typeof t == "string") return t;
  const r = (i = t.min) == null ? void 0 : i.trim(), n = (o = t.max) == null ? void 0 : o.trim();
  return r && n ? `${r} – ${n}` : r ? `≥ ${r}` : n ? `≤ ${n}` : "";
}
function Nl(t, r = "text", n) {
  var o, l, s, g;
  if (!$r(n)) return !0;
  if (r === "select") {
    const c = String(n).trim().toLowerCase();
    return t != null && String(t).trim().toLowerCase() === c;
  }
  if (r === "number-range") {
    const c = n;
    if (t == null || t === "") return !1;
    const p = Number(t);
    if (!Number.isFinite(p)) return !1;
    if ((o = c.min) != null && o.trim()) {
      const d = Number(c.min);
      if (Number.isFinite(d) && p < d) return !1;
    }
    if ((l = c.max) != null && l.trim()) {
      const d = Number(c.max);
      if (Number.isFinite(d) && p > d) return !1;
    }
    return !0;
  }
  if (r === "date-range") {
    const c = n;
    if (t == null || t === "") return !1;
    const p = new Date(t).getTime();
    if (!Number.isFinite(p)) return !1;
    if ((s = c.min) != null && s.trim()) {
      const d = (/* @__PURE__ */ new Date(`${c.min}T00:00:00`)).getTime();
      if (Number.isFinite(d) && p < d) return !1;
    }
    if ((g = c.max) != null && g.trim()) {
      const d = (/* @__PURE__ */ new Date(`${c.max}T23:59:59.999`)).getTime();
      if (Number.isFinite(d) && p > d) return !1;
    }
    return !0;
  }
  const i = String(n).trim().toLowerCase();
  return t != null && String(t).toLowerCase().includes(i);
}
const er = ["compact", "comfortable", "spacious"];
function li({
  data: t,
  columns: r,
  keyExtractor: n,
  defaultPageSize: i = 15,
  pageSize: o,
  pageSizeOptions: l = [10, 15, 25, 50, 100],
  page: s,
  totalItems: g,
  manualPagination: c = !1,
  manualSorting: p = !1,
  manualFiltering: d = !1,
  onPageChange: u,
  onPageSizeChange: h,
  onSortChange: f,
  onFilterChange: m,
  onSearchChange: y,
  searchable: v = !0,
  searchPlaceholder: b = "Search records...",
  searchKeys: x,
  exportable: w = !0,
  exportFormats: S = ["csv"],
  exportFileName: L = "export.csv",
  loading: T = !1,
  emptyMessage: C = "No matching records found.",
  toolbarSlot: R,
  onRowClick: _,
  initialSortKey: H,
  initialSortDirection: E = null,
  multiSort: F = !1,
  showFilterRow: q,
  selectable: D = !1,
  selectedKeys: Z,
  defaultSelectedKeys: J = [],
  onSelectionChange: B,
  isRowSelectable: k,
  bulkActionsSlot: A,
  columnVisibilityToggle: M = !1,
  stickyHeader: G = !1,
  maxHeight: ne,
  density: N = "comfortable",
  densityToggle: W = !1,
  storageKey: z,
  renderExpandedRow: Y,
  expandOnRowClick: j = !1,
  defaultExpandedKeys: P = [],
  mobileCardView: V = !1,
  style: U,
  className: ee = ""
}) {
  const xe = `${ur()}-pagesize`, [le, oe] = $(""), [ue, te] = $(
    () => H && E ? [{ key: H, direction: E }] : []
  ), [Q, se] = $({}), [O, re] = $(i), [de, pe] = $(1), [he, Ee] = $(
    J
  ), [Pe, Me] = $(
    () => new Set(P)
  ), [je, Ue] = $(() => {
    const I = r.filter((X) => X.hidden).map((X) => X.key);
    if (z)
      try {
        const X = localStorage.getItem(`${z}::hiddenCols`);
        if (X) return new Set(JSON.parse(X));
      } catch {
      }
    return new Set(I);
  }), [ke, Be] = $(() => {
    if (z)
      try {
        const I = localStorage.getItem(`${z}::density`);
        if (I && er.includes(I)) return I;
      } catch {
      }
    return N;
  }), [We, $e] = $(!1), Ie = we(null), [Te, _e] = $(null), Re = we(null);
  ce(() => () => {
    Re.current !== null && window.clearTimeout(Re.current);
  }, []), ce(() => {
    if (!We) return;
    const I = (K) => {
      Ie.current && !Ie.current.contains(K.target) && $e(!1);
    }, X = (K) => {
      K.key === "Escape" && $e(!1);
    };
    return document.addEventListener("mousedown", I), document.addEventListener("keydown", X), () => {
      document.removeEventListener("mousedown", I), document.removeEventListener("keydown", X);
    };
  }, [We]), ce(() => {
    if (z)
      try {
        localStorage.setItem(
          `${z}::hiddenCols`,
          JSON.stringify(Array.from(je))
        );
      } catch {
      }
  }, [z, je]), ce(() => {
    if (z)
      try {
        localStorage.setItem(`${z}::density`, ke);
      } catch {
      }
  }, [z, ke]);
  const ze = o ?? O, Ot = s ?? de, be = fe(
    (I) => {
      s === void 0 && pe(I), u == null || u(I);
    },
    [s, u]
  ), Fe = fe(
    (I) => {
      o === void 0 && re(I), h == null || h(I);
    },
    [o, h]
  ), Ae = ie(
    () => r.filter((I) => !je.has(I.key)),
    [r, je]
  ), at = (I) => {
    Ue((X) => {
      const K = new Set(X);
      return K.has(I) ? K.delete(I) : r.length - K.size > 1 && K.add(I), K;
    });
  }, tt = ie(
    () => t.map((I, X) => ({
      row: I,
      index: X,
      key: n ? n(I, X) : X
    })),
    [t, n]
  ), gt = Z !== void 0 ? Z : he, pt = ie(() => new Set(gt), [gt]), ht = fe(
    (I) => {
      if (Z === void 0 && Ee(I), B) {
        const X = new Set(I), K = tt.filter((ge) => X.has(ge.key)).map((ge) => ge.row);
        B(I, K);
      }
    },
    [Z, tt, B]
  ), Vr = fe(() => ht([]), [ht]), Ge = ie(
    () => tt.filter((I) => pt.has(I.key)).map((I) => I.row),
    [tt, pt]
  ), di = ie(
    () => Ae.some((I) => I.filterable),
    [Ae]
  ), gi = q ?? di, pi = ie(() => {
    const I = {};
    for (const X of r)
      if (X.filterable && X.filterType === "select")
        if (X.filterOptions && X.filterOptions.length > 0)
          I[X.key] = X.filterOptions;
        else {
          const K = /* @__PURE__ */ new Set();
          for (const ge of t) {
            const me = Qe(ge, X);
            me != null && String(me).trim() !== "" && K.add(String(me).trim());
          }
          I[X.key] = Array.from(K).sort((ge, me) => ge.localeCompare(me));
        }
    return I;
  }, [r, t]), br = ie(() => {
    if (d) return tt;
    const I = le.toLowerCase().trim(), X = Object.entries(Q).filter(
      ([, K]) => $r(K)
    );
    return !I && X.length === 0 ? tt : tt.filter(({ row: K }) => {
      if (I && !(x && x.length > 0 ? x.some((me) => {
        const ye = r.find((Ce) => Ce.key === me), Se = ye ? Qe(K, ye) : K[me];
        return Se != null && String(Se).toLowerCase().includes(I);
      }) : r.some((me) => {
        const ye = Qe(K, me);
        return ye != null && String(ye).toLowerCase().includes(I);
      })))
        return !1;
      for (const [ge, me] of X) {
        const ye = r.find((Ce) => Ce.key === ge);
        if (!ye) continue;
        const Se = Qe(K, ye);
        if (!Nl(Se, ye.filterType || "text", me))
          return !1;
      }
      return !0;
    });
  }, [d, tt, le, x, r, Q]), rt = ie(() => p || ue.length === 0 ? br : [...br].sort((I, X) => {
    for (const K of ue) {
      const ge = r.find((Ce) => Ce.key === K.key), me = ge ? Qe(I.row, ge) : I.row[K.key], ye = ge ? Qe(X.row, ge) : X.row[K.key], Se = Il(me, ye, (ge == null ? void 0 : ge.sortType) || "string");
      if (Se !== 0)
        return K.direction === "desc" ? -Se : Se;
    }
    return 0;
  }), [p, br, ue, r]), hi = (I) => {
    const X = I.target.value;
    oe(X), y == null || y(X), be(1);
  }, Vt = (I, X) => {
    se((K) => {
      const ge = { ...K, [I]: X };
      return m == null || m(ge), ge;
    }), be(1);
  }, ui = (I) => {
    se((X) => {
      const K = { ...X };
      return delete K[I], m == null || m(K), K;
    }), be(1);
  }, fi = () => {
    oe(""), se({}), y == null || y(""), m == null || m({}), be(1);
  }, mi = (I, X = !1) => {
    te((K) => {
      const ge = K.findIndex((Ce) => Ce.key === I), me = ge >= 0 ? K[ge] : null;
      let ye = "asc";
      me && (ye = me.direction === "asc" ? "desc" : null);
      let Se;
      return F && X ? ge >= 0 ? Se = ye === null ? K.filter((Ce) => Ce.key !== I) : K.map((Ce) => Ce.key === I ? { ...Ce, direction: ye } : Ce) : Se = [...K, { key: I, direction: "asc" }] : Se = ye ? [{ key: I, direction: ye }] : [], f == null || f(Se), Se;
    }), be(1);
  }, Ut = c ? g ?? rt.length : rt.length, ut = Math.max(1, Math.ceil(Ut / ze)), Oe = Math.min(Math.max(1, Ot), ut), Gt = ie(() => {
    if (c) return rt;
    const I = (Oe - 1) * ze;
    return rt.slice(I, I + ze);
  }, [c, rt, Oe, ze]), yi = Ut === 0 ? 0 : (Oe - 1) * ze + 1, xi = Math.min(Oe * ze, Ut), qt = ie(
    () => Gt.filter(
      (I) => k ? k(I.row, I.index) : !0
    ),
    [Gt, k]
  ), vr = qt.length > 0 && qt.every((I) => pt.has(I.key)), bi = !vr && qt.some((I) => pt.has(I.key)), vi = () => {
    const I = new Set(qt.map((X) => X.key));
    if (vr)
      ht(gt.filter((X) => !I.has(X)));
    else {
      const X = new Set(gt);
      I.forEach((K) => X.add(K)), ht(Array.from(X));
    }
  }, wi = (I) => {
    pt.has(I) ? ht(gt.filter((X) => X !== I)) : ht([...gt, I]);
  }, Ur = (I) => {
    Me((X) => {
      const K = new Set(X);
      return K.has(I) ? K.delete(I) : K.add(I), K;
    });
  }, ki = fe((I, X) => {
    if (X == null) return;
    const K = String(X);
    navigator.clipboard && typeof navigator.clipboard.writeText == "function" && navigator.clipboard.writeText(K).catch(() => {
    }), _e(I), Re.current !== null && window.clearTimeout(Re.current), Re.current = window.setTimeout(() => {
      _e(null);
    }, 1400);
  }, []), Si = fe(
    (I) => {
      const X = D && Ge.length > 0 ? Ge : rt.map((Se) => Se.row);
      if (X.length === 0) return;
      const K = L.replace(/\.(csv|json)$/i, "") || "export";
      if (I === "json") {
        const Se = X.map((Ce) => {
          const Le = {};
          for (const it of Ae)
            Le[it.key] = Qe(Ce, it);
          return Le;
        });
        mn(
          JSON.stringify(Se, null, 2),
          "application/json;charset=utf-8;",
          `${K}.json`
        );
        return;
      }
      const ge = Ae.map((Se) => fn(Se.label)).join(","), me = X.map(
        (Se) => Ae.map((Ce) => fn(Qe(Se, Ce))).join(",")
      ), ye = "\uFEFF" + [ge, ...me].join(`\r
`);
      mn(ye, "text/csv;charset=utf-8;", `${K}.csv`);
    },
    [D, Ge, rt, Ae, L]
  ), wr = ie(
    () => Object.entries(Q).filter(([, I]) => $r(I)).map(([I, X]) => {
      var K;
      return {
        key: I,
        label: ((K = r.find((ge) => ge.key === I)) == null ? void 0 : K.label) || I,
        valueText: Ll(X)
      };
    }),
    [Q, r]
  ), qe = !!Y, nt = ie(
    () => Ae.some((I) => I.pinned === "left"),
    [Ae]
  ), kr = Ae.length + (D ? 1 : 0) + (qe ? 1 : 0), Gr = (qe ? 44 : 0) + (D ? 48 : 0), Ci = [
    "eg-datagrid-container",
    G ? "eg-datagrid-container--sticky" : "",
    `eg-datagrid-container--${ke}`,
    V ? "eg-datagrid-container--mobile-cards" : "",
    ee
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: Ci, style: U, children: [
    /* @__PURE__ */ a("div", { className: "eg-datagrid-toolbar", children: [
      /* @__PURE__ */ a("div", { className: "eg-datagrid-toolbar-left", children: [
        v && /* @__PURE__ */ a("div", { className: "eg-datagrid-search-wrap", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: le,
              onChange: hi,
              placeholder: b,
              "aria-label": b,
              className: "eg-datagrid-search-input"
            }
          ),
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" }),
                /* @__PURE__ */ e("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })
              ]
            }
          ),
          le && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "eg-datagrid-search-clear",
              onClick: () => {
                oe(""), y == null || y(""), be(1);
              },
              "aria-label": "Clear search",
              title: "Clear search",
              children: "×"
            }
          )
        ] }),
        R
      ] }),
      /* @__PURE__ */ a("div", { className: "eg-datagrid-toolbar-right", children: [
        W && /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            className: "eg-datagrid-btn",
            onClick: () => {
              const I = (er.indexOf(ke) + 1) % er.length;
              Be(er[I]);
            },
            title: `Row density: ${ke} (click to cycle)`,
            "aria-label": `Row density: ${ke}`,
            children: [
              "Density: ",
              ke.charAt(0).toUpperCase() + ke.slice(1)
            ]
          }
        ),
        M && /* @__PURE__ */ a("div", { className: "eg-datagrid-popover-wrap", ref: Ie, children: [
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: "eg-datagrid-btn",
              onClick: () => $e((I) => !I),
              "aria-expanded": We,
              "aria-haspopup": "menu",
              children: [
                "Columns (",
                Ae.length,
                "/",
                r.length,
                ")"
              ]
            }
          ),
          We && /* @__PURE__ */ a("div", { className: "eg-datagrid-popover", role: "menu", "aria-label": "Toggle visible columns", children: [
            /* @__PURE__ */ e("div", { className: "eg-datagrid-popover-title", children: "Visible Columns" }),
            r.map((I) => {
              const X = !je.has(I.key), K = X && Ae.length <= 1;
              return /* @__PURE__ */ a("label", { className: "eg-datagrid-popover-item", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "checkbox",
                    className: "eg-datagrid-checkbox",
                    checked: X,
                    disabled: K,
                    onChange: () => at(I.key)
                  }
                ),
                /* @__PURE__ */ e("span", { children: I.label })
              ] }, I.key);
            })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "eg-datagrid-pagesize", children: [
          /* @__PURE__ */ e("label", { htmlFor: xe, children: "Show:" }),
          /* @__PURE__ */ e(
            "select",
            {
              id: xe,
              value: ze,
              onChange: (I) => {
                Fe(Number(I.target.value)), be(1);
              },
              "aria-label": "Rows per page",
              className: "eg-datagrid-select",
              children: l.map((I) => /* @__PURE__ */ e("option", { value: I, children: I }, I))
            }
          )
        ] }),
        w && S.map((I) => {
          const X = I.toUpperCase(), K = D && Ge.length > 0;
          return /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => Si(I),
              disabled: rt.length === 0,
              className: "eg-datagrid-btn",
              title: K ? `Export ${Ge.length} selected rows as ${X}` : `Export matching rows as ${X}`,
              children: [
                /* @__PURE__ */ a(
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
                      /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                      /* @__PURE__ */ e("polyline", { points: "7 10 12 15 17 10" }),
                      /* @__PURE__ */ e("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                    ]
                  }
                ),
                /* @__PURE__ */ e("span", { children: K ? `Export ${X} (${Ge.length})` : `Export ${X}` })
              ]
            },
            I
          );
        })
      ] })
    ] }),
    D && Ge.length > 0 && /* @__PURE__ */ a("div", { className: "eg-datagrid-bulkbar", role: "region", "aria-label": "Bulk selection actions", children: [
      /* @__PURE__ */ a("div", { className: "eg-datagrid-bulkbar-info", children: [
        /* @__PURE__ */ a("span", { children: [
          Ge.length,
          " ",
          Ge.length === 1 ? "row" : "rows",
          " selected"
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: Vr,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            children: "Clear selection"
          }
        )
      ] }),
      A && /* @__PURE__ */ e("div", { className: "eg-datagrid-bulkbar-actions", children: A(Ge, Vr) })
    ] }),
    (wr.length > 0 || le.trim().length > 0) && /* @__PURE__ */ a("div", { className: "eg-datagrid-filterchips", role: "region", "aria-label": "Active filters", children: [
      le.trim() && /* @__PURE__ */ a("span", { className: "eg-datagrid-chip", children: [
        /* @__PURE__ */ a("span", { children: [
          "Search: ",
          /* @__PURE__ */ e("strong", { children: le })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "eg-datagrid-chip-clear",
            onClick: () => {
              oe(""), y == null || y(""), be(1);
            },
            "aria-label": "Remove search filter",
            children: "×"
          }
        )
      ] }),
      wr.map((I) => /* @__PURE__ */ a("span", { className: "eg-datagrid-chip", children: [
        /* @__PURE__ */ a("span", { children: [
          I.label,
          ": ",
          /* @__PURE__ */ e("strong", { children: I.valueText })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "eg-datagrid-chip-clear",
            onClick: () => ui(I.key),
            "aria-label": `Remove filter for ${I.label}`,
            children: "×"
          }
        )
      ] }, I.key)),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: fi,
          className: "eg-datagrid-btn eg-datagrid-btn--sm",
          children: "Clear all"
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: "eg-datagrid-scroll", style: ne ? { maxHeight: ne } : void 0, children: /* @__PURE__ */ a("table", { className: "eg-datagrid-table", children: [
      /* @__PURE__ */ a("thead", { children: [
        /* @__PURE__ */ a("tr", { className: "eg-datagrid-thead-row", children: [
          qe && /* @__PURE__ */ e(
            "th",
            {
              className: `eg-datagrid-th eg-datagrid-expand-th ${nt ? "eg-datagrid-pinned-left" : ""}`.trim(),
              style: nt ? { left: 0, boxShadow: "none" } : void 0,
              "aria-label": "Expand row"
            }
          ),
          D && /* @__PURE__ */ e(
            "th",
            {
              className: `eg-datagrid-th eg-datagrid-checkbox-th ${nt ? "eg-datagrid-pinned-left" : ""}`.trim(),
              style: nt ? { left: qe ? "44px" : 0, boxShadow: "none" } : void 0,
              children: /* @__PURE__ */ e("label", { className: "eg-datagrid-checkbox-label", title: "Select all rows on page", children: /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  className: "eg-datagrid-checkbox",
                  checked: vr,
                  ref: (I) => {
                    I && (I.indeterminate = bi);
                  },
                  onChange: vi,
                  "aria-label": "Select all rows on current page"
                }
              ) })
            }
          ),
          Ae.map((I) => {
            const X = ue.findIndex((Ce) => Ce.key === I.key), K = X >= 0 ? ue[X] : null, ge = !!K, me = I.sortable !== !1, ye = me ? (K == null ? void 0 : K.direction) === "asc" ? "ascending" : (K == null ? void 0 : K.direction) === "desc" ? "descending" : "none" : void 0, Se = I.pinned === "left" ? "eg-datagrid-pinned-left" : I.pinned === "right" ? "eg-datagrid-pinned-right" : "";
            return /* @__PURE__ */ e(
              "th",
              {
                "aria-sort": ye,
                className: `eg-datagrid-th ${ge ? "eg-datagrid-th--sorted" : ""} ${Se}`.trim(),
                style: {
                  width: I.width,
                  textAlign: I.align || "left",
                  left: I.pinned === "left" ? `${Gr}px` : void 0
                },
                children: me ? /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    onClick: (Ce) => mi(I.key, Ce.shiftKey),
                    className: "eg-datagrid-sort-btn",
                    title: F ? `Sort by ${I.label} (Shift+Click to multi-sort)` : `Sort by ${I.label}`,
                    children: [
                      /* @__PURE__ */ e("span", { children: I.label }),
                      /* @__PURE__ */ e(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: { fontSize: "0.75rem", opacity: ge ? 1 : 0.4 },
                          children: (K == null ? void 0 : K.direction) === "asc" ? "▲" : (K == null ? void 0 : K.direction) === "desc" ? "▼" : "⇅"
                        }
                      ),
                      F && ue.length > 1 && X >= 0 && /* @__PURE__ */ e("span", { className: "eg-datagrid-sort-priority", children: X + 1 })
                    ]
                  }
                ) : /* @__PURE__ */ e("span", { children: I.label })
              },
              I.key
            );
          })
        ] }),
        gi && /* @__PURE__ */ a("tr", { className: "eg-datagrid-filter-row", children: [
          qe && /* @__PURE__ */ e("th", { className: "eg-datagrid-filter-cell" }),
          D && /* @__PURE__ */ e("th", { className: "eg-datagrid-filter-cell" }),
          Ae.map((I) => {
            if (!I.filterable)
              return /* @__PURE__ */ e("th", { className: "eg-datagrid-filter-cell" }, `filter-${I.key}`);
            const X = I.filterType || "text", K = Q[I.key];
            if (X === "select") {
              const ge = pi[I.key] || [];
              return /* @__PURE__ */ e("th", { className: "eg-datagrid-filter-cell", children: /* @__PURE__ */ a(
                "select",
                {
                  className: "eg-datagrid-filter-input",
                  value: typeof K == "string" ? K : "",
                  onChange: (me) => Vt(I.key, me.target.value),
                  "aria-label": `Filter ${I.label}`,
                  children: [
                    /* @__PURE__ */ e("option", { value: "", children: "All" }),
                    ge.map((me) => /* @__PURE__ */ e("option", { value: me, children: me }, me))
                  ]
                }
              ) }, `filter-${I.key}`);
            }
            if (X === "number-range" || X === "date-range") {
              const ge = typeof K == "object" && K !== null ? K : {}, me = X === "date-range" ? "date" : "number";
              return /* @__PURE__ */ e("th", { className: "eg-datagrid-filter-cell", children: /* @__PURE__ */ a("div", { className: "eg-datagrid-filter-range", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: me,
                    className: "eg-datagrid-filter-input",
                    placeholder: "Min",
                    value: ge.min || "",
                    onChange: (ye) => Vt(I.key, {
                      ...ge,
                      min: ye.target.value
                    }),
                    "aria-label": `Minimum ${I.label}`
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: me,
                    className: "eg-datagrid-filter-input",
                    placeholder: "Max",
                    value: ge.max || "",
                    onChange: (ye) => Vt(I.key, {
                      ...ge,
                      max: ye.target.value
                    }),
                    "aria-label": `Maximum ${I.label}`
                  }
                )
              ] }) }, `filter-${I.key}`);
            }
            return /* @__PURE__ */ e("th", { className: "eg-datagrid-filter-cell", children: /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                className: "eg-datagrid-filter-input",
                placeholder: I.filterPlaceholder || `Filter ${I.label}...`,
                value: typeof K == "string" ? K : "",
                onChange: (ge) => Vt(I.key, ge.target.value),
                "aria-label": `Filter ${I.label}`
              }
            ) }, `filter-${I.key}`);
          })
        ] })
      ] }),
      /* @__PURE__ */ e("tbody", { children: T ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: kr, className: "eg-datagrid-state-td", children: /* @__PURE__ */ a("div", { className: "eg-datagrid-loading-wrap", role: "status", children: [
        /* @__PURE__ */ e("div", { className: "eg-datagrid-spinner" }),
        /* @__PURE__ */ e("span", { children: "Loading data records..." })
      ] }) }) }) : Gt.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: kr, className: "eg-datagrid-state-td", children: C }) }) : Gt.map(({ row: I, index: X, key: K }, ge) => {
        const me = D && pt.has(K), ye = qe && Pe.has(K), Se = k ? k(I, X) : !0, Ce = !!(_ || qe && j);
        return /* @__PURE__ */ a(Lt.Fragment, { children: [
          /* @__PURE__ */ a(
            "tr",
            {
              onClick: () => {
                qe && j && Ur(K), _ == null || _(I, X);
              },
              className: `eg-datagrid-tr ${me ? "eg-datagrid-tr--selected" : ""} ${Ce ? "eg-datagrid-tr--clickable" : ""}`.trim(),
              children: [
                qe && /* @__PURE__ */ e(
                  "td",
                  {
                    "data-label": V ? "Details" : void 0,
                    className: `eg-datagrid-td eg-datagrid-expand-td ${nt ? "eg-datagrid-pinned-left" : ""}`.trim(),
                    style: nt ? { left: 0, boxShadow: "none" } : void 0,
                    onClick: (Le) => Le.stopPropagation(),
                    children: /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        className: `eg-datagrid-expand-btn ${ye ? "eg-datagrid-expand-btn--open" : ""}`.trim(),
                        onClick: () => Ur(K),
                        "aria-expanded": ye,
                        "aria-label": ye ? "Collapse row details" : "Expand row details",
                        title: ye ? "Collapse details" : "Expand details",
                        children: "▸"
                      }
                    )
                  }
                ),
                D && /* @__PURE__ */ e(
                  "td",
                  {
                    "data-label": V ? "Select" : void 0,
                    className: `eg-datagrid-td eg-datagrid-checkbox-td ${nt ? "eg-datagrid-pinned-left" : ""}`.trim(),
                    style: nt ? { left: qe ? "44px" : 0, boxShadow: "none" } : void 0,
                    onClick: (Le) => Le.stopPropagation(),
                    children: /* @__PURE__ */ e("label", { className: "eg-datagrid-checkbox-label", children: /* @__PURE__ */ e(
                      "input",
                      {
                        type: "checkbox",
                        className: "eg-datagrid-checkbox",
                        checked: me,
                        disabled: !Se,
                        onChange: () => wi(K),
                        "aria-label": `Select row ${ge + 1}`
                      }
                    ) })
                  }
                ),
                Ae.map((Le) => {
                  const it = Qe(I, Le), qr = `${String(K)}::${Le.key}`, Kr = Te === qr, Ai = Le.pinned === "left" ? "eg-datagrid-pinned-left" : Le.pinned === "right" ? "eg-datagrid-pinned-right" : "";
                  return /* @__PURE__ */ e(
                    "td",
                    {
                      "data-label": V ? Le.label : void 0,
                      className: `eg-datagrid-td ${Ai}`.trim(),
                      style: {
                        textAlign: Le.align || "left",
                        left: Le.pinned === "left" ? `${Gr}px` : void 0
                      },
                      children: /* @__PURE__ */ a("div", { className: "eg-datagrid-cell-inner", children: [
                        /* @__PURE__ */ e("span", { children: Le.render ? Le.render(I, X) : it != null ? String(it) : "—" }),
                        Le.copyable && it != null && String(it) !== "" && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            className: `eg-datagrid-copy-btn ${Kr ? "eg-datagrid-copy-btn--copied" : ""}`.trim(),
                            onClick: (Ii) => {
                              Ii.stopPropagation(), ki(qr, it);
                            },
                            "aria-label": `Copy ${Le.label}`,
                            title: `Copy ${Le.label}`,
                            children: Kr ? "✓" : "Copy"
                          }
                        )
                      ] })
                    },
                    Le.key
                  );
                })
              ]
            }
          ),
          ye && Y && /* @__PURE__ */ e("tr", { className: "eg-datagrid-expanded-row", children: /* @__PURE__ */ e("td", { colSpan: kr, children: Y(I, X) }) })
        ] }, K);
      }) })
    ] }) }),
    /* @__PURE__ */ a("div", { className: "eg-datagrid-footer", children: [
      /* @__PURE__ */ a("div", { children: [
        "Showing ",
        /* @__PURE__ */ e("strong", { children: yi }),
        " to ",
        /* @__PURE__ */ e("strong", { children: xi }),
        " of",
        " ",
        /* @__PURE__ */ e("strong", { children: Ut }),
        " entries",
        (le || wr.length > 0) && ` (filtered from ${t.length} total)`
      ] }),
      /* @__PURE__ */ a("div", { className: "eg-datagrid-pagination-controls", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => be(1),
            disabled: Oe <= 1,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "First page",
            children: "« First"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => be(Math.max(1, Oe - 1)),
            disabled: Oe <= 1,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "Previous page",
            children: "‹ Prev"
          }
        ),
        /* @__PURE__ */ a("span", { className: "eg-datagrid-page-indicator", children: [
          "Page ",
          Oe,
          " of ",
          ut
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => be(Math.min(ut, Oe + 1)),
            disabled: Oe >= ut,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "Next page",
            children: "Next ›"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => be(ut),
            disabled: Oe >= ut,
            className: "eg-datagrid-btn eg-datagrid-btn--sm",
            "aria-label": "Last page",
            children: "Last »"
          }
        )
      ] })
    ] })
  ] });
}
const It = ({
  title: t,
  value: r,
  subtitle: n,
  icon: i,
  iconBgColor: o = "rgba(16, 185, 129, 0.12)",
  iconColor: l = "var(--eg-color-primary, #10b981)",
  trend: s,
  sparkline: g,
  onClick: c,
  style: p,
  className: d = ""
}) => {
  const u = !!c;
  return /* @__PURE__ */ a(
    "div",
    {
      className: `eg-stat-card ${d}`,
      onClick: c,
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
        ...p
      },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e(
              "span",
              {
                style: {
                  fontSize: "var(--eg-text-xs, 0.8125rem)",
                  fontWeight: 600,
                  color: "var(--eg-text-muted, #9ca3af)",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em"
                },
                children: t
              }
            ),
            /* @__PURE__ */ e(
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
                children: typeof r == "number" ? r.toLocaleString() : r
              }
            )
          ] }),
          i && /* @__PURE__ */ e(
            "div",
            {
              style: {
                width: "44px",
                height: "44px",
                borderRadius: "var(--eg-radius-md, 10px)",
                background: o,
                color: l,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              },
              children: i
            }
          )
        ] }),
        g && /* @__PURE__ */ e("div", { style: { marginTop: "var(--eg-space-3, 12px)", width: "100%" }, children: g }),
        (n || s) && /* @__PURE__ */ a(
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
              s && /* @__PURE__ */ a(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "2px",
                    fontWeight: 600,
                    color: s.direction === "up" ? "#34d399" : s.direction === "down" ? "#f87171" : "var(--eg-text-muted, #9ca3af)"
                  },
                  children: [
                    s.direction === "up" ? "▲" : s.direction === "down" ? "▼" : "●",
                    " ",
                    s.value
                  ]
                }
              ),
              n && /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-muted, #9ca3af)" }, children: n })
            ]
          }
        )
      ]
    }
  );
}, Qs = ({
  brandTitle: t = "Admin Portal",
  brandSubtitle: r = "Security & Control",
  logo: n,
  navItems: i,
  activeNavId: o,
  onNavSelect: l,
  user: s,
  onLogout: g,
  currentTitle: c,
  headerActions: p,
  children: d,
  style: u,
  className: h = ""
}) => {
  const [f, m] = $(!1), [y, v] = $(!1), b = (S) => {
    S.onClick && S.onClick(), l && l(S.id), v(!1);
  }, x = i.find((S) => S.id === o), w = c || (x == null ? void 0 : x.label) || t;
  return /* @__PURE__ */ a(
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
        y && /* @__PURE__ */ e(
          "div",
          {
            onClick: () => v(!1),
            style: {
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(4px)",
              zIndex: 99990
            }
          }
        ),
        /* @__PURE__ */ a(
          "aside",
          {
            style: {
              width: f ? "72px" : "260px",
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
              ...y ? {
                position: "fixed",
                left: 0,
                top: 0,
                bottom: 0,
                width: "280px",
                transform: "translateX(0)"
              } : {}
            },
            children: [
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ a(
                  "div",
                  {
                    style: {
                      padding: f ? "16px 8px" : "20px 16px",
                      borderBottom: "1px solid var(--eg-border, rgba(255, 255, 255, 0.06))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: f ? "center" : "space-between",
                      gap: "12px"
                    },
                    children: [
                      /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "10px", overflow: "hidden" }, children: [
                        n ? /* @__PURE__ */ e("div", { style: { flexShrink: 0 }, children: n }) : /* @__PURE__ */ e(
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
                            children: /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                              /* @__PURE__ */ e("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                            ] })
                          }
                        ),
                        !f && /* @__PURE__ */ a("div", { style: { overflow: "hidden", whiteSpace: "nowrap" }, children: [
                          /* @__PURE__ */ e(
                            "div",
                            {
                              style: {
                                fontSize: "var(--eg-text-base, 1rem)",
                                fontWeight: 700,
                                color: "var(--eg-text-primary, #f9fafb)",
                                lineHeight: 1.2
                              },
                              children: t
                            }
                          ),
                          r && /* @__PURE__ */ e(
                            "div",
                            {
                              style: {
                                fontSize: "var(--eg-text-xs, 0.75rem)",
                                color: "var(--eg-text-muted, #9ca3af)"
                              },
                              children: r
                            }
                          )
                        ] })
                      ] }),
                      !y && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => m(!f),
                          style: {
                            background: "transparent",
                            border: "none",
                            color: "var(--eg-text-muted, #9ca3af)",
                            cursor: "pointer",
                            padding: "4px",
                            display: f ? "none" : "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          },
                          title: f ? "Expand sidebar" : "Collapse sidebar",
                          children: /* @__PURE__ */ e("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ e("path", { d: "M15 18l-6-6 6-6" }) })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e("nav", { style: { padding: "12px 8px", display: "flex", flexDirection: "column", gap: "4px" }, children: i.map((S) => {
                  const L = S.id === o;
                  return /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      onClick: () => b(S),
                      title: f ? S.label : void 0,
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: f ? "center" : "space-between",
                        gap: "12px",
                        width: "100%",
                        padding: f ? "10px 0" : "10px 14px",
                        background: L ? "var(--eg-color-emerald-glow, rgba(0, 220, 130, 0.12))" : "transparent",
                        border: "1px solid",
                        borderColor: L ? "rgba(16, 185, 129, 0.25)" : "transparent",
                        borderRadius: "var(--eg-radius-md, 10px)",
                        color: L ? "var(--eg-color-primary, #10b981)" : "var(--eg-text-secondary, #d1d5db)",
                        fontSize: "var(--eg-text-sm, 0.875rem)",
                        fontWeight: L ? 600 : 500,
                        cursor: "pointer",
                        transition: "all var(--eg-transition-fast, 150ms)"
                      },
                      children: [
                        /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                          S.icon && /* @__PURE__ */ e(
                            "span",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "1.1rem"
                              },
                              children: S.icon
                            }
                          ),
                          !f && /* @__PURE__ */ e("span", { children: S.label })
                        ] }),
                        !f && S.badge != null && /* @__PURE__ */ e(
                          "span",
                          {
                            style: {
                              padding: "2px 8px",
                              borderRadius: "var(--eg-radius-pill, 9999px)",
                              fontSize: "var(--eg-text-xs, 0.75rem)",
                              fontWeight: 600,
                              background: S.badgeColor || "var(--eg-bg-tertiary, #1f2937)",
                              color: "var(--eg-text-primary, #f9fafb)"
                            },
                            children: S.badge
                          }
                        )
                      ]
                    },
                    S.id
                  );
                }) })
              ] }),
              /* @__PURE__ */ e(
                "div",
                {
                  style: {
                    padding: f ? "12px 8px" : "16px",
                    borderTop: "1px solid var(--eg-border, rgba(255, 255, 255, 0.06))"
                  },
                  children: f ? /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => m(!1),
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
                      children: /* @__PURE__ */ e("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ e("path", { d: "M9 18l6-6-6-6" }) })
                    }
                  ) : s ? /* @__PURE__ */ a(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px"
                      },
                      children: [
                        /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px", overflow: "hidden" }, children: [
                          s.photoURL ? /* @__PURE__ */ e(
                            "img",
                            {
                              src: s.photoURL,
                              alt: s.email,
                              style: { width: "32px", height: "32px", borderRadius: "50%" }
                            }
                          ) : /* @__PURE__ */ e(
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
                              children: s.email.charAt(0).toUpperCase()
                            }
                          ),
                          /* @__PURE__ */ a("div", { style: { overflow: "hidden", whiteSpace: "nowrap" }, children: [
                            /* @__PURE__ */ e(
                              "div",
                              {
                                style: {
                                  fontSize: "var(--eg-text-xs, 0.8125rem)",
                                  fontWeight: 600,
                                  color: "var(--eg-text-primary, #f9fafb)",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden"
                                },
                                children: s.displayName || s.email.split("@")[0]
                              }
                            ),
                            /* @__PURE__ */ e(
                              "div",
                              {
                                style: {
                                  fontSize: "0.7rem",
                                  color: "var(--eg-text-muted, #9ca3af)",
                                  textOverflow: "ellipsis",
                                  overflow: "hidden"
                                },
                                children: s.email
                              }
                            )
                          ] })
                        ] }),
                        g && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            onClick: g,
                            style: {
                              background: "transparent",
                              border: "none",
                              color: "#f87171",
                              cursor: "pointer",
                              padding: "6px",
                              borderRadius: "var(--eg-radius-sm, 6px)"
                            },
                            title: "Sign Out",
                            children: /* @__PURE__ */ a("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                              /* @__PURE__ */ e("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
                              /* @__PURE__ */ e("polyline", { points: "16 17 21 12 16 7" }),
                              /* @__PURE__ */ e("line", { x1: "21", y1: "12", x2: "9", y2: "12" })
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
        /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column", flex: 1, minWidth: 0, minHeight: "100vh" }, children: [
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => v(!0),
                      style: {
                        display: "none",
                        background: "transparent",
                        border: "none",
                        color: "var(--eg-text-primary, #f9fafb)",
                        cursor: "pointer",
                        padding: "6px"
                      },
                      className: "eg-admin-mobile-toggle",
                      children: /* @__PURE__ */ a("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                        /* @__PURE__ */ e("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
                        /* @__PURE__ */ e("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
                        /* @__PURE__ */ e("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ e(
                    "h2",
                    {
                      style: {
                        fontSize: "var(--eg-text-lg, 1.125rem)",
                        fontWeight: 700,
                        color: "var(--eg-text-primary, #f9fafb)",
                        margin: 0
                      },
                      children: w
                    }
                  )
                ] }),
                /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
                  p,
                  /* @__PURE__ */ e(kn, {}),
                  g && /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      onClick: g,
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
                        /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                          /* @__PURE__ */ e("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
                          /* @__PURE__ */ e("polyline", { points: "16 17 21 12 16 7" }),
                          /* @__PURE__ */ e("line", { x1: "21", y1: "12", x2: "9", y2: "12" })
                        ] }),
                        /* @__PURE__ */ e("span", { children: "Sign Out" })
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e(
            "main",
            {
              style: {
                flex: 1,
                padding: "var(--eg-space-6, 24px)",
                maxWidth: "1600px",
                width: "100%",
                boxSizing: "border-box"
              },
              children: d
            }
          )
        ] }),
        /* @__PURE__ */ e("style", { children: `
        @media (max-width: 768px) {
          .eg-admin-mobile-toggle {
            display: flex !important;
          }
          aside {
            display: ${y ? "flex !important" : "none !important"};
          }
        }
      ` })
      ]
    }
  );
}, Fr = "EG_ADMIN_SALT_2026", Ml = 3, $l = 24 * 60 * 60 * 1e3, Or = "eg_admin_pin_verified_uid", _l = 18;
async function Wl(t, r = Fr) {
  if (typeof window > "u" || !window.crypto || !window.crypto.subtle)
    throw new Error("[eg-web-core] Web Crypto API is unavailable in this environment.");
  const i = new TextEncoder().encode(t + r), o = await crypto.subtle.digest("SHA-256", i);
  return Array.from(new Uint8Array(o)).map((s) => s.toString(16).padStart(2, "0")).join("");
}
async function ec(t, r = Fr, n = 1e5) {
  if (typeof window > "u" || !window.crypto || !window.crypto.subtle)
    throw new Error("[eg-web-core] Web Crypto API is unavailable in this environment.");
  const i = new TextEncoder(), o = await crypto.subtle.importKey("raw", i.encode(t), "PBKDF2", !1, ["deriveBits"]), l = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: i.encode(r),
      iterations: n,
      hash: "SHA-256"
    },
    o,
    256
  );
  return Array.from(new Uint8Array(l)).map((s) => s.toString(16).padStart(2, "0")).join("");
}
function Ar(t, r) {
  if (t.length !== r.length) return !1;
  let n = 0;
  for (let i = 0; i < t.length; i++)
    n |= t.charCodeAt(i) ^ r.charCodeAt(i);
  return n === 0;
}
async function gr() {
  if (typeof window > "u") return "unknown";
  const t = new AbortController(), r = setTimeout(() => t.abort(), 3e3);
  try {
    return (await (await fetch("https://api.ipify.org?format=json", { signal: t.signal })).json()).ip || "unknown";
  } catch {
    return "unknown";
  } finally {
    clearTimeout(r);
  }
}
function pr(t) {
  return t ? t.replace(/\./g, "_").replace(/[^a-zA-Z0-9_]/g, "") : "unknown";
}
async function hr(t, r = {}) {
  const n = {
    locked: !1,
    unlocksAt: null,
    failCount: 0,
    hoursRemaining: 0
  };
  if (!t || t === "unknown") return n;
  try {
    const i = r.db || window.db;
    if (!i) {
      if (typeof window < "u") {
        const u = localStorage.getItem(`admin_lock_${pr(t)}`);
        if (u) {
          const h = JSON.parse(u), f = new Date(h.unlocksAt);
          if (/* @__PURE__ */ new Date() < f) {
            const m = Math.max(1, Math.ceil((f.getTime() - Date.now()) / 36e5));
            return { locked: !0, unlocksAt: f, failCount: h.failCount || 3, hoursRemaining: m };
          }
        }
      }
      return n;
    }
    const o = r.lockoutCollection || "admin_lockout", l = i.collection(o).doc(pr(t)), s = await l.get();
    if (!s.exists) return n;
    const g = s.data() || {}, c = g.failCount || 0;
    if (!g.lockedUntil)
      return { ...n, failCount: c };
    const p = g.lockedUntil.toDate ? g.lockedUntil.toDate() : new Date(g.lockedUntil), d = /* @__PURE__ */ new Date();
    if (d < p) {
      const u = p.getTime() - d.getTime(), h = Math.max(1, Math.ceil(u / 36e5));
      return {
        locked: !0,
        unlocksAt: p,
        failCount: c,
        hoursRemaining: h
      };
    } else {
      try {
        await l.update({ failCount: 0, lockedUntil: null });
      } catch {
      }
      return n;
    }
  } catch (i) {
    return console.warn("[eg-web-core] checkAdminLockout error (fail-open):", i.message), n;
  }
}
async function _r(t, r, n, i = {}) {
  var g, c, p, d, u, h, f, m;
  const o = i.maxFailAttempts ?? Ml, l = i.lockoutDurationMs ?? $l, s = pr(t);
  try {
    const y = i.db || window.db;
    if (y) {
      const v = i.lockoutCollection || "admin_lockout", b = y.collection(v).doc(s), x = await b.get(), S = (x.exists && x.data().failCount || 0) + 1, L = {
        ipAddress: t,
        email: r,
        failCount: S,
        lastFailAt: ((p = (c = (g = window.firebase) == null ? void 0 : g.firestore) == null ? void 0 : c.FieldValue) == null ? void 0 : p.serverTimestamp()) || /* @__PURE__ */ new Date()
      };
      if (S >= o) {
        const T = new Date(Date.now() + l), C = (u = (d = window.firebase) == null ? void 0 : d.firestore) == null ? void 0 : u.Timestamp;
        L.lockedUntil = C ? C.fromDate(T) : T.toISOString(), L.lockedAt = ((m = (f = (h = window.firebase) == null ? void 0 : h.firestore) == null ? void 0 : f.FieldValue) == null ? void 0 : m.serverTimestamp()) || /* @__PURE__ */ new Date();
      }
      await b.set(L, { merge: !0 });
    } else if (typeof window < "u") {
      const v = `admin_lock_${s}`, b = localStorage.getItem(v), w = ((b ? JSON.parse(b) : { failCount: 0 }).failCount || 0) + 1, S = { ip: t, email: r, failCount: w };
      w >= o && (S.unlocksAt = new Date(Date.now() + l).toISOString()), localStorage.setItem(v, JSON.stringify(S));
    }
    await si({
      email: r,
      ipAddress: t,
      outcome: n,
      userAgent: typeof navigator < "u" ? navigator.userAgent : "",
      uid: null,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }, i);
  } catch (y) {
    console.warn("[eg-web-core] recordAdminFailedAttempt warning:", y.message);
  }
}
async function Tl(t, r = {}) {
  const n = pr(t);
  try {
    const i = r.db || window.db;
    if (i) {
      const o = r.lockoutCollection || "admin_lockout";
      await i.collection(o).doc(n).delete();
    }
    typeof window < "u" && localStorage.removeItem(`admin_lock_${n}`);
  } catch {
  }
}
async function si(t, r = {}) {
  try {
    const n = r.db || window.db;
    if (!n) return;
    const i = r.logCollection || "admin_login_log", o = n.collection(i).doc("meta");
    await n.runTransaction(async (l) => {
      var f, m, y, v, b;
      const s = await l.get(o);
      let g = 1, c = 0;
      s.exists && (g = s.data().currentPage || 1, c = s.data().currentCount || 0), c >= _l && (g++, c = 0);
      const p = n.collection(i).doc(`page_${g}`), d = window.firebase, u = {
        ...t,
        timestamp: t.timestamp || (/* @__PURE__ */ new Date()).toISOString()
      };
      let h;
      if ((m = (f = d == null ? void 0 : d.firestore) == null ? void 0 : f.FieldValue) != null && m.arrayUnion)
        h = d.firestore.FieldValue.arrayUnion(u);
      else {
        const x = await l.get(p);
        h = [...x != null && x.exists && Array.isArray((y = x.data()) == null ? void 0 : y.logs) ? x.data().logs : [], u];
      }
      l.set(
        p,
        {
          pageNum: g,
          logs: h
        },
        { merge: !0 }
      ), l.set(o, {
        currentPage: g,
        currentCount: c + 1,
        lastUpdated: ((b = (v = d == null ? void 0 : d.firestore) == null ? void 0 : v.FieldValue) == null ? void 0 : b.serverTimestamp()) || /* @__PURE__ */ new Date()
      });
    });
  } catch (n) {
    console.warn("[eg-web-core] logAdminLoginAttempt failed (non-critical):", n.message);
  }
}
function yn(t, r = Or) {
  if (typeof window > "u" || !t) return !1;
  try {
    return sessionStorage.getItem(r) === t;
  } catch {
    return !1;
  }
}
function El(t, r = Or) {
  if (!(typeof window > "u" || !t))
    try {
      sessionStorage.setItem(r, t);
    } catch {
    }
}
function ct(t = Or) {
  if (!(typeof window > "u"))
    try {
      sessionStorage.removeItem(t);
    } catch {
    }
}
async function Bl(t = {}) {
  const r = await gr(), n = await hr(r, t);
  if (n.locked)
    throw new Error(
      `Access is temporarily blocked due to repeated failed attempts. Please try again in ${n.hoursRemaining} hour(s).`
    );
  const i = await Er(t.firebaseConfig, t.appName), o = window.firebase;
  if (!i || !o || !o.auth)
    throw new Error("[eg-web-core] Firebase Authentication SDK is unavailable.");
  try {
    o.auth.Auth && o.auth.Auth.Persistence && await i.setPersistence(o.auth.Auth.Persistence.SESSION);
  } catch {
  }
  const l = new o.auth.GoogleAuthProvider();
  let s = null;
  try {
    s = await i.signInWithPopup(l);
  } catch (p) {
    throw p.code === "auth/popup-closed-by-user" ? new Error("Sign-in popup was cancelled by user.") : (await _r(r, "unknown-google-user", "fail_google", t), p);
  }
  const g = s.user;
  if (!g || !g.email)
    throw new Error("No user profile received from Google Authentication.");
  const c = t.allowedEmails;
  if (c && c.length > 0) {
    if (!c.some((d) => d.toLowerCase() === g.email.toLowerCase()))
      throw await i.signOut(), ct(t.sessionKey), await _r(r, g.email, "fail_unauthorized", t), new Error(`Unauthorized account (${g.email}). Access to this administrative portal is restricted.`);
  } else if (!t.allowAnyGoogleAccount)
    throw await i.signOut(), ct(t.sessionKey), new Error(
      "No authorized administrator emails are configured. Set allowedEmails or explicitly enable allowAnyGoogleAccount."
    );
  return {
    uid: g.uid,
    email: g.email,
    displayName: g.displayName,
    photoURL: g.photoURL
  };
}
async function Dl(t, r, n = {}) {
  var d, u;
  const i = n.pinLength ?? 16, o = t.replace(/\D/g, "");
  if (o.length !== i)
    return {
      success: !1,
      error: `PIN must be exactly ${i} numeric digits. Received ${o.length}.`
    };
  const l = n.ip || await gr(), s = await hr(l, n);
  if (s.locked)
    return {
      success: !1,
      error: `Access blocked due to excessive failed attempts. Try again in ${s.hoursRemaining} hour(s).`
    };
  const g = n.salt || n.pinSalt || Fr, c = await Wl(o, g);
  let p = !1;
  if (n.expectedPinHash)
    p = Ar(n.expectedPinHash.toLowerCase(), c.toLowerCase());
  else
    try {
      const h = n.db || await Wi(n.firebaseConfig), f = n.securityCollection || "admin_security", m = await h.collection(f).doc(r.uid).get();
      if (m.exists) {
        const y = (((d = m.data()) == null ? void 0 : d.pinHash) || "").toLowerCase();
        p = Ar(y, c.toLowerCase());
      } else {
        const y = await h.collection(f).doc("config").get();
        if (y.exists) {
          const v = (((u = y.data()) == null ? void 0 : u.pinHash) || "").toLowerCase();
          p = Ar(v, c.toLowerCase());
        }
      }
    } catch (h) {
      return {
        success: !1,
        error: `Database error while verifying PIN: ${h.message}`
      };
    }
  return p ? (El(r.uid, n.sessionKey), await Tl(l, n), await si({
    email: r.email,
    ipAddress: l,
    outcome: "success",
    userAgent: typeof navigator < "u" ? navigator.userAgent : "",
    uid: r.uid,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  }, n), { success: !0 }) : (ct(n.sessionKey), await _r(l, r.email, "fail_pin", n), {
    success: !1,
    error: "Incorrect security PIN. Access denied."
  });
}
async function Rl(t = {}) {
  ct(t.sessionKey);
  try {
    const r = await Er(t.firebaseConfig);
    r && typeof r.signOut == "function" && await r.signOut();
  } catch (r) {
    console.warn("[eg-web-core] adminSignOut warning:", r.message);
  }
}
function ci(t = {}) {
  const [r, n] = $(null), [i, o] = $(!1), [l, s] = $(!0), [g, c] = $(null), [p, d] = $("unknown"), [u, h] = $({
    locked: !1,
    unlocksAt: null,
    failCount: 0,
    hoursRemaining: 0
  }), f = fe(async () => {
    try {
      const S = p !== "unknown" ? p : await gr();
      if (S !== "unknown") {
        d(S);
        const L = await hr(S, t);
        h(L);
      }
    } catch {
    }
  }, [p, t]), m = (t.allowedEmails || []).map((S) => S.toLowerCase()).sort().join(",");
  ce(() => {
    let S = !0, L;
    async function T() {
      s(!0);
      try {
        const C = await gr();
        if (S) {
          d(C);
          const _ = await hr(C, t);
          S && h(_);
        }
        const R = await Er(t.firebaseConfig, t.appName);
        if (!S) return;
        R && typeof R.onAuthStateChanged == "function" ? L = R.onAuthStateChanged((_) => {
          if (S) {
            if (_ && _.email) {
              if (t.allowedEmails && t.allowedEmails.length > 0) {
                if (!t.allowedEmails.some(
                  (q) => q.toLowerCase() === _.email.toLowerCase()
                )) {
                  ct(t.sessionKey), n(null), o(!1), s(!1), R.signOut();
                  return;
                }
              } else if (!t.allowAnyGoogleAccount) {
                ct(t.sessionKey), n(null), o(!1), s(!1), R.signOut();
                return;
              }
              const H = {
                uid: _.uid,
                email: _.email,
                displayName: _.displayName,
                photoURL: _.photoURL
              };
              n(H);
              const E = yn(_.uid, t.sessionKey);
              o(E);
            } else
              n(null), o(!1);
            s(!1);
          }
        }) : s(!1);
      } catch (C) {
        S && (c(C.message || "Failed to initialize administrative security layer."), s(!1));
      }
    }
    return T(), () => {
      S = !1, typeof L == "function" && L();
    };
  }, [t.sessionKey, t.firebaseConfig, t.appName, m, t.allowAnyGoogleAccount]);
  const y = fe(async () => {
    c(null), s(!0);
    try {
      const S = await Bl(t);
      n(S);
      const L = yn(S.uid, t.sessionKey);
      return o(L), await f(), s(!1), S;
    } catch (S) {
      return c(S.message || "Google authentication failed."), await f(), s(!1), null;
    }
  }, [t, f]), v = fe(
    async (S, L = {}) => {
      if (!r)
        return c("Please sign in with Google first."), !1;
      c(null), s(!0);
      try {
        const T = await Dl(S, r, {
          ...t,
          ...L,
          ip: p
        });
        return T.success ? (o(!0), c(null), await f(), s(!1), !0) : (o(!1), c(T.error || "Incorrect security PIN."), await f(), s(!1), !1);
      } catch (T) {
        return o(!1), c(T.message || "Failed to verify security PIN."), await f(), s(!1), !1;
      }
    },
    [r, t, p, f]
  ), b = fe(async () => {
    s(!0);
    try {
      await Rl(t), n(null), o(!1), c(null);
    } finally {
      s(!1);
    }
  }, [t]), x = fe(() => {
    ct(t.sessionKey), o(!1);
  }, [t.sessionKey]), w = fe(() => {
    c(null);
  }, []);
  return {
    user: r,
    isPinVerified: i,
    isAuthenticated: !!(r && i),
    isLoading: l,
    error: g,
    lockout: u,
    clientIP: p,
    loginWithGoogle: y,
    verifyPin: v,
    logout: b,
    resetPinPrompt: x,
    refreshLockout: f,
    clearError: w
  };
}
const jl = ({
  title: t = "Admin Portal",
  subtitle: r = "Sign in with your authorized administrator credentials",
  logo: n,
  allowedEmails: i,
  pinConfig: o,
  authConfig: l,
  onSuccess: s,
  style: g,
  className: c = ""
}) => {
  const p = {
    ...l,
    ...i ? { allowedEmails: i } : {},
    ...o != null && o.salt ? { pinSalt: o.salt } : {}
  }, {
    user: d,
    isAuthenticated: u,
    isLoading: h,
    error: f,
    lockout: m,
    loginWithGoogle: y,
    verifyPin: v,
    logout: b,
    clearError: x
  } = ci(p), [w, S] = $(["", "", "", ""]), [L, T] = $(!1), [C, R] = $(!1), _ = [
    we(null),
    we(null),
    we(null),
    we(null)
  ];
  ce(() => {
    u && d && s && s(d);
  }, [u, d, s]), ce(() => {
    if (d && !u) {
      const J = setTimeout(() => {
        var B;
        (B = _[0].current) == null || B.focus();
      }, 100);
      return () => clearTimeout(J);
    }
  }, [d, u]);
  const H = (J, B) => {
    var M;
    const k = B.replace(/\D/g, "");
    if (k.length > 4) {
      F(k);
      return;
    }
    const A = [...w];
    A[J] = k, S(A), k.length === 4 && J < 3 && ((M = _[J + 1].current) == null || M.focus());
  }, E = (J, B) => {
    var k;
    B.key === "Backspace" && w[J].length === 0 && J > 0 && ((k = _[J - 1].current) == null || k.focus());
  }, F = (J) => {
    var ne, N, W, z;
    const B = J.replace(/\D/g, "").slice(0, 16), k = B.slice(0, 4), A = B.slice(4, 8), M = B.slice(8, 12), G = B.slice(12, 16);
    S([k, A, M, G]), B.length >= 16 ? (ne = _[3].current) == null || ne.focus() : B.length >= 12 ? (N = _[3].current) == null || N.focus() : B.length >= 8 ? (W = _[2].current) == null || W.focus() : B.length >= 4 && ((z = _[1].current) == null || z.focus());
  }, q = (J) => {
    J.preventDefault();
    const B = J.clipboardData.getData("text");
    F(B);
  }, D = async (J) => {
    J.preventDefault(), x();
    const B = w.join("");
    if (B.length !== 16)
      return;
    R(!0);
    const k = await v(B, o);
    R(!1), k && d && s && s(d);
  }, Z = w.join("").length;
  return /* @__PURE__ */ e(
    "div",
    {
      className: `eg-admin-login-wrapper ${c}`,
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "75vh",
        padding: "var(--eg-space-4, 16px)",
        ...g
      },
      children: /* @__PURE__ */ a(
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
            /* @__PURE__ */ e(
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
            /* @__PURE__ */ a("div", { style: { textAlign: "center", marginBottom: "var(--eg-space-6, 24px)" }, children: [
              n ? /* @__PURE__ */ e("div", { style: { display: "inline-flex", marginBottom: "var(--eg-space-3, 12px)" }, children: n }) : /* @__PURE__ */ e(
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
                  children: /* @__PURE__ */ a("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                    /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                    /* @__PURE__ */ e("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                  ] })
                }
              ),
              /* @__PURE__ */ e(
                "h1",
                {
                  style: {
                    fontSize: "var(--eg-text-2xl, 1.5rem)",
                    fontWeight: 700,
                    color: "var(--eg-text-primary, #f9fafb)",
                    margin: "0 0 var(--eg-space-1, 4px) 0",
                    fontFamily: "var(--eg-font-sans, inherit)"
                  },
                  children: t
                }
              ),
              /* @__PURE__ */ e(
                "p",
                {
                  style: {
                    fontSize: "var(--eg-text-sm, 0.875rem)",
                    color: "var(--eg-text-muted, #9ca3af)",
                    margin: 0
                  },
                  children: d ? "Enter your 16-digit security PIN" : r
                }
              )
            ] }),
            m.locked && /* @__PURE__ */ a(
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
                  /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", style: { flexShrink: 0 }, children: [
                    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
                    /* @__PURE__ */ e("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
                    /* @__PURE__ */ e("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })
                  ] }),
                  /* @__PURE__ */ a("span", { children: [
                    "Too many failed attempts. Access blocked for ",
                    /* @__PURE__ */ a("strong", { children: [
                      m.hoursRemaining,
                      " hour(s)"
                    ] }),
                    "."
                  ] })
                ]
              }
            ),
            f && !m.locked && /* @__PURE__ */ a(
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
                  /* @__PURE__ */ e("span", { children: f }),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      onClick: x,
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
            !d && /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column", gap: "var(--eg-space-4, 16px)" }, children: [
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  disabled: h || m.locked,
                  onClick: () => y(),
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    width: "100%",
                    padding: "12px 20px",
                    background: m.locked ? "var(--eg-bg-tertiary, #1f2937)" : "#ffffff",
                    color: m.locked ? "var(--eg-text-muted, #9ca3af)" : "#1f2937",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "var(--eg-radius-md, 10px)",
                    fontSize: "var(--eg-text-base, 1rem)",
                    fontWeight: 600,
                    cursor: m.locked || h ? "not-allowed" : "pointer",
                    transition: "all var(--eg-transition-normal, 220ms)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    opacity: m.locked ? 0.6 : 1
                  },
                  children: [
                    /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", children: [
                      /* @__PURE__ */ e(
                        "path",
                        {
                          fill: "#4285F4",
                          d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        }
                      ),
                      /* @__PURE__ */ e(
                        "path",
                        {
                          fill: "#34A853",
                          d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        }
                      ),
                      /* @__PURE__ */ e(
                        "path",
                        {
                          fill: "#FBBC05",
                          d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        }
                      ),
                      /* @__PURE__ */ e(
                        "path",
                        {
                          fill: "#EA4335",
                          d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e("span", { children: h ? "Connecting to Google..." : "Sign in with Google" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                      /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                      /* @__PURE__ */ e("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                    ] }),
                    /* @__PURE__ */ e("span", { children: "Restricted administrator access. Two-factor challenge required." })
                  ]
                }
              )
            ] }),
            d && !u && /* @__PURE__ */ a("form", { onSubmit: D, style: { display: "flex", flexDirection: "column", gap: "var(--eg-space-4, 16px)" }, children: [
              /* @__PURE__ */ a(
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
                    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px", overflow: "hidden" }, children: [
                      d.photoURL ? /* @__PURE__ */ e(
                        "img",
                        {
                          src: d.photoURL,
                          alt: d.email,
                          style: { width: "24px", height: "24px", borderRadius: "50%" }
                        }
                      ) : /* @__PURE__ */ e(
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
                          children: d.email.charAt(0).toUpperCase()
                        }
                      ),
                      /* @__PURE__ */ e(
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
                          children: d.email
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: () => b(),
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
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ a(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "var(--eg-space-2, 8px)"
                    },
                    children: [
                      /* @__PURE__ */ e(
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
                      /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => T(!L),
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
                          children: L ? "Hide" : "Show"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "div",
                  {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: "8px"
                    },
                    children: [0, 1, 2, 3].map((J) => /* @__PURE__ */ e(
                      "input",
                      {
                        ref: _[J],
                        type: L ? "text" : "password",
                        inputMode: "numeric",
                        maxLength: 4,
                        value: w[J],
                        onChange: (B) => H(J, B.target.value),
                        onKeyDown: (B) => E(J, B),
                        onPaste: J === 0 ? q : void 0,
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
                          border: w[J].length === 4 ? "1px solid var(--eg-color-primary, #10b981)" : "1px solid var(--eg-border, rgba(255,255,255,0.12))",
                          borderRadius: "var(--eg-radius-md, 10px)",
                          color: "var(--eg-text-primary, #f9fafb)",
                          outline: "none",
                          transition: "border-color var(--eg-transition-fast, 150ms)",
                          boxSizing: "border-box"
                        }
                      },
                      J
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "submit",
                  disabled: Z !== 16 || C || m.locked,
                  style: {
                    width: "100%",
                    padding: "12px 20px",
                    background: Z === 16 && !C && !m.locked ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-tertiary, #1f2937)",
                    color: Z === 16 && !C && !m.locked ? "#ffffff" : "var(--eg-text-muted, #9ca3af)",
                    border: "none",
                    borderRadius: "var(--eg-radius-md, 10px)",
                    fontSize: "var(--eg-text-base, 1rem)",
                    fontWeight: 600,
                    cursor: Z === 16 && !C && !m.locked ? "pointer" : "not-allowed",
                    transition: "all var(--eg-transition-normal, 220ms)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px"
                  },
                  children: C ? /* @__PURE__ */ a(Ne, { children: [
                    /* @__PURE__ */ e(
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
                    /* @__PURE__ */ e("span", { children: "Verifying SHA-256 Hash..." })
                  ] }) : /* @__PURE__ */ a(Ne, { children: [
                    /* @__PURE__ */ a("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                      /* @__PURE__ */ e("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                      /* @__PURE__ */ e("path", { d: "M7 11V7a5 5 0 0 1 9.9-1" })
                    ] }),
                    /* @__PURE__ */ e("span", { children: "Verify & Unlock Portal" })
                  ] })
                }
              ),
              /* @__PURE__ */ e(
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
}, tc = ({
  children: t,
  authConfig: r,
  pinConfig: n,
  loginProps: i,
  loadingFallback: o
}) => {
  const l = {
    ...r,
    ...n != null && n.salt ? { pinSalt: n.salt } : {}
  }, { user: s, isAuthenticated: g, isLoading: c, logout: p } = ci(l);
  return c ? o ? /* @__PURE__ */ e(Ne, { children: o }) : /* @__PURE__ */ a(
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
        /* @__PURE__ */ e(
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
        /* @__PURE__ */ e("span", { style: { fontSize: "var(--eg-text-sm, 0.875rem)", fontWeight: 500 }, children: "Verifying administrative authorization..." })
      ]
    }
  ) : !g || !s ? /* @__PURE__ */ e(
    jl,
    {
      authConfig: l,
      pinConfig: n,
      ...i
    }
  ) : typeof t == "function" ? /* @__PURE__ */ e(Ne, { children: t({ user: s, logout: p }) }) : /* @__PURE__ */ e(Ne, { children: t });
}, rc = ({
  db: t,
  collectionName: r,
  domains: n,
  customFetcher: i,
  showCharts: o = !0,
  style: l,
  className: s = ""
}) => {
  var B;
  const g = mr(), c = r || ((B = g.collections) == null ? void 0 : B.analytics) || "visitor_analytics", [p, d] = $({
    totalVisitors: 0,
    todayCount: 0,
    todayDate: or(),
    currentPage: 1
  }), [u, h] = $(1), [f, m] = $(1), [y, v] = $([]), [b, x] = $(!0), [w, S] = $("All Domains"), [L, T] = $(!0), [C, R] = $(null), [_, H] = $("details"), E = fe(async (k) => {
    var A, M;
    x(!0);
    try {
      if (i) {
        const V = await i();
        d(V.meta), v(V.logs), m(V.meta.currentPage || 1), x(!1);
        return;
      }
      const G = t || g.db || window.db || ((M = (A = window.firebase) == null ? void 0 : A.firestore) == null ? void 0 : M.call(A));
      if (!G) {
        x(!1);
        return;
      }
      const ne = await G.collection(c).doc("meta").get();
      let N = 1, W = 0, z = 0;
      if (ne.exists) {
        const V = ne.data() || {};
        W = V.totalVisitors || 0, N = V.currentPage || 1;
        const U = or();
        z = V.todayDate === U && V.todayCount || 0, d({
          totalVisitors: W,
          todayCount: z,
          todayDate: V.todayDate || U,
          currentPage: N
        });
      }
      m(N);
      const j = Math.max(1, N - (k ?? u) + 1), P = await G.collection(c).doc(`page_${j}`).get();
      if (P.exists) {
        const ee = ((P.data() || {}).logs || []).map((ae, xe) => {
          const le = [];
          ae.city && ae.city !== "Unknown" && ae.city !== "N/A" && le.push(ae.city), ae.region && ae.region !== "Unknown" && ae.region !== "N/A" && le.push(ae.region), ae.country && ae.country !== "Unknown" && ae.country !== "N/A" && le.push(ae.country);
          const oe = le.length > 0 ? le.join(", ") : "Unknown";
          return {
            id: ae.id || `v_log_${j}_${xe}`,
            timestamp: ae.timestamp || "",
            appName: ae.appName || "web-app",
            pageVisited: ae.pageVisited || "/",
            referrer: ae.referrer || "Direct",
            ip: ae.ip || "Unknown",
            city: ae.city || "Unknown",
            region: ae.region || "Unknown",
            country: ae.country || "Unknown",
            postal: ae.postal || "N/A",
            org: ae.org || "",
            timezone: ae.timezone || "Unknown",
            os: ae.os || "Unknown",
            browser: ae.browser || "Unknown",
            screen: ae.screen || "N/A",
            language: ae.language || "en",
            location: oe,
            raw: ae
          };
        });
        ee.reverse(), v(ee);
      } else
        v([]);
    } catch (G) {
      console.warn("[eg-web-core] loadAnalytics warning:", G.message);
    } finally {
      x(!1);
    }
  }, [t, g.db, c, i, u]);
  ce(() => {
    E();
  }, [E]);
  const F = (k) => {
    const A = Math.max(1, Math.min(k, f));
    h(A);
  }, q = ie(() => n && n.length > 0 ? n : ["All Domains", ...Array.from(new Set(y.map((A) => A.appName).filter(Boolean)))], [n, y]), D = ie(() => w === "All Domains" ? y : y.filter((k) => k.appName.toLowerCase().includes(w.toLowerCase())), [y, w]), Z = ie(() => {
    const k = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map();
    for (const W of D) {
      const z = W.timestamp ? new Date(W.timestamp).toLocaleDateString(void 0, { month: "short", day: "numeric" }) : "Unknown";
      k.set(z, (k.get(z) || 0) + 1);
      const Y = W.pageVisited || "/";
      A.set(Y, (A.get(Y) || 0) + 1);
      const j = (W.browser || "Unknown").split(" ")[0] || "Unknown";
      M.set(j, (M.get(j) || 0) + 1);
    }
    const G = Array.from(k.entries()).reverse().map(([W, z]) => ({ label: W, value: z })), ne = Array.from(A.entries()).sort((W, z) => z[1] - W[1]).slice(0, 6).map(([W, z]) => ({ label: W, value: z })), N = Array.from(M.entries()).sort((W, z) => z[1] - W[1]).slice(0, 6).map(([W, z]) => ({ label: W, value: z }));
    return { timeline: G, topPages: ne, browsers: N };
  }, [D]), J = [
    {
      key: "timestamp",
      label: "Timestamp",
      sortType: "date",
      width: "180px",
      render: (k) => {
        if (!k.timestamp) return "—";
        const A = new Date(k.timestamp);
        return /* @__PURE__ */ a("div", { style: { fontSize: "0.8125rem" }, children: [
          /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: A.toLocaleDateString() }),
          /* @__PURE__ */ e("div", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.75rem" }, children: A.toLocaleTimeString() })
        ] });
      }
    },
    {
      key: "appName",
      label: "Application / Domain",
      width: "150px",
      render: (k) => /* @__PURE__ */ e(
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
          children: k.appName
        }
      )
    },
    {
      key: "pageVisited",
      label: "Page Visited",
      render: (k) => /* @__PURE__ */ e(
        "span",
        {
          style: {
            fontFamily: "var(--eg-font-mono, monospace)",
            fontSize: "0.8125rem",
            color: "var(--eg-text-primary, #f9fafb)"
          },
          children: k.pageVisited
        }
      )
    },
    {
      key: "location",
      label: "Location",
      render: (k) => /* @__PURE__ */ e("span", { children: k.location || "Unknown" })
    },
    {
      key: "ip",
      label: "IP Address",
      sortType: "ip",
      width: "130px",
      render: (k) => /* @__PURE__ */ e("span", { style: { fontFamily: "var(--eg-font-mono, monospace)", fontSize: "0.8125rem" }, children: k.ip })
    },
    {
      key: "os",
      label: "OS / Device",
      width: "120px",
      render: (k) => /* @__PURE__ */ e("span", { children: k.os || "Unknown" })
    },
    {
      key: "browser",
      label: "Browser",
      width: "120px",
      render: (k) => /* @__PURE__ */ e("span", { children: k.browser || "Unknown" })
    },
    {
      key: "actions",
      label: "Action",
      sortable: !1,
      align: "center",
      width: "90px",
      render: (k) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: (A) => {
            A.stopPropagation(), R(k), H("details");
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
  return /* @__PURE__ */ a("div", { className: `eg-admin-analytics-view ${s}`.trim(), style: l, children: [
    /* @__PURE__ */ a("div", { className: "eg-admin-analytics-view__stats", children: [
      /* @__PURE__ */ e(
        It,
        {
          title: "Total Unique Visitors",
          value: p.totalVisitors,
          subtitle: "Cumulative across all recorded domains",
          icon: /* @__PURE__ */ a("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ e("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
            /* @__PURE__ */ e("circle", { cx: "9", cy: "7", r: "4" }),
            /* @__PURE__ */ e("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
            /* @__PURE__ */ e("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
          ] }),
          iconBgColor: "rgba(16, 185, 129, 0.15)",
          iconColor: "var(--eg-color-primary, #10b981)"
        }
      ),
      /* @__PURE__ */ e(
        It,
        {
          title: "Today's Visitors",
          value: p.todayCount,
          subtitle: `Date: ${p.todayDate}`,
          trend: { value: "Active", direction: "up" },
          sparkline: Z.timeline.length > 1 ? /* @__PURE__ */ e(
            Al,
            {
              data: Z.timeline.map((k) => k.value),
              variant: "area",
              width: "100%",
              height: 32,
              color: "var(--eg-color-sky, #38bdf8)",
              ariaLabel: "Recent bucket visit trend"
            }
          ) : void 0,
          icon: /* @__PURE__ */ a("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ e("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
            /* @__PURE__ */ e("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
            /* @__PURE__ */ e("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
            /* @__PURE__ */ e("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
          ] }),
          iconBgColor: "rgba(56, 189, 248, 0.15)",
          iconColor: "var(--eg-color-sky, #38bdf8)"
        }
      ),
      /* @__PURE__ */ e(
        It,
        {
          title: "Telemetry Storage Buckets",
          value: `${u} / ${f}`,
          subtitle: "50 visitor logs per bucket page",
          icon: /* @__PURE__ */ a("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ e("ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }),
            /* @__PURE__ */ e("path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }),
            /* @__PURE__ */ e("path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" })
          ] }),
          iconBgColor: "rgba(245, 158, 11, 0.15)",
          iconColor: "var(--eg-color-amber, #f59e0b)"
        }
      )
    ] }),
    o && D.length > 0 && /* @__PURE__ */ a("div", { className: "eg-admin-analytics-view__charts-wrap", children: [
      /* @__PURE__ */ a("div", { className: "eg-admin-analytics-view__charts-header", children: [
        /* @__PURE__ */ a("h3", { className: "eg-admin-analytics-view__charts-title", children: [
          "Bucket Telemetry Breakdown (",
          D.length,
          " records)"
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => T((k) => !k),
            className: "eg-admin-analytics-view__refresh-btn",
            "aria-expanded": L,
            children: L ? "Hide Charts" : "Show Charts"
          }
        )
      ] }),
      L && /* @__PURE__ */ a("div", { className: "eg-admin-analytics-view__charts-grid", children: [
        /* @__PURE__ */ e(
          Sl,
          {
            title: "Visits by Date",
            subtitle: "Current bucket distribution",
            height: 230,
            showArea: !0,
            showLegend: !1,
            data: Z.timeline
          }
        ),
        /* @__PURE__ */ e(
          wl,
          {
            title: "Top Visited Pages",
            subtitle: "Most frequent routes in bucket",
            layout: "horizontal",
            height: 230,
            showLegend: !1,
            data: Z.topPages
          }
        ),
        /* @__PURE__ */ e(
          Cl,
          {
            title: "Browser Distribution",
            subtitle: "Detected user agents",
            variant: "donut",
            height: 230,
            centerValue: D.length,
            centerLabel: "Records",
            data: Z.browsers
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      li,
      {
        data: D,
        columns: J,
        keyExtractor: (k) => k.id,
        loading: b,
        exportFileName: `analytics_bucket_${u}.csv`,
        toolbarSlot: /* @__PURE__ */ a("div", { className: "eg-admin-analytics-view__toolbar", children: [
          /* @__PURE__ */ e(
            "select",
            {
              value: w,
              onChange: (k) => S(k.target.value),
              className: "eg-admin-analytics-view__filter-select",
              children: q.map((k) => /* @__PURE__ */ e("option", { value: k, children: k }, k))
            }
          ),
          /* @__PURE__ */ a("div", { className: "eg-admin-analytics-view__stepper", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: u <= 1 || b,
                onClick: () => F(u - 1),
                className: "eg-admin-analytics-view__stepper-btn",
                style: {
                  cursor: u <= 1 ? "not-allowed" : "pointer",
                  opacity: u <= 1 ? 0.3 : 1
                },
                title: "Newer bucket",
                children: "‹"
              }
            ),
            /* @__PURE__ */ a("span", { className: "eg-admin-analytics-view__stepper-label", children: [
              "Bucket ",
              u,
              " of ",
              f
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: u >= f || b,
                onClick: () => F(u + 1),
                className: "eg-admin-analytics-view__stepper-btn",
                style: {
                  cursor: u >= f ? "not-allowed" : "pointer",
                  opacity: u >= f ? 0.3 : 1
                },
                title: "Older bucket",
                children: "›"
              }
            )
          ] }),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => E(),
              disabled: b,
              className: "eg-admin-analytics-view__refresh-btn",
              style: { cursor: b ? "not-allowed" : "pointer" },
              children: [
                /* @__PURE__ */ a(
                  "svg",
                  {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    style: {
                      animation: b ? "spin 0.8s linear infinite" : "none"
                    },
                    children: [
                      /* @__PURE__ */ e("path", { d: "M23 4v6h-6" }),
                      /* @__PURE__ */ e("path", { d: "M1 20v-6h6" }),
                      /* @__PURE__ */ e("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
                    ]
                  }
                ),
                /* @__PURE__ */ e("span", { children: "Refresh" })
              ]
            }
          )
        ] })
      }
    ),
    C && /* @__PURE__ */ e(
      Nt,
      {
        isOpen: !!C,
        onClose: () => R(null),
        title: /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
          /* @__PURE__ */ e("span", { children: "Visitor Telemetry Details" }),
          /* @__PURE__ */ e(
            "span",
            {
              style: {
                fontSize: "0.75rem",
                padding: "2px 6px",
                borderRadius: "4px",
                background: "rgba(56, 189, 248, 0.15)",
                color: "var(--eg-color-sky, #38bdf8)"
              },
              children: C.appName
            }
          )
        ] }),
        maxWidth: "700px",
        footer: /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }, children: [
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => H("details"),
                style: {
                  padding: "4px 10px",
                  borderRadius: "var(--eg-radius-sm, 6px)",
                  border: "none",
                  background: _ === "details" ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-tertiary, #1f2937)",
                  color: "#ffffff",
                  fontSize: "0.75rem",
                  cursor: "pointer"
                },
                children: "Formatted Details"
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => H("json"),
                style: {
                  padding: "4px 10px",
                  borderRadius: "var(--eg-radius-sm, 6px)",
                  border: "none",
                  background: _ === "json" ? "var(--eg-color-primary, #10b981)" : "var(--eg-bg-tertiary, #1f2937)",
                  color: "#ffffff",
                  fontSize: "0.75rem",
                  cursor: "pointer"
                },
                children: "Raw JSON"
              }
            )
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => R(null),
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
        children: _ === "details" ? /* @__PURE__ */ e(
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
              { label: "Timestamp", val: C.timestamp ? new Date(C.timestamp).toLocaleString() : "N/A" },
              { label: "Application", val: C.appName },
              { label: "Page Visited", val: C.pageVisited },
              { label: "Referrer", val: C.referrer || "Direct" },
              { label: "IP Address", val: C.ip },
              { label: "City", val: C.city || "Unknown" },
              { label: "Region / State", val: C.region || "Unknown" },
              { label: "Country", val: C.country || "Unknown" },
              { label: "Postal Code", val: C.postal || "N/A" },
              { label: "ISP / Organization", val: C.org || "N/A" },
              { label: "Timezone", val: C.timezone || "Unknown" },
              { label: "Operating System", val: C.os || "Unknown" },
              { label: "Browser", val: C.browser || "Unknown" },
              { label: "Screen Resolution", val: C.screen || "N/A" },
              { label: "Language", val: C.language || "en" }
            ].map((k, A) => /* @__PURE__ */ a(
              "div",
              {
                style: {
                  padding: "8px 12px",
                  background: "var(--eg-bg-primary, #030712)",
                  borderRadius: "var(--eg-radius-sm, 6px)",
                  border: "1px solid var(--eg-border, rgba(255,255,255,0.06))"
                },
                children: [
                  /* @__PURE__ */ e("div", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", textTransform: "uppercase" }, children: k.label }),
                  /* @__PURE__ */ e("div", { style: { color: "var(--eg-text-primary, #f9fafb)", marginTop: "2px", wordBreak: "break-all" }, children: k.val })
                ]
              },
              A
            ))
          }
        ) : /* @__PURE__ */ e(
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
            children: JSON.stringify(C.raw || C, null, 2)
          }
        )
      }
    )
  ] });
};
function tr(t) {
  if (!t) return null;
  if (typeof t == "string" || typeof t == "number") {
    const r = new Date(t);
    return isNaN(r.getTime()) ? null : r;
  }
  if (typeof t == "object" && t !== null && "seconds" in t) {
    const r = Number(t.seconds);
    return new Date(r * 1e3);
  }
  return t instanceof Date ? t : null;
}
const nc = ({
  db: t,
  firebaseConfig: r,
  collectionName: n,
  customFetcher: i,
  customDeleteHandler: o,
  title: l = "Contact Inquiries & Messages",
  style: s,
  className: g = ""
}) => {
  var H, E;
  const c = mr(), p = t || c.db, d = n || ((H = c.collections) == null ? void 0 : H.messages) || "messages", [u, h] = $([]), [f, m] = $(!0), [y, v] = $(null), [b, x] = $(null), [w, S] = $(!1), L = fe(async () => {
    var F, q, D;
    m(!0);
    try {
      if (i) {
        const k = await i();
        h(k), m(!1);
        return;
      }
      let Z = p || window.db || ((q = (F = window.firebase) == null ? void 0 : F.firestore) == null ? void 0 : q.call(F));
      if (!Z && (r != null && r.apiKey || (D = c.config) != null && D.apiKey))
        try {
          const k = r || c.config, { db: A } = await dt(k, c.appName === "web-app" ? void 0 : c.appName);
          Z = A;
        } catch (k) {
          console.warn("[AdminMessagesView] Auto-init Firebase error:", k);
        }
      if (!Z) {
        m(!1);
        return;
      }
      const B = (await Z.collection(d).orderBy("createdAt", "desc").limit(100).get()).docs.map((k) => {
        const A = k.data() || {};
        let M = null;
        return A.createdAt && (M = A.createdAt.toDate ? A.createdAt.toDate() : new Date(A.createdAt)), {
          id: k.id,
          name: A.name || "Anonymous",
          email: A.email || "N/A",
          contact: A.contact || "",
          message: A.message || "",
          appName: A.appName || "web-app",
          createdAt: M,
          userAgent: A.userAgent,
          ip: A.ip
        };
      });
      h(B);
    } catch (Z) {
      console.warn("[eg-web-core] loadMessages warning:", Z.message);
    } finally {
      m(!1);
    }
  }, [p, d, i, r, c.config, c.appName]);
  ce(() => {
    L();
  }, [L]);
  const T = async () => {
    var F, q;
    if (b) {
      S(!0);
      try {
        if (o)
          await o(b.id);
        else {
          const D = p || window.db || ((q = (F = window.firebase) == null ? void 0 : F.firestore) == null ? void 0 : q.call(F));
          D && await D.collection(d).doc(b.id).delete();
        }
        h((D) => D.filter((Z) => Z.id !== b.id)), (y == null ? void 0 : y.id) === b.id && v(null), x(null);
      } catch (D) {
        alert(`Failed to delete message: ${D.message}`);
      } finally {
        S(!1);
      }
    }
  }, C = u.length, R = u.filter((F) => {
    const q = tr(F.createdAt);
    if (!q) return !1;
    const D = /* @__PURE__ */ new Date();
    return q.getDate() === D.getDate() && q.getMonth() === D.getMonth() && q.getFullYear() === D.getFullYear();
  }).length, _ = [
    {
      key: "createdAt",
      label: "Received Date",
      sortType: "date",
      width: "160px",
      getValue: (F) => {
        const q = tr(F.createdAt);
        return q ? q.getTime() : 0;
      },
      render: (F) => {
        const q = tr(F.createdAt);
        return q ? /* @__PURE__ */ a("div", { style: { fontSize: "0.8125rem" }, children: [
          /* @__PURE__ */ e("div", { style: { fontWeight: 600 }, children: q.toLocaleDateString() }),
          /* @__PURE__ */ e("div", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.75rem" }, children: q.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) })
        ] }) : "—";
      }
    },
    {
      key: "name",
      label: "Sender",
      width: "150px",
      render: (F) => /* @__PURE__ */ e("div", { style: { fontWeight: 600, color: "var(--eg-text-primary, #f9fafb)" }, children: F.name })
    },
    {
      key: "email",
      label: "Email",
      width: "180px",
      render: (F) => /* @__PURE__ */ e(
        "a",
        {
          href: `mailto:${F.email}?subject=Regarding%20your%20inquiry%20to%20${encodeURIComponent(F.appName || "our portal")}`,
          style: {
            color: "var(--eg-color-sky, #38bdf8)",
            textDecoration: "none",
            fontSize: "0.8125rem"
          },
          onClick: (q) => q.stopPropagation(),
          children: F.email
        }
      )
    },
    {
      key: "contact",
      label: "Contact / Phone",
      width: "130px",
      render: (F) => /* @__PURE__ */ e("span", { children: F.contact || "—" })
    },
    {
      key: "appName",
      label: "Application",
      width: "120px",
      render: (F) => /* @__PURE__ */ e(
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
          children: F.appName || "General"
        }
      )
    },
    {
      key: "message",
      label: "Message",
      render: (F) => /* @__PURE__ */ e(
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
          children: F.message
        }
      )
    },
    {
      key: "actions",
      label: "Actions",
      sortable: !1,
      align: "right",
      width: "140px",
      render: (F) => /* @__PURE__ */ a("div", { style: { display: "flex", gap: "6px", justifyContent: "flex-end" }, children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: (q) => {
              q.stopPropagation(), v(F);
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
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: (q) => {
              q.stopPropagation(), x(F);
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
  return /* @__PURE__ */ a("div", { className: `eg-admin-messages-view ${g}`.trim(), style: s, children: [
    l && /* @__PURE__ */ e("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: /* @__PURE__ */ e("h2", { style: { fontSize: "var(--eg-text-xl, 1.25rem)", fontWeight: 700, margin: 0, color: "var(--eg-text-primary, #f9fafb)" }, children: l }) }),
    /* @__PURE__ */ a("div", { className: "eg-admin-messages-view__stats", children: [
      /* @__PURE__ */ e(
        It,
        {
          title: "Total Inquiries",
          value: C,
          subtitle: "All received user contact messages",
          icon: /* @__PURE__ */ a("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ e("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
            /* @__PURE__ */ e("polyline", { points: "22,6 12,13 2,6" })
          ] }),
          iconBgColor: "rgba(56, 189, 248, 0.15)",
          iconColor: "var(--eg-color-sky, #38bdf8)"
        }
      ),
      /* @__PURE__ */ e(
        It,
        {
          title: "Received Today",
          value: R,
          subtitle: "Messages logged in the last 24 hours",
          icon: /* @__PURE__ */ a("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
            /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
            /* @__PURE__ */ e("polyline", { points: "12 6 12 12 16 14" })
          ] }),
          iconBgColor: "rgba(16, 185, 129, 0.15)",
          iconColor: "var(--eg-color-primary, #10b981)"
        }
      )
    ] }),
    /* @__PURE__ */ e(
      li,
      {
        data: u,
        columns: _,
        keyExtractor: (F) => F.id,
        loading: f,
        exportFileName: "contact_inquiries.csv",
        onRowClick: (F) => v(F),
        toolbarSlot: /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => L(),
            disabled: f,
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
              cursor: f ? "not-allowed" : "pointer"
            },
            children: [
              /* @__PURE__ */ a(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  style: { animation: f ? "spin 0.8s linear infinite" : "none" },
                  children: [
                    /* @__PURE__ */ e("path", { d: "M23 4v6h-6" }),
                    /* @__PURE__ */ e("path", { d: "M1 20v-6h6" }),
                    /* @__PURE__ */ e("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
                  ]
                }
              ),
              /* @__PURE__ */ e("span", { children: "Refresh Messages" })
            ]
          }
        )
      }
    ),
    y && /* @__PURE__ */ e(
      Nt,
      {
        isOpen: !!y,
        onClose: () => v(null),
        title: /* @__PURE__ */ e("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: /* @__PURE__ */ a("span", { children: [
          "Inquiry from ",
          y.name
        ] }) }),
        maxWidth: "640px",
        footer: /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }, children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                x(y);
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
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ a(
              "a",
              {
                href: `mailto:${y.email}?subject=Re:%20Inquiry%20regarding%20${encodeURIComponent(y.appName || "our portal")}`,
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
                  /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                    /* @__PURE__ */ e("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
                    /* @__PURE__ */ e("polyline", { points: "22,6 12,13 2,6" })
                  ] }),
                  /* @__PURE__ */ e("span", { children: "Reply via Email" })
                ]
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => v(null),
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
        children: /* @__PURE__ */ a("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: [
          /* @__PURE__ */ a(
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
                /* @__PURE__ */ a("div", { children: [
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Email:" }),
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-primary, #f9fafb)", fontWeight: 600 }, children: y.email })
                ] }),
                /* @__PURE__ */ a("div", { children: [
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Contact / Phone:" }),
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-primary, #f9fafb)" }, children: y.contact || "None" })
                ] }),
                /* @__PURE__ */ a("div", { children: [
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Date Received:" }),
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-primary, #f9fafb)" }, children: ((E = tr(y.createdAt)) == null ? void 0 : E.toLocaleString()) || "N/A" })
                ] }),
                /* @__PURE__ */ a("div", { children: [
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-text-muted, #9ca3af)", fontSize: "0.7rem", display: "block" }, children: "Target App:" }),
                  /* @__PURE__ */ e("span", { style: { color: "var(--eg-color-sky, #38bdf8)" }, children: y.appName || "General" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e(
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
            /* @__PURE__ */ e(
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
                children: y.message
              }
            )
          ] })
        ] })
      }
    ),
    b && /* @__PURE__ */ e(
      Nt,
      {
        isOpen: !!b,
        onClose: () => x(null),
        title: "Confirm Message Deletion",
        maxWidth: "440px",
        footer: /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "flex-end", gap: "8px", width: "100%" }, children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => x(null),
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
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: w,
              onClick: T,
              style: {
                padding: "6px 14px",
                background: "#ef4444",
                border: "none",
                borderRadius: "var(--eg-radius-md, 8px)",
                color: "#ffffff",
                fontSize: "0.8125rem",
                fontWeight: 600,
                cursor: w ? "not-allowed" : "pointer"
              },
              children: w ? "Deleting..." : "Delete Permanently"
            }
          )
        ] }),
        children: /* @__PURE__ */ a("p", { style: { color: "var(--eg-text-secondary, #d1d5db)", fontSize: "0.875rem", margin: 0 }, children: [
          "Are you sure you want to permanently delete the message from ",
          /* @__PURE__ */ e("strong", { children: b.name }),
          "? This action cannot be undone."
        ] })
      }
    )
  ] });
}, ic = ({
  initialMetadata: t,
  initialBody: r = "",
  categories: n = ["Programming", "Tutorial", "Architecture", "Security", "Announcements"],
  defaultAuthor: i = "Admin",
  onSave: o,
  title: l = "Blog Article Editor",
  style: s,
  className: g = ""
}) => {
  const [c, p] = $({
    title: (t == null ? void 0 : t.title) || "",
    slug: (t == null ? void 0 : t.slug) || (t != null && t.title ? At(t.title) : ""),
    date: (t == null ? void 0 : t.date) || or(),
    author: (t == null ? void 0 : t.author) || i,
    category: (t == null ? void 0 : t.category) || n[0] || "General",
    tags: (t == null ? void 0 : t.tags) || ["Guide", "Web"],
    description: (t == null ? void 0 : t.description) || ""
  }), [d, u] = $(
    r || `## Overview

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
  ), [h, f] = $(""), [m, y] = $(!0), [v, b] = $("split"), [x, w] = $(!1), [S, L] = $(!1), T = we(null), C = (k) => {
    p((A) => ({
      ...A,
      title: k,
      slug: m ? At(k) : A.slug
    }));
  }, R = (k) => {
    const A = k.trim().replace(/^#/, "");
    A && !c.tags.includes(A) && p((M) => ({
      ...M,
      tags: [...M.tags, A]
    })), f("");
  }, _ = (k) => {
    p((A) => ({
      ...A,
      tags: A.tags.filter((M) => M !== k)
    }));
  }, H = (k) => {
    k.key === "Enter" || k.key === "," ? (k.preventDefault(), R(h)) : k.key === "Backspace" && !h && c.tags.length > 0 && _(c.tags[c.tags.length - 1]);
  }, E = (k, A = "") => {
    const M = T.current;
    if (!M) return;
    const G = M.selectionStart, ne = M.selectionEnd, N = M.value, W = N.slice(G, ne), z = `${k}${W || "text"}${A}`, Y = N.slice(0, G) + z + N.slice(ne);
    u(Y), setTimeout(() => {
      M.focus(), M.setSelectionRange(G + k.length, G + k.length + (W ? W.length : 4));
    }, 50);
  }, F = fe(() => [
    "---",
    `title: "${c.title.replace(/"/g, '\\"')}"`,
    `slug: "${c.slug}"`,
    `date: "${c.date}"`,
    `author: "${c.author.replace(/"/g, '\\"')}"`,
    `category: "${c.category}"`,
    `tags: [${c.tags.map((A) => `"${A}"`).join(", ")}]`,
    `description: "${c.description.replace(/"/g, '\\"')}"`,
    "---",
    "",
    d
  ].join(`
`), [c, d]), q = async () => {
    try {
      await navigator.clipboard.writeText(F()), w(!0), setTimeout(() => w(!1), 2200);
    } catch (k) {
      console.error("Clipboard copy failed:", k);
    }
  }, D = () => {
    const k = F(), A = new Blob([k], { type: "text/markdown;charset=utf-8" }), M = URL.createObjectURL(A), G = document.createElement("a");
    G.href = M, G.download = `${c.slug || "article"}.md`, document.body.appendChild(G), G.click(), document.body.removeChild(G), URL.revokeObjectURL(M);
  }, Z = async () => {
    if (o)
      try {
        L(!0), await o(F(), c);
      } catch (k) {
        console.error("Error saving post:", k);
      } finally {
        L(!1);
      }
  }, J = c.description.length, B = J >= 120 && J <= 160;
  return /* @__PURE__ */ a("div", { className: `eg-admin-blog-editor ${g}`.trim(), style: s, children: [
    /* @__PURE__ */ a("div", { className: "eg-admin-blog-editor__top-bar", children: [
      /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
        /* @__PURE__ */ e("h2", { className: "eg-admin-blog-editor__title", children: l }),
        /* @__PURE__ */ e("div", { className: "eg-admin-blog-editor__mode-switcher", children: ["split", "edit", "preview"].map((k) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => b(k),
            className: `eg-admin-blog-editor__mode-btn ${v === k ? "eg-admin-blog-editor__mode-btn--active" : "eg-admin-blog-editor__mode-btn--inactive"}`,
            children: k === "split" ? "Split View" : k === "edit" ? "Editor" : "Preview"
          },
          k
        )) })
      ] }),
      /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: q,
            className: `eg-admin-blog-editor__btn ${x ? "eg-admin-blog-editor__btn--copied" : "eg-admin-blog-editor__btn--copy"}`,
            children: [
              /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                /* @__PURE__ */ e("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
              ] }),
              /* @__PURE__ */ e("span", { children: x ? "Copied Markdown!" : "Copy Markdown" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: D,
            className: "eg-admin-blog-editor__btn eg-admin-blog-editor__btn--download",
            children: [
              /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                /* @__PURE__ */ e("polyline", { points: "7 10 12 15 17 10" }),
                /* @__PURE__ */ e("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
              ] }),
              /* @__PURE__ */ e("span", { children: "Download .md" })
            ]
          }
        ),
        o && /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            disabled: S,
            onClick: Z,
            className: "eg-admin-blog-editor__btn eg-admin-blog-editor__btn--save",
            style: { cursor: S ? "not-allowed" : "pointer" },
            children: [
              /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ e("path", { d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" }),
                /* @__PURE__ */ e("polyline", { points: "17 21 17 13 7 13 7 21" }),
                /* @__PURE__ */ e("polyline", { points: "7 3 7 8 15 8" })
              ] }),
              /* @__PURE__ */ e("span", { children: S ? "Saving..." : "Save Article" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "eg-admin-blog-editor__form-panel", children: [
      /* @__PURE__ */ a("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ e("label", { className: "eg-admin-blog-editor__label", children: "Article Title *" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: c.title,
            onChange: (k) => C(k.target.value),
            placeholder: "e.g. Modern Full-Stack Architecture with React & Cloud Services",
            className: "eg-admin-blog-editor__input",
            style: { fontSize: "0.9375rem", fontWeight: 600 }
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }, children: [
          /* @__PURE__ */ e("label", { className: "eg-admin-blog-editor__label", style: { marginBottom: 0 }, children: "URL Slug *" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => y(!m),
              style: {
                background: "none",
                border: "none",
                color: m ? "var(--eg-color-sky, #38bdf8)" : "var(--eg-color-amber, #f59e0b)",
                fontSize: "0.7rem",
                cursor: "pointer"
              },
              children: m ? "🔒 Auto Sync" : "🔓 Custom Override"
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: c.slug,
            disabled: m,
            onChange: (k) => p({ ...c, slug: At(k.target.value) }),
            placeholder: "article-url-slug",
            className: "eg-admin-blog-editor__input",
            style: {
              background: m ? "var(--eg-bg-tertiary, #1f2937)" : "var(--eg-bg-primary, #030712)",
              color: m ? "var(--eg-text-muted, #9ca3af)" : "var(--eg-text-primary, #f9fafb)",
              fontFamily: "var(--eg-font-mono, monospace)"
            }
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }, children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: "eg-admin-blog-editor__label", children: "Category" }),
          /* @__PURE__ */ e(
            "select",
            {
              value: c.category,
              onChange: (k) => p({ ...c, category: k.target.value }),
              className: "eg-admin-blog-editor__input",
              style: { cursor: "pointer" },
              children: n.map((k) => /* @__PURE__ */ e("option", { value: k, children: k }, k))
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: "eg-admin-blog-editor__label", children: "Author" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: c.author,
              onChange: (k) => p({ ...c, author: k.target.value }),
              className: "eg-admin-blog-editor__input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ a("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ e("label", { className: "eg-admin-blog-editor__label", children: "Tags (Press Enter or Comma to add)" }),
        /* @__PURE__ */ a("div", { className: "eg-admin-blog-editor__tags-box", children: [
          c.tags.map((k) => /* @__PURE__ */ a("span", { className: "eg-admin-blog-editor__tag-chip", children: [
            "#",
            k,
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => _(k),
                className: "eg-admin-blog-editor__tag-remove",
                children: "✕"
              }
            )
          ] }, k)),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: h,
              onChange: (k) => f(k.target.value),
              onKeyDown: H,
              placeholder: c.tags.length === 0 ? "Type tag and press Enter..." : "",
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
      /* @__PURE__ */ a("div", { style: { gridColumn: "span 2" }, children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }, children: [
          /* @__PURE__ */ e("label", { className: "eg-admin-blog-editor__label", style: { marginBottom: 0 }, children: "Summary Description (for SEO Cards & Previews) *" }),
          /* @__PURE__ */ a(
            "span",
            {
              style: {
                fontSize: "0.7rem",
                fontWeight: 600,
                color: B ? "#34d399" : "var(--eg-text-muted, #9ca3af)"
              },
              children: [
                J,
                " chars (Recommended: 120-160)"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 2,
            value: c.description,
            onChange: (k) => p({ ...c, description: k.target.value }),
            placeholder: "A concise, compelling overview of the article topics...",
            className: "eg-admin-blog-editor__input",
            style: { lineHeight: 1.5, resize: "vertical" }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a(
      "div",
      {
        className: "eg-admin-blog-editor__workspace",
        style: {
          gridTemplateColumns: v === "split" ? "1fr 1fr" : "1fr"
        },
        children: [
          (v === "split" || v === "edit") && /* @__PURE__ */ a("div", { className: "eg-admin-blog-editor__pane", children: [
            /* @__PURE__ */ e("div", { className: "eg-admin-blog-editor__toolbar", children: [
              { label: "B", title: "Bold", action: () => E("**", "**") },
              { label: "I", title: "Italic", action: () => E("*", "*") },
              { label: "H2", title: "Heading 2", action: () => E("## ") },
              { label: "H3", title: "Heading 3", action: () => E("### ") },
              { label: "`Code`", title: "Inline Code", action: () => E("`", "`") },
              { label: "``` Block", title: "Code Block", action: () => E("```ts\n", "\n```") },
              { label: "Quote", title: "Blockquote", action: () => E("> ") },
              { label: "List", title: "Bullet List", action: () => E("- ") },
              { label: "Link", title: "Hyperlink", action: () => E("[", "](https://example.com)") }
            ].map((k, A) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: k.title,
                onClick: k.action,
                className: "eg-admin-blog-editor__toolbar-btn",
                children: k.label
              },
              A
            )) }),
            /* @__PURE__ */ e(
              "textarea",
              {
                ref: T,
                value: d,
                onChange: (k) => u(k.target.value),
                placeholder: "Write your article in Markdown format...",
                className: "eg-admin-blog-editor__textarea"
              }
            )
          ] }),
          (v === "split" || v === "preview") && /* @__PURE__ */ a("div", { className: "eg-admin-blog-editor__pane", children: [
            /* @__PURE__ */ e(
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
            /* @__PURE__ */ a("div", { className: "eg-admin-blog-editor__preview-pane", children: [
              /* @__PURE__ */ a("div", { style: { marginBottom: "24px", borderBottom: "1px solid var(--eg-border, rgba(255,255,255,0.08))", paddingBottom: "16px" }, children: [
                /* @__PURE__ */ e(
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
                    children: c.category
                  }
                ),
                /* @__PURE__ */ e(
                  "h1",
                  {
                    style: {
                      fontSize: "1.75rem",
                      fontWeight: 800,
                      color: "var(--eg-text-primary, #f9fafb)",
                      margin: "12px 0 8px 0",
                      lineHeight: 1.25
                    },
                    children: c.title || "Untitled Article"
                  }
                ),
                /* @__PURE__ */ a("div", { style: { fontSize: "0.8125rem", color: "var(--eg-text-muted, #9ca3af)" }, children: [
                  "By ",
                  c.author,
                  " • ",
                  c.date
                ] }),
                c.description && /* @__PURE__ */ e(
                  "p",
                  {
                    style: {
                      fontSize: "0.9375rem",
                      color: "var(--eg-text-secondary, #d1d5db)",
                      fontStyle: "italic",
                      marginTop: "8px"
                    },
                    children: c.description
                  }
                )
              ] }),
              /* @__PURE__ */ e(Hr, { content: d })
            ] })
          ] })
        ]
      }
    )
  ] });
}, oc = (t = "data/apps.json") => {
  const [r, n] = $([]), [i, o] = $(!0), [l, s] = $(null), g = typeof t == "string" ? t : JSON.stringify(t), c = ie(() => typeof t == "string" ? { productsUrl: t, syncGithub: !1 } : { syncGithub: !1, ...t }, [g]), p = fe(async () => {
    try {
      o(!0);
      const { syncGithub: d, ...u } = c, h = await Je.getProducts(
        typeof t == "string" ? t : u
      );
      n([...h]), c.syncGithub && Je.syncGithubVersions(h, (f, m) => {
        n(
          (y) => y.map((v) => v.id === f ? { ...v, version: m } : v)
        );
      });
    } catch (d) {
      s(d instanceof Error ? d : new Error(String(d)));
    } finally {
      o(!1);
    }
  }, [g]);
  return ce(() => {
    p();
  }, [p]), { products: r, loading: i, error: l, refresh: p };
}, ac = (t, r, n) => {
  const [i, o] = $([]), [l, s] = $(!0), [g, c] = $(null), p = fe(async () => {
    try {
      s(!0);
      const d = await Je.getBlogs(t, r, n);
      o([...d]);
    } catch (d) {
      c(d instanceof Error ? d : new Error(String(d)));
    } finally {
      s(!1);
    }
  }, [t, r, n]);
  return ce(() => {
    p();
  }, [p]), { blogs: i, loading: l, error: g, refresh: p };
}, lc = (t) => {
  const [r, n] = $([]), [i, o] = $(!0);
  return ce(() => {
    let l = !0;
    return Je.getNews(t).then((s) => {
      l && (n(s), o(!1));
    }), () => {
      l = !1;
    };
  }, [t]), { news: r, loading: i };
}, sc = (t, r) => {
  const [n, i] = $(null), [o, l] = $(!0);
  return ce(() => {
    let s = !0;
    return Je.getPageContent(t, r).then((g) => {
      s && (i(g), l(!1));
    }), () => {
      s = !1;
    };
  }, [t, r]), { content: n, loading: o };
}, cc = ({
  appName: t,
  firebaseConfig: r,
  firestoreCollection: n,
  consentStorageKey: i,
  sessionStorageKey: o,
  onLogReady: l,
  enabled: s = !0,
  requireExplicitConsent: g = !1
} = {}) => {
  var v, b;
  const c = mr(), p = r || ((v = c.config) != null && v.apiKey ? c.config : void 0), d = t || (c.appName && c.appName !== "web-app" ? c.appName : typeof window < "u" && window.location.hostname ? window.location.hostname : "web-app"), u = n || ((b = c.collections) == null ? void 0 : b.analytics) || "visitor_analytics", h = i || ot, f = o || Rt, m = we(!1), y = we(l);
  y.current = l, ce(() => {
    if (!s) return;
    let x = !0;
    const w = async () => {
      if (!Dr(h) && !(g && !Zi(h)) && !Ln(f) && !m.current) {
        m.current = !0;
        try {
          const L = await Qi(d, {
            consentStorageKey: h,
            sessionStorageKey: f
          });
          if (!x || !L) {
            m.current = !1;
            return;
          }
          let T = !0;
          if (p && p.apiKey)
            try {
              const { db: C } = await dt(p, d === "web-app" ? void 0 : d);
              C ? T = await eo(C, L, {
                collectionName: u
              }) : T = !1;
            } catch (C) {
              T = !1, console.warn("[useVisitorTracker] Auto Firestore write warning:", C);
            }
          y.current && Promise.resolve(y.current(L)).catch((C) => {
            console.warn("[useVisitorTracker] Custom log handler error:", C);
          }), T && Ji(f);
        } finally {
          m.current = !1;
        }
      }
    };
    w();
    const S = (L) => {
      L.detail === "granted" && w();
    };
    return window.addEventListener("analytics_consent_changed", S), window.addEventListener("eg_consent_changed", S), () => {
      x = !1, window.removeEventListener("analytics_consent_changed", S), window.removeEventListener("eg_consent_changed", S);
    };
  }, [d, p, u, h, f, s, g]);
};
function dc(t = "data/updates.json") {
  const r = typeof t == "string" ? t.includes("/") && !t.endsWith(".json") ? { githubRepo: t } : { updatesUrl: t } : t, [n, i] = $(r.initialUpdates || []), [o, l] = $(!r.initialUpdates || r.initialUpdates.length === 0), [s, g] = $(null), c = we(0), p = we(!0);
  ce(() => (p.current = !0, () => {
    p.current = !1;
  }), []);
  const d = fe(async (h = !1) => {
    const f = ++c.current;
    l(!0), g(null);
    try {
      const m = await al({ ...r, forceRefresh: h });
      p.current && f === c.current && i(m);
    } catch (m) {
      p.current && f === c.current && g(m instanceof Error ? m : new Error(String(m)));
    } finally {
      p.current && f === c.current && l(!1);
    }
  }, [r.updatesUrl, r.githubRepo, r.preferGitHub, r.cacheTtlMs]);
  ce(() => {
    d(!1);
  }, [d]);
  const u = fe(() => d(!0), [d]);
  return {
    updates: n,
    loading: o,
    error: s,
    refresh: u
  };
}
export {
  cs as AcademicCapIcon,
  rc as AdminAnalyticsView,
  tc as AdminAuthGuard,
  ic as AdminBlogEditor,
  Qs as AdminLayout,
  jl as AdminLoginForm,
  nc as AdminMessagesView,
  ys as AnalyticsIcon,
  So as ArrowDownIcon,
  vo as ArrowLeftIcon,
  wo as ArrowRightIcon,
  ko as ArrowUpIcon,
  qi as BUCKET_PAGE_SIZE,
  Xe as Badge,
  Yn as BalanceScaleIcon,
  wl as BarChart,
  es as BarsIcon,
  Yo as BellIcon,
  el as BlogCard,
  Gs as BlogList,
  Vs as BlogPostView,
  Us as BlogSidebar,
  zn as BoltIcon,
  Pn as BookIcon,
  ls as BookOpenIcon,
  ra as BookmarkIcon,
  On as BrainIcon,
  ua as BugIcon,
  Ca as BullhornIcon,
  as as BullseyeIcon,
  Ir as Button,
  dr as CLOUD_DEV_PREFIX,
  Nr as CLOUD_EMAIL_PREFIX,
  cr as CLOUD_HWCORE_PREFIX,
  sr as CLOUD_HW_PREFIX,
  Mr as CLOUD_PHONE_PREFIX,
  ot as CONSENT_STORAGE_KEY,
  rn as CacheBuster,
  aa as CalendarIcon,
  Ws as CardSkeleton,
  Pt as ChartContainer,
  xr as ChartLegend,
  Gn as ChartLineIcon,
  Ft as ChartTooltip,
  ca as CheckCircleIcon,
  No as CheckIcon,
  Za as ChessBishopIcon,
  Ja as ChessBoardIcon,
  ao as ChessComIcon,
  Ya as ChessKingIcon,
  Rr as ChessKnightIcon,
  $n as ChessPawnIcon,
  Ka as ChessQueenIcon,
  Xa as ChessRookIcon,
  Lo as ChevronDownIcon,
  Co as ChevronLeftIcon,
  Ao as ChevronRightIcon,
  Io as ChevronUpIcon,
  za as ClipboardIcon,
  oa as ClockIcon,
  Tn as CloseIcon,
  ba as CloudIcon,
  Qn as CodeBranchIcon,
  ma as CodeIcon,
  Dn as CogIcon,
  Es as CommandPalette,
  Ta as CompassIcon,
  qo as CompressIcon,
  Yl as ConsentBanner,
  Xl as ConsentControl,
  Xs as ContactForm,
  js as Container,
  gs as ControllerIcon,
  Eo as CopyIcon,
  Rn as CpuIcon,
  qa as CrosshairsIcon,
  ja as CrownIcon,
  Jn as CutIcon,
  ul as DEFAULT_CHART_COLORS,
  vn as DEFAULT_FIREBASE_COLLECTIONS,
  Dt as DEFAULT_FIREBASE_CONFIG,
  $l as DEFAULT_LOCKOUT_DURATION_MS,
  Ml as DEFAULT_MAX_FAIL_ATTEMPTS,
  Fr as DEFAULT_PIN_SALT,
  Or as DEFAULT_SESSION_KEY,
  Je as DataCache,
  Ui as DataCacheService,
  li as DataGrid,
  ya as DatabaseIcon,
  fa as DesktopIcon,
  co as DiscordIcon,
  Ks as DocsViewer,
  ti as DoorOpenIcon,
  Wo as DownloadIcon,
  ta as EditIcon,
  jr as EnvelopeIcon,
  _s as ErrorBoundary,
  Go as ExpandIcon,
  Bo as ExternalLinkIcon,
  Da as EyeIcon,
  Ra as EyeSlashIcon,
  ro as FacebookIcon,
  Oo as FastBackwardIcon,
  Vo as FastForwardIcon,
  Do as FilterIcon,
  Un as FireIcon,
  wn as FirebaseContext,
  Gl as FirebaseProvider,
  Ba as FlagIcon,
  ms as FlameIcon,
  Ds as Footer,
  As as ForkIcon,
  Fn as GamepadIcon,
  lo as GitHubIcon,
  us as GlobeAsiaIcon,
  yr as GlobeIcon,
  zr as GraduationCapIcon,
  Ea as HandshakeIcon,
  Bs as Header,
  ia as HeartIcon,
  Zs as Histogram,
  Ha as HistoryIcon,
  Ko as HomeIcon,
  Ns as Icon,
  Rs as ImageSlider,
  la as InfoIcon,
  no as InstagramIcon,
  Ua as KeyboardIcon,
  _l as LOGS_PER_BUCKET_DOC,
  Wa as LandmarkIcon,
  Zn as LayerGroupIcon,
  Ss as LayersIcon,
  ds as LearnIcon,
  oo as LichessIcon,
  Va as LightbulbIcon,
  Sl as LineChart,
  so as LinkedInIcon,
  vs as ListAltIcon,
  Kn as ListIcon,
  Xo as LockIcon,
  Nn as Logo,
  bs as MailIcon,
  xs as MapMarkerIcon,
  qn as MapPinIcon,
  Hr as MarkdownViewer,
  yo as MastodonIcon,
  Os as MdViewer,
  Ia as MedalIcon,
  En as MenuIcon,
  ns as MicrochipIcon,
  ka as MicroscopeIcon,
  Nt as Modal,
  Qo as MoonIcon,
  Fa as NetworkWiredIcon,
  Ma as NewspaperIcon,
  Di as NotificationBell,
  Hs as PageHeader,
  Ga as PaletteIcon,
  _n as PaperPlaneIcon,
  hs as ParchmentIcon,
  zo as PauseIcon,
  Cl as PieChart,
  xo as PinterestIcon,
  jo as PlayIcon,
  Qa as ProductCard,
  Fs as ProductDetail,
  Ps as ProductGrid,
  La as PuzzleIcon,
  ga as QuestionCircleIcon,
  Na as QuoteIcon,
  ho as RedditIcon,
  _o as RedoIcon,
  Bn as RefreshIcon,
  va as RobotIcon,
  wa as RocketIcon,
  Rt as SESSION_STORAGE_KEY,
  xn as STORAGE_KEY,
  ws as ScaleIcon,
  Js as ScatterPlot,
  Cs as ScissorsIcon,
  Vn as ScrollIcon,
  Mo as SearchIcon,
  zs as Section,
  Jl as SendMailIcon,
  xa as ServerIcon,
  rs as SettingsIcon,
  Is as ShareAltIcon,
  ei as ShareIcon,
  Br as ShareModal,
  ha as ShieldCheckIcon,
  pa as ShieldIcon,
  Ls as SignOutIcon,
  Pa as SignalIcon,
  rr as Skeleton,
  ks as SkullCrossbonesIcon,
  Xn as SkullIcon,
  Ro as SlidersIcon,
  to as SmartScrollButton,
  Wn as SocialIcon,
  Sa as SparklesIcon,
  Al as Sparkline,
  Uo as SpinnerIcon,
  bo as SpotifyIcon,
  na as StarIcon,
  It as StatCard,
  Po as StepBackwardIcon,
  Fo as StepForwardIcon,
  Ho as StopIcon,
  Oa as StopwatchIcon,
  Jo as SunIcon,
  ts as SyncIcon,
  Yr as THEMES,
  Ts as TableSkeleton,
  Hn as TargetIcon,
  go as TelegramIcon,
  bn as ThemeContext,
  Vl as ThemeProvider,
  kn as ThemeToggle,
  mo as ThreadsIcon,
  uo as TikTokIcon,
  da as TimesCircleIcon,
  Ql as TimesIcon,
  Ms as ToastProvider,
  is as ToolsIcon,
  Kl as TotemTicker,
  ps as TrainIcon,
  ea as TrashIcon,
  Aa as TrophyIcon,
  ss as TvIcon,
  fo as TwitchIcon,
  Zl as TwitterIcon,
  $o as UndoIcon,
  Zo as UnlockIcon,
  qs as UpdatesTimeline,
  To as UploadIcon,
  $a as UserIcon,
  _a as UsersIcon,
  sa as WarningIcon,
  po as WhatsAppIcon,
  fs as WorldIcon,
  jn as WrenchIcon,
  Mn as XTwitterIcon,
  io as YouTubeIcon,
  os as ZapIcon,
  Rl as adminSignOut,
  Qi as assembleVisitorLog,
  ai as buildLinePath,
  hr as checkAdminLockout,
  gl as checkCloudContactRateLimit,
  ii as checkContactRateLimit,
  Tl as clearAdminLockout,
  ct as clearAdminSession,
  Ys as clearContactRateLimit,
  xl as computeHistogramBins,
  bl as computeLinearRegression,
  Bt as computeNiceScale,
  Wl as computePinHash,
  ec as computePinHashPBKDF2,
  Hi as createCustomMarkedRenderer,
  fl as describeArcSector,
  Yi as detectBrowser,
  Ki as detectOS,
  nl as detectPlatform,
  In as enhanceMarkdownContainer,
  _i as ensureFirebaseAuthSDK,
  $i as ensureFirebaseSDK,
  Ri as ensureMermaidLoaded,
  ji as ensurePrismLoaded,
  Ve as escapeHtmlEntities,
  hn as exportSvgChart,
  il as extractHighlightsFromMarkdown,
  Sn as extractTocHeadings,
  Xi as fetchGeoLocation,
  cn as fetchGitHubReleases,
  dn as fetchUpdatesFromJson,
  oi as flushOfflineContactMessages,
  tl as formatBytes,
  Ze as formatCompactNumber,
  rl as formatReleaseDate,
  cl as generateMathCaptcha,
  ql as getAppSlug,
  Gi as getBlogSlug,
  gr as getClientIP,
  Er as getFirebaseAuth,
  Wi as getFirestore,
  Ul as getFoucPreventScript,
  zt as getHardwareCoreFingerprint,
  Ht as getHardwareFingerprint,
  jt as getMachineFingerprint,
  Ye as getSeriesColor,
  or as getTodayDateString,
  ni as getUserIdentityHashes,
  An as highlightCode,
  dt as initFirebase,
  yn as isAdminSessionVerified,
  Dr as isConsentDenied,
  Zi as isConsentGranted,
  Ln as isSessionLogged,
  al as loadUpdates,
  si as logAdminLoginAttempt,
  Ji as markSessionLogged,
  ol as normalizeCategory,
  dl as normalizeGpuRenderer,
  ln as normalizeMarkdown,
  Oi as openImageLightbox,
  Yt as openMermaidFullscreenModal,
  Lr as parseFrontmatter,
  ir as parseMarkdownToHtml,
  et as polarToCartesian,
  _r as recordAdminFailedAttempt,
  pl as recordCloudContactRateLimit,
  lt as recordContactSubmissionTime,
  Mt as sanitizeHtml,
  pr as sanitizeIPKey,
  ve as sanitizeUrl,
  El as setAdminSessionVerified,
  Bl as signInWithGooglePopup,
  At as slugify,
  hl as submitContactInquiry,
  zi as transformAlertCallouts,
  ci as useAdminAuth,
  ac as useBlogs,
  yl as useContainerWidth,
  mr as useFirebase,
  lc as useNews,
  Ti as useNotifications,
  sc as usePageContent,
  Ol as usePrefersColorScheme,
  oc as useProducts,
  fr as useTheme,
  $s as useToast,
  dc as useUpdates,
  cc as useVisitorTracker,
  Dl as verifyAdminPin,
  eo as writeVisitorLogToFirestore
};
//# sourceMappingURL=index.js.map
