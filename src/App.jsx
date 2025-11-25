import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WinLayout from "./Layout/WinLayout/WinLayout";

import Dashboard from "./pages/Dashboard";
import Logs from "./pages/Logs";
import Notifications from "./pages/Notifications";
import SystemSetup from "./pages/SystemSetup";
import "./Styles/theme.css";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div className="app-container">
        <WinLayout theme={theme} setTheme={setTheme}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/system-setup" element={<SystemSetup />} />
          </Routes>
        </WinLayout>
      </div>
    </BrowserRouter>
  );
}

export default App;



