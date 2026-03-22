import { useState } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

function InputField({ label, type = "text", value, onChange, placeholder, hint }) {
  const [focused, setFocused] = useState(false);
  const [show, setShow] = useState(false);
  const isPass = type === "password";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <label style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys }}>
          {label}
        </label>
        {hint && <span style={{ fontSize: 11, color: "#444", fontFamily: sys }}>{hint}</span>}
      </div>
      <div style={{ position: "relative" }}>
        <input
          type={isPass && !show ? "password" : "text"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%", background: "rgba(255,255,255,.04)",
            border: `1px solid ${focused ? "rgba(167,139,250,.5)" : "rgba(255,255,255,.08)"}`,
            borderRadius: 10, padding: isPass ? "11px 40px 11px 14px" : "11px 14px",
            color: value ? "#e8e8f0" : "#333", fontSize: 14,
            fontFamily: sys, outline: "none",
            boxShadow: focused ? "0 0 0 3px rgba(167,139,250,.1)" : "none",
            transition: "border-color .2s, box-shadow .2s"
          }}
        />
        {isPass && (
          <button type="button" onClick={() => setShow(s => !s)} style={{
            position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer", padding: 0,
            color: show ? "#a78bfa" : "#444", fontSize: 11, fontFamily: sys,
            textTransform: "uppercase", letterSpacing: "0.06em", transition: "color .2s"
          }}>
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Auth() {
  const [mode, setMode]           = useState("login"); // "login" | "register"
  const [username, setUsername]   = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [status, setStatus]       = useState(null); // null | {type, msg}
  const [loading, setLoading]     = useState(false);

  const reset = () => { setUsername(""); setEmail(""); setPassword(""); setStatus(null); };

  const switchMode = (m) => { setMode(m); reset(); };

  const simulate = (fn) => {
    setLoading(true);
    setTimeout(() => { setLoading(false); fn(); }, 600);
  };

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      setStatus({ type: "error", msg: "Please fill in all fields" }); return;
    }
    simulate(() => {
      try {
        const users = JSON.parse(localStorage.getItem("lt_users")) || [];
        const match = users.find(u => u.username === username && u.password === password);
        if (match) {
          localStorage.setItem("lt_loggedIn", JSON.stringify(match));
          setStatus({ type: "success", msg: `Welcome back, ${match.username}` });
        } else {
          setStatus({ type: "error", msg: "Invalid username or password" });
        }
      } catch { setStatus({ type: "error", msg: "Something went wrong" }); }
    });
  };

  const handleRegister = () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      setStatus({ type: "error", msg: "Please fill in all fields" }); return;
    }
    if (password.length < 6) {
      setStatus({ type: "error", msg: "Password must be at least 6 characters" }); return;
    }
    simulate(() => {
      try {
        const users = JSON.parse(localStorage.getItem("lt_users")) || [];
        if (users.find(u => u.username === username)) {
          setStatus({ type: "error", msg: "Username already taken" }); return;
        }
        users.push({ username, email, password, joined: new Date().toISOString().split("T")[0] });
        localStorage.setItem("lt_users", JSON.stringify(users));
        setStatus({ type: "success", msg: "Account created — you can now log in" });
        setTimeout(() => switchMode("login"), 1400);
      } catch { setStatus({ type: "error", msg: "Something went wrong" }); }
    });
  };

  const canSubmit = mode === "login"
    ? username.trim() && password.trim()
    : username.trim() && email.trim() && password.trim();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        input::placeholder { color: #2a2a3a; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#0b0b14",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "24px 20px", fontFamily: sys, color: "#ccc",
        position: "relative", overflow: "hidden"
      }}>

        {/* Background glows */}
        <div style={{ position: "fixed", top: "15%", left: "20%", width: 340, height: 340, background: "#7c3aed", borderRadius: "50%", opacity: 0.04, filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ position: "fixed", bottom: "20%", right: "15%", width: 280, height: 280, background: "#38bdf8", borderRadius: "50%", opacity: 0.04, filter: "blur(80px)", pointerEvents: "none" }} />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg, #7c3aed, #38bdf8)", boxShadow: "0 0 24px rgba(124,58,237,.45)" }} />
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#e8e8f0", letterSpacing: "-0.02em" }}>LifeTracker</span>
        </div>

        {/* Card */}
        <div style={{
          width: "100%", maxWidth: 420,
          background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
          border: "1px solid rgba(255,255,255,.06)",
          borderRadius: 18, padding: "32px 30px",
          boxShadow: "0 24px 64px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.05)",
          animation: "fadeIn .35s ease"
        }}>

          {/* Mode toggle */}
          <div style={{
            display: "flex", gap: 2, marginBottom: 28,
            background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)",
            borderRadius: 11, padding: 3
          }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => switchMode(m)} style={{
                flex: 1, padding: "9px 0", borderRadius: 9, border: "none",
                background: mode === m ? "rgba(255,255,255,.08)" : "transparent",
                color: mode === m ? "#e8e8f0" : "#555",
                fontSize: 13, fontFamily: sys, fontWeight: mode === m ? 600 : 400,
                cursor: "pointer", transition: "all .18s",
                letterSpacing: "0.01em",
                textTransform: "capitalize"
              }}>
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {/* Heading */}
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#e8e8f0", letterSpacing: "-0.02em", marginBottom: 5 }}>
              {mode === "login" ? "Welcome back" : "Get started"}
            </h1>
            <p style={{ fontSize: 13, color: "#444", fontFamily: sys }}>
              {mode === "login"
                ? "Sign in to continue tracking your habits"
                : "Create your account to start tracking"}
            </p>
          </div>

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
            <InputField
              label="Username" value={username}
              onChange={e => { setUsername(e.target.value); setStatus(null); }}
              placeholder="e.g. nishath"
            />
            {mode === "register" && (
              <InputField
                label="Email" type="email" value={email}
                onChange={e => { setEmail(e.target.value); setStatus(null); }}
                placeholder="e.g. you@example.com"
              />
            )}
            <InputField
              label="Password" type="password" value={password}
              onChange={e => { setPassword(e.target.value); setStatus(null); }}
              placeholder={mode === "register" ? "Min. 6 characters" : "Enter your password"}
              hint={mode === "register" && password.length > 0 ? `${password.length} chars` : null}
            />
          </div>

          {/* Status */}
          {status && (
            <div style={{
              marginBottom: 16,
              background: status.type === "success" ? "rgba(52,211,153,.08)" : "rgba(255,77,109,.08)",
              border: `1px solid ${status.type === "success" ? "rgba(52,211,153,.25)" : "rgba(255,77,109,.25)"}`,
              borderRadius: 9, padding: "10px 14px",
              display: "flex", alignItems: "center", gap: 8,
              fontSize: 13, color: status.type === "success" ? "#34d399" : "#ff4d6d",
              fontFamily: sys, animation: "fadeIn .2s ease"
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: status.type === "success" ? "#34d399" : "#ff4d6d", flexShrink: 0 }} />
              {status.msg}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={mode === "login" ? handleLogin : handleRegister}
            disabled={loading}
            style={{
              width: "100%", padding: "13px 0",
              background: canSubmit && !loading
                ? "linear-gradient(135deg, #7c3aed, #a78bfa)"
                : "rgba(124,58,237,.12)",
              border: canSubmit ? "none" : "1px solid rgba(124,58,237,.18)",
              borderRadius: 11, color: canSubmit ? "#fff" : "#7c3aed",
              fontSize: 14, fontFamily: sys, fontWeight: 500,
              cursor: canSubmit && !loading ? "pointer" : "default",
              transition: "all .2s", letterSpacing: "0.02em",
              boxShadow: canSubmit && !loading ? "0 4px 20px rgba(124,58,237,.35)" : "none",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8
            }}
            onMouseEnter={e => { if (canSubmit && !loading) e.currentTarget.style.boxShadow = "0 6px 28px rgba(124,58,237,.5)"; }}
            onMouseLeave={e => { if (canSubmit && !loading) e.currentTarget.style.boxShadow = "0 4px 20px rgba(124,58,237,.35)"; }}
          >
            {loading ? (
              <>
                <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid rgba(255,255,255,.3)", borderTopColor: "#fff", animation: "spin .6s linear infinite" }} />
                <span style={{ fontSize: 13 }}>{mode === "login" ? "Signing in..." : "Creating account..."}</span>
              </>
            ) : (
              mode === "login" ? "Sign In" : "Create Account"
            )}
          </button>

          {/* Footer link */}
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "#444", fontFamily: sys }}>
            {mode === "login" ? "No account yet? " : "Already have an account? "}
            <span
              onClick={() => switchMode(mode === "login" ? "register" : "login")}
              style={{ color: "#a78bfa", cursor: "pointer", fontWeight: 500, transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#c4b5fd"}
              onMouseLeave={e => e.currentTarget.style.color = "#a78bfa"}
            >
              {mode === "login" ? "Create one" : "Sign in"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 28, fontSize: 11, color: "#2a2a3a", fontFamily: sys, textAlign: "center" }}>
          LifeTracker · habit tracking system
        </div>

      </div>
    </>
  );
}