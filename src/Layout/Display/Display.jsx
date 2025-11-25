import React from "react";
import "./Display.css";
import Logs from "../../pages/Logs";
import Notifications from "../../pages/Notifications";
import Dashboard from "../../pages/Dashboard";

/*
 Display est la zone principale où s'affichent les pages.
 Ici on propose une mise en page type "apple-style" pour la zone Dashboard:
 - colonne gauche : Dashboard content (cards + modes)
 - colonne droite : mini-panels (Logs + Notifications)
*/
export default function Display({ children }) {
  // If children exist (React Router route), render them.
  // Otherwise render a two-column dashboard preview (home).
  const isChildren = !!children;

  return (
    <div className="display-wrap">
      {/* The main area where Routes render children */}
      <div className="display-inner">
        {isChildren ? (
          children
        ) : (
          <div className="dashboard-layout">
            <div className="dashboard-main">
              <Dashboard />
            </div>

            <aside className="dashboard-side">
              <div className="side-card">
                <div className="side-card-header">
                  <h3>Logs</h3>
                  <a className="view-all" href="/logs">View all</a>
                </div>
                <Logs compact />
              </div>

              <div className="side-card">
                <div className="side-card-header">
                  <h3>Notifications</h3>
                  <a className="view-all" href="/notifications">View all</a>
                </div>
                <Notifications compact />
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}


