import React, { useState } from "react";
import { FaPlus, FaSyncAlt, FaTrash } from "react-icons/fa";

export default function SystemSetup() {
  const [devices, setDevices] = useState([
    { id: 1, name: "Yard Camera" },
    { id: 2, name: "Front Door Sensor" }
  ]);

  function addDevice() {
    const name = prompt("Device name?");
    if (!name) return;
    setDevices((d) => [...d, { id: Date.now(), name }]);
  }

  function updateSystem() {
    alert("Update system settings (placeholder)");
  }

  return (
    <div>
      <h1>System Setup</h1>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button onClick={addDevice} style={{ padding: "8px 12px", borderRadius: 8, background: "var(--primary)", color: "#fff", border: "none", cursor: "pointer" }}>
          <FaPlus style={{ marginRight: 8 }} /> Add Device
        </button>

        <button onClick={updateSystem} style={{ padding: "8px 12px", borderRadius: 8, background: "transparent", border: "1px solid rgba(0,0,0,0.08)", cursor: "pointer" }}>
          <FaSyncAlt style={{ marginRight: 8 }} /> Update System
        </button>
      </div>

      <section style={{ marginTop: 18 }}>
        <h3>Devices</h3>
        <ul style={{ marginTop: 8 }}>
          {devices.map((dev) => (
            <li key={dev.id} style={{ background: "var(--surface)", padding: 10, borderRadius: 8, marginBottom: 8, boxShadow: "var(--card-shadow)" }}>
              {dev.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
