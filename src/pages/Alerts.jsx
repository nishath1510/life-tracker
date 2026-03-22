import { useState } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const initialAlerts = [
  { id: 1, message: "Study hours below 2 for 3 consecutive days", date: "2026-03-20", severity: "High", category: "Study" },
  { id: 2, message: "Screen time exceeded 5 hours", date: "2026-03-21", severity: "Medium", category: "Screen" },
  { id: 3, message: "Sleep dropped below 6 hours", date: "2026-03-19", severity: "High", category: "Sleep" },
  { id: 4, message: "Consistent study streak — 4 days above target", date: "2026-03-18", severity: "Low", category: "Study" },
  { id: 5, message: "Screen time within healthy range for 2 days", date: "2026-03-17", severity: "Low", category: "Screen" },
  { id: 6, message: "Sleep average dropped to 5.5h this week", date: "2026-03-16", severity: "Medium", category: "Sleep" },
];

const severity = {
  High:   { color: "#ff4d6d", bg: "rgba(255,77,109,.08)",   border: "rgba(255,77,109,.2)",   dot: "#ff4d6d", label: "High" },
  Medium: { color: "#fbbf24", bg: "rgba(251,191,36,.08)",   border: "rgba(251,191,36,.2)",   dot: "#fbbf24", label: "Medium" },
  Low:    { color: "#34d399", bg: "rgba(52,211,153,.08)",   border: "rgba(52,211,153,.2)",   dot: "#34d399", label: "Low" },
};

const counts = (alerts) => ({
  High:   alerts.filter(a => a.severity === "High").length,
  Medium: alerts.filter(a => a.severity === "Medium").length,
  Low:    alerts.filter(a => a.severity === "Low").length,
});

function SeverityBadge({ level }) {
  const s = severity[level];
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, fontFamily: sys,
      color: s.color, background: s.bg,
      border: `1px solid ${s.border}`,
      borderRadius: 6, padding: "3px 9px",
      letterSpacing: "0.04em", textTransform: "uppercase",
      whiteSpace: "nowrap"
    }}>
      {s.label}
    </span>
  );
}

function AlertRow({ alert, index }) {
  const s = severity[alert.severity];
  const [hov, setHov] = useState(false);

  const relDate = (() => {
    const diff = Math.round((new Date() - new Date(alert.date)) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return `${diff}d ago`;
  })();

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 16,
        padding: "16px 20px",
        borderBottom: index < initialAlerts.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none",
        background: hov ? "rgba(255,255,255,.02)" : "transparent",
        transition: "background .15s",
        cursor: "default"
      }}
    >
      {/* Severity dot */}
      <div style={{
        width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
        background: s.color,
        boxShadow: hov ? `0 0 10px ${s.color}` : "none",
        transition: "box-shadow .2s"
      }} />

      {/* Message + date */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 14, color: hov ? "#e8e8f0" : "#bbb",
          fontFamily: sys, fontWeight: 400,
          transition: "color .15s",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
        }}>
          {alert.message}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 11, color: "#444", fontFamily: sys }}>{alert.date}</span>
          <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#333" }} />
          <span style={{ fontSize: 11, color: "#555", fontFamily: sys }}>{relDate}</span>
          <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#333" }} />
          <span style={{ fontSize: 11, color: "#444", fontFamily: sys }}>{alert.category}</span>
        </div>
      </div>

      <SeverityBadge level={alert.severity} />
    </div>
  );
}

export default function Alerts() {
  const [filter, setFilter] = useState("All");
  const [sortAsc, setSortAsc] = useState(false);

  const filtered = filter === "All"
    ? initialAlerts
    : initialAlerts.filter(a => a.severity === filter);

  const sorted = [...filtered].sort((a, b) =>
    sortAsc ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date)
  );

  const c = counts(initialAlerts);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
        select option { background: #1a1a2e; color: #ccc; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#0b0b14", fontFamily: sys, color: "#ccc" }}>

        {/* NAV */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "18px 28px", borderBottom: "1px solid rgba(255,255,255,.05)",
          backdropFilter: "blur(10px)", background: "rgba(11,11,20,.85)",
          position: "sticky", top: 0, zIndex: 100
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #7c3aed, #38bdf8)", boxShadow: "0 0 20px rgba(124,58,237,.4)" }} />
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: "#e8e8f0", letterSpacing: "-0.02em" }}>LifeTracker</span>
          </div>
          <div style={{ fontSize: 12, color: "#444" }}>Alerts</div>
        </div>

        <div style={{ padding: "28px 28px 40px", maxWidth: 680, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
              Rule-based monitoring
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#e8e8f0", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Alerts & Warnings
            </h1>
          </div>

          {/* Summary chips */}
          <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            {[
              { key: "High",   label: "High",   count: c.High },
              { key: "Medium", label: "Medium", count: c.Medium },
              { key: "Low",    label: "Low",    count: c.Low },
            ].map(({ key, label, count }) => {
              const s = severity[key];
              return (
                <div key={key} style={{
                  background: s.bg, border: `1px solid ${s.border}`,
                  borderRadius: 10, padding: "8px 14px",
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.color }} />
                  <span style={{ fontSize: 12, color: s.color, fontWeight: 600 }}>{count}</span>
                  <span style={{ fontSize: 12, color: "#555" }}>{label}</span>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div style={{
            display: "flex", gap: 10, marginBottom: 16,
            alignItems: "center", flexWrap: "wrap"
          }}>
            {/* Filter tabs */}
            <div style={{
              display: "flex", gap: 2, flex: 1,
              background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)",
              borderRadius: 10, padding: 3
            }}>
              {["All", "High", "Medium", "Low"].map(f => {
                const active = filter === f;
                const s = f !== "All" ? severity[f] : null;
                return (
                  <button key={f} onClick={() => setFilter(f)} style={{
                    flex: 1, padding: "7px 0", borderRadius: 8, border: "none",
                    background: active ? (s ? s.bg : "rgba(255,255,255,.07)") : "transparent",
                    color: active ? (s ? s.color : "#e8e8f0") : "#555",
                    fontSize: 12, fontFamily: sys, fontWeight: active ? 600 : 400,
                    cursor: "pointer", transition: "all .15s",
                    outline: active && s ? `1px solid ${s.border}` : "none"
                  }}>
                    {f}
                  </button>
                );
              })}
            </div>

            {/* Sort button */}
            <button onClick={() => setSortAsc(!sortAsc)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "9px 14px", borderRadius: 10,
              background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)",
              color: "#888", fontSize: 12, fontFamily: sys, cursor: "pointer",
              transition: "all .2s", whiteSpace: "nowrap"
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "#ccc"; e.currentTarget.style.background = "rgba(255,255,255,.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#888"; e.currentTarget.style.background = "rgba(255,255,255,.04)"; }}
            >
              Date
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 16, height: 16, borderRadius: 4,
                background: "rgba(255,255,255,.07)", fontSize: 10,
                transition: "transform .2s",
                transform: sortAsc ? "scaleY(1)" : "scaleY(-1)"
              }}>
                ↑
              </span>
            </button>
          </div>

          {/* Alert list */}
          <div style={{
            background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,.05)",
            borderRadius: 14, overflow: "hidden",
            boxShadow: "0 4px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)"
          }}>
            {sorted.length === 0 ? (
              <div style={{ padding: "40px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 13, color: "#444", fontFamily: sys }}>No alerts for this filter</div>
              </div>
            ) : (
              sorted.map((alert, i) => (
                <AlertRow key={alert.id} alert={alert} index={i} />
              ))
            )}
          </div>

          <div style={{ fontSize: 11, color: "#333", fontFamily: sys, marginTop: 12, textAlign: "right" }}>
            {sorted.length} of {initialAlerts.length} alerts
          </div>

        </div>
      </div>
    </>
  );
}