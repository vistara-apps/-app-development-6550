import React, { useState } from 'react'
import './Header.css'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-container">
          <div className="logo">
            <a href="/" className="logo-text" aria-label="AdSimple Home">AdSimple</a>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="mobile-menu-button" 
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <span className="hamburger-icon">
              <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
            </span>
          </button>
          
          {/* Desktop navigation */}
          <nav className="nav desktop-nav">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Features</a>
            <a href="#" className="nav-link">Pricing</a>
            <a href="#" className="nav-link">Blog</a>
          </nav>
          
          {/* Desktop CTA */}
          <div className="cta-container desktop-cta">
            <a href="#" className="login-link">Log in</a>
            <button className="cta-button">Sign Up</button>
          </div>
          
          {/* Mobile navigation */}
          <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} id="mobile-menu">
            <nav className="nav">
              <a href="#" className="nav-link">Home</a>
              <a href="#" className="nav-link">Features</a>
              <a href="#" className="nav-link">Pricing</a>
              <a href="#" className="nav-link">Blog</a>
            </nav>
            <div className="cta-container">
              <a href="#" className="login-link">Log in</a>
              <button className="cta-button">Sign Up</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
