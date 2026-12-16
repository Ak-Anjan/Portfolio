import { useState } from 'react'
import { Link } from 'react-router-dom'
import NetworkCore from '../components/NetworkCore'
import Terminal from '../components/Terminal'
import HackerBackground from '../components/HackerBackground'

function Home() {
  const [authenticated, setAuthenticated] = useState(false)

  return (
    <main className="portfolio">
      <HackerBackground />

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-menu">
          <Link to="/about">about</Link>
          <Link to="/skills">skills</Link>
          <Link to="/projects">projects</Link>
          <Link to="/experience">experience</Link>
          <Link to="/certifications">certifications</Link>
          <Link to="/resume">resume</Link>
        </div>

        <div className="logo">
          <span>&lt;</span>
          AK
          <span>/&gt;</span>
        </div>

        <div className="navbar-actions">
          <a
            href="https://www.linkedin.com/in/anjan-kumar-s-a65581247"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-social"
            aria-label="LinkedIn"
          >
            in
          </a>

          <Link
            to="/contact"
            className="nav-social"
            aria-label="Contact"
          >
            👤
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </div>

          <p className="terminal-line">
            &gt; initializing_secure_connection...
          </p>

          <h1>
            ANJAN
            <span>KUMAR S</span>
          </h1>

          <h2>
            Cyber{' '}
            <strong>SECURITY ENGINEER</strong>
          </h2>

          <p className="description">
            Network Security • Linux • Firewalls • Cybersecurity Auditing
          </p>

          {authenticated && (
            <div className="terminal-wrapper">
              <div className="terminal-access-granted">
                <div className="access-message">
                  <span>[✓]</span>
                  ACCESS GRANTED
                </div>

                <div className="access-subtitle">
                  SECURE TERMINAL INITIALIZED
                </div>
              </div>

              <Terminal />

              <div className="terminal-hint">
                <span>[!]</span>
                TYPE <strong>"help"</strong> TO VIEW AVAILABLE COMMANDS
              </div>
            </div>
          )}

          {!authenticated && (
            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => setAuthenticated(true)}
              >
                ENTER SYSTEM
              </button>

              <Link
                to="/contact"
                className="secondary-btn"
              >
                CONTACT ME
              </Link>
            </div>
          )}
        </div>

        <div className="hero-visual">
          <NetworkCore />
        </div>
      </section>
    </main>
  )
}

export default Home