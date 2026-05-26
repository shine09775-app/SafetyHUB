// components.jsx — shared UI primitives for Concrete Safety Hub
// (loaded as text/babel; exports globals via Object.assign(window, ...))

// ─── i18n ───────────────────────────────────────────────────
// Use T({th,en}) or t(lang, {th,en}).
const t = (lang, obj) => (obj && obj[lang]) || (obj && obj.en) || "";
function T({ th, en }) {
  const lang = React.useContext(LangCtx);
  return <>{lang === "th" ? th : en}</>;
}
const LangCtx = React.createContext("th");
const RoleCtx = React.createContext("staff");

// ─── Icons ──────────────────────────────────────────────────
const Icon = {
  arrow: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 5l7 7-7 7" stroke={p.c || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  back: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M19 12H5M11 5l-7 7 7 7" stroke={p.c || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  check: (p) => (
    <svg width={p.size || 16} height={p.size || 16} viewBox="0 0 24 24" fill="none">
      <path d="M4 12.5l5 5L20 6" stroke={p.c || "currentColor"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  x: (p) => (
    <svg width={p.size || 16} height={p.size || 16} viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke={p.c || "currentColor"} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  pin: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <circle cx="12" cy="9" r="2.5" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
    </svg>
  ),
  camera: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M3 8a2 2 0 012-2h2.5l1.5-2h6l1.5 2H19a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <circle cx="12" cy="13" r="4" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
    </svg>
  ),
  heart: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill={p.fill || "none"}>
      <path d="M12 20s-7-4.35-7-10a4.5 4.5 0 018-2.83A4.5 4.5 0 0119 10c0 5.65-7 10-7 10z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  comment: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M21 12a8 8 0 01-11.6 7.15L4 20l1-4.5A8 8 0 1121 12z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  bolt: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill={p.fill || "none"}>
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  truck: (p) => (
    <svg width={p.size || 20} height={p.size || 20} viewBox="0 0 28 24" fill="none">
      <path d="M1 5h13v11H1zM14 9h6l4 4v3h-10z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
      <circle cx="7" cy="18" r="2.4" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <circle cx="20" cy="18" r="2.4" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <circle cx="8" cy="10" r="2.5" stroke={p.c || "currentColor"} strokeWidth="1.2"/>
    </svg>
  ),
  shield: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M12 3l8 3v5c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-3z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M8.5 12l2.5 2.5L16 10" stroke={p.c || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  bell: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M5 17h14l-1.5-2V11a5.5 5.5 0 10-11 0v4L5 17z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M10 20a2 2 0 004 0" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  gift: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="9" width="18" height="12" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <path d="M3 14h18M12 9v12M7 6a2 2 0 012-2c2 0 3 5 3 5s-3 0-3 0a3 3 0 010-3zM17 6a2 2 0 00-2-2c-2 0-3 5-3 5s3 0 3 0a3 3 0 000-3z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  trophy: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M8 4h8v6a4 4 0 11-8 0V4z" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <path d="M16 5h3v2a3 3 0 01-3 3M8 5H5v2a3 3 0 003 3M9 18h6l-1 3h-4l-1-3zM10 15h4" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  warn: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M12 3L2 21h20L12 3z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M12 10v5M12 18v.5" stroke={p.c || "currentColor"} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  clock: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <path d="M12 7v5l3 2" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  height: (p) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none">
      <path d="M12 3v18M8 6l4-3 4 3M8 18l4 3 4-3" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  confine: (p) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="2" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <path d="M9 9h6v6H9z" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
    </svg>
  ),
  pump: (p) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none">
      <path d="M3 19h8v-7H3zM11 12l9-6v13l-9-6z" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  mixer: (p) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none">
      <ellipse cx="14" cy="13" rx="7" ry="5" stroke={p.c || "currentColor"} strokeWidth="1.6"/>
      <path d="M7 13L3 9M21 13l-3-3" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  site: (p) => (
    <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none">
      <path d="M3 20h18M5 20V8l7-5 7 5v12M9 20v-6h6v6" stroke={p.c || "currentColor"} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  search: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke={p.c || "currentColor"} strokeWidth="1.8"/>
      <path d="M20 20l-3.5-3.5" stroke={p.c || "currentColor"} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  plus: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke={p.c || "currentColor"} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
};

// ─── Chip / Badge ───────────────────────────────────────────
function Chip({ children, tone = "default", icon }) {
  const cls =
    tone === "hazard" ? "csh-chip csh-chip-hazard" :
    tone === "solid"  ? "csh-chip csh-chip-solid" :
    tone === "danger" ? "csh-chip csh-chip-danger" :
    tone === "ok"     ? "csh-chip csh-chip-ok" :
                        "csh-chip";
  return <span className={cls}>{icon}{children}</span>;
}

// ─── Mono label ─────────────────────────────────────────────
function Label({ children, style }) {
  return <div className="csh-label" style={style}>{children}</div>;
}
function Eyebrow({ children, style }) {
  return <div className="csh-eyebrow" style={style}>{children}</div>;
}

// ─── In-app top bar ─────────────────────────────────────────
function MobileTopBar({ title, subtitle, onBack, right, dark = false, steps }) {
  const fg = dark ? "#fff" : "var(--ink)";
  return (
    <div style={{
      padding: "8px 16px 6px",
      display: "flex", flexDirection: "column", gap: 4,
      color: fg,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 36 }}>
        {onBack && (
          <button onClick={onBack} style={{
            width: 36, height: 36, borderRadius: 10,
            background: dark ? "rgba(255,255,255,.08)" : "var(--surface)",
            border: `1px solid ${dark ? "rgba(255,255,255,.14)" : "var(--line-soft)"}`,
            display: "grid", placeItems: "center", padding: 0, cursor: "pointer",
            color: "inherit",
          }}>
            <Icon.back size={16}/>
          </button>
        )}
        <div style={{ flex: 1 }}>
          {subtitle && <div className="csh-eyebrow" style={{ color: dark ? "rgba(255,255,255,.6)" : "var(--ink-3)" }}>{subtitle}</div>}
          <div className="csh-display" style={{ fontSize: 20, lineHeight: 1.1 }}>{title}</div>
        </div>
        {right}
      </div>
      {steps && (
        <div className="csh-steps" style={{ marginTop: 8 }}>
          {steps.map((s, i) => <span key={i} className={s === "done" ? "is-done" : s === "active" ? "is-active" : ""}/>)}
        </div>
      )}
    </div>
  );
}

// ─── Image placeholder (subtle striped) ─────────────────────
function ImgPlaceholder({ label = "photo", h = 160, dark = false, accent }) {
  const stripe = dark ? "rgba(255,255,255,.06)" : "rgba(28,29,32,.06)";
  return (
    <div style={{
      width: "100%", height: h, borderRadius: 12,
      background: `repeating-linear-gradient(-45deg, ${stripe} 0 8px, transparent 8px 16px), ${dark ? "rgba(255,255,255,.04)" : "rgba(28,29,32,.04)"}`,
      border: `1px dashed ${dark ? "rgba(255,255,255,.18)" : "var(--line-soft)"}`,
      display: "grid", placeItems: "center",
      position: "relative",
    }}>
      {accent && (
        <div style={{
          position: "absolute", top: 8, left: 8,
          width: 28, height: 28, borderRadius: 8,
          background: accent, opacity: .8,
        }}/>
      )}
      <div className="csh-mono" style={{
        fontSize: 11, color: dark ? "rgba(255,255,255,.5)" : "var(--ink-3)",
        letterSpacing: ".05em",
      }}>// {label}</div>
    </div>
  );
}

// ─── Hazard stripe header band ───────────────────────────────
function StripeBand({ h = 6 }) {
  return <div className="csh-stripe" style={{ height: h, width: "100%" }}/>;
}

// ─── Phone frame override (smaller iOS device used in canvas) ─
function Phone({ children, width = 360, height = 760, dark = false }) {
  return (
    <IOSDevice width={width} height={height} dark={dark}>
      {children}
    </IOSDevice>
  );
}

// ─── A simple bottom tab bar for in-app screens ─────────────
function BottomTab({ active = "home" }) {
  const items = [
    { k: "home",   label: { th: "หน้าหลัก", en: "Home" },     icon: Icon.shield },
    { k: "effort", label: { th: "Safety", en: "Safety" },  icon: Icon.bolt },
    { k: "social", label: { th: "ฟีด", en: "Feed" },         icon: Icon.heart },
    { k: "me",     label: { th: "ของฉัน", en: "Me" },       icon: Icon.trophy },
  ];
  return (
    <div style={{
      position: "absolute", left: 12, right: 12, bottom: 22,
      height: 60, borderRadius: 18,
      background: "rgba(14,15,18,0.92)",
      backdropFilter: "blur(20px)",
      display: "flex", alignItems: "center", justifyContent: "space-around",
      padding: "0 8px",
      boxShadow: "0 8px 32px rgba(0,0,0,.2)",
      zIndex: 30,
    }}>
      {items.map(it => {
        const isActive = active === it.k;
        const c = isActive ? "var(--hazard)" : "rgba(255,255,255,.55)";
        return (
          <div key={it.k} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            color: c, padding: "6px 12px", borderRadius: 10,
            background: isActive ? "rgba(255,196,0,.08)" : "transparent",
          }}>
            <it.icon size={20} c={c}/>
            <div className="csh-mono" style={{ fontSize: 9, letterSpacing: ".05em" }}>
              <T th={it.label.th} en={it.label.en}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, {
  T, t, LangCtx, RoleCtx, Icon, Chip, Label, Eyebrow,
  MobileTopBar, ImgPlaceholder, StripeBand, Phone, BottomTab,
});
