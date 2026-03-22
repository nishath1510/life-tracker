import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Replace missing external Navbar with a small local Navbar component
function Navbar() {
  const [now] = useState(new Date());
  const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "18px 28px", borderBottom: "1px solid rgba(255,255,255,.05)",
      backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 100,
      background: "rgba(11,11,20,.85)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #7c3aed, #38bdf8)", boxShadow: "0 0 20px rgba(124,58,237,.4)" }} />
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: "#e8e8f0", letterSpacing: "-0.02em" }}>LifeTracker</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontSize: 12, color: "#444", letterSpacing: "0.05em", fontVariantNumeric: "tabular-nums" }}>
          {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </div>
        <button className="btn-ghost">Profile</button>
        <button className="btn-ghost" style={{ color: "#ff4d6d", borderColor: "rgba(255,77,109,.2)" }}>Logout</button>
      </div>
    </div>
  );
}

const studyData = [
  { day: "Mon", study: 3.5, sleep: 7, screen: 4 },
  { day: "Tue", study: 5, sleep: 6.5, screen: 3 },
  { day: "Wed", study: 2, sleep: 8, screen: 6 },
  { day: "Thu", study: 6, sleep: 7.5, screen: 2 },
  { day: "Fri", study: 4.5, sleep: 6, screen: 5 },
  { day: "Sat", study: 1.5, sleep: 9, screen: 7 },
  { day: "Sun", study: 4, sleep: 7, screen: 5 },
];

const maxVal = 10;
const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

function MiniBar({ value, color, max = maxVal }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, background: "rgba(255,255,255,0.07)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3, transition: "width 1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
      <span style={{ fontSize: 11, color: "#888", minWidth: 28, textAlign: "right", fontFamily: sys }}>{value}h</span>
    </div>
  );
}

function WeeklyChart() {
  const [hovered, setHovered] = useState(null);
  const chartH = 120;

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, minWidth: 340, height: chartH + 32 }}>
        {studyData.map((d, i) => {
          const isHov = hovered === i;
          const today = i === 6;
          return (
            <div key={d.day} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", transition: "transform .2s", transform: isHov ? "translateY(-4px)" : "translateY(0)" }}>
              <div style={{
                opacity: isHov ? 1 : 0, transition: "opacity .2s",
                background: "#1a1a2e", border: "1px solid #2a2a4a",
                borderRadius: 8, padding: "6px 10px", fontSize: 11,
                color: "#ccc", whiteSpace: "nowrap", position: "absolute",
                transform: "translateY(-80px)", zIndex: 10,
                boxShadow: "0 8px 24px rgba(0,0,0,.5)", fontFamily: sys
              }}>
                Study {d.study}h · Sleep {d.sleep}h · Screen {d.screen}h
              </div>

              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 2, height: chartH, justifyContent: "flex-end" }}>
                {[
                  { val: d.screen, color: "#ff4d6d" },
                  { val: d.sleep, color: "#38bdf8" },
                  { val: d.study, color: "#a78bfa" },
                ].map((bar, bi) => (
                  <div key={bi} style={{
                    width: "100%",
                    height: `${(bar.val / maxVal) * chartH * 0.42}px`,
                    background: bar.color,
                    borderRadius: bi === 0 ? "0 0 4px 4px" : bi === 2 ? "4px 4px 0 0" : 0,
                    opacity: isHov ? 1 : today ? 1 : 0.65,
                    transition: "opacity .2s, height .8s cubic-bezier(.4,0,.2,1)",
                    boxShadow: isHov ? `0 0 12px ${bar.color}88` : "none"
                  }} />
                ))}
              </div>

              <span style={{ fontSize: 11, fontWeight: today ? 700 : 400, color: today ? "#a78bfa" : "#555", letterSpacing: "0.04em", fontFamily: sys }}>{d.day}</span>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        {[{ color: "#a78bfa", label: "Study" }, { color: "#38bdf8", label: "Sleep" }, { color: "#ff4d6d", label: "Screen" }].map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: l.color }} />
            <span style={{ fontSize: 11, color: "#555", fontFamily: sys }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, color, sub, data }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);

  return (
    <div style={{
      background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
      border: `1px solid ${color}22`, borderRadius: 16, padding: "20px 22px",
      display: "flex", flexDirection: "column", gap: 12,
      position: "relative", overflow: "hidden",
      boxShadow: `0 4px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)`,
      transition: "transform .2s, box-shadow .2s", cursor: "default"
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = `0 8px 40px rgba(0,0,0,.5), 0 0 0 1px ${color}44, inset 0 1px 0 rgba(255,255,255,.06)`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = `0 4px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)`;
      }}
    >
      <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, background: color, borderRadius: "50%", opacity: 0.06, filter: "blur(30px)" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4, fontFamily: sys }}>
            {label}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "#e8e8f0", fontFamily: "'Syne', sans-serif", lineHeight: 1, letterSpacing: "-0.02em" }}>{value}</span>
            <span style={{ fontSize: 14, color: "#666", fontFamily: sys }}>{unit}</span>
          </div>
          <div style={{ fontSize: 11, color: color, marginTop: 4, fontFamily: sys }}>{sub}</div>
        </div>

        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: `${color}18`, border: `1px solid ${color}30`,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: color, opacity: 0.85, boxShadow: `0 0 10px ${color}` }} />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {data.map((d, i) => (
          <MiniBar key={i} value={d.val} color={`${color}${mounted ? "cc" : "44"}`} />
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const greeting = time.getHours() < 12 ? "Good morning" : time.getHours() < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
        .btn-primary-life {
          background: linear-gradient(135deg, #7c3aed, #a78bfa);
          border: none; color: #fff; border-radius: 12px;
          padding: 13px 20px; font-family: ${sys};
          font-weight: 500; font-size: 14px; cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          transition: all .2s; letter-spacing: 0.02em;
          box-shadow: 0 4px 20px rgba(124,58,237,.35);
        }
        .btn-primary-life:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(124,58,237,.5); }
        .btn-warn-life {
          background: rgba(251,191,36,.08);
          border: 1px solid rgba(251,191,36,.25);
          color: #fbbf24; border-radius: 12px;
          padding: 13px 20px; font-family: ${sys};
          font-weight: 500; font-size: 14px; cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          transition: all .2s; letter-spacing: 0.02em;
        }
        .btn-warn-life:hover { background: rgba(251,191,36,.14); border-color: rgba(251,191,36,.5); transform: translateY(-2px); }
        .btn-ghost {
          background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08);
          color: #888; border-radius: 10px; padding: 8px 16px;
          font-family: ${sys}; font-size: 13px; cursor: pointer; transition: all .2s;
        }
        .btn-ghost:hover { background: rgba(255,255,255,.09); color: #ccc; }
        .pulse { animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#0b0b14", fontFamily: sys, color: "#ccc", padding: "0 0 32px" }}>

        {/* NAV */}
        <Navbar />

        <div style={{ padding: "28px 28px 0" }}>

          {/* GREETING */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 12, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {greeting} ·&nbsp;
              <span style={{ color: "#a78bfa" }}>{time.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</span>
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#e8e8f0", letterSpacing: "-0.03em", marginTop: 4, lineHeight: 1.1 }}>
              Your day, at a glance.
            </h1>
          </div>

          {/* ALERT */}
          <div style={{
            background: "rgba(251,191,36,.06)", border: "1px solid rgba(251,191,36,.18)",
            borderRadius: 10, padding: "10px 16px", marginBottom: 24,
            display: "flex", alignItems: "center", gap: 10, fontSize: 13
          }}>
            <div className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#fbbf24", flexShrink: 0 }} />
            <span style={{ color: "#999" }}>Screen time is</span>
            <span style={{ color: "#fbbf24", fontWeight: 600 }}>above your 4h daily goal</span>
            <span style={{ color: "#555" }}>· Consider a break</span>
          </div>

          {/* CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginBottom: 24 }}>
            <StatCard label="Study Hours Today" value="4" unit="hrs" color="#a78bfa" sub="↑ 30min vs yesterday"
              data={[{ val: 3.5 }, { val: 5 }, { val: 2 }, { val: 6 }, { val: 4.5 }, { val: 1.5 }, { val: 4 }]} />
            <StatCard label="Sleep Last Night" value="7" unit="hrs" color="#38bdf8" sub="On target · 7–8h goal"
              data={[{ val: 7 }, { val: 6.5 }, { val: 8 }, { val: 7.5 }, { val: 6 }, { val: 9 }, { val: 7 }]} />
            <StatCard label="Screen Time" value="5" unit="hrs" color="#ff4d6d" sub="↑ 1h over limit"
              data={[{ val: 4 }, { val: 3 }, { val: 6 }, { val: 2 }, { val: 5 }, { val: 7 }, { val: 5 }]} />
          </div>

          {/* CHART */}
          <div style={{
            background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,.05)", borderRadius: 16,
            padding: "22px 22px 18px", marginBottom: 20,
            boxShadow: "0 4px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em" }}>Weekly Overview</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "#e8e8f0", marginTop: 2 }}>Mar 16 – Mar 22</div>
              </div>
              <div style={{ fontSize: 11, color: "#38bdf8", background: "rgba(56,189,248,.1)", border: "1px solid rgba(56,189,248,.2)", borderRadius: 6, padding: "4px 10px" }}>
                This Week
              </div>
            </div>
            <WeeklyChart />
          </div>

          {/* ACTIONS */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => navigate("/dataentry")} className="btn-primary-life" style={{ flex: 1, minWidth: 160, justifyContent: "center" }}>
              + Add Today's Data
            </button>
            <button onClick={() => navigate("/alerts")} className="btn-warn-life" style={{ flex: 1, minWidth: 160, justifyContent: "center" }}>
              View Alerts
              <span style={{ background: "#fbbf24", color: "#0b0b14", borderRadius: 10, fontSize: 10, fontWeight: 700, padding: "1px 6px", marginLeft: 4 }}>2</span>
            </button>
          </div>

        </div>
      </div>
    </>
  );
}