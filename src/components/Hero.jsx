import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Micro-Influencer Marketing<br />
            Made Simple
          </h1>
          <p className="hero-description">
            AdSimple is an AI-powered platform that helps small businesses<br />
            find and connect with authentic micro-influencers.
          </p>
          <button className="hero-cta">Start Free Trial</button>
        </div>
      </div>
    </section>
  )
}

export default Hero
