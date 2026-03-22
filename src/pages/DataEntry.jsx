import { useState } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const fields = [
  {
    name: "study",
    label: "Study Hours",
    sub: "How long did you study today?",
    color: "#a78bfa",
    max: 16,
    placeholder: "0",
  },
  {
    name: "sleep",
    label: "Sleep Hours",
    sub: "Hours of sleep last night",
    color: "#38bdf8",
    max: 12,
    placeholder: "0",
  },
  {
    name: "screen",
    label: "Screen Time",
    sub: "Total screen usage today",
    color: "#ff4d6d",
    max: 16,
    placeholder: "0",
  },
];

function ProgressArc({ value, max, color }) {
  const pct = Math.min((parseFloat(value) || 0) / max, 1);
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;

  return (
    <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: "rotate(-90deg)" }}>
      <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
      <circle
        cx="36" cy="36" r={r} fill="none"
        stroke={color} strokeWidth="5"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        style={{ transition: "stroke-dasharray .4s cubic-bezier(.4,0,.2,1)", filter: `drop-shadow(0 0 6px ${color}88)` }}
      />
    </svg>
  );
}

function NumberField({ field, value, onChange }) {
  const num = parseFloat(value) || 0;
  const pct = Math.round(Math.min((num / field.max) * 100, 100));

  return (
    <div style={{
      background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
      border: `1px solid ${value ? field.color + "33" : "rgba(255,255,255,.06)"}`,
      borderRadius: 14, padding: "18px 20px",
      display: "flex", alignItems: "center", gap: 16,
      transition: "border-color .2s, box-shadow .2s",
      boxShadow: value ? `0 0 0 0px ${field.color}22, inset 0 1px 0 rgba(255,255,255,.04)` : "inset 0 1px 0 rgba(255,255,255,.04)",
    }}
      onFocusCapture={e => {
        e.currentTarget.style.borderColor = field.color + "55";
        e.currentTarget.style.boxShadow = `0 0 0 3px ${field.color}18, inset 0 1px 0 rgba(255,255,255,.04)`;
      }}
      onBlurCapture={e => {
        e.currentTarget.style.borderColor = value ? field.color + "33" : "rgba(255,255,255,.06)";
        e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,.04)";
      }}
    >
      {/* Arc */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <ProgressArc value={value} max={field.max} color={field.color} />
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 11, fontWeight: 600, color: value ? field.color : "#444",
          fontFamily: sys, transition: "color .2s"
        }}>
          {pct}%
        </div>
      </div>

      {/* Labels + Input */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 3 }}>
          {field.label}
        </div>
        <div style={{ fontSize: 12, color: "#444", fontFamily: sys, marginBottom: 8 }}>
          {field.sub}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <input
            type="number"
            name={field.name}
            value={value}
            onChange={onChange}
            placeholder={field.placeholder}
            min="0"
            max={field.max}
            step="0.5"
            required
            style={{
              background: "transparent",
              border: "none", outline: "none",
              fontSize: 28, fontWeight: 800,
              fontFamily: "'Syne', sans-serif",
              color: value ? "#e8e8f0" : "#333",
              width: 72, letterSpacing: "-0.02em",
              MozAppearance: "textfield",
            }}
          />
          <span style={{ fontSize: 13, color: "#555", fontFamily: sys }}>hrs</span>
          <span style={{ fontSize: 11, color: "#333", fontFamily: sys, marginLeft: 4 }}>/ {field.max}h max</span>
        </div>
      </div>
    </div>
  );
}

export default function DataEntry() {
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    study: "",
    sleep: "",
    screen: "",
  });
  const [status, setStatus] = useState(null); // null | "success" | "error"

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if ([form.study, form.sleep, form.screen].some(v => parseFloat(v) < 0)) {
      setStatus("error");
      return;
    }
    console.log("Saved:", form);
    setStatus("success");
    setForm({ ...form, study: "", sleep: "", screen: "" });
  };

  const handleReset = () => {
    setForm({ date: new Date().toISOString().split("T")[0], study: "", sleep: "", screen: "" });
    setStatus(null);
  };

  const filled = form.study && form.sleep && form.screen;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        input[type=number] { -moz-appearance: textfield; }
        input[type=date]::-webkit-calendar-picker-indicator {
          filter: invert(0.3); cursor: pointer; opacity: 0.6;
        }
        input[type=date]::-webkit-calendar-picker-indicator:hover { opacity: 1; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#0b0b14",
        display: "flex", flexDirection: "column",
        fontFamily: sys, color: "#ccc"
      }}>

        {/* NAV — matches Dashboard */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "18px 28px", borderBottom: "1px solid rgba(255,255,255,.05)",
          backdropFilter: "blur(10px)", background: "rgba(11,11,20,.85)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #7c3aed, #38bdf8)", boxShadow: "0 0 20px rgba(124,58,237,.4)" }} />
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: "#e8e8f0", letterSpacing: "-0.02em" }}>LifeTracker</span>
          </div>
          <div style={{ fontSize: 12, color: "#444", fontFamily: sys }}>Daily Entry</div>
        </div>

        {/* BODY */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 20px" }}>
          <div style={{ width: "100%", maxWidth: 480 }}>

            {/* Header */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 6 }}>
                Log your day
              </div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#e8e8f0", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                Daily Habit Entry
              </h1>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>

              {/* DATE FIELD */}
              <div style={{
                background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
                border: "1px solid rgba(255,255,255,.06)",
                borderRadius: 14, padding: "14px 20px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                transition: "border-color .2s, box-shadow .2s",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,.04)"
              }}
                onFocusCapture={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.15)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(255,255,255,.04), inset 0 1px 0 rgba(255,255,255,.04)"; }}
                onBlurCapture={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.06)"; e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,.04)"; }}
              >
                <div>
                  <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 4 }}>Date</div>
                  <div style={{ fontSize: 12, color: "#444", fontFamily: sys }}>Select the entry date</div>
                </div>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  style={{
                    background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 8, padding: "7px 10px",
                    color: "#ccc", fontSize: 13, fontFamily: sys,
                    outline: "none", cursor: "pointer"
                  }}
                />
              </div>

              {/* NUMBER FIELDS */}
              {fields.map(field => (
                <NumberField
                  key={field.name}
                  field={field}
                  value={form[field.name]}
                  onChange={handleChange}
                />
              ))}

              {/* STATUS */}
              {status === "success" && (
                <div style={{
                  background: "rgba(52,211,153,.08)", border: "1px solid rgba(52,211,153,.25)",
                  borderRadius: 10, padding: "10px 16px", fontSize: 13,
                  color: "#34d399", fontFamily: sys, display: "flex", alignItems: "center", gap: 8
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
                  Data saved successfully for {form.date}
                </div>
              )}
              {status === "error" && (
                <div style={{
                  background: "rgba(255,77,109,.08)", border: "1px solid rgba(255,77,109,.25)",
                  borderRadius: 10, padding: "10px 16px", fontSize: 13,
                  color: "#ff4d6d", fontFamily: sys, display: "flex", alignItems: "center", gap: 8
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff4d6d" }} />
                  Values cannot be negative
                </div>
              )}

              {/* ACTIONS */}
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button type="submit" style={{
                  flex: 1, padding: "13px 0",
                  background: filled
                    ? "linear-gradient(135deg, #7c3aed, #a78bfa)"
                    : "rgba(124,58,237,.15)",
                  border: filled ? "none" : "1px solid rgba(124,58,237,.25)",
                  borderRadius: 12, color: filled ? "#fff" : "#7c3aed",
                  fontSize: 14, fontWeight: 500, fontFamily: sys,
                  cursor: "pointer", transition: "all .2s", letterSpacing: "0.02em",
                  boxShadow: filled ? "0 4px 20px rgba(124,58,237,.35)" : "none"
                }}
                  onMouseEnter={e => { if (filled) e.currentTarget.style.boxShadow = "0 8px 28px rgba(124,58,237,.5)"; }}
                  onMouseLeave={e => { if (filled) e.currentTarget.style.boxShadow = "0 4px 20px rgba(124,58,237,.35)"; }}
                >
                  Save Entry
                </button>

                <button type="button" onClick={handleReset} style={{
                  padding: "13px 20px",
                  background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)",
                  borderRadius: 12, color: "#555",
                  fontSize: 14, fontFamily: sys,
                  cursor: "pointer", transition: "all .2s"
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.07)"; e.currentTarget.style.color = "#888"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.04)"; e.currentTarget.style.color = "#555"; }}
                >
                  Reset
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}