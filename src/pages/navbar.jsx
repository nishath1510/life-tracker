import { useState } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const navLinks = [
  { label: "Dashboard",    path: "/",             key: "dashboard"    },
  { label: "Log Habits",   path: "/entry",        key: "entry"        },
  { label: "Alerts",       path: "/alerts",       key: "alerts"       },
  { label: "Analytics",    path: "/reports",      key: "reports"      },
  { label: "Achievements", path: "/achievements", key: "achievements" },
  { label: "Admin",        path: "/admin",        key: "admin",        adminOnly: true },
];

/**
 * Navbar — reusable across all LifeTracker pages
 *
 * Props:
 *   activePage  {string}  — key of the current page (e.g. "dashboard")
 *   username    {string}  — logged-in user's name (optional)
 *   isAdmin     {boolean} — show Admin link (default false)
 *   onNavigate  {fn}      — (path: string) => void  (use instead of href if SPA)
 *   onLogout    {fn}      — () => void
 */
export default function Navbar({
  activePage = "",
  username = "",
  isAdmin = false,
  onNavigate,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = navLinks.filter(l => !l.adminOnly || isAdmin);

  const handleNav = (path) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(path);
  };

  const initials = username
    ? username.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        .lt-nav-link {
          position: relative;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 13px;
          font-family: ${sys};
          font-weight: 400;
          color: #555;
          cursor: pointer;
          background: transparent;
          border: none;
          text-decoration: none;
          transition: color .18s, background .18s;
          white-space: nowrap;
        }
        .lt-nav-link:hover { color: #bbb; background: rgba(255,255,255,.05); }
        .lt-nav-link.active {
          color: #e8e8f0;
          font-weight: 600;
          background: rgba(255,255,255,.07);
        }
        .lt-nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 50%;
          transform: translateX(-50%);
          width: 16px; height: 2px;
          background: linear-gradient(90deg, #7c3aed, #a78bfa);
          border-radius: 2px;
        }
        .lt-mobile-link {
          display: block;
          padding: 12px 16px;
          font-size: 14px;
          font-family: ${sys};
          color: #777;
          cursor: pointer;
          border: none;
          background: transparent;
          text-align: left;
          width: 100%;
          border-radius: 9px;
          transition: color .15s, background .15s;
          font-weight: 400;
          text-decoration: none;
        }
        .lt-mobile-link:hover { color: #ccc; background: rgba(255,255,255,.05); }
        .lt-mobile-link.active { color: #e8e8f0; font-weight: 600; background: rgba(255,255,255,.07); }
        .lt-hamburger-bar {
          width: 18px; height: 2px;
          background: #666; border-radius: 2px;
          transition: all .25s cubic-bezier(.4,0,.2,1);
        }
        @keyframes lt-slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Sticky wrapper */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 200,
        background: "rgba(11,11,20,.88)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,.05)",
      }}>
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px", height: 56,
          maxWidth: 1100, margin: "0 auto"
        }}>

          {/* Logo */}
          <button
            onClick={() => handleNav("/")}
            style={{ display: "flex", alignItems: "center", gap: 9, background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 9, flexShrink: 0,
              background: "linear-gradient(135deg, #7c3aed, #38bdf8)",
              boxShadow: "0 0 18px rgba(124,58,237,.4)"
            }} />
            <span style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: 16, color: "#e8e8f0", letterSpacing: "-0.02em"
            }}>
              LifeTracker
            </span>
          </button>

          {/* Desktop links */}
          <div style={{ display: "flex", alignItems: "center", gap: 2, position: "absolute", left: "50%", transform: "translateX(-50%)" }}
            className="lt-desktop-links"
          >
            {links.map(l => (
              <button
                key={l.key}
                onClick={() => handleNav(l.path)}
                className={`lt-nav-link${activePage === l.key ? " active" : ""}`}
              >
                {l.label}
                {l.key === "alerts" && (
                  <span style={{
                    marginLeft: 5, fontSize: 9, fontWeight: 700,
                    color: "#fbbf24", background: "rgba(251,191,36,.15)",
                    border: "1px solid rgba(251,191,36,.25)",
                    borderRadius: 4, padding: "1px 4px", verticalAlign: "middle"
                  }}>2</span>
                )}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

            {/* User chip */}
            {initials && (
              <button
                onClick={() => handleNav("/profile")}
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  background: "rgba(255,255,255,.04)",
                  border: `1px solid ${activePage === "profile" ? "rgba(167,139,250,.3)" : "rgba(255,255,255,.07)"}`,
                  borderRadius: 9, padding: "5px 10px 5px 6px",
                  cursor: "pointer", transition: "all .18s"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.07)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.04)"}
              >
                <div style={{
                  width: 22, height: 22, borderRadius: 6,
                  background: "linear-gradient(135deg, #7c3aed44, #38bdf844)",
                  border: "1px solid rgba(167,139,250,.2)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 9, color: "#a78bfa" }}>{initials}</span>
                </div>
                <span style={{ fontSize: 12, color: "#888", fontFamily: sys }}>{username.split(" ")[0]}</span>
              </button>
            )}

            {/* Logout */}
            <button
              onClick={onLogout}
              style={{
                padding: "6px 12px", borderRadius: 8,
                background: "transparent",
                border: "1px solid rgba(255,77,109,.15)",
                color: "#ff4d6d", fontSize: 12,
                fontFamily: sys, cursor: "pointer", transition: "all .18s",
                display: initials ? "block" : "none"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,77,109,.08)"; e.currentTarget.style.borderColor = "rgba(255,77,109,.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,77,109,.15)"; }}
            >
              Logout
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              style={{
                display: "none", flexDirection: "column", gap: 4, padding: 6,
                background: "none", border: "none", cursor: "pointer",
              }}
              className="lt-hamburger"
              aria-label="Menu"
            >
              <div className="lt-hamburger-bar" style={{ transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none" }} />
              <div className="lt-hamburger-bar" style={{ opacity: menuOpen ? 0 : 1, width: menuOpen ? 0 : 18 }} />
              <div className="lt-hamburger-bar" style={{ transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none" }} />
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div style={{
            borderTop: "1px solid rgba(255,255,255,.05)",
            padding: "10px 16px 16px",
            animation: "lt-slideDown .2s ease",
            background: "rgba(11,11,20,.96)"
          }}>
            {links.map(l => (
              <button
                key={l.key}
                onClick={() => handleNav(l.path)}
                className={`lt-mobile-link${activePage === l.key ? " active" : ""}`}
              >
                {l.label}
                {l.key === "alerts" && (
                  <span style={{
                    marginLeft: 8, fontSize: 10, fontWeight: 700,
                    color: "#fbbf24", background: "rgba(251,191,36,.12)",
                    border: "1px solid rgba(251,191,36,.2)",
                    borderRadius: 4, padding: "1px 6px"
                  }}>2</span>
                )}
              </button>
            ))}
            {initials && (
              <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#555", fontFamily: sys }}>{username}</span>
                <button onClick={onLogout} style={{
                  padding: "6px 12px", borderRadius: 7,
                  background: "rgba(255,77,109,.08)", border: "1px solid rgba(255,77,109,.2)",
                  color: "#ff4d6d", fontSize: 12, fontFamily: sys, cursor: "pointer"
                }}>Logout</button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Hide desktop links + show hamburger on mobile via injected style */}
      <style>{`
        @media (max-width: 720px) {
          .lt-desktop-links { display: none !important; }
          .lt-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}