const Xe = /^([a-z][a-z0-9+.-]*:|\/)/i;
function Z(t, e) {
  if (Xe.test(e)) return e;
  const n = t === "" ? "./" : t.endsWith("/") ? t : `${t}/`, r = e.startsWith("./") ? e.slice(2) : e;
  return n + r;
}
function Je(t) {
  return new Promise((e, n) => {
    const r = new Image();
    r.onload = () => {
      e(r);
    }, r.onerror = () => {
      n(new Error(`failed to load ${t}`));
    }, r.src = t;
  });
}
function Qe(t = "./", e = Je) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  function s(i) {
    const o = r.get(i);
    if (o) return o;
    const a = e(i).then(
      (c) => (n.set(i, c), !0),
      () => !1
    );
    return r.set(i, a), a;
  }
  return {
    resolve: (i) => Z(t, i),
    async preload(i) {
      const o = [...new Set(i)], a = await Promise.all(o.map((c) => s(Z(t, c))));
      return { failed: o.filter((c, d) => a[d] === !1) };
    },
    get: (i) => n.get(Z(t, i)) ?? null
  };
}
function pe(t) {
  return t === "y" ? "y" : "order";
}
function Ze(t) {
  const e = t.components.sprite?.layer;
  if (typeof e == "number" && Number.isFinite(e)) return e;
  const n = t.components.shape?.layer;
  return typeof n == "number" && Number.isFinite(n) ? n : 0;
}
function Te(t, e = "order") {
  return t.map((n, r) => ({ e: n, index: r, layer: Ze(n) })).sort((n, r) => n.layer - r.layer || (e === "y" ? n.e.y - r.e.y : 0) || n.index - r.index).map((n) => n.e);
}
const et = "#0c0d0b", tt = "#16181d", nt = "#ff00ff", rt = "#e7e4d8", st = "#5a5e52", $e = "#8aa384", it = "11px ui-monospace, monospace", ot = {
  healthy: "#8aa384",
  haunted: "#e07a3d",
  working: "#e7e4d8",
  lost: "#c4493a"
};
function M(t, e) {
  return typeof t == "number" && Number.isFinite(t) ? t : e;
}
function B(t, e) {
  return typeof t == "string" ? t : e;
}
function at(t) {
  const e = t.components.node;
  if (!e) return null;
  const n = String(t.props.status ?? e.status ?? "healthy"), r = e.colors;
  if (r && typeof r == "object" && !Array.isArray(r)) {
    const s = r[n];
    if (typeof s == "string") return s;
  }
  return ot[n] ?? $e;
}
function lt(t, e, n, r) {
  const s = /* @__PURE__ */ new Set();
  t.lineWidth = r;
  for (const i of n) {
    const o = i.props.links;
    if (!(!i.components.node || !Array.isArray(o))) {
      t.strokeStyle = B(i.components.node.linkColor, st);
      for (const a of o) {
        if (typeof a != "string") continue;
        const c = e.byId.get(a);
        if (!c) continue;
        const d = i.id < a ? `${i.id}\0${a}` : `${a}\0${i.id}`;
        s.has(d) || (s.add(d), t.beginPath(), t.moveTo(i.x, i.y), t.lineTo(c.x, c.y), t.stroke());
      }
    }
  }
}
function ct(t, e, n, r) {
  const s = M(n.w, 16), i = M(n.h, 16), o = B(n.image, ""), a = o === "" ? null : r.get(o);
  if (!a) {
    t.fillStyle = nt, t.fillRect(e.x - s / 2, e.y - i / 2, s, i);
    return;
  }
  const c = Math.max(1, Math.floor(M(n.cols, 1))), d = Math.max(1, Math.floor(M(n.rows, 1)));
  if (c === 1 && d === 1) {
    t.drawImage(a, e.x - s / 2, e.y - i / 2, s, i);
    return;
  }
  const u = a.width / c, f = a.height / d, h = Math.max(0, Math.floor(M(n.frame, 0))) % (c * d);
  t.drawImage(
    a,
    h % c * u,
    Math.floor(h / c) * f,
    u,
    f,
    e.x - s / 2,
    e.y - i / 2,
    s,
    i
  );
}
function dt(t, e, n) {
  const r = e.components.shape ?? {}, s = M(r.w, 24), i = M(r.h, 24);
  t.fillStyle = at(e) ?? B(r.color, $e);
  const o = B(r.kind ?? r.shape, "rect");
  o === "circle" ? (t.beginPath(), t.ellipse(e.x, e.y, s / 2, i / 2, 0, 0, Math.PI * 2), t.fill()) : t.fillRect(e.x - s / 2, e.y - i / 2, s, i);
  const a = r.outline;
  typeof a == "string" && (t.strokeStyle = a, t.lineWidth = n, o === "circle" ? t.stroke() : t.strokeRect(e.x - s / 2, e.y - i / 2, s, i));
}
function ut(t, e, n) {
  const r = B(e.components.label?.text, "") || B(e.props.name, "");
  r !== "" && (t.fillStyle = rt, t.font = it, t.textAlign = "center", t.textBaseline = "top", t.fillText(r, e.x, e.y + n + 3));
}
function ft(t, e, n) {
  const r = e.components.collider;
  if (t.strokeStyle = "#00ffff", t.lineWidth = n, r) {
    const s = Array.isArray(r.offset) ? r.offset : [], i = e.x + M(s[0], 0), o = e.y + M(s[1], 0), a = M(r.w, 0), c = M(r.h, 0);
    t.strokeRect(i - a / 2, o - c / 2, a, c);
  }
  t.fillStyle = "#00ffff", t.font = "8px ui-monospace, monospace", t.textAlign = "left", t.textBaseline = "bottom", t.fillText(e.id, e.x, e.y);
}
function ht(t, e, n, r, s) {
  t.fillStyle = e.background ?? tt, t.fillRect(e.view.x, e.view.y, e.view.w, e.view.h);
  const i = Te(e.entities, e.sortBy);
  lt(t, e, i, s);
  for (const o of i) {
    const a = o.components.sprite, c = o.components.shape !== void 0 || o.components.node !== void 0;
    a ? ct(t, o, a, n) : c && dt(t, o, s);
    const d = a ?? o.components.shape ?? {};
    ut(t, o, a || c ? M(d.h, 24) / 2 : 0), r.debug && ft(t, o, s);
  }
}
function ge(t, e, n) {
  const r = t.w > 0 && t.h > 0 ? Math.min(e / t.w, n / t.h) : 1, s = Number.isFinite(r) && r > 0 ? r : 1;
  return { scale: s, ox: (e - t.w * s) / 2, oy: (n - t.h * s) / 2, view: t };
}
function mt(t, e, n) {
  return { x: (e - t.ox) / t.scale + t.view.x, y: (n - t.oy) / t.scale + t.view.y };
}
function pt(t, e, n) {
  return { x: (e - t.view.x) * t.scale + t.ox, y: (n - t.view.y) * t.scale + t.oy };
}
function gt(t, e) {
  const n = t.getContext("2d");
  let r = 0, s = 0, i = 1, o = ge({ x: 0, y: 0, w: 1, h: 1 }, 1, 1);
  function a() {
    const d = globalThis.devicePixelRatio;
    return {
      w: t.clientWidth || r || t.width || 300,
      h: t.clientHeight || s || t.height || 150,
      ratio: Number.isFinite(d) && d > 0 ? d : 1
    };
  }
  function c() {
    const d = a();
    r = d.w, s = d.h, i = d.ratio;
    const u = Math.max(1, Math.round(r * i)), f = Math.max(1, Math.round(s * i));
    t.width !== u && (t.width = u), t.height !== f && (t.height = f);
  }
  return c(), {
    resize: c,
    draw(d, u) {
      const f = a();
      if ((f.w !== r || f.h !== s || f.ratio !== i) && c(), o = ge(d.view, r, s), !n) return;
      n.setTransform(1, 0, 0, 1, 0, 0), n.imageSmoothingEnabled = !1, n.fillStyle = et, n.fillRect(0, 0, t.width, t.height);
      const h = o.scale * i;
      n.setTransform(
        h,
        0,
        0,
        h,
        (o.ox - d.view.x * o.scale) * i,
        (o.oy - d.view.y * o.scale) * i
      ), n.save(), n.beginPath(), n.rect(d.view.x, d.view.y, d.view.w, d.view.h), n.clip(), ht(n, d, e, u, 1 / o.scale), n.restore();
    },
    screenToWorld: (d, u) => mt(o, d, u),
    worldToScreen: (d, u) => pt(o, d, u),
    destroy() {
    }
  };
}
const oe = {
  down: [],
  pressed: [],
  released: [],
  mouse: { x: 0, y: 0 },
  clicks: []
}, yt = /* @__PURE__ */ new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"]);
function ee(t) {
  return [...t].sort();
}
function bt(t, e) {
  const n = t.ownerDocument, r = n.defaultView, s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  let a = [], c = null;
  function d(g) {
    const E = t.getBoundingClientRect();
    return { px: g.clientX - E.left, py: g.clientY - E.top };
  }
  const u = (g) => {
    yt.has(g.code) && (g.target === t || g.target === n.body) && g.preventDefault(), !s.has(g.code) && (s.add(g.code), i.add(g.code));
  }, f = (g) => {
    s.delete(g.code) && o.add(g.code);
  }, h = () => {
    for (const g of s) o.add(g);
    s.clear();
  }, b = (g) => {
    c = d(g);
  }, v = (g) => {
    const E = d(g);
    c = E;
    const L = e(E.px, E.py);
    a.push({ x: L.x, y: L.y, button: g.button });
  };
  return r?.addEventListener("keydown", u), r?.addEventListener("keyup", f), r?.addEventListener("blur", h), t.addEventListener("mousemove", b), t.addEventListener("mousedown", v), {
    frame() {
      const g = c ? e(c.px, c.py) : oe.mouse, E = {
        down: ee(s),
        pressed: ee(i),
        released: ee(o),
        mouse: { x: g.x, y: g.y },
        clicks: a
      };
      return i.clear(), o.clear(), a = [], E;
    },
    destroy() {
      r?.removeEventListener("keydown", u), r?.removeEventListener("keyup", f), r?.removeEventListener("blur", h), t.removeEventListener("mousemove", b), t.removeEventListener("mousedown", v), s.clear(), i.clear(), o.clear(), a = [];
    }
  };
}
function K(t) {
  return t == null ? "" : typeof t == "number" ? Number.isInteger(t) ? String(t) : String(Math.round(t * 10) / 10) : typeof t == "string" ? t : JSON.stringify(t);
}
function Ie(t, e) {
  return t.replace(/\{([A-Za-z0-9_.-]+)\}/g, (n, r) => K(e[r]));
}
function ae(t) {
  const e = t.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
  return e === "" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function wt(t, e) {
  return typeof t != "number" || typeof e != "number" || !Number.isFinite(t) || !Number.isFinite(e) || e <= 0 ? 0 : Math.min(1, Math.max(0, t / e));
}
function x(t) {
  return typeof t == "string" ? t : "";
}
function Oe(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function A(t, e, n) {
  const r = document.createElement(t);
  return r.className = e, n?.appendChild(r), r;
}
function I(t, e) {
  t.textContent !== e && (t.textContent = e);
}
function _(t, e) {
  const n = t.scene;
  return typeof n != "string" || n === e.getScene();
}
function Ce(t) {
  const e = t.visible();
  e !== t.shown && (t.shown = e, t.el.hidden = !e), e && t.update();
}
function vt(t, e) {
  const n = A("div", "rf-text");
  let r = "";
  return {
    el: n,
    shown: null,
    visible: () => _(t, e),
    update() {
      const s = e.getVars(), i = x(t.var), o = x(t.label), a = i === "" ? Ie(x(t.text) || o, s) : (o === "" ? "" : `${o}: `) + K(s[i]);
      a !== r && (r = a, I(n, a));
    }
  };
}
function xt(t, e) {
  const n = A("div", "rf-bar");
  n.setAttribute("role", "progressbar");
  const r = A("div", "rf-bar-label", n), s = A("div", "rf-bar-track", n), i = A("div", "rf-bar-fill", s), o = x(t.color);
  o !== "" && (i.style.background = o);
  const a = typeof t.max == "number" ? t.max : 100;
  n.setAttribute("aria-valuemin", "0"), n.setAttribute("aria-valuemax", String(a)), n.setAttribute("aria-label", x(t.label) || ae(x(t.var)));
  let c = "", d = "";
  return {
    el: n,
    shown: null,
    visible: () => _(t, e),
    update() {
      const u = e.getVars()[x(t.var)], f = `${x(t.label) || ae(x(t.var))}  ${K(u)} / ${K(a)}`;
      f !== c && (c = f, I(r, f), n.setAttribute("aria-valuenow", typeof u == "number" ? String(u) : "0"));
      const h = `${Math.round(wt(u, a) * 1e3) / 10}%`;
      h !== d && (d = h, i.style.width = h);
    }
  };
}
function kt(t, e) {
  const n = document.createElement("button");
  n.type = "button", n.className = "rf-button", n.addEventListener("click", () => {
    e.click(x(t.id));
  });
  let r = "";
  return {
    el: n,
    shown: null,
    visible: () => _(t, e),
    update() {
      const s = x(t.label) || x(t.id);
      s !== r && (r = s, I(n, s));
    }
  };
}
function St(t, e) {
  const n = A("div", "rf-list"), r = x(t.label);
  r !== "" && I(A("div", "rf-title", n), r);
  const s = A("div", "rf-log-lines", n);
  s.setAttribute("role", "log");
  const i = x(t.id);
  let o = "";
  return {
    el: n,
    shown: null,
    visible: () => _(t, e),
    update() {
      const a = e.getLog(i), c = `${a.length}|${a[a.length - 1] ?? ""}|${a[0] ?? ""}`;
      if (c !== o) {
        o = c, s.replaceChildren();
        for (const d of a.slice(-200)) I(A("div", "rf-log-line", s), d);
        s.scrollTop = s.scrollHeight;
      }
    }
  };
}
function At(t, e) {
  const n = A("div", "rf-table"), r = x(t.title);
  r !== "" && I(A("div", "rf-title", n), r);
  const s = Array.isArray(t.vars) ? t.vars.filter((a) => typeof a == "string") : [], i = Oe(t.labels) ? t.labels : {}, o = s.map((a) => {
    const c = A("div", "rf-row", n);
    return I(A("span", "rf-key", c), x(i[a]) || ae(a)), { name: a, cell: A("span", "rf-value", c), last: "" };
  });
  return {
    el: n,
    shown: null,
    visible: () => _(t, e),
    update() {
      const a = e.getVars();
      for (const c of o) {
        const d = K(a[c.name]);
        d !== c.last && (c.last = d, I(c.cell, d));
      }
    }
  };
}
function ye(t, e, n) {
  const r = A("div", n ? "rf-modal" : "rf-panel"), s = n ? A("div", "rf-modal-box", r) : r;
  n && (s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"));
  const i = x(t.title);
  i !== "" && I(A("div", "rf-title", s), i);
  const o = x(t.text) === "" ? null : A("p", "rf-body", s), a = Array.isArray(t.children) ? t.children.filter(Oe).flatMap((u) => {
    const f = Le(u, e);
    return f && s.appendChild(f.el), f ? [f] : [];
  }) : [], c = x(t.id);
  let d = "";
  return {
    el: r,
    shown: null,
    visible: () => _(t, e) && (t.open === !0 || e.isOpen(c)),
    update() {
      if (o) {
        const u = Ie(x(t.text), e.getVars());
        u !== d && (d = u, I(o, u));
      }
      for (const u of a) Ce(u);
    }
  };
}
function Le(t, e) {
  switch (t.widget) {
    case "text":
      return vt(t, e);
    case "bar":
      return xt(t, e);
    case "button":
      return kt(t, e);
    case "list":
    case "log":
      return St(t, e);
    case "table":
      return At(t, e);
    case "panel":
      return ye(t, e, !1);
    case "modal":
      return ye(t, e, !0);
    default:
      return null;
  }
}
const Et = [
  "top-left",
  "top",
  "top-right",
  "left",
  "center",
  "right",
  "bottom-left",
  "bottom",
  "bottom-right"
];
function qt(t) {
  const e = t.pos;
  return typeof e == "string" && Et.includes(e) ? e : "top-left";
}
function Mt(t, e) {
  const n = document.createElement("div");
  n.className = "rf-ui", t.appendChild(n);
  let r = [], s = null;
  function i() {
    n.replaceChildren(), r = [];
    const o = /* @__PURE__ */ new Map();
    for (const a of e.widgets) {
      if (typeof a != "object" || a === null) continue;
      const c = Le(a, e);
      if (!c) continue;
      if (r.push(c), a.widget === "modal") {
        n.appendChild(c.el);
        continue;
      }
      const d = qt(a);
      let u = o.get(d);
      u || (u = document.createElement("div"), u.className = `rf-slot rf-pos-${d}`, o.set(d, u), n.appendChild(u)), u.appendChild(c.el);
    }
    s = e.widgets;
  }
  return {
    update() {
      e.widgets !== s && i();
      for (const o of r) Ce(o);
    },
    destroy() {
      n.remove(), r = [], s = null;
    }
  };
}
const Tt = [
  "top-left",
  "top",
  "top-right",
  "left",
  "center",
  "right",
  "bottom-left",
  "bottom",
  "bottom-right"
], O = {
  name: "scene",
  label: "Only in scene",
  type: "scene",
  required: !1,
  help: "Show this widget only while this scene is active. Leave empty to show it in every scene."
}, P = {
  name: "pos",
  label: "Position",
  type: "select",
  required: !1,
  default: "top-left",
  options: Tt,
  help: "Where on the screen the widget sits. Widgets in the same position stack."
}, C = (t, e) => ({
  name: "id",
  label: "Id",
  type: "string",
  required: t,
  help: e
}), z = (t, e = !1) => ({
  name: "label",
  label: t,
  type: "string",
  required: e
}), te = { name: "title", label: "Title", type: "string", required: !1 }, be = {
  name: "open",
  label: "Always open",
  type: "boolean",
  required: !1,
  default: !1,
  help: "Show whenever its scene is active, without an open action."
}, ne = {
  name: "text",
  label: "Text",
  type: "string",
  required: !1,
  help: "Use {name} to insert a variable."
}, $t = [
  {
    name: "text",
    label: "Text",
    help: "Static text, or a variable shown as 'Label: value'.",
    params: [
      ne,
      { name: "var", label: "Variable", type: "variable", required: !1 },
      z("Label"),
      C(!1, "Optional id."),
      O,
      P
    ]
  },
  {
    name: "bar",
    label: "Progress bar",
    help: "Fills in proportion to a variable.",
    params: [
      { name: "var", label: "Variable", type: "variable", required: !0 },
      { name: "max", label: "Maximum", type: "number", required: !0, default: 100, min: 1 },
      z("Label"),
      { name: "color", label: "Fill color", type: "color", required: !1 },
      C(!1, "Optional id."),
      O,
      P
    ]
  },
  {
    name: "button",
    label: "Button",
    help: "Raises a click event with its id when pressed.",
    params: [
      C(!0, "Used by rules: when click target = this id."),
      { ...z("Label", !0), default: "Button" },
      O,
      P
    ]
  },
  {
    name: "panel",
    label: "Panel",
    help: "A box that is visible while it is open.",
    params: [C(!0, "Used by openPanel and closePanel."), te, ne, be, O, P]
  },
  {
    name: "modal",
    label: "Modal",
    help: "A centered box over a dimmed screen, visible while it is open.",
    params: [C(!0, "Used by openPanel and closePanel."), te, ne, be, O]
  },
  {
    name: "list",
    label: "List",
    help: "Scrolling lines of text, newest at the bottom.",
    params: [C(!0, "Used by the log action."), z("Title"), O, P]
  },
  {
    name: "log",
    label: "Log",
    help: "Scrolling lines of text, newest at the bottom.",
    params: [C(!0, "Used by the log action."), z("Title"), O, P]
  },
  {
    name: "table",
    label: "Table",
    help: "A name and value row for each listed variable.",
    params: [
      {
        name: "vars",
        label: "Variables",
        type: "variable",
        required: !0,
        help: "The variables to list. Stored as a list of names."
      },
      te,
      C(!1, "Optional id."),
      O,
      P
    ]
  }
], Re = ["meta", "entityTypes", "scenes"], Pe = ["title", "startScene"], je = ["id", "size", "entities"], Ve = ["type", "x", "y"], Ne = ["when", "then"], It = 100, k = (t) => typeof t == "object" && t !== null && !Array.isArray(t), J = (t) => typeof t == "number" && Number.isFinite(t), D = (t) => t.replace(/~/g, "~0").replace(/\//g, "~1"), N = (t, e) => Object.prototype.hasOwnProperty.call(t, e), Fe = (t) => Array.isArray(t) && t.length === 2 && t.every((e) => J(e) && e > 0);
class Ot {
  list = [];
  add(e, n) {
    this.list.push({ path: e, message: n });
  }
}
function G(t, e, n, r) {
  for (const s of e)
    (!N(t, s) || t[s] === void 0) && r.add(`${n}/${D(s)}`, `Missing required field "${s}".`);
}
function ue(t, e, n) {
  if (!Array.isArray(t)) return n.add(e, "Expected a list of strings.");
  t.forEach((r, s) => {
    typeof r != "string" && n.add(`${e}/${s}`, "Expected a string.");
  });
}
function We(t, e, n) {
  if (!k(t)) return n.add(e, "Expected an object of components.");
  for (const r of Object.keys(t)) {
    const s = t[r];
    r === "tags" && Array.isArray(s) ? ue(s, `${e}/tags`, n) : k(s) || n.add(`${e}/${D(r)}`, "Expected a component object.");
  }
}
function Ct(t, e) {
  if (!k(t)) return e.add("/meta/camera", "Expected an object.");
  N(t, "follow") && typeof t.follow != "string" && e.add("/meta/camera/follow", "Expected a tag name."), t.view !== void 0 && !Fe(t.view) && e.add("/meta/camera/view", "Expected [width, height] with both greater than 0.");
}
function Lt(t, e, n) {
  if (!k(t)) return n.add("/meta", "Expected an object.");
  G(t, Pe, "/meta", n);
  for (const s of ["title", "startScene", "theme", "background"])
    N(t, s) && t[s] !== void 0 && typeof t[s] != "string" && n.add(`/meta/${s}`, "Expected a string.");
  t.version !== void 0 && !J(t.version) && n.add("/meta/version", "Expected a number."), t.camera !== void 0 && Ct(t.camera, n);
  const r = e.scenes;
  typeof t.startScene == "string" && Array.isArray(r) && (r.some((i) => k(i) && i.id === t.startScene) || n.add("/meta/startScene", `Start scene "${t.startScene}" does not exist in scenes.`));
}
function Rt(t, e) {
  if (!k(t)) return e.add("/entityTypes", "Expected an object.");
  for (const n of Object.keys(t)) {
    const r = t[n], s = `/entityTypes/${D(n)}`;
    if (!k(r)) {
      e.add(s, "Expected an object.");
      continue;
    }
    r.tags !== void 0 && ue(r.tags, `${s}/tags`, e), r.components !== void 0 && We(r.components, `${s}/components`, e);
  }
}
function Pt(t, e, n, r, s) {
  if (!k(t)) return s.add(e, "Expected an object.");
  G(t, Ve, e, s), N(t, "type") && t.type !== void 0 && (typeof t.type != "string" ? s.add(`${e}/type`, "Expected a string.") : n && !N(n, t.type) && s.add(`${e}/type`, `Unknown entity type "${t.type}".`));
  for (const i of ["x", "y"])
    N(t, i) && t[i] !== void 0 && !J(t[i]) && s.add(`${e}/${i}`, "Expected a finite number.");
  t.id !== void 0 && (typeof t.id != "string" || t.id === "" ? s.add(`${e}/id`, "Expected a non-empty string.") : r.has(t.id) ? s.add(`${e}/id`, `Duplicate entity id "${t.id}" in this scene.`) : r.add(t.id)), t.tags !== void 0 && ue(t.tags, `${e}/tags`, s), t.components !== void 0 && We(t.components, `${e}/components`, s);
}
function jt(t, e, n, r, s) {
  if (!k(t)) return s.add(e, "Expected an object.");
  G(t, je, e, s), t.id !== void 0 && (typeof t.id != "string" || t.id === "" ? s.add(`${e}/id`, "Expected a non-empty string.") : r.has(t.id) ? s.add(`${e}/id`, `Duplicate scene id "${t.id}".`) : r.add(t.id)), t.size !== void 0 && !Fe(t.size) && s.add(`${e}/size`, "Expected [width, height] with both greater than 0."), t.background !== void 0 && typeof t.background != "string" && s.add(`${e}/background`, "Expected a string.");
  const i = t.entities;
  if (i === void 0) return;
  if (!Array.isArray(i)) return s.add(`${e}/entities`, "Expected a list of entities.");
  const o = /* @__PURE__ */ new Set();
  i.forEach((a, c) => Pt(a, `${e}/entities/${c}`, n, o, s));
}
function Vt(t, e, n) {
  if (!Array.isArray(t)) return n.add("/scenes", "Expected a list of scenes.");
  t.length === 0 && n.add("/scenes", "A game needs at least one scene.");
  const r = /* @__PURE__ */ new Set();
  t.forEach((s, i) => jt(s, `/scenes/${i}`, e, r, n));
}
function we(t, e, n, r, s) {
  const i = t[e];
  if (i !== void 0) {
    if (!Array.isArray(i)) return s.add(`${r}/${e}`, "Expected a list.");
    i.forEach((o, a) => {
      (!k(o) || typeof o[n] != "string") && s.add(`${r}/${e}/${a}`, `Expected an object with a "${n}" name.`);
    });
  }
}
function Nt(t, e) {
  if (!Array.isArray(t)) return e.add("/rules", "Expected a list of rules.");
  t.forEach((n, r) => {
    const s = `/rules/${r}`;
    if (!k(n)) return e.add(s, "Expected an object.");
    G(n, Ne, s, e), n.id !== void 0 && typeof n.id != "string" && e.add(`${s}/id`, "Expected a string."), n.enabled !== void 0 && typeof n.enabled != "boolean" && e.add(`${s}/enabled`, "Expected true or false."), n.when !== void 0 && (k(n.when) ? typeof n.when.event != "string" && e.add(`${s}/when/event`, 'Expected an event name in "event".') : e.add(`${s}/when`, "Expected an object.")), we(n, "if", "cond", s, e), we(n, "then", "do", s, e);
  });
}
function Ft(t, e) {
  if (!k(t)) return e.add("/variables", "Expected an object.");
  for (const n of Object.keys(t)) {
    const r = t[n];
    r === null || typeof r == "string" || typeof r == "boolean" || J(r) || Array.isArray(r) || k(r) || e.add(
      `/variables/${D(n)}`,
      "Expected a JSON value (number, string, true/false, list or object)."
    );
  }
}
function Wt(t, e) {
  if (!k(t)) return e.add("/tables", "Expected an object of tables.");
  for (const n of Object.keys(t)) {
    const r = t[n];
    if (!Array.isArray(r)) {
      e.add(`/tables/${D(n)}`, "Expected a list of rows.");
      continue;
    }
    r.forEach((s, i) => {
      k(s) || e.add(`/tables/${D(n)}/${i}`, "Expected an object row.");
    });
  }
}
function Bt(t, e) {
  if (!Array.isArray(t)) return e.add("/ui", "Expected a list of widgets.");
  t.forEach((n, r) => {
    (!k(n) || typeof n.widget != "string") && e.add(`/ui/${r}`, 'Expected an object with a "widget" name.');
  });
}
const Dt = (t, e) => t.path !== e.path ? t.path < e.path ? -1 : 1 : t.message < e.message ? -1 : t.message > e.message ? 1 : 0;
function Be(t) {
  const e = new Ot();
  try {
    k(t) ? (G(t, Re, "", e), t.meta !== void 0 && Lt(t.meta, t, e), t.entityTypes !== void 0 && Rt(t.entityTypes, e), _t(t, e), t.variables !== void 0 && Ft(t.variables, e), t.tables !== void 0 && Wt(t.tables, e), t.rules !== void 0 && Nt(t.rules, e), t.ui !== void 0 && Bt(t.ui, e)) : e.add("", "A game must be a JSON object.");
  } catch {
    e.add("", "This file could not be read as a game.");
  }
  const n = e.list.sort(Dt).slice(0, It);
  return { ok: n.length === 0, errors: n };
}
function _t(t, e) {
  t.scenes !== void 0 && Vt(t.scenes, k(t.entityTypes) ? t.entityTypes : null, e);
}
const le = { type: "array", items: { type: "string" } }, ve = {
  type: "array",
  prefixItems: [
    { type: "number", exclusiveMinimum: 0 },
    { type: "number", exclusiveMinimum: 0 }
  ],
  minItems: 2,
  maxItems: 2
}, xe = {
  type: "object",
  additionalProperties: { oneOf: [{ type: "object" }, le] }
}, cn = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://github.com/Reforge-Dev/ReForge-Engine/game.schema.json",
  title: "ReForge game.json",
  type: "object",
  required: [...Re],
  properties: {
    meta: {
      type: "object",
      required: [...Pe],
      properties: {
        title: { type: "string" },
        version: { type: "number" },
        startScene: { type: "string" },
        theme: { type: "string" },
        background: { type: "string" },
        camera: {
          type: "object",
          properties: { follow: { type: "string" }, view: ve }
        }
      }
    },
    variables: { type: "object" },
    tables: { type: "object", additionalProperties: { type: "array", items: { type: "object" } } },
    entityTypes: {
      type: "object",
      additionalProperties: {
        type: "object",
        properties: { tags: le, components: xe }
      }
    },
    scenes: {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        required: [...je],
        properties: {
          id: { type: "string", minLength: 1 },
          size: ve,
          background: { type: "string" },
          entities: {
            type: "array",
            items: {
              type: "object",
              required: [...Ve],
              properties: {
                type: { type: "string" },
                x: { type: "number" },
                y: { type: "number" },
                id: { type: "string", minLength: 1 },
                tags: le,
                components: xe
              }
            }
          }
        }
      }
    },
    rules: {
      type: "array",
      items: {
        type: "object",
        required: [...Ne],
        properties: {
          id: { type: "string" },
          enabled: { type: "boolean" },
          when: { type: "object", required: ["event"], properties: { event: { type: "string" } } },
          if: {
            type: "array",
            items: { type: "object", required: ["cond"], properties: { cond: { type: "string" } } }
          },
          then: {
            type: "array",
            items: { type: "object", required: ["do"], properties: { do: { type: "string" } } }
          }
        }
      }
    },
    ui: {
      type: "array",
      items: { type: "object", required: ["widget"], properties: { widget: { type: "string" } } }
    }
  }
};
function y(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function q(t) {
  return Array.isArray(t);
}
function p(t, e) {
  return typeof t == "number" && Number.isFinite(t) ? t : e;
}
function m(t, e = "") {
  return typeof t == "string" ? t : e;
}
function $(t) {
  return structuredClone(t);
}
function X(t, e) {
  let n = t;
  for (const r of e)
    if (Array.isArray(n)) {
      const s = Number(r);
      n = Number.isInteger(s) ? n[s] : void 0;
    } else if (y(n))
      n = n[r];
    else
      return;
  return n;
}
function De(t, e) {
  const n = $(t);
  for (const [r, s] of Object.entries(e)) {
    const i = n[r];
    n[r] = y(i) && y(s) ? De(i, s) : $(s);
  }
  return n;
}
function F(t, e) {
  const [n, ...r] = e;
  if (n === void 0) return;
  let s;
  switch (n) {
    case "id":
      s = t.id;
      break;
    case "type":
      s = t.type;
      break;
    case "x":
      s = t.x;
      break;
    case "y":
      s = t.y;
      break;
    case "tags":
      s = [...t.tags].sort();
      break;
    default:
      s = t.props[n] ?? t.components[n];
  }
  return X(s, r);
}
function Ut(t, e, n) {
  if (typeof t != "string" || t.length < 2 || !t.startsWith("$")) return t;
  const [r, ...s] = t.slice(1).split(".");
  let i;
  switch (r) {
    case "var": {
      const [o, ...a] = s;
      i = o === void 0 ? void 0 : X(e.vars[o], a);
      break;
    }
    case "self":
      i = n.self ? F(n.self, s) : void 0;
      break;
    case "other":
      i = n.other ? F(n.other, s) : void 0;
      break;
    case "selected":
      i = e.selected ? F(e.selected, s) : void 0;
      break;
    case "timer":
      i = X(n.timer, s);
      break;
    case "tick":
      i = e.tick;
      break;
    case "scene":
      i = e.sceneId;
      break;
    default:
      return t;
  }
  return i === void 0 ? null : i;
}
function zt(t, e, n) {
  return t.replace(/\{([A-Za-z0-9_.-]+)\}/g, (r, s) => {
    const [i, ...o] = s.split(".");
    let a;
    return i === "self" && n.self ? a = F(n.self, o) : i === "other" && n.other ? a = F(n.other, o) : i === "selected" && e.selected ? a = F(e.selected, o) : i !== void 0 && (a = X(e.vars[i], o)), a == null ? r : String(typeof a == "number" ? Math.round(a * 100) / 100 : a);
  });
}
function ke(t, e) {
  return e.startsWith("tag:") ? t.tags.has(e.slice(4)) : t.id === e || t.type === e || t.tags.has(e);
}
class Kt {
  defs = {
    event: /* @__PURE__ */ new Map(),
    condition: /* @__PURE__ */ new Map(),
    action: /* @__PURE__ */ new Map(),
    component: /* @__PURE__ */ new Map(),
    widget: /* @__PURE__ */ new Map()
  };
  add(e, n) {
    const r = this.defs[e];
    if (r.has(n.name)) throw new Error(`Duplicate ${e} "${n.name}"`);
    r.set(n.name, n);
  }
  registerEvent(e) {
    this.add("event", e);
  }
  registerCondition(e) {
    this.add("condition", e);
  }
  registerAction(e) {
    this.add("action", e);
  }
  registerComponent(e) {
    this.add("component", e);
  }
  registerWidget(e) {
    this.add("widget", e);
  }
  get(e, n) {
    return this.defs[e].get(n);
  }
  list(e) {
    return [...this.defs[e].values()].sort(
      (n, r) => n.name < r.name ? -1 : n.name > r.name ? 1 : 0
    );
  }
  /** CONTRACT §7. Entries are sorted by name so output is stable. */
  toManifest(e) {
    const n = (r) => this.list(r).map((s) => {
      const i = { name: s.name, label: s.label, params: s.params };
      return s.help !== void 0 && (i.help = s.help), i;
    });
    return {
      engineVersion: e,
      events: n("event"),
      conditions: n("condition"),
      actions: n("action"),
      components: n("component"),
      widgets: n("widget")
    };
  }
  /** Defaults declared by a component's params, for filling gaps at spawn time. */
  componentDefaults(e) {
    const n = this.get("component", e), r = {};
    for (const s of n?.params ?? []) s.default !== void 0 && (r[s.name] = s.default);
    return r;
  }
}
class W {
  s;
  constructor(e) {
    this.s = W.coerce(e);
  }
  static coerce(e) {
    return Number.isFinite(e) ? Math.trunc(e) >>> 0 : 0;
  }
  next() {
    this.s = this.s + 1831565813 >>> 0;
    let e = this.s;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  }
  /** Integer in [min, max], both inclusive. */
  int(e, n) {
    const r = Math.ceil(Math.min(e, n)), s = Math.floor(Math.max(e, n));
    return r + Math.floor(this.next() * (s - r + 1));
  }
  pick(e) {
    return e.length === 0 ? void 0 : e[Math.floor(this.next() * e.length)];
  }
  getState() {
    return this.s;
  }
  setState(e) {
    this.s = W.coerce(e);
  }
}
class Gt {
  map = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Set();
  counter = 0;
  /** Every id handed out this run, so a generated id never repeats one that was removed. */
  issued = /* @__PURE__ */ new Set();
  add(e) {
    let n = e.id && e.id.length > 0 ? e.id : "";
    if (n === "" || this.map.has(n)) {
      const s = n === "" ? e.type : n;
      do
        this.counter += 1, n = `${s}-${this.counter}`;
      while (this.map.has(n) || this.issued.has(n));
    }
    const r = {
      id: n,
      type: e.type,
      tags: new Set(e.tags ?? []),
      x: e.x,
      y: e.y,
      props: e.props ?? {},
      components: e.components ?? {}
    };
    return this.issued.add(n), this.map.set(n, r), r;
  }
  remove(e) {
    this.map.has(e) && this.pending.add(e);
  }
  isRemoved(e) {
    return this.pending.has(e);
  }
  getById(e) {
    return this.map.get(e);
  }
  /** Live entities in insertion order (snapshot array). */
  all() {
    const e = [];
    for (const [n, r] of this.map) this.pending.has(n) || e.push(r);
    return e;
  }
  queryByTag(e) {
    return this.all().filter((n) => n.tags.has(e));
  }
  queryByType(e) {
    return this.all().filter((n) => n.type === e);
  }
  queryByComponent(e) {
    return this.all().filter((n) => Object.hasOwn(n.components, e));
  }
  count() {
    return this.map.size - this.pending.size;
  }
  /** Apply deferred removals. Returns the removed ids. */
  flush() {
    const e = [...this.pending];
    for (const n of e) this.map.delete(n);
    return this.pending.clear(), e;
  }
  /** Drop everything. Ids are never reused within a run, so the counter survives. */
  clear() {
    this.map.clear(), this.pending.clear();
  }
  /** Only for a full restart. */
  resetIds() {
    this.counter = 0, this.issued.clear();
  }
  toJSON() {
    return this.all().map((e) => ({
      id: e.id,
      type: e.type,
      tags: [...e.tags].sort(),
      x: e.x,
      y: e.y,
      props: structuredClone(e.props),
      components: structuredClone(e.components)
    }));
  }
}
function V(t) {
  const e = t.components.collider;
  if (!e) return null;
  const n = q(e.offset) ? e.offset : [];
  return {
    x: t.x + p(n[0], 0),
    y: t.y + p(n[1], 0),
    w: Math.max(0, p(e.w, 16)),
    h: Math.max(0, p(e.h, 16))
  };
}
function ce(t, e) {
  return Math.abs(t.x - e.x) * 2 < t.w + e.w && Math.abs(t.y - e.y) * 2 < t.h + e.h;
}
function Se(t) {
  return t.components.collider?.solid === !0;
}
function _e(t) {
  for (const e of ["collider", "sprite", "shape"]) {
    const n = t.components[e];
    if (n && typeof n.w == "number" && typeof n.h == "number") return [n.w, n.h];
  }
  return [16, 16];
}
function Ht(t, e, n) {
  const [r, s] = _e(t);
  return Math.abs(e - t.x) * 2 <= r && Math.abs(n - t.y) * 2 <= s;
}
function Yt(t) {
  const e = [];
  for (const r of t) {
    const s = V(r);
    s && e.push({ id: r.id, box: s });
  }
  e.sort((r, s) => r.box.x - r.box.w / 2 - (s.box.x - s.box.w / 2) || (r.id < s.id ? -1 : 1));
  const n = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (!s) continue;
    const i = s.box.x + s.box.w / 2;
    for (let o = r + 1; o < e.length; o++) {
      const a = e[o];
      if (a) {
        if (a.box.x - a.box.w / 2 >= i) break;
        ce(s.box, a.box) && n.push(s.id < a.id ? [s.id, a.id] : [a.id, s.id]);
      }
    }
  }
  return n.sort((r, s) => r[0] === s[0] ? r[1] < s[1] ? -1 : 1 : r[0] < s[0] ? -1 : 1), n;
}
function re(t, e, n, r) {
  if (!V(t)) {
    t.x += e, t.y += n;
    return;
  }
  const s = r.filter((i) => i.id !== t.id);
  for (const i of ["x", "y"]) {
    const o = i === "x" ? e : n;
    if (o === 0) continue;
    const a = V(t);
    if (!a) return;
    const c = s.filter((d) => {
      const u = V(d);
      return u !== null && !ce(a, u);
    });
    t[i] += o;
    for (const d of c) {
      const u = V(d), f = V(t);
      if (!u || !f || !ce(f, u)) continue;
      const h = (i === "x" ? f.w + u.w : f.h + u.h) / 2, b = i === "x" ? f.x - t.x : f.y - t.y, v = i === "x" ? u.x : u.y;
      t[i] = o > 0 ? v - h - b : v + h - b;
    }
  }
}
const se = 1 / 60, Xt = 1e4, Jt = /* @__PURE__ */ new Set(["type", "x", "y", "id", "tags", "components"]), Qt = [
  [["ArrowLeft", "KeyA"], -1, 0],
  [["ArrowRight", "KeyD"], 1, 0],
  [["ArrowUp", "KeyW"], 0, -1],
  [["ArrowDown", "KeyS"], 0, 1]
];
class Ue {
  constructor(e, n) {
    if (this.game = e, this.reg = n.registry, this.seed = W.coerce(n.seed ?? 1), this.rng = new W(this.seed), this.meta = y(e.meta) ? e.meta : {}, this.entityTypes = y(e.entityTypes) ? e.entityTypes : {}, this.scenes = q(e.scenes) ? e.scenes.filter(y) : [], this.rules = q(e.rules) ? e.rules.filter(y) : [], this.ui = q(e.ui) ? e.ui.filter(y) : [], y(e.tables))
      for (const [r, s] of Object.entries(e.tables))
        q(s) && (this.tables[r] = s.filter(y));
    this.reset();
  }
  world = new Gt();
  rng;
  vars = {};
  tick = 0;
  sceneId = "";
  ended;
  selectedId;
  logs = {};
  open = /* @__PURE__ */ new Set();
  timers = [];
  queue = [];
  prevPairs = /* @__PURE__ */ new Set();
  listeners = /* @__PURE__ */ new Map();
  warned = /* @__PURE__ */ new Set();
  input = oe;
  seed;
  reg;
  meta;
  entityTypes;
  scenes;
  rules;
  tables = {};
  ui;
  // ---------- lifecycle ----------
  /** Back to tick 0: same seed, initial variables, start scene. */
  reset() {
    this.rng = new W(this.seed), this.vars = y(this.game.variables) ? $(this.game.variables) : {}, this.tick = 0, this.ended = void 0, this.selectedId = void 0, this.timers = [], this.queue = [], this.prevPairs.clear();
    for (const e of Object.keys(this.logs)) Reflect.deleteProperty(this.logs, e);
    this.open.clear();
    for (const e of this.ui) {
      const n = e.widget;
      (n === "panel" || n === "modal") && typeof e.id == "string" && e.hidden !== !0 && this.open.add(e.id);
    }
    this.world.clear(), this.world.resetIds(), this.loadScene(m(this.meta.startScene)), this.queue.push({ name: "start", data: {} });
  }
  on(e, n) {
    const r = this.listeners.get(e) ?? /* @__PURE__ */ new Set();
    r.add(n), this.listeners.set(e, r);
  }
  off(e, n) {
    this.listeners.get(e)?.delete(n);
  }
  hostEmit(e, n) {
    const r = this.listeners.get(e);
    if (r) {
      for (const s of [...r])
        if (r.has(s))
          try {
            s(n);
          } catch (i) {
            e !== "error" && this.error("listener-threw", i instanceof Error ? i.message : "A listener threw.");
          }
    }
  }
  /** Report a problem once per distinct code/path/message. Never throws. */
  error(e, n, r) {
    const s = `${e}|${r ?? ""}|${n}`;
    if (this.warned.has(s)) return;
    this.warned.add(s);
    const i = r === void 0 ? { code: e, message: n } : { code: e, message: n, path: r };
    this.hostEmit("error", i);
  }
  // ---------- scenes and spawning ----------
  hasScene(e) {
    return this.scenes.some((n) => n.id === e);
  }
  /** Replace the world with the entities of scene `id`. Returns false (and reports) if unknown. */
  loadScene(e) {
    const n = this.scenes.findIndex((i) => i.id === e), r = this.scenes[n];
    return r ? (this.world.clear(), this.selectedId = void 0, this.prevPairs.clear(), this.timers = this.timers.filter((i) => i.target === void 0), this.sceneId = e, (q(r.entities) ? r.entities : []).forEach((i, o) => {
      y(i) && this.spawnInstance(i, `/scenes/${n}/entities/${o}`);
    }), this.queue.push({ name: "enterScene", data: { scene: e } }), this.hostEmit("sceneChanged", e), !0) : (this.error("unknown-scene", `There is no scene "${e}".`, `/scenes/${e}`), !1);
  }
  /** Build an entity from an instance: instance values merged over its type. */
  spawnInstance(e, n) {
    const r = m(e.type), s = this.entityTypes[r];
    if (!y(s))
      return this.error("unknown-entity-type", `There is no entity type "${r}".`, n), null;
    const i = /* @__PURE__ */ new Set(), o = (h) => {
      if (q(h))
        for (const b of h) typeof b == "string" && i.add(b);
    };
    o(s.tags), o(e.tags);
    const a = {}, c = y(s.components) ? s.components : {}, d = y(e.components) ? e.components : {};
    for (const h of /* @__PURE__ */ new Set([...Object.keys(c), ...Object.keys(d)])) {
      if (h === "tags") {
        o(c[h]), o(d[h]);
        continue;
      }
      const b = c[h], v = d[h], g = De(y(b) ? b : {}, y(v) ? v : {});
      a[h] = { ...this.reg.componentDefaults(h), ...g };
    }
    const u = y(s.props) ? $(s.props) : {};
    for (const [h, b] of Object.entries(e))
      !Jt.has(h) && b !== void 0 && (u[h] = $(b));
    const f = typeof e.id == "string" ? e.id : void 0;
    return this.world.add({
      ...f === void 0 ? {} : { id: f },
      type: r,
      tags: i,
      x: p(e.x, 0),
      y: p(e.y, 0),
      props: u,
      components: a
    });
  }
  /** Spawn a new entity of `type` at a point, with optional extra props. */
  spawn(e, n, r, s = {}) {
    return this.spawnInstance({ ...s, type: e, x: n, y: r }, `/spawn/${e}`);
  }
  destroy(e) {
    this.world.remove(e.id), this.selectedId === e.id && (this.selectedId = void 0);
  }
  // ---------- variables, timers, logs ----------
  getVar(e) {
    return this.vars[e] ?? null;
  }
  setVar(e, n) {
    const r = this.vars[e];
    this.vars[e] = n, JSON.stringify(r) !== JSON.stringify(n) && this.emit("varChanged", { var: e, value: n });
  }
  startTimer(e, n, r = {}) {
    const s = Math.max(1, Math.round(n / se)), i = r.target?.id;
    this.timers = this.timers.filter((a) => !(a.id === e && a.target === i));
    const o = {
      id: e,
      remaining: s,
      period: s,
      repeat: r.repeat === !0,
      data: r.data ?? {}
    };
    i !== void 0 && (o.target = i), this.timers.push(o);
  }
  stopTimer(e, n) {
    this.timers = this.timers.filter(
      (r) => !(r.id === e && (n === void 0 || r.target === n.id))
    );
  }
  timerRunning(e, n) {
    return this.timers.some((r) => r.id === e && (n === void 0 || r.target === n.id));
  }
  appendLog(e, n) {
    const r = this.logs[e] ?? [];
    r.push(n), r.length > 200 && r.splice(0, r.length - 200), this.logs[e] = r;
  }
  setOpen(e, n) {
    n ? this.open.add(e) : this.open.delete(e);
  }
  finish(e) {
    this.ended || (this.ended = e, this.hostEmit(e, void 0));
  }
  select(e) {
    this.selectedId !== void 0 && this.world.getById(this.selectedId)?.tags.delete("selected"), this.selectedId = e?.id, e?.tags.add("selected");
  }
  get selected() {
    return this.selectedId === void 0 ? void 0 : this.world.getById(this.selectedId);
  }
  // ---------- rule helpers (used by behaviors) ----------
  get env() {
    return { vars: this.vars, tick: this.tick, sceneId: this.sceneId, selected: this.selected };
  }
  resolve(e, n) {
    return Ut(e, this.env, n);
  }
  /** Resolve `$...` references one level deep inside an object value. */
  resolveObject(e, n) {
    const r = {};
    for (const [s, i] of Object.entries(e)) r[s] = this.resolve(i, n);
    return r;
  }
  text(e, n) {
    return zt(e, this.env, n);
  }
  /** Entities a `target` param points at: self, other, selected, an id, a type, or a tag. */
  targets(e, n) {
    return typeof e != "string" || e === "" ? [] : e === "self" ? n.self ? [n.self] : [] : e === "other" ? n.other ? [n.other] : [] : e === "selected" ? this.selected ? [this.selected] : [] : this.world.all().filter((r) => ke(r, e));
  }
  matches(e, n) {
    return typeof n == "string" && ke(e, n);
  }
  emit(e, n, r = {}) {
    const s = { name: e, data: n };
    r.self && (s.self = r.self), r.other && (s.other = r.other), this.queue.push(s);
  }
  /** Resolve `$...` references in every param except the given raw keys. */
  params(e, n, r) {
    const s = {};
    for (const [i, o] of Object.entries(e)) s[i] = r.includes(i) ? o : this.resolve(o, n);
    return s;
  }
  conditionsPass(e, n) {
    if (!q(e)) return !0;
    for (const r of e) {
      if (!y(r)) return !1;
      const s = m(r.cond), i = this.reg.get("condition", s);
      if (!i)
        return this.error("unknown-condition", `There is no condition "${s}".`), !1;
      try {
        if (i.test(this, this.params(r, n, []), n) === (r.not === !0)) return !1;
      } catch (o) {
        return this.error("condition-failed", o instanceof Error ? o.message : "Condition failed."), !1;
      }
    }
    return !0;
  }
  runActions(e, n) {
    if (q(e))
      for (const r of e) {
        if (!y(r)) continue;
        const s = m(r.do), i = this.reg.get("action", s);
        if (!i) {
          this.error("unknown-action", `There is no action "${s}".`);
          continue;
        }
        try {
          i.run(this, this.params(r, n, ["then", "if"]), n);
        } catch (o) {
          this.error("action-failed", o instanceof Error ? o.message : "Action failed.");
        }
      }
  }
  // ---------- events ----------
  /** Queue a UI button press (ui widget id). */
  uiClick(e) {
    this.queue.push({ name: "click", data: { ui: e } });
  }
  dispatch(e) {
    const n = this.reg.get("event", e.name);
    if (n)
      for (const r of this.rules) {
        if (r.enabled === !1) continue;
        const s = r.when;
        if (!y(s) || s.event !== e.name) continue;
        const i = n.matches(s, e, this);
        i && this.conditionsPass(r.if, i) && this.runActions(r.then, i);
      }
  }
  drain() {
    let e = 0;
    for (let n = this.queue.shift(); n; n = this.queue.shift()) {
      if (e += 1, e > Xt) {
        this.queue = [], this.error("event-loop", "Rules kept triggering each other; this tick was cut short.");
        return;
      }
      this.dispatch(n);
    }
  }
  // ---------- the tick ----------
  /** Advance one fixed step. Order: input, tick event, timers, ai, movers, collisions, rules, flush. */
  step(e = oe) {
    this.input = e;
    for (const n of e.pressed)
      this.queue.push({ name: "key", data: { key: n, mode: "pressed" } });
    for (const n of e.released)
      this.queue.push({ name: "key", data: { key: n, mode: "released" } });
    for (const n of e.down) this.queue.push({ name: "key", data: { key: n, mode: "down" } });
    for (const n of e.clicks) {
      const r = this.entityAt(n.x, n.y), s = {
        name: "click",
        data: { x: n.x, y: n.y, button: n.button }
      };
      r && (s.self = r), this.queue.push(s);
    }
    this.ended || (this.queue.push({ name: "tick", data: {} }), this.advanceTimers(), this.runAi(), this.runMovers(), this.detectCollisions()), this.drain();
    for (const n of this.world.flush())
      this.timers = this.timers.filter((r) => r.target !== n);
    this.tick += 1;
  }
  entityAt(e, n) {
    return Te(this.world.all(), pe(this.currentScene()?.sortBy)).filter((s) => Ht(s, e, n)).at(-1);
  }
  advanceTimers() {
    for (const e of [...this.timers]) {
      if (e.remaining -= 1, e.remaining > 0) continue;
      const n = e.target === void 0 ? void 0 : this.world.getById(e.target);
      if (e.target !== void 0 && !n) {
        this.timers = this.timers.filter((s) => s !== e);
        continue;
      }
      const r = { name: "timer", data: { id: e.id, data: e.data } };
      n && (r.self = n), this.queue.push(r), e.repeat ? e.remaining = e.period : this.timers = this.timers.filter((s) => s !== e);
    }
  }
  runMovers() {
    const e = new Set(this.input.down), n = this.world.all().filter(Se);
    for (const r of this.world.queryByComponent("mover")) {
      const s = r.components.mover;
      if (!s || m(s.mode, "topdown") !== "topdown") continue;
      let i = 0, o = 0;
      for (const [d, u, f] of Qt)
        d.some((h) => e.has(h)) && (i += u, o += f);
      if (i === 0 && o === 0) continue;
      const a = Math.hypot(i, o), c = p(s.speed, 90) * se;
      re(r, i / a * c, o / a * c, n);
    }
  }
  runAi() {
    const e = this.world.all().filter(Se);
    for (const n of this.world.queryByComponent("ai")) {
      const r = n.components.ai;
      if (!r) continue;
      const s = m(r.mode, "chase"), i = p(r.speed, 40) * se;
      if (s === "patrol") {
        const f = q(r.points) ? r.points : [], h = Math.trunc(p(r.i, 0)) % Math.max(1, f.length), b = f[h];
        if (!q(b)) continue;
        const v = p(b[0], n.x) - n.x, g = p(b[1], n.y) - n.y, E = Math.hypot(v, g);
        E <= Math.max(1, i) ? (n.x = p(b[0], n.x), n.y = p(b[1], n.y), r.i = (h + 1) % f.length) : re(n, v / E * i, g / E * i, e);
        continue;
      }
      const o = m(r.target, "player"), a = p(r.range, 1 / 0);
      let c, d = 1 / 0;
      for (const f of this.world.queryByTag(o)) {
        const h = Math.hypot(f.x - n.x, f.y - n.y);
        h < d && (c = f, d = h);
      }
      if (!c || d > a || d === 0) continue;
      const u = s === "flee" ? -1 : 1;
      re(
        n,
        (c.x - n.x) / d * i * u,
        (c.y - n.y) / d * i * u,
        e
      );
    }
  }
  detectCollisions() {
    const e = /* @__PURE__ */ new Set();
    for (const [n, r] of Yt(this.world.all())) {
      const s = `${n}|${r}`;
      if (e.add(s), this.prevPairs.has(s)) continue;
      const i = this.world.getById(n), o = this.world.getById(r);
      i && o && this.queue.push({ name: "collide", self: i, other: o, data: {} });
    }
    this.prevPairs = e;
  }
  /** Apply damage to an entity with a `health` component. Emits `died` once when it reaches 0. */
  damage(e, n) {
    const r = e.components.health;
    if (!r) return;
    const s = p(r.max, 10), i = p(r.hp, s), o = Math.min(s, i - n);
    r.hp = Math.max(0, o), i > 0 && o <= 0 && this.emit("died", {}, { self: e });
  }
  // ---------- reading state ----------
  getState() {
    return {
      tick: this.tick,
      scene: this.sceneId,
      rng: this.rng.getState(),
      ended: this.ended ?? null,
      vars: $(this.vars),
      entities: this.world.toJSON(),
      timers: this.timers.map((e) => ({
        id: e.id,
        target: e.target ?? null,
        remaining: e.remaining,
        repeat: e.repeat,
        data: $(e.data)
      })),
      logs: $(this.logs),
      open: [...this.open].sort(),
      selected: this.selectedId ?? null
    };
  }
  /** Read-only snapshot for the renderer. */
  renderState() {
    const e = this.currentScene(), n = q(e?.size) ? e.size : [320, 240], r = [Math.max(1, p(n[0], 320)), Math.max(1, p(n[1], 240))], s = this.world.all(), i = new Map(s.map((c) => [c.id, c])), o = {
      sceneId: this.sceneId,
      size: r,
      view: this.viewRect(r, s),
      entities: s,
      byId: i
    }, a = e?.background ?? this.meta.background;
    return typeof a == "string" && (o.background = a), o.sortBy = pe(e?.sortBy), o;
  }
  viewRect(e, n) {
    const r = y(this.meta.camera) ? this.meta.camera : void 0, s = r?.follow, i = typeof s == "string" ? n.find((d) => d.tags.has(s)) : void 0;
    if (!r || !i) return { x: 0, y: 0, w: e[0], h: e[1] };
    const o = q(r.view) ? r.view : [], a = Math.min(e[0], Math.max(1, p(o[0], 320))), c = Math.min(e[1], Math.max(1, p(o[1], 240)));
    return {
      x: Math.min(Math.max(0, i.x - a / 2), e[0] - a),
      y: Math.min(Math.max(0, i.y - c / 2), e[1] - c),
      w: a,
      h: c
    };
  }
  /** Image paths referenced by sprites anywhere in the game, for preloading. */
  assetPaths() {
    const e = /* @__PURE__ */ new Set(), n = (r) => {
      if (!y(r)) return;
      const s = r.sprite;
      y(s) && typeof s.image == "string" && s.image !== "" && e.add(s.image);
    };
    for (const r of Object.values(this.entityTypes)) y(r) && n(r.components);
    for (const r of this.scenes)
      if (q(r.entities))
        for (const s of r.entities) y(s) && n(s.components);
    return [...e].sort();
  }
  currentScene() {
    return this.scenes.find((e) => e.id === this.sceneId);
  }
  sizeOf(e) {
    return _e(e);
  }
}
const Ae = 1e3 / 60, Ee = 5;
function Zt(t, e, n, r) {
  const s = /* @__PURE__ */ new Map(), i = (w, S) => {
    const j = s.get(w);
    if (j) {
      for (const Y of [...j])
        if (j.has(Y))
          try {
            Y(S);
          } catch {
          }
    }
  }, o = Be(t);
  if (!o.ok || !y(t))
    return en(o.errors, s, i);
  const a = new Ue(t, {
    registry: r,
    ...n.seed === void 0 ? {} : { seed: n.seed }
  });
  for (const w of ["win", "lose", "sceneChanged", "error", "sound", "text"])
    a.on(w, (S) => i(w, S));
  const c = Qe(n.assetBase ?? "./"), d = gt(e, c), u = bt(e, (w, S) => d.screenToWorld(w, S)), f = {
    widgets: a.ui,
    getScene: () => a.sceneId,
    getVars: () => a.vars,
    getLog: (w) => a.logs[w] ?? [],
    isOpen: (w) => a.open.has(w),
    click: (w) => a.uiClick(w)
  }, h = e.parentElement;
  let b;
  h && (h.classList.add("rf-root"), b = Mt(h, f));
  let v = !1, g = !1, E = !1, L = 0, H = 0, R = 0;
  const He = n.debug === !0, U = () => {
    d.draw(a.renderState(), { debug: He }), b?.update();
  }, fe = (w) => {
    if (!g || v) return;
    R += Math.min(w - H, 250), H = w;
    let S = Math.floor(R / Ae);
    if (S > Ee ? (S = Ee, R = 0) : R -= S * Ae, S > 0) {
      const j = u.frame(), Y = { ...j, pressed: [], released: [], clicks: [] };
      for (let Q = 0; Q < S; Q++) a.step(Q === 0 ? j : Y);
    }
    U(), L = requestAnimationFrame(fe);
  }, he = () => {
    typeof document < "u" && !document.hidden && (H = performance.now(), R = 0);
  };
  typeof document < "u" && document.addEventListener("visibilitychange", he);
  const me = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(() => {
    d.resize(), g || U();
  });
  me?.observe(e);
  const Ye = {
    start() {
      v || g || E || (E = !0, c.preload(a.assetPaths()).then(({ failed: w }) => {
        for (const S of w)
          a.error("missing-asset", `Could not load image "${S}".`, S);
        E = !1, !(v || g) && (g = !0, d.resize(), H = performance.now(), R = 0, L = requestAnimationFrame(fe));
      }));
    },
    stop() {
      v || (g = !1, E = !1, cancelAnimationFrame(L));
    },
    restart() {
      v || (a.reset(), R = 0, U());
    },
    destroy() {
      v || (v = !0, g = !1, cancelAnimationFrame(L), me?.disconnect(), typeof document < "u" && document.removeEventListener("visibilitychange", he), u.destroy(), b?.destroy(), s.clear());
    },
    setScene(w) {
      v || (a.loadScene(w), U());
    },
    getState: () => a.getState(),
    on: (w, S) => ze(s, w, S),
    off: (w, S) => s.get(w)?.delete(S)
  };
  return U(), Ye;
}
function ze(t, e, n) {
  const r = t.get(e) ?? /* @__PURE__ */ new Set();
  r.add(n), t.set(e, r);
}
function en(t, e, n) {
  let r = !1;
  const s = {
    tick: 0,
    scene: "",
    rng: 0,
    ended: null,
    vars: {},
    entities: [],
    timers: [],
    logs: {},
    open: [],
    selected: null
  };
  return {
    start() {
      if (!r)
        for (const i of t) {
          const o = { code: "invalid-game", message: i.message, path: i.path };
          n("error", o);
        }
    },
    stop() {
    },
    restart() {
    },
    destroy() {
      r = !0, e.clear();
    },
    setScene() {
    },
    getState: () => s,
    on: (i, o) => ze(e, i, o),
    off: (i, o) => e.get(i)?.delete(o)
  };
}
function l(t, e, n, r = {}) {
  return { name: t, label: e, type: n, required: !1, ...r };
}
const Ke = "self, other, selected, an id, an entity type or a tag.", T = (t = "self") => l("target", "Who", "target", { default: t, help: Ke });
function tn(t, e, n) {
  const [r, ...s] = e.split(".");
  if (r === void 0 || r === "") return;
  const i = t.components[r];
  let o, a;
  i && s.length > 0 ? (o = i, a = s) : (o = t.props, a = [r, ...s]);
  for (const d of a.slice(0, -1)) {
    const u = o[d];
    if (y(u))
      o = u;
    else {
      const f = {};
      o[d] = f, o = f;
    }
  }
  const c = a.at(-1);
  c !== void 0 && (o[c] = n);
}
function qe(t) {
  const e = t.components.inventory ?? (t.components.inventory = {}), n = e.items;
  if (y(n)) return n;
  const r = {};
  return e.items = r, r;
}
function nn(t, e) {
  const n = t.reduce((s, i) => s + Math.max(0, p(i.weight, 1)), 0);
  if (n <= 0) return t[0];
  let r = e() * n;
  for (const s of t)
    if (r -= Math.max(0, p(s.weight, 1)), r < 0) return s;
  return t.at(-1);
}
const rn = [
  {
    name: "setVar",
    label: "Set variable",
    params: [
      l("var", "Variable", "variable", { required: !0 }),
      l("value", "Value", "string", {
        required: !0,
        help: "A number, text, true/false, or a $reference."
      })
    ],
    run: (t, e) => t.setVar(m(e.var), e.value ?? null)
  },
  {
    name: "addVar",
    label: "Add to variable",
    params: [
      l("var", "Variable", "variable", { required: !0 }),
      l("by", "Amount", "number", {
        required: !0,
        default: 1,
        help: "Negative to subtract."
      }),
      l("min", "Keep at least", "number"),
      l("max", "Keep at most", "number")
    ],
    run: (t, e) => {
      const n = m(e.var);
      let r = p(t.getVar(n), 0) + p(e.by, 0);
      typeof e.min == "number" && (r = Math.max(e.min, r)), typeof e.max == "number" && (r = Math.min(e.max, r)), t.setVar(n, r);
    }
  },
  {
    name: "spawn",
    label: "Create an entity",
    params: [
      l("type", "Entity type", "entityType", { required: !0 }),
      l("x", "X", "number", { default: 0 }),
      l("y", "Y", "number", { default: 0 }),
      l("at", "Place at", "target", {
        help: "Put it where this entity is (then X and Y are offsets)."
      })
    ],
    run: (t, e, n) => {
      const r = typeof e.at == "string" ? t.targets(e.at, n)[0] : void 0;
      t.spawn(
        m(e.type),
        (r?.x ?? 0) + p(e.x, 0),
        (r?.y ?? 0) + p(e.y, 0)
      );
    }
  },
  {
    name: "spawnFromTable",
    label: "Place a table row on a free host",
    help: "Picks a row from a table (by id, or weighted random), finds a free host entity from the row's host list, marks it, and stores the row on it as `row`. Fires a `spawned` custom signal on the host.",
    params: [
      l("table", "Table", "string", { required: !0 }),
      l("id", "Row id", "string", { help: "Leave empty for a weighted random row." }),
      l("host", "Host entity id", "string", {
        help: "Leave empty to choose from the row's host list."
      }),
      l("hostsField", "Host list field", "string", { default: "hosts" }),
      l("markTag", "Mark host with tag", "tag", { default: "occupied" }),
      l("status", "Set host status", "string"),
      l("maxActive", "At most this many marked", "number", { min: 0 }),
      l("countVar", "Count in variable", "variable")
    ],
    run: (t, e, n) => {
      const r = t.tables[m(e.table)];
      if (!r || r.length === 0) {
        t.error("unknown-table", `There is no table "${m(e.table)}".`);
        return;
      }
      const s = m(e.markTag, "occupied");
      if (typeof e.maxActive == "number" && t.world.queryByTag(s).length >= e.maxActive)
        return;
      const i = typeof e.id == "string" && e.id !== "" ? r.find((d) => d.id === e.id) : nn(r, () => t.rng.next());
      if (!i) return;
      const a = (typeof e.host == "string" && e.host !== "" ? [e.host] : (q(i[m(e.hostsField, "hosts")]) ? i[m(e.hostsField, "hosts")] : []).filter((d) => typeof d == "string")).map((d) => t.world.getById(d)).filter((d) => d !== void 0 && !d.tags.has(s)), c = t.rng.pick(a);
      c && (c.tags.add(s), c.props.row = $(i), typeof e.status == "string" && (c.props.status = e.status), typeof e.countVar == "string" && t.setVar(e.countVar, p(t.getVar(e.countVar), 0) + 1), t.emit("custom", { name: "spawned" }, { ...n, self: c }));
    }
  },
  {
    name: "destroy",
    label: "Remove entity",
    params: [T()],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n)) t.destroy(r);
    }
  },
  {
    name: "damage",
    label: "Hurt",
    params: [T(), l("amount", "Amount", "number", { required: !0, default: 1, min: 0 })],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n)) t.damage(r, p(e.amount, 1));
    }
  },
  {
    name: "heal",
    label: "Heal",
    params: [T(), l("amount", "Amount", "number", { required: !0, default: 1, min: 0 })],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n))
        t.damage(r, -p(e.amount, 1));
    }
  },
  {
    name: "giveItem",
    label: "Give item",
    params: [
      l("item", "Item", "string", { required: !0 }),
      l("count", "Count", "number", { default: 1 }),
      T()
    ],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n)) {
        const s = qe(r), i = m(e.item);
        s[i] = p(s[i], 0) + p(e.count, 1);
      }
    }
  },
  {
    name: "takeItem",
    label: "Take item",
    params: [
      l("item", "Item", "string", { required: !0 }),
      l("count", "Count", "number", { default: 1 }),
      T()
    ],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n)) {
        const s = qe(r), i = m(e.item);
        s[i] = Math.max(0, p(s[i], 0) - p(e.count, 1));
      }
    }
  },
  {
    name: "move",
    label: "Move entity",
    params: [
      T(),
      l("dx", "Move right by", "number", { default: 0 }),
      l("dy", "Move down by", "number", { default: 0 }),
      l("x", "Go to X", "number"),
      l("y", "Go to Y", "number")
    ],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n))
        r.x = (typeof e.x == "number" ? e.x : r.x) + p(e.dx, 0), r.y = (typeof e.y == "number" ? e.y : r.y) + p(e.dy, 0);
    }
  },
  {
    name: "setProp",
    label: "Set property",
    help: "Sets a value on an entity. `status` sets props.status; `health.hp` sets a component field.",
    params: [
      T(),
      l("prop", "Property", "string", { required: !0 }),
      l("value", "Value", "string", { required: !0 })
    ],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n))
        tn(r, m(e.prop), $(e.value ?? null));
    }
  },
  {
    name: "addTag",
    label: "Add tag",
    params: [T(), l("tag", "Tag", "tag", { required: !0 })],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n)) r.tags.add(m(e.tag));
    }
  },
  {
    name: "removeTag",
    label: "Remove tag",
    params: [T(), l("tag", "Tag", "tag", { required: !0 })],
    run: (t, e, n) => {
      for (const r of t.targets(e.target ?? "self", n)) r.tags.delete(m(e.tag));
    }
  },
  {
    name: "selectEntity",
    label: "Select entity",
    help: "Marks one entity as selected (tag `selected`). Later actions can target `selected`.",
    params: [T()],
    run: (t, e, n) => t.select(t.targets(e.target ?? "self", n)[0])
  },
  {
    name: "clearSelection",
    label: "Clear selection",
    params: [],
    run: (t) => t.select(void 0)
  },
  {
    name: "forEach",
    label: "For each matching entity",
    help: "Runs the nested actions once per matching entity, with self set to that entity. Optional conditions filter.",
    params: [l("target", "Which", "string", { required: !0, help: Ke })],
    run: (t, e, n) => {
      for (const r of t.targets(e.target, n)) {
        const s = { ...n, self: r };
        n.self && (s.other = n.self), t.conditionsPass(e.if, s) && t.runActions(e.then, s);
      }
    }
  },
  {
    name: "showText",
    label: "Show a message",
    params: [l("text", "Text", "string", { required: !0 })],
    run: (t, e, n) => {
      const r = t.text(m(e.text), n);
      t.appendLog("messages", r), t.hostEmit("text", { text: r });
    }
  },
  {
    name: "log",
    label: "Add to log",
    help: "Appends a line to a log/list widget. With `lines` (a list, or a list of lists with `pick`), appends each line.",
    params: [
      l("text", "Text", "string"),
      l("lines", "Lines", "string", { help: "A $reference to a list of lines." }),
      l("pick", "Pick one variant at random", "boolean", { default: !1 }),
      l("to", "Log id", "string", { default: "log" })
    ],
    run: (t, e, n) => {
      const r = m(e.to, "log");
      typeof e.text == "string" && e.text !== "" && t.appendLog(r, t.text(e.text, n));
      let s = e.lines;
      if (q(s) && e.pick === !0) {
        const i = t.rng.pick(s);
        s = i === void 0 ? [] : i;
      }
      if (q(s))
        for (const i of s) typeof i == "string" && t.appendLog(r, t.text(i, n));
    }
  },
  {
    name: "openPanel",
    label: "Open panel",
    params: [l("id", "Panel id", "string", { required: !0 })],
    run: (t, e) => t.setOpen(m(e.id), !0)
  },
  {
    name: "closePanel",
    label: "Close panel",
    params: [l("id", "Panel id", "string", { required: !0 })],
    run: (t, e) => t.setOpen(m(e.id), !1)
  },
  {
    name: "playSound",
    label: "Play sound",
    help: "Emits a `sound` event for the page to play. The engine ships no audio.",
    params: [l("sound", "Sound", "asset", { required: !0 })],
    run: (t, e) => t.hostEmit("sound", { sound: m(e.sound) })
  },
  {
    name: "changeScene",
    label: "Go to scene",
    params: [l("scene", "Scene", "scene", { required: !0 })],
    run: (t, e) => {
      t.loadScene(m(e.scene));
    }
  },
  {
    name: "startTimer",
    label: "Start a timer",
    help: "When it runs out, a `timer` event with this id fires. Give it a target to attach it to one entity.",
    params: [
      l("id", "Timer id", "string", { required: !0 }),
      l("seconds", "Seconds", "number", { required: !0, default: 1, min: 0.02 }),
      l("target", "Attach to", "target", { help: "Leave empty for a global timer." }),
      l("repeat", "Repeat", "boolean", { default: !1 }),
      l("data", "Data", "string", {
        help: "Optional values handed to the rule as $timer.name."
      })
    ],
    run: (t, e, n) => {
      const r = typeof e.target == "string" ? t.targets(e.target, n)[0] : void 0;
      if (typeof e.target == "string" && e.target !== "" && !r) return;
      const s = {
        repeat: e.repeat === !0
      };
      r && (s.target = r), y(e.data) && (s.data = t.resolveObject(e.data, n)), t.startTimer(m(e.id), p(e.seconds, 1), s);
    }
  },
  {
    name: "stopTimer",
    label: "Stop a timer",
    params: [
      l("id", "Timer id", "string", { required: !0 }),
      l("target", "Attached to", "target")
    ],
    run: (t, e, n) => {
      const r = m(e.id);
      if (typeof e.target == "string" && e.target !== "")
        for (const s of t.targets(e.target, n)) t.stopTimer(r, s);
      else
        t.stopTimer(r);
    }
  },
  {
    name: "emit",
    label: "Send a custom signal",
    params: [l("name", "Signal name", "string", { required: !0 })],
    run: (t, e, n) => t.emit("custom", { name: m(e.name) }, n)
  },
  { name: "win", label: "Win the game", params: [], run: (t) => t.finish("win") },
  { name: "lose", label: "Lose the game", params: [], run: (t) => t.finish("lose") }
], sn = [
  {
    name: "sprite",
    label: "Sprite (image)",
    params: [
      l("image", "Image", "asset", { required: !0 }),
      l("w", "Width", "number", { required: !0, default: 16, min: 1 }),
      l("h", "Height", "number", { required: !0, default: 16, min: 1 }),
      l("cols", "Frame columns", "number", { default: 1, min: 1 }),
      l("rows", "Frame rows", "number", { default: 1, min: 1 }),
      l("frame", "Frame", "number", { default: 0, min: 0 }),
      l("layer", "Layer", "number", { default: 0 })
    ]
  },
  {
    name: "shape",
    label: "Shape (colored box or circle)",
    params: [
      l("kind", "Kind", "select", { default: "rect", options: ["rect", "circle"] }),
      l("color", "Color", "color", { default: "#8aa384" }),
      l("w", "Width", "number", { required: !0, default: 16, min: 1 }),
      l("h", "Height", "number", { required: !0, default: 16, min: 1 }),
      l("layer", "Layer", "number", { default: 0 })
    ]
  },
  {
    name: "collider",
    label: "Collider (touch box)",
    params: [
      l("w", "Width", "number", { required: !0, default: 16, min: 0 }),
      l("h", "Height", "number", { required: !0, default: 16, min: 0 }),
      l("solid", "Blocks movement", "boolean", { default: !1 })
    ]
  },
  {
    name: "health",
    label: "Health",
    params: [
      l("max", "Maximum", "number", { required: !0, default: 10, min: 1 }),
      l("hp", "Current", "number", { help: "Defaults to the maximum." })
    ]
  },
  {
    name: "mover",
    label: "Mover (keyboard)",
    params: [
      l("mode", "Mode", "select", { default: "topdown", options: ["topdown"] }),
      l("speed", "Speed (px/s)", "number", { required: !0, default: 90, min: 0 })
    ]
  },
  {
    name: "ai",
    label: "AI movement",
    params: [
      l("mode", "Mode", "select", { default: "chase", options: ["chase", "patrol", "flee"] }),
      l("speed", "Speed (px/s)", "number", { required: !0, default: 40, min: 0 }),
      l("target", "Target tag", "tag", {
        default: "player",
        help: "Chase or flee from entities with this tag."
      }),
      l("range", "Sight range (px)", "number", { min: 0, help: "Empty = unlimited." })
    ]
  },
  {
    name: "inventory",
    label: "Inventory",
    params: [],
    help: "Holds item counts; created automatically by giveItem."
  },
  {
    name: "node",
    label: "Graph node",
    help: "Draws links to other entities listed in the instance's `links` and colors itself by `status`.",
    params: [
      l("status", "Status", "string", {
        default: "healthy",
        help: "healthy, haunted, working, lost, or your own."
      })
    ]
  },
  {
    name: "label",
    label: "Text label",
    params: [l("text", "Text", "string", { help: "Defaults to the instance's `name`." })]
  },
  {
    name: "tags",
    label: "Tags",
    params: [],
    help: "Tags live on the entity (type `tags` plus instance `tags`)."
  }
];
function de(t, e) {
  return JSON.stringify(t ?? null) === JSON.stringify(e ?? null);
}
function ie(t, e, n) {
  if (e === "==") return de(t, n);
  if (e === "!=") return !de(t, n);
  if (typeof t != "number" || typeof n != "number") return !1;
  switch (e) {
    case "<":
      return t < n;
    case "<=":
      return t <= n;
    case ">":
      return t > n;
    case ">=":
      return t >= n;
    default:
      return !1;
  }
}
const on = [
  {
    name: "varEq",
    label: "Variable equals",
    params: [
      l("var", "Variable", "variable", { required: !0 }),
      l("value", "Value", "string", { required: !0 })
    ],
    test: (t, e) => de(t.getVar(m(e.var)), e.value)
  },
  {
    name: "varLt",
    label: "Variable is less than",
    params: [
      l("var", "Variable", "variable", { required: !0 }),
      l("value", "Value", "number", { required: !0, default: 0 })
    ],
    test: (t, e) => ie(t.getVar(m(e.var)), "<", e.value)
  },
  {
    name: "varGt",
    label: "Variable is greater than",
    params: [
      l("var", "Variable", "variable", { required: !0 }),
      l("value", "Value", "number", { required: !0, default: 0 })
    ],
    test: (t, e) => ie(t.getVar(m(e.var)), ">", e.value)
  },
  {
    name: "compare",
    label: "Compare two values",
    help: "Either side can be a number, text, or a $reference such as $var.hp, $self.row.correct or $timer.answer.",
    params: [
      l("left", "Left", "string", { required: !0 }),
      l("op", "Is", "select", {
        required: !0,
        default: "==",
        options: ["==", "!=", "<", "<=", ">", ">="]
      }),
      l("right", "Right", "string", { required: !0 })
    ],
    test: (t, e) => ie(e.left, m(e.op, "=="), e.right)
  },
  {
    name: "hasItem",
    label: "Has item",
    help: "True when the target's inventory holds at least `count` of the item.",
    params: [
      l("item", "Item", "string", { required: !0 }),
      l("count", "At least", "number", { default: 1, min: 1 }),
      l("target", "Who", "target", {
        default: "self",
        help: "self, other, selected, an id, type or tag."
      })
    ],
    test: (t, e, n) => {
      const r = p(e.count, 1);
      return t.targets(e.target ?? "self", n).some((s) => {
        const i = s.components.inventory?.items;
        return y(i) && p(i[m(e.item)], 0) >= r;
      });
    }
  },
  {
    name: "hasTag",
    label: "Has tag",
    params: [
      l("target", "Who", "target", { default: "self" }),
      l("tag", "Tag", "tag", { required: !0 })
    ],
    test: (t, e, n) => t.targets(e.target ?? "self", n).some((r) => r.tags.has(m(e.tag)))
  },
  {
    name: "hasSelection",
    label: "Something is selected",
    params: [],
    test: (t) => t.selected !== void 0
  },
  {
    name: "tagNear",
    label: "A tagged entity is nearby",
    params: [
      l("tag", "Tag", "tag", { required: !0 }),
      l("distance", "Within (px)", "number", { required: !0, default: 32, min: 0 }),
      l("of", "Of", "target", { default: "self" })
    ],
    test: (t, e, n) => {
      const r = p(e.distance, 32), s = t.targets(e.of ?? "self", n), i = t.world.queryByTag(m(e.tag));
      return s.some(
        (o) => i.some((a) => a !== o && Math.hypot(a.x - o.x, a.y - o.y) <= r)
      );
    }
  },
  {
    name: "random",
    label: "Random chance",
    params: [
      l("chance", "Chance (0 to 1)", "number", {
        required: !0,
        default: 0.5,
        min: 0,
        max: 1
      })
    ],
    test: (t, e) => t.rng.next() < p(e.chance, 0.5)
  },
  {
    name: "inScene",
    label: "Current scene is",
    params: [l("scene", "Scene", "scene", { required: !0 })],
    test: (t, e) => t.sceneId === e.scene
  },
  {
    name: "entityCount",
    label: "Number of entities",
    params: [
      l("match", "Which", "string", { required: !0, help: "Entity type, id or tag." }),
      l("min", "At least", "number", { min: 0 }),
      l("max", "At most", "number", { min: 0 })
    ],
    test: (t, e) => {
      const n = t.targets(e.match, {}).length, r = typeof e.min == "number" ? e.min : -1 / 0, s = typeof e.max == "number" ? e.max : 1 / 0;
      return n >= r && n <= s;
    }
  },
  {
    name: "timerRunning",
    label: "A timer is running",
    params: [
      l("id", "Timer id", "string", { required: !0 }),
      l("target", "On", "target", { help: "Leave empty for any owner." })
    ],
    test: (t, e, n) => {
      const r = m(e.id);
      return typeof e.target != "string" || e.target === "" ? t.timerRunning(r) : t.targets(e.target, n).some((s) => t.timerRunning(r, s));
    }
  }
];
function Me(t) {
  return t.toLowerCase().replace(/^key/, "").replace(/^digit/, "");
}
const an = [
  {
    name: "start",
    label: "Game starts",
    help: "Fires once, right after the first scene loads (and again after a restart).",
    params: [],
    matches: (t, e) => e.name === "start" ? {} : null
  },
  {
    name: "tick",
    label: "Every tick",
    help: "Fires 60 times a second. Use sparingly; timers are usually better.",
    params: [],
    matches: () => ({})
  },
  {
    name: "key",
    label: "Key is pressed",
    help: "A keyboard key, by name (Space, Enter, KeyE, ArrowUp, ...).",
    params: [
      l("key", "Key", "string", { required: !0, default: "Space" }),
      l("mode", "When", "select", {
        default: "pressed",
        options: ["pressed", "down", "released"],
        help: "pressed = the moment it goes down, down = every tick while held."
      })
    ],
    matches: (t, e) => Me(m(e.data.key)) === Me(m(t.key)) && m(e.data.mode, "pressed") === m(t.mode, "pressed") ? {} : null
  },
  {
    name: "click",
    label: "Something is clicked",
    help: "A UI button (by its id) or an entity in the world (by id, type or tag). With no target, any world click.",
    params: [
      l("target", "Target", "string", {
        help: "A button id, entity id, entity type or tag. Leave empty for any world click."
      })
    ],
    matches: (t, e) => {
      const n = typeof t.target == "string" && t.target !== "" ? t.target : void 0, r = typeof e.data.ui == "string" ? e.data.ui : void 0, s = e.self ? { self: e.self } : {};
      return n === void 0 ? r === void 0 ? s : null : r !== void 0 ? r === n ? {} : null : e.self && (e.self.id === n || e.self.type === n || e.self.tags.has(n)) ? s : null;
    }
  },
  {
    name: "collide",
    label: "Two things touch",
    help: "Fires once when A and B start touching. In the rule, self is A and other is B.",
    params: [
      l("a", "First", "string", { required: !0, help: "Entity type, id or tag." }),
      l("b", "Second", "string", { required: !0, help: "Entity type, id or tag." })
    ],
    matches: (t, e, n) => {
      const { self: r, other: s } = e;
      return !r || !s ? null : n.matches(r, t.a) && n.matches(s, t.b) ? { self: r, other: s } : n.matches(s, t.a) && n.matches(r, t.b) ? { self: s, other: r } : null;
    }
  },
  {
    name: "enterScene",
    label: "A scene loads",
    params: [l("scene", "Scene", "scene", { help: "Leave empty for any scene." })],
    matches: (t, e) => !t.scene || t.scene === e.data.scene ? {} : null
  },
  {
    name: "timer",
    label: "A timer finishes",
    help: "Fires when a timer started with the startTimer action runs out.",
    params: [l("id", "Timer id", "string", { required: !0 })],
    matches: (t, e) => {
      if (t.id !== e.data.id) return null;
      const n = e.data.data, r = {};
      return e.self && (r.self = e.self), typeof n == "object" && n !== null && !Array.isArray(n) ? { ...r, timer: n } : r;
    }
  },
  {
    name: "varChanged",
    label: "A variable changes",
    params: [l("var", "Variable", "variable", { required: !0 })],
    matches: (t, e) => t.var === e.data.var ? {} : null
  },
  {
    name: "died",
    label: "Something runs out of health",
    params: [
      l("target", "Who", "string", { help: "Entity type, id or tag. Empty = anything." })
    ],
    matches: (t, e, n) => e.self && (!t.target || n.matches(e.self, t.target)) ? { self: e.self } : null
  },
  {
    name: "custom",
    label: "A custom signal",
    help: "Fires when an `emit` action sends this name.",
    params: [l("name", "Signal name", "string", { required: !0 })],
    matches: (t, e) => t.name !== e.data.name ? null : e.self ? { self: e.self } : {}
  }
];
function ln() {
  const t = new Kt();
  for (const e of an) t.registerEvent(e);
  for (const e of on) t.registerCondition(e);
  for (const e of rn) t.registerAction(e);
  for (const e of sn) t.registerComponent(e);
  for (const e of $t) t.registerWidget(e);
  return t;
}
const Ge = ln(), dn = "0.1.0";
function un(t, e, n = {}) {
  return Zt(t, e, n, Ge);
}
function fn(t, e = {}) {
  const n = Be(t);
  if (!n.ok || !y(t))
    throw new Error(
      `Invalid game: ${n.errors[0]?.path ?? "/"} ${n.errors[0]?.message ?? ""}`
    );
  return new Ue(t, { ...e, registry: Ge });
}
export {
  oe as EMPTY_INPUT,
  un as createGame,
  fn as createSimulation,
  cn as gameSchema,
  Ge as registry,
  Be as validateGame,
  dn as version
};
