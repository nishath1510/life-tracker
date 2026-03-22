import { useState } from "react";

const sys = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const initialUsers = [
  { id: 1, name: "Nishath R",     email: "nishath@example.com",  joined: "2026-01-04", role: "Admin",  status: "Active",   entries: 42, streak: 12 },
  { id: 2, name: "Arjun K",       email: "arjun@example.com",    joined: "2026-01-18", role: "User",   status: "Active",   entries: 27, streak: 5  },
  { id: 3, name: "Priya S",       email: "priya@example.com",    joined: "2026-02-03", role: "User",   status: "Active",   entries: 19, streak: 3  },
  { id: 4, name: "Mohammed Z",    email: "mz@example.com",       joined: "2026-02-20", role: "User",   status: "Inactive", entries: 8,  streak: 0  },
  { id: 5, name: "Sneha T",       email: "sneha@example.com",    joined: "2026-03-01", role: "User",   status: "Active",   entries: 14, streak: 7  },
  { id: 6, name: "Rahul V",       email: "rahul@example.com",    joined: "2026-03-10", role: "User",   status: "Inactive", entries: 3,  streak: 0  },
];

const statCards = [
  { label: "Total Users",    value: "6",    sub: "+2 this month",    color: "#a78bfa" },
  { label: "Active Users",   value: "4",    sub: "67% activity rate", color: "#38bdf8" },
  { label: "Total Entries",  value: "113",  sub: "across all users",  color: "#34d399" },
  { label: "Avg Streak",     value: "4.5d", sub: "7-day rolling avg", color: "#fbbf24" },
];

function Avatar({ name, size = 34 }) {
  const initials = name ? name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) : "?";
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.3,
      background: "linear-gradient(135deg, #7c3aed44, #38bdf844)",
      border: "1px solid rgba(167,139,250,.2)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0
    }}>
      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: size * 0.38, color: "#a78bfa", letterSpacing: "-0.02em" }}>
        {initials}
      </span>
    </div>
  );
}

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{
      flex: 1, minWidth: 120,
      background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
      border: `1px solid ${color}18`, borderRadius: 13,
      padding: "16px 18px", position: "relative", overflow: "hidden",
      boxShadow: "0 4px 24px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.04)"
    }}>
      <div style={{ position: "absolute", top: -16, right: -16, width: 64, height: 64, background: color, borderRadius: "50%", opacity: 0.07, filter: "blur(20px)" }} />
      <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, marginBottom: 6 }}>{label}</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: "#e8e8f0", lineHeight: 1, letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ fontSize: 11, color: "#444", fontFamily: sys, marginTop: 5 }}>{sub}</div>
    </div>
  );
}

export default function AdminPanel() {
  const [users, setUsers]           = useState(initialUsers);
  const [search, setSearch]         = useState("");
  const [statusFilter, setStatus]   = useState("All");
  const [sortKey, setSortKey]       = useState("joined");
  const [sortAsc, setSortAsc]       = useState(false);
  const [confirmId, setConfirmId]   = useState(null);
  const [deleted, setDeleted]       = useState([]);
  const [addOpen, setAddOpen]       = useState(false);
  const [newName, setNewName]       = useState("");
  const [newEmail, setNewEmail]     = useState("");
  const [saveFlash, setSaveFlash]   = useState(false);

  const handleSort = (key) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const handleDelete = (id) => {
    setUsers(u => u.filter(u => u.id !== id));
    setDeleted(d => [...d, id]);
    setConfirmId(null);
  };

  const handleAdd = () => {
    if (!newName.trim() || !newEmail.trim()) return;
    const newUser = {
      id: Date.now(), name: newName, email: newEmail,
      joined: new Date().toISOString().split("T")[0],
      role: "User", status: "Active", entries: 0, streak: 0
    };
    setUsers(u => [newUser, ...u]);
    setNewName(""); setNewEmail(""); setAddOpen(false);
    setSaveFlash(true); setTimeout(() => setSaveFlash(false), 2500);
  };

  const filtered = users
    .filter(u => {
      const q = search.toLowerCase();
      const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchS = statusFilter === "All" || u.status === statusFilter;
      return matchQ && matchS;
    })
    .sort((a, b) => {
      let va = a[sortKey], vb = b[sortKey];
      if (typeof va === "string") va = va.toLowerCase(), vb = vb.toLowerCase();
      return sortAsc ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });

  const SortArrow = ({ k }) => (
    <span style={{
      marginLeft: 4, fontSize: 10, opacity: sortKey === k ? 0.8 : 0.2,
      display: "inline-block",
      transform: sortKey === k && !sortAsc ? "scaleY(-1)" : "scaleY(1)",
      transition: "transform .2s"
    }}>↑</span>
  );

  const colHead = (label, key) => (
    <th onClick={() => handleSort(key)} style={{
      padding: "10px 14px", fontSize: 10, color: sortKey === key ? "#a78bfa" : "#555",
      textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys,
      fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
      borderBottom: "1px solid rgba(255,255,255,.06)",
      background: "rgba(255,255,255,.02)", userSelect: "none",
      transition: "color .15s"
    }}>
      {label}<SortArrow k={key} />
    </th>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0b0b14; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }
        input::placeholder { color: #2e2e3a; }
        table { border-collapse: collapse; width: 100%; }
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
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{
              fontSize: 10, color: "#a78bfa", background: "rgba(167,139,250,.1)",
              border: "1px solid rgba(167,139,250,.2)", borderRadius: 5,
              padding: "3px 8px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase"
            }}>Admin</span>
            <div style={{ fontSize: 12, color: "#444" }}>Panel</div>
          </div>
        </div>

        <div style={{ padding: "28px 28px 48px", maxWidth: 900, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, fontFamily: sys }}>
              System management
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#e8e8f0", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Admin Panel
            </h1>
          </div>

          {/* Stat cards */}
          <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
            {statCards.map(s => <StatCard key={s.label} {...s} />)}
          </div>

          {/* Save flash */}
          {saveFlash && (
            <div style={{
              background: "rgba(52,211,153,.08)", border: "1px solid rgba(52,211,153,.25)",
              borderRadius: 10, padding: "10px 16px", marginBottom: 14,
              fontSize: 13, color: "#34d399", fontFamily: sys,
              display: "flex", alignItems: "center", gap: 8
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#34d399" }} />
              User added successfully
            </div>
          )}

          {/* Controls row */}
          <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
            {/* Search */}
            <div style={{ flex: 1, minWidth: 180, position: "relative" }}>
              <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 5, height: 5, borderRadius: "50%", background: "#444" }} />
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search name or email..."
                style={{
                  width: "100%", background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.07)", borderRadius: 10,
                  padding: "9px 12px 9px 24px", color: "#ccc",
                  fontSize: 13, fontFamily: sys, outline: "none"
                }}
              />
            </div>

            {/* Status filter */}
            <div style={{ display: "flex", gap: 2, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 9, padding: 3 }}>
              {["All", "Active", "Inactive"].map(f => (
                <button key={f} onClick={() => setStatus(f)} style={{
                  padding: "6px 14px", borderRadius: 7, border: "none",
                  background: statusFilter === f ? "rgba(255,255,255,.07)" : "transparent",
                  color: statusFilter === f ? "#e8e8f0" : "#555",
                  fontSize: 12, fontFamily: sys, fontWeight: statusFilter === f ? 600 : 400,
                  cursor: "pointer", transition: "all .15s"
                }}>{f}</button>
              ))}
            </div>

            {/* Add user */}
            <button onClick={() => setAddOpen(o => !o)} style={{
              padding: "9px 16px", borderRadius: 10,
              background: addOpen ? "rgba(124,58,237,.2)" : "linear-gradient(135deg, #7c3aed, #a78bfa)",
              border: addOpen ? "1px solid rgba(124,58,237,.4)" : "none",
              color: "#fff", fontSize: 13, fontFamily: sys, fontWeight: 500,
              cursor: "pointer", transition: "all .2s",
              boxShadow: addOpen ? "none" : "0 3px 14px rgba(124,58,237,.35)"
            }}>
              {addOpen ? "Cancel" : "+ Add User"}
            </button>
          </div>

          {/* Add user form */}
          {addOpen && (
            <div style={{
              background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
              border: "1px solid rgba(167,139,250,.18)", borderRadius: 13,
              padding: "16px 18px", marginBottom: 14,
              display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end",
              boxShadow: "0 0 0 1px rgba(167,139,250,.08)"
            }}>
              {[
                { ph: "Full name", val: newName, set: setNewName },
                { ph: "Email address", val: newEmail, set: setNewEmail }
              ].map(({ ph, val, set }) => (
                <input key={ph} value={val} onChange={e => set(e.target.value)} placeholder={ph}
                  style={{
                    flex: 1, minWidth: 160,
                    background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 9, padding: "9px 12px", color: "#ccc",
                    fontSize: 13, fontFamily: sys, outline: "none"
                  }} />
              ))}
              <button onClick={handleAdd} style={{
                padding: "9px 18px", background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                border: "none", borderRadius: 9, color: "#fff",
                fontSize: 13, fontFamily: sys, fontWeight: 500, cursor: "pointer",
                boxShadow: "0 3px 14px rgba(124,58,237,.3)"
              }}>Save</button>
            </div>
          )}

          {/* Table */}
          <div style={{
            background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,.05)", borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 4px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04)"
          }}>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr>
                    {colHead("User",    "name")}
                    {colHead("Joined",  "joined")}
                    {colHead("Entries", "entries")}
                    {colHead("Streak",  "streak")}
                    <th style={{ padding: "10px 14px", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, fontWeight: 600, borderBottom: "1px solid rgba(255,255,255,.06)", background: "rgba(255,255,255,.02)", whiteSpace: "nowrap" }}>Status</th>
                    <th style={{ padding: "10px 14px", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: sys, fontWeight: 600, borderBottom: "1px solid rgba(255,255,255,.06)", background: "rgba(255,255,255,.02)" }}>Role</th>
                    <th style={{ padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,.06)", background: "rgba(255,255,255,.02)" }} />
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} style={{ padding: "36px 20px", textAlign: "center", fontSize: 13, color: "#333", fontFamily: sys }}>No users match this filter</td></tr>
                  ) : filtered.map((u, i) => {
                    const isConfirm = confirmId === u.id;
                    return (
                      <tr key={u.id} style={{
                        borderBottom: i < filtered.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none",
                        background: isConfirm ? "rgba(255,77,109,.04)" : "transparent",
                        transition: "background .15s"
                      }}>
                        {/* User */}
                        <td style={{ padding: "13px 14px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <Avatar name={u.name} />
                            <div>
                              <div style={{ fontSize: 13, color: "#e8e8f0", fontFamily: sys, fontWeight: 500 }}>{u.name}</div>
                              <div style={{ fontSize: 11, color: "#444", fontFamily: sys }}>{u.email}</div>
                            </div>
                          </div>
                        </td>
                        {/* Joined */}
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{ fontSize: 12, color: "#555", fontFamily: sys }}>{u.joined}</span>
                        </td>
                        {/* Entries */}
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{ fontSize: 13, color: "#ccc", fontFamily: sys, fontWeight: 500 }}>{u.entries}</span>
                        </td>
                        {/* Streak */}
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{ fontSize: 13, fontFamily: sys, color: u.streak > 0 ? "#34d399" : "#444", fontWeight: u.streak > 0 ? 600 : 400 }}>
                            {u.streak > 0 ? `${u.streak}d` : "—"}
                          </span>
                        </td>
                        {/* Status */}
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{
                            fontSize: 10, fontWeight: 600, fontFamily: sys,
                            textTransform: "uppercase", letterSpacing: "0.06em",
                            color: u.status === "Active" ? "#34d399" : "#555",
                            background: u.status === "Active" ? "rgba(52,211,153,.1)" : "rgba(255,255,255,.04)",
                            border: `1px solid ${u.status === "Active" ? "rgba(52,211,153,.2)" : "rgba(255,255,255,.07)"}`,
                            borderRadius: 5, padding: "3px 8px"
                          }}>{u.status}</span>
                        </td>
                        {/* Role */}
                        <td style={{ padding: "13px 14px" }}>
                          <span style={{
                            fontSize: 10, fontWeight: 600, fontFamily: sys,
                            textTransform: "uppercase", letterSpacing: "0.06em",
                            color: u.role === "Admin" ? "#a78bfa" : "#555",
                            background: u.role === "Admin" ? "rgba(167,139,250,.1)" : "transparent",
                            border: `1px solid ${u.role === "Admin" ? "rgba(167,139,250,.2)" : "transparent"}`,
                            borderRadius: 5, padding: "3px 8px"
                          }}>{u.role}</span>
                        </td>
                        {/* Delete */}
                        <td style={{ padding: "13px 14px", textAlign: "right", whiteSpace: "nowrap" }}>
                          {isConfirm ? (
                            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                              <button onClick={() => handleDelete(u.id)} style={{
                                padding: "5px 12px", background: "rgba(255,77,109,.15)",
                                border: "1px solid rgba(255,77,109,.35)", borderRadius: 7,
                                color: "#ff4d6d", fontSize: 11, fontFamily: sys, fontWeight: 600,
                                cursor: "pointer", transition: "background .15s"
                              }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,77,109,.25)"}
                                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,77,109,.15)"}
                              >Confirm</button>
                              <button onClick={() => setConfirmId(null)} style={{
                                padding: "5px 10px", background: "rgba(255,255,255,.04)",
                                border: "1px solid rgba(255,255,255,.07)", borderRadius: 7,
                                color: "#555", fontSize: 11, fontFamily: sys,
                                cursor: "pointer"
                              }}>Cancel</button>
                            </div>
                          ) : (
                            u.role !== "Admin" && (
                              <button onClick={() => setConfirmId(u.id)} style={{
                                padding: "5px 12px", background: "transparent",
                                border: "1px solid rgba(255,77,109,.15)", borderRadius: 7,
                                color: "#ff4d6d", fontSize: 11, fontFamily: sys,
                                cursor: "pointer", opacity: 0.7, transition: "all .15s"
                              }}
                                onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.borderColor = "rgba(255,77,109,.35)"; e.currentTarget.style.background = "rgba(255,77,109,.06)"; }}
                                onMouseLeave={e => { e.currentTarget.style.opacity = "0.7"; e.currentTarget.style.borderColor = "rgba(255,77,109,.15)"; e.currentTarget.style.background = "transparent"; }}
                              >Delete</button>
                            )
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div style={{
              padding: "10px 16px", borderTop: "1px solid rgba(255,255,255,.04)",
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <span style={{ fontSize: 11, color: "#333", fontFamily: sys }}>
                {filtered.length} of {users.length} users
              </span>
              {deleted.length > 0 && (
                <span style={{ fontSize: 11, color: "#ff4d6d", fontFamily: sys, opacity: 0.6 }}>
                  {deleted.length} deleted this session
                </span>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}