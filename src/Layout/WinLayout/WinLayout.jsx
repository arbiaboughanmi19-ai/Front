import React from "react";
import SideBar from "../SideBar/SideBar";
import "./WinLayout.css";

const WinLayout = ({ children, theme, setTheme }) => {
  return (
    <div className="layout">
      <SideBar theme={theme} setTheme={setTheme} />
      <main className="layout-content">
        {children}
      </main>
    </div>
  );
};

export default WinLayout;
