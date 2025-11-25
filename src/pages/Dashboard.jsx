import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Dashboard</h1>
          <span className="status">All systems operational</span>
        </div>
        
      </header>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Left Column - Logs */}
        <div className="logs-section">
          <div className="section-header">
            <h2>Logs</h2>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="logs-list">
            <div className="log-item">
              <div className="log-time">11:22 AM</div>
              <div className="log-text">Front door opened</div>
            </div>
            <div className="log-item">
              <div className="log-time">10:37 AM</div>
              <div className="log-text">Motion detected</div>
            </div>
            <div className="log-item">
              <div className="log-time">9:50 AM</div>
              <div className="log-text">Front door closed</div>
            </div>
            <div className="log-item">
              <div className="log-time">9:22 AM</div>
              <div className="log-text">System armed</div>
            </div>
          </div>
        </div>

        {/* Right Column - Modes & Notifications */}
        <div className="right-column">
          {/* Modes Section */}
          <div className="modes-section">
            <h2>Modes</h2>
            <div className="modes-list">
              <div className="mode-item">
                <span>Home</span>
                <div className="mode-right">
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
              </div>
              <div className="mode-item active">
                <span>Away</span>
                
                  <span className="chevron">&gt;</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="notifications-section">
            <div className="section-header">
              <h2>Notifications</h2>
              <button className="view-all-btn">View All</button>
            </div>
            <div className="notifications-list">
              <div className="notification-item">
                <div className="notification-text">Low battery – Yard camera</div>
                <div className="notification-time">2m ago</div>
              </div>
              <div className="notification-item">
                <div className="notification-text">System armed</div>
                <div className="notification-time">1h ago</div>
              </div>
              <div className="notification-item">
                <div className="notification-text">Front door unlocked</div>
                <div className="notification-time">3h ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
