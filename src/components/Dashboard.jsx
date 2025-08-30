import React from 'react'
import './Dashboard.css'

const Dashboard = () => {
  return (
    <div className="dashboard-section">
      <div className="dashboard-container">
        <div className="dashboard-mockup">
          {/* Main Dashboard Window */}
          <div className="dashboard-window">
            <div className="window-header">
              <div className="window-controls">
                <div className="control-dot red"></div>
                <div className="control-dot yellow"></div>
                <div className="control-dot green"></div>
              </div>
              <div className="window-title">AdSimple</div>
              <div className="window-nav">
                <span className="nav-item active">Home</span>
                <span className="nav-item">Analytics</span>
                <span className="nav-item">Campaigns</span>
                <span className="nav-item">Influencers</span>
              </div>
              <button className="upgrade-btn">Upgrade</button>
            </div>
            
            <div className="dashboard-content">
              <div className="dashboard-header">
                <h2>Finding micro influencers</h2>
                <p>Find the micro influencers for your advertising goals, filtered by location and category</p>
              </div>
              
              <div className="search-section">
                <div className="search-bar">
                  <input type="text" placeholder="Search influencers..." />
                  <button className="search-btn">🔍</button>
                </div>
                <div className="filter-tabs">
                  <span className="filter-tab active">All</span>
                  <span className="filter-tab">Fashion</span>
                  <span className="filter-tab">Food</span>
                  <span className="filter-tab">Tech</span>
                </div>
              </div>
              
              <div className="influencer-grid">
                <div className="influencer-card">
                  <div className="influencer-avatar"></div>
                  <div className="influencer-info">
                    <h4>Sarah Johnson</h4>
                    <p>Fashion & Lifestyle</p>
                    <div className="metrics">
                      <span>25K followers</span>
                      <span>4.8% engagement</span>
                    </div>
                  </div>
                </div>
                
                <div className="influencer-card">
                  <div className="influencer-avatar"></div>
                  <div className="influencer-info">
                    <h4>Mike Chen</h4>
                    <p>Tech Reviews</p>
                    <div className="metrics">
                      <span>18K followers</span>
                      <span>6.2% engagement</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Analytics Card */}
          <div className="analytics-card">
            <div className="card-header">
              <h3>Daily Technical Reports</h3>
            </div>
            <div className="analytics-content">
              <div className="metric">
                <span className="metric-label">Reach</span>
                <span className="metric-value">2.4M</span>
              </div>
              <div className="metric">
                <span className="metric-label">Engagement</span>
                <span className="metric-value">156K</span>
              </div>
              <div className="chart-placeholder"></div>
            </div>
          </div>
          
          {/* Profile Cards */}
          <div className="profile-card">
            <div className="profile-avatar large"></div>
            <div className="profile-info">
              <h4>Emma Rodriguez</h4>
              <p>Beauty & Wellness</p>
              <div className="profile-stats">
                <span>42K followers</span>
              </div>
            </div>
          </div>
          
          <div className="profile-card small">
            <div className="profile-avatar"></div>
            <div className="profile-info">
              <h4>Alex Kim</h4>
              <p>Food & Travel</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard