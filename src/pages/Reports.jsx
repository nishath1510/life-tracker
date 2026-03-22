import { useState, useMemo } from "react";
import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, Tooltip, CartesianGrid, Area, AreaChart, ReferenceLine
} from "recharts";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const rawData = [
  { date: "2026-03-10", day: "Mon", study: 2,   sleep: 6,   screen: 5 },
  { date: "2026-03-11", day: "Tue", study: 3,   sleep: 7,   screen: 4 },
  { date: "2026-03-12", day: "Wed", study: 4,   sleep: 5,   screen: 6 },
  { date: "2026-03-13", day: "Thu", study: 1,   sleep: 6,   screen: 7 },
  { date: "2026-03-14", day: "Fri", study: 5,   sleep: 8,   screen: 5 },
  { date: "2026-03-15", day: "Sat", study: 3,   sleep: 7,   screen: 6 },
  { date: "2026-03-16", day: "Sun", study: 4,   sleep: 6,   screen: 4 },
  { date: "2026-03-17", day: "Mon", study: 5,   sleep: 7.5, screen: 3 },
  { date: "2026-03-18", day: "Tue", study: 2,   sleep: 6,   screen: 5 },
  { date: "2026-03-19", day: "Wed", study: 3.5, sleep: 5.5, screen: 6 },
  { date: "2026-03-20", day: "Thu", study: 1.5, sleep: 6,   screen: 7 },
  { date: "2026-03-21", day: "Fri", study: 4,   sleep: 7,   screen: 5 },
  { date: "2026-03-22", day: "Sat", study: 4,   sleep: 7,   screen: 5 },
];

const metrics = [
  { key: "study",  label: "Study Hours",   color: "#a78bfa", goal: 4,  goalLabel: "4h goal" },
  { key: "sleep",  label: "Sleep Hours",   color: "#38bdf8", goal: 7.5, goalLabel: "7.5h target" },
  { key: "screen", label: "Screen Time",   color: "#ff4d6d", goal: 4,  goalLabel: "4h limit" },
];

const avg = (data, key) => data.length ? (data.reduce((s, d) => s + d[key], 0) / data.length).toFixed(1) : "—";
const trend = (data, key) => {
  if (data.length < 2) return null;
  const diff = data[data.length - 1][key] - data[0][key];
  return diff;
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div style={{
      background: "#1a1a2e", border: "1px solid #2a2a4a",
      borderRadius: 10, padding: "10px 14px",
      boxShadow: "0 8px 24px rgba(0,0,0,.6)", fontFamily: sys
    }}>
      <div style={{ fontSize: 11, color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: p.color, fontFamily: "'Syne', sans-serif" }}>{p.value}</span>
        <span style={{ fontSize: 12, color: "#555" }}>hrs</span>
      </div>
    </div>
  );
}

function StatPill({ label, value, color, sub }) {
  return (
    <div style={{
      background: `${color}0d`, border: `1px solid ${color}22`,
      borderRadius: 10, padding: "10px 14px", flex: 1, minWidth: 80
    }}>
      <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 800, color, fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 10, color: "#444", fontFamily: sys, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function TrendChart({ metric, data }) {
  const t = trend(data, metric.key);
  const trendUp = t > 0;
  const trendColor = metric.key === "screen"
    ? (trendUp ? "#ff4d6d" : "#34d399")
    : (trendUp ? "#34d399" : "#ff4d6d");

  return (
    <div style={{
      background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
      border: "1px solid rgba(255,255,255,.05)",
      borderRadius: 14, padding: "20px 20px 14px",
      boxShadow: "0 4px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)"
    }}>
      {/* Card header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 3 }}>
            {metric.label}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#e8e8f0" }}>
              {avg(data, metric.key)}
            </span>
            <span style={{ fontSize: 12, color: "#555", fontFamily: sys }}>avg hrs</span>
            {t !== null && (
              <span style={{
                fontSize: 11, fontFamily: sys, fontWeight: 600,
                color: trendColor,
                background: `${trendColor}14`,
                border: `1px solid ${trendColor}22`,
                borderRadius: 6, padding: "2px 7px"
              }}>
                {trendUp ? "+" : ""}{t > 0 ? "+" : ""}{(data[data.length-1][metric.key] - data[0][metric.key]).toFixed(1)}h
              </span>
            )}
          </div>
        </div>
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: metric.color,
          boxShadow: `0 0 10px ${metric.color}`,
          marginTop: 6
        }} />
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${metric.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={metric.color} stopOpacity={0.18} />
              <stop offset="95%" stopColor={metric.color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "#444", fontSize: 10, fontFamily: sys }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#333", fontSize: 10, fontFamily: sys }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,.06)", strokeWidth: 1 }} />
          <ReferenceLine y={metric.goal} stroke={metric.color} strokeDasharray="4 4" strokeOpacity={0.3} />
          <Area
            type="monotone" dataKey={metric.key}
            stroke={metric.color} strokeWidth={2}
            fill={`url(#grad-${metric.key})`}
            dot={{ fill: metric.color, r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: metric.color, stroke: "#0b0b14", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div style={{ fontSize: 10, color: "#333", fontFamily: sys, marginTop: 8, textAlign: "right" }}>
        — {metric.goalLabel}
      </div>
    </div>
  );
}

export default function Reports() {
  const [startDate, setStartDate] = useState("2026-03-10");
  const [endDate, setEndDate]   = useState("2026-03-22");
  const [applied, setApplied]   = useState({ start: "2026-03-10", end: "2026-03-22" });

  const filtered = useMemo(() =>
    rawData.filter(d => d.date >= applied.start && d.date <= applied.end),
    [applied]
  );

  const handleApply = () => setApplied({ start: startDate, end: endDate });

  const handleExport = () => {
    const headers = "Date,Day,Study (hrs),Sleep (hrs),Screen (hrs)\n";
    const rows = filtered.map(d => `${d.date},${d.day},${d.study},${d.sleep},${d.screen}`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = `lifetracker-${applied.start}-to-${applied.end}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
        input[type=date]::-webkit-calendar-picker-indicator { filter: invert(0.3); cursor: pointer; opacity: 0.5; }
        input[type=date]::-webkit-calendar-picker-indicator:hover { opacity: 1; }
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
          <div style={{ fontSize: 12, color: "#444" }}>Analytics</div>
        </div>

        <div style={{ padding: "28px 28px 48px", maxWidth: 760, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, fontFamily: sys }}>
              Performance insights
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#e8e8f0", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Analytics & Reports
            </h1>
          </div>

          {/* Date range filter */}
          <div style={{
            background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,.05)",
            borderRadius: 14, padding: "16px 20px", marginBottom: 20,
            display: "flex", alignItems: "flex-end", gap: 12, flexWrap: "wrap",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,.04)"
          }}>
            <div style={{ flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 6 }}>From</div>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} style={{
                width: "100%", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 8, padding: "8px 10px", color: "#ccc", fontSize: 13, fontFamily: sys, outline: "none"
              }} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 6 }}>To</div>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={{
                width: "100%", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 8, padding: "8px 10px", color: "#ccc", fontSize: 13, fontFamily: sys, outline: "none"
              }} />
            </div>
            <button onClick={handleApply} style={{
              padding: "9px 18px", background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
              border: "none", borderRadius: 10, color: "#fff",
              fontSize: 13, fontFamily: sys, fontWeight: 500, cursor: "pointer",
              boxShadow: "0 4px 16px rgba(124,58,237,.3)", transition: "box-shadow .2s",
              whiteSpace: "nowrap"
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 22px rgba(124,58,237,.5)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(124,58,237,.3)"}
            >
              Apply
            </button>
          </div>

          {/* Summary row */}
          {filtered.length > 0 && (
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              {metrics.map(m => (
                <StatPill
                  key={m.key}
                  label={m.label}
                  value={avg(filtered, m.key)}
                  color={m.color}
                  sub={`${filtered.length}d avg`}
                />
              ))}
              <div style={{
                background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)",
                borderRadius: 10, padding: "10px 14px", flex: 1, minWidth: 80
              }}>
                <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 4 }}>Range</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#666", fontFamily: sys }}>{filtered.length} days</div>
                <div style={{ fontSize: 10, color: "#333", fontFamily: sys, marginTop: 3 }}>{applied.start} – {applied.end}</div>
              </div>
            </div>
          )}

          {/* Charts */}
          {filtered.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
              {metrics.map(m => (
                <TrendChart key={m.key} metric={m} data={filtered} />
              ))}
            </div>
          ) : (
            <div style={{
              background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
              border: "1px solid rgba(255,255,255,.05)", borderRadius: 14,
              padding: "48px 20px", textAlign: "center", marginBottom: 24
            }}>
              <div style={{ fontSize: 13, color: "#444", fontFamily: sys }}>No data in selected range</div>
            </div>
          )}

          {/* Export */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={handleExport} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "11px 20px",
              background: "rgba(52,211,153,.08)", border: "1px solid rgba(52,211,153,.25)",
              borderRadius: 12, color: "#34d399",
              fontSize: 13, fontFamily: sys, fontWeight: 500, cursor: "pointer",
              transition: "all .2s"
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(52,211,153,.14)"; e.currentTarget.style.borderColor = "rgba(52,211,153,.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(52,211,153,.08)"; e.currentTarget.style.borderColor = "rgba(52,211,153,.25)"; }}
            >
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
              Download CSV
            </button>
          </div>

        </div>
      </div>
    </>
  );
}