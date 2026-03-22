import { useState, useEffect } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

function InputField({ label, sub, type = "text", value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <label style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys }}>
          {label}
        </label>
        {sub && <span style={{ fontSize: 11, color: "#444", fontFamily: sys }}>{sub}</span>}
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: "rgba(255,255,255,.04)",
          border: `1px solid ${focused ? "rgba(167,139,250,.45)" : "rgba(255,255,255,.08)"}`,
          borderRadius: 10, padding: "11px 14px",
          color: value ? "#e8e8f0" : "#333",
          fontSize: 14, fontFamily: sys, outline: "none",
          boxShadow: focused ? "0 0 0 3px rgba(167,139,250,.1)" : "none",
          transition: "border-color .2s, box-shadow .2s"
        }}
      />
    </div>
  );
}

function Avatar({ name }) {
  const initials = name
    ? name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "?";
  return (
    <div style={{
      width: 72, height: 72, borderRadius: 20,
      background: "linear-gradient(135deg, #7c3aed, #38bdf8)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 0 28px rgba(124,58,237,.4)",
      flexShrink: 0
    }}>
      <span style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: initials === "?" ? 28 : 22,
        color: "#fff", letterSpacing: "-0.02em"
      }}>
        {initials}
      </span>
    </div>
  );
}

export default function Profile() {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState("");
  const [status, setStatus] = useState(null); // null | "saved" | "deleted" | "confirm-delete"
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("lt_user"));
      if (saved) { setName(saved.name || ""); setEmail(saved.email || ""); setJoined(saved.joined || ""); }
    } catch {}
  }, []);

  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setDirty(true);
    setStatus(null);
  };

  const handleUpdate = () => {
    const joined_date = joined || new Date().toISOString().split("T")[0];
    localStorage.setItem("lt_user", JSON.stringify({ name, email, joined: joined_date }));
    if (!joined) setJoined(joined_date);
    setDirty(false);
    setStatus("saved");
    setTimeout(() => setStatus(null), 3000);
  };

  const handleDeleteConfirm = () => setStatus("confirm-delete");

  const handleDeleteFinal = () => {
    localStorage.removeItem("lt_user");
    setName(""); setEmail(""); setJoined("");
    setStatus("deleted");
    setDirty(false);
  };

  const handleCancelDelete = () => setStatus(null);

  const statsData = [
    { label: "Entries logged",  value: "13" },
    { label: "Streak",          value: "5 days" },
    { label: "Achievements",    value: "3 / 6" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
        input::placeholder { color: #333; }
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
          <div style={{ fontSize: 12, color: "#444" }}>Profile</div>
        </div>

        <div style={{ padding: "28px 28px 48px", maxWidth: 520, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, fontFamily: sys }}>
              Account
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#e8e8f0", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Your Profile
            </h1>
          </div>

          {/* Avatar + identity */}
          <div style={{
            background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,.05)",
            borderRadius: 14, padding: "20px 22px", marginBottom: 14,
            display: "flex", alignItems: "center", gap: 18,
            boxShadow: "0 4px 24px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)"
          }}>
            <Avatar name={name} />
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: name ? "#e8e8f0" : "#333", letterSpacing: "-0.01em" }}>
                {name || "Unnamed User"}
              </div>
              <div style={{ fontSize: 13, color: email ? "#666" : "#2e2e3a", fontFamily: sys, marginTop: 3 }}>
                {email || "no email set"}
              </div>
              {joined && (
                <div style={{ fontSize: 11, color: "#444", fontFamily: sys, marginTop: 4 }}>
                  Member since {joined}
                </div>
              )}
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
            {statsData.map(s => (
              <div key={s.label} style={{
                flex: 1, background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
                border: "1px solid rgba(255,255,255,.05)", borderRadius: 12,
                padding: "12px 14px",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,.04)"
              }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#e8e8f0" }}>{s.value}</div>
                <div style={{ fontSize: 10, color: "#444", fontFamily: sys, marginTop: 3, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Edit form */}
          <div style={{
            background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,.05)",
            borderRadius: 14, padding: "20px 22px", marginBottom: 14,
            boxShadow: "0 4px 24px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)"
          }}>
            <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 16 }}>
              Edit Info
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <InputField
                label="Full Name" sub="Displayed on your profile"
                value={name} onChange={handleChange(setName)}
                placeholder="e.g. Nishath"
              />
              <InputField
                label="Email Address" type="email" sub="For account recovery"
                value={email} onChange={handleChange(setEmail)}
                placeholder="e.g. you@example.com"
              />
            </div>

            {/* Status feedback */}
            {status === "saved" && (
              <div style={{
                marginTop: 14, background: "rgba(52,211,153,.08)", border: "1px solid rgba(52,211,153,.25)",
                borderRadius: 8, padding: "9px 14px", fontSize: 13, color: "#34d399",
                fontFamily: sys, display: "flex", alignItems: "center", gap: 8
              }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#34d399" }} />
                Profile saved successfully
              </div>
            )}

            <button onClick={handleUpdate} style={{
              marginTop: 16, width: "100%", padding: "12px 0",
              background: dirty
                ? "linear-gradient(135deg, #7c3aed, #a78bfa)"
                : "rgba(124,58,237,.12)",
              border: dirty ? "none" : "1px solid rgba(124,58,237,.2)",
              borderRadius: 11, color: dirty ? "#fff" : "#7c3aed",
              fontSize: 14, fontFamily: sys, fontWeight: 500,
              cursor: "pointer", transition: "all .2s", letterSpacing: "0.02em",
              boxShadow: dirty ? "0 4px 18px rgba(124,58,237,.35)" : "none"
            }}
              onMouseEnter={e => { if (dirty) e.currentTarget.style.boxShadow = "0 6px 24px rgba(124,58,237,.5)"; }}
              onMouseLeave={e => { if (dirty) e.currentTarget.style.boxShadow = "0 4px 18px rgba(124,58,237,.35)"; }}
            >
              Update Profile
            </button>
          </div>

          {/* Danger zone */}
          <div style={{
            background: "rgba(255,77,109,.04)",
            border: "1px solid rgba(255,77,109,.12)",
            borderRadius: 14, padding: "18px 22px"
          }}>
            <div style={{ fontSize: 11, color: "#ff4d6d", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 6, opacity: 0.7 }}>
              Danger Zone
            </div>
            <div style={{ fontSize: 13, color: "#555", fontFamily: sys, marginBottom: 14, lineHeight: 1.5 }}>
              Deleting your account removes all stored data permanently. This action cannot be undone.
            </div>

            {status === "confirm-delete" ? (
              <div>
                <div style={{
                  background: "rgba(255,77,109,.08)", border: "1px solid rgba(255,77,109,.25)",
                  borderRadius: 9, padding: "10px 14px", fontSize: 13, color: "#ff4d6d",
                  fontFamily: sys, marginBottom: 12
                }}>
                  Are you sure? This is permanent.
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={handleDeleteFinal} style={{
                    flex: 1, padding: "10px 0",
                    background: "rgba(255,77,109,.15)", border: "1px solid rgba(255,77,109,.35)",
                    borderRadius: 10, color: "#ff4d6d",
                    fontSize: 13, fontFamily: sys, fontWeight: 600, cursor: "pointer", transition: "all .2s"
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,77,109,.25)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,77,109,.15)"; }}
                  >
                    Yes, delete everything
                  </button>
                  <button onClick={handleCancelDelete} style={{
                    padding: "10px 18px",
                    background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 10, color: "#666",
                    fontSize: 13, fontFamily: sys, cursor: "pointer", transition: "all .2s"
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = "#ccc"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "#666"; }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : status === "deleted" ? (
              <div style={{
                background: "rgba(255,77,109,.06)", border: "1px solid rgba(255,77,109,.2)",
                borderRadius: 9, padding: "10px 14px", fontSize: 13, color: "#ff4d6d",
                fontFamily: sys, display: "flex", alignItems: "center", gap: 8
              }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#ff4d6d" }} />
                Account data cleared
              </div>
            ) : (
              <button onClick={handleDeleteConfirm} style={{
                padding: "10px 18px",
                background: "transparent", border: "1px solid rgba(255,77,109,.2)",
                borderRadius: 10, color: "#ff4d6d",
                fontSize: 13, fontFamily: sys, cursor: "pointer", transition: "all .2s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,77,109,.08)"; e.currentTarget.style.borderColor = "rgba(255,77,109,.35)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,77,109,.2)"; }}
              >
                Delete Account
              </button>
            )}
          </div>

        </div>
      </div>
    </>
  );
}