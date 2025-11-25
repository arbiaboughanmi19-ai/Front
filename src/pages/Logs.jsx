import React from "react";
import { format } from "date-fns";

const defaultLogs = [
  { time: new Date(), text: "Front door opened" },
  { time: new Date(Date.now() - 1000 * 60 * 60 * 2), text: "Motion detected" },
  { time: new Date(Date.now() - 1000 * 60 * 60 * 5), text: "Front door closed" },
  { time: new Date(Date.now() - 1000 * 60 * 60 * 12), text: "System armed" }
];

export default function Logs({ compact = false }) {
  const logs = defaultLogs;

  if (compact) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {logs.slice(0, 4).map((l, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0" }}>
            <div style={{ fontSize: 14, color: "var(--muted)" }}>{format(l.time, "hh:mm a")}</div>
            <div style={{ marginLeft: 12, fontSize: 14 }}>{l.text}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1>Logs</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {logs.map((l, i) => (
          <div key={i} style={{ background: "var(--surface)", padding: 12, borderRadius: 12, boxShadow: "0 8px 20px rgba(16,24,40,0.06)" }}>
            <div style={{ fontWeight: 600 }}>{l.text}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{format(l.time, "hh:mm a — yyyy-MM-dd")}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
