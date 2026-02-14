import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <div className="home-container">
        <header className="hero-section">
          <h1 className="hero-title">DocSafe</h1>
          <p className="hero-subtitle">
            AI + Blockchain Powered Document Authentication
          </p>
          <p className="hero-description">
            Secure your documents with immutable blockchain technology and intelligent verification
          </p>

          <div className="hero-buttons">
            <Link to="/upload" className="hero-link">
              <button className="btn-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload Document
              </button>
            </Link>

            <Link to="/verify" className="hero-link">
              <button className="btn-secondary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Verify Document
              </button>
            </Link>
          </div>
        </header>

        <section className="features-section">
          <h2 className="features-title">Why DocSafe?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Secure</h3>
              <p className="feature-description">
                Your document hash is stored on a tamper-proof blockchain
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">AI Verification</h3>
              <p className="feature-description">
                AI checks for tampering, forgery, and content modification
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Fast</h3>
              <p className="feature-description">
                Upload and verify your documents within seconds
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3 className="feature-title">Transparent</h3>
              <p className="feature-description">
                Blockchain ensures full transparency and trust
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;