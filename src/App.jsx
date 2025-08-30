import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Dashboard />
    </div>
  )
}

export default App