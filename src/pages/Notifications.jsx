import React from "react";

/* small helper to format relative times quickly */
function timeAgoText(msAgo) {
  const s = Math.floor(msAgo / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d`;
}

const notifications = [
  { text: "Low battery - Yard camera", ts: Date.now() - 1000 * 60 * 2, tone: "warning" },
  { text: "System armed", ts: Date.now() - 1000 * 60 * 60, tone: "info" },
  { text: "Front door unlocked", ts: Date.now() - 1000 * 60 * 60 * 3, tone: "success" }
];

export default function Notifications({ compact = false }) {
  if (compact) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {notifications.map((n, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{
              width: 10, height: 10, borderRadius: 20,
              background: n.tone === "warning" ? "#F59E0B" : n.tone === "success" ? "#10B981" : "#3B82F6"
            }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{n.text}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{timeAgoText(Date.now() - n.ts)} ago</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1>Notifications</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {notifications.map((n, i) => (
          <div key={i} style={{ background: "var(--surface)", padding: 12, borderRadius: 12, boxShadow: "0 8px 20px rgba(16,24,40,0.06)" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{
                width: 12, height: 12, borderRadius: 20,
                background: n.tone === "warning" ? "#F59E0B" : n.tone === "success" ? "#10B981" : "#3B82F6"
              }} />
              <div>
                <div style={{ fontWeight: 700 }}>{n.text}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{timeAgoText(Date.now() - n.ts)} ago</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
