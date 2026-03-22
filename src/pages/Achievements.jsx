import { useState } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const achievements = [
  {
    id: 1,
    name: "Consistency King",
    description: "Studied 5 days in a row without missing a session",
    date: "2026-03-20",
    category: "Study",
    color: "#a78bfa",
    rarity: "Rare",
    unlocked: true,
  },
  {
    id: 2,
    name: "Sleep Master",
    description: "Maintained 7+ hours of sleep for 3 consecutive days",
    date: "2026-03-18",
    category: "Sleep",
    color: "#38bdf8",
    rarity: "Common",
    unlocked: true,
  },
  {
    id: 3,
    name: "Focus Mode",
    description: "Kept screen time below 3 hours in a single day",
    date: "2026-03-15",
    category: "Screen",
    color: "#34d399",
    rarity: "Common",
    unlocked: true,
  },
  {
    id: 4,
    name: "Iron Discipline",
    description: "Complete a full week with all habits on target",
    date: null,
    category: "Study",
    color: "#fbbf24",
    rarity: "Epic",
    unlocked: false,
    progress: 5,
    total: 7,
  },
  {
    id: 5,
    name: "Deep Rest",
    description: "Log 8+ hours of sleep for 7 days straight",
    date: null,
    category: "Sleep",
    color: "#38bdf8",
    rarity: "Rare",
    unlocked: false,
    progress: 3,
    total: 7,
  },
  {
    id: 6,
    name: "Digital Detox",
    description: "Stay under 2 hours of screen time for 5 days",
    date: null,
    category: "Screen",
    color: "#ff4d6d",
    rarity: "Epic",
    unlocked: false,
    progress: 1,
    total: 5,
  },
];

const rarity = {
  Common: { color: "#888",    bg: "rgba(136,136,136,.08)", border: "rgba(136,136,136,.2)" },
  Rare:   { color: "#38bdf8", bg: "rgba(56,189,248,.08)",  border: "rgba(56,189,248,.2)"  },
  Epic:   { color: "#a78bfa", bg: "rgba(167,139,250,.08)", border: "rgba(167,139,250,.2)" },
};

const iconMap = {
  Study:  "S",
  Sleep:  "Z",
  Screen: "F",
};

function BadgeIcon({ category, color, size = 52, unlocked }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      background: unlocked ? `${color}18` : "rgba(255,255,255,.04)",
      border: `1px solid ${unlocked ? color + "35" : "rgba(255,255,255,.07)"}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, position: "relative",
      boxShadow: unlocked ? `0 0 18px ${color}22` : "none",
      transition: "box-shadow .3s"
    }}>
      <span style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: size * 0.38, color: unlocked ? color : "#333",
        letterSpacing: "-0.02em", userSelect: "none"
      }}>
        {iconMap[category]}
      </span>
      {!unlocked && (
        <div style={{
          position: "absolute", inset: 0, borderRadius: size * 0.28,
          background: "rgba(11,11,20,.55)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            width: 14, height: 14, borderRadius: "50%",
            border: "2px solid #333",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#333" }} />
          </div>
        </div>
      )}
    </div>
  );
}

function AchievementCard({ ach }) {
  const [hov, setHov] = useState(false);
  const r = rarity[ach.rarity];
  const relDate = ach.date ? (() => {
    const diff = Math.round((new Date() - new Date(ach.date)) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return `${diff}d ago`;
  })() : null;

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
        border: `1px solid ${ach.unlocked && hov ? ach.color + "33" : "rgba(255,255,255,.05)"}`,
        borderRadius: 14, padding: "18px 20px",
        display: "flex", gap: 16, alignItems: "flex-start",
        transition: "transform .2s, border-color .2s, box-shadow .2s",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hov && ach.unlocked
          ? `0 8px 32px rgba(0,0,0,.4), 0 0 0 1px ${ach.color}22`
          : "0 4px 20px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.04)",
        opacity: ach.unlocked ? 1 : 0.75,
        cursor: "default", position: "relative", overflow: "hidden"
      }}
    >
      {/* Glow */}
      {ach.unlocked && (
        <div style={{
          position: "absolute", top: -20, right: -20, width: 80, height: 80,
          background: ach.color, borderRadius: "50%",
          opacity: hov ? 0.08 : 0.04, filter: "blur(24px)",
          transition: "opacity .3s", pointerEvents: "none"
        }} />
      )}

      <BadgeIcon category={ach.category} color={ach.color} unlocked={ach.unlocked} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
            color: ach.unlocked ? "#e8e8f0" : "#555", letterSpacing: "-0.01em"
          }}>
            {ach.name}
          </span>
          <span style={{
            fontSize: 10, fontWeight: 600, fontFamily: sys,
            color: r.color, background: r.bg, border: `1px solid ${r.border}`,
            borderRadius: 5, padding: "2px 7px", letterSpacing: "0.06em", textTransform: "uppercase"
          }}>
            {ach.rarity}
          </span>
        </div>

        <div style={{ fontSize: 13, color: ach.unlocked ? "#666" : "#3a3a4a", fontFamily: sys, marginBottom: 8, lineHeight: 1.4 }}>
          {ach.description}
        </div>

        {ach.unlocked ? (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#34d399" }} />
            <span style={{ fontSize: 11, color: "#34d399", fontFamily: sys, fontWeight: 500 }}>Unlocked</span>
            <span style={{ fontSize: 11, color: "#333", fontFamily: sys }}>·</span>
            <span style={{ fontSize: 11, color: "#444", fontFamily: sys }}>{ach.date}</span>
            <span style={{ fontSize: 11, color: "#333", fontFamily: sys }}>·</span>
            <span style={{ fontSize: 11, color: "#555", fontFamily: sys }}>{relDate}</span>
          </div>
        ) : (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: "#444", fontFamily: sys }}>Progress</span>
              <span style={{ fontSize: 11, color: "#555", fontFamily: sys, fontWeight: 600 }}>
                {ach.progress} / {ach.total}
              </span>
            </div>
            <div style={{ height: 4, background: "rgba(255,255,255,.06)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 2,
                width: `${(ach.progress / ach.total) * 100}%`,
                background: `linear-gradient(90deg, ${ach.color}88, ${ach.color})`,
                transition: "width 1s cubic-bezier(.4,0,.2,1)"
              }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Achievements() {
  const [tab, setTab] = useState("All");
  const tabs = ["All", "Unlocked", "Locked"];

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  const filtered = achievements.filter(a => {
    if (tab === "Unlocked") return a.unlocked;
    if (tab === "Locked") return !a.unlocked;
    return true;
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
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
          <div style={{ fontSize: 12, color: "#444" }}>Achievements</div>
        </div>

        <div style={{ padding: "28px 28px 48px", maxWidth: 600, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, fontFamily: sys }}>
              Habit milestones
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#e8e8f0", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 10 }}>
              Achievements
            </h1>

            {/* Progress bar */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 5, background: "rgba(255,255,255,.06)", borderRadius: 3, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 3,
                  width: `${(unlockedCount / totalCount) * 100}%`,
                  background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
                  boxShadow: "0 0 8px rgba(167,139,250,.4)",
                  transition: "width 1s cubic-bezier(.4,0,.2,1)"
                }} />
              </div>
              <span style={{ fontSize: 12, color: "#555", fontFamily: sys, whiteSpace: "nowrap" }}>
                <span style={{ color: "#a78bfa", fontWeight: 600 }}>{unlockedCount}</span> / {totalCount} unlocked
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div style={{
            display: "flex", gap: 2, marginBottom: 20,
            background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)",
            borderRadius: 10, padding: 3, width: "fit-content"
          }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: "7px 18px", borderRadius: 8, border: "none",
                background: tab === t ? "rgba(255,255,255,.07)" : "transparent",
                color: tab === t ? "#e8e8f0" : "#555",
                fontSize: 12, fontFamily: sys, fontWeight: tab === t ? 600 : 400,
                cursor: "pointer", transition: "all .15s"
              }}>
                {t}
                {t === "Unlocked" && (
                  <span style={{
                    marginLeft: 6, fontSize: 10, fontWeight: 700,
                    color: "#34d399", background: "rgba(52,211,153,.12)",
                    border: "1px solid rgba(52,211,153,.2)",
                    borderRadius: 4, padding: "1px 5px"
                  }}>{unlockedCount}</span>
                )}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map(a => <AchievementCard key={a.id} ach={a} />)}
          </div>

        </div>
      </div>
    </>
  );
}