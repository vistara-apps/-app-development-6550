import React, { useState } from 'react'
import './Dashboard.css'

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  
  const handleSearch = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate loading state
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };
  
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsLoading(true);
    
    // Simulate loading state
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  return (
    <section className="dashboard-section" aria-label="Dashboard Preview">
      <div className="container">
        <div className="dashboard-mockup">
          {/* Main Dashboard Window */}
          <div className="dashboard-window" role="region" aria-label="Application Interface Preview">
            <div className="window-header">
              <div className="window-controls" aria-hidden="true">
                <div className="control-dot red"></div>
                <div className="control-dot yellow"></div>
                <div className="control-dot green"></div>
              </div>
              <div className="window-title">AdSimple</div>
              <nav className="window-nav">
                <button className="nav-item active" aria-current="page">Home</button>
                <button className="nav-item">Analytics</button>
                <button className="nav-item">Campaigns</button>
                <button className="nav-item">Influencers</button>
              </nav>
              <button className="upgrade-btn">Upgrade</button>
            </div>
            
            <div className="dashboard-content">
              <div className="dashboard-header">
                <h2>Find the perfect micro-influencers</h2>
                <p>Discover authentic influencers for your brand, filtered by niche, location, and engagement metrics</p>
              </div>
              
              <div className="search-section">
                <form className="search-bar" onSubmit={handleSearch}>
                  <label htmlFor="influencer-search" className="visually-hidden">Search influencers</label>
                  <input 
                    type="text" 
                    id="influencer-search"
                    placeholder="Search influencers..." 
                    aria-label="Search influencers"
                  />
                  <button 
                    type="submit" 
                    className={`search-btn ${isLoading ? 'loading' : ''}`}
                    aria-label="Search"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="loader" aria-hidden="true"></span>
                    ) : (
                      <span aria-hidden="true">🔍</span>
                    )}
                  </button>
                </form>
                
                <div className="filter-tabs" role="tablist" aria-label="Filter by category">
                  {['All', 'Fashion', 'Food', 'Tech', 'Beauty'].map((tab) => (
                    <button
                      key={tab}
                      className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                      onClick={() => handleTabChange(tab)}
                      role="tab"
                      aria-selected={activeTab === tab}
                      aria-controls={`${tab.toLowerCase()}-panel`}
                      id={`${tab.toLowerCase()}-tab`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              
              <div 
                className={`influencer-grid ${isLoading ? 'loading' : ''}`}
                role="tabpanel"
                id={`${activeTab.toLowerCase()}-panel`}
                aria-labelledby={`${activeTab.toLowerCase()}-tab`}
              >
                {isLoading ? (
                  <div className="loading-overlay">
                    <div className="spinner"></div>
                    <p>Loading influencers...</p>
                  </div>
                ) : (
                  <>
                    <div className="influencer-card" tabIndex="0">
                      <div className="influencer-avatar" aria-hidden="true"></div>
                      <div className="influencer-info">
                        <h4>Sarah Johnson</h4>
                        <p>Fashion & Lifestyle</p>
                        <div className="metrics">
                          <span>25K followers</span>
                          <span>4.8% engagement</span>
                        </div>
                        <button className="view-profile-btn">View Profile</button>
                      </div>
                    </div>
                    
                    <div className="influencer-card" tabIndex="0">
                      <div className="influencer-avatar" aria-hidden="true"></div>
                      <div className="influencer-info">
                        <h4>Mike Chen</h4>
                        <p>Tech Reviews</p>
                        <div className="metrics">
                          <span>18K followers</span>
                          <span>6.2% engagement</span>
                        </div>
                        <button className="view-profile-btn">View Profile</button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          
          {/* Analytics Card */}
          <div className="analytics-card" aria-hidden="true">
            <div className="card-header">
              <h3>Campaign Performance</h3>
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
          <div className="profile-card" aria-hidden="true">
            <div className="profile-avatar large"></div>
            <div className="profile-info">
              <h4>Emma Rodriguez</h4>
              <p>Beauty & Wellness</p>
              <div className="profile-stats">
                <span>42K followers</span>
              </div>
            </div>
          </div>
          
          <div className="profile-card small" aria-hidden="true">
            <div className="profile-avatar"></div>
            <div className="profile-info">
              <h4>Alex Kim</h4>
              <p>Food & Travel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
