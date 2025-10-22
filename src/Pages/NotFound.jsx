import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/notfound.css';

const NotFound = () => {
  return (
    <main className="notfound-page" aria-label="Page Not Found">
      <div className="notfound-container">
        <div className="notfound-content">
          <div className="error-code">404</div>

          <header className="notfound-header">
            <h1>Oops! Page Not Found</h1>
            <p>
              The page you're looking for seems to have wandered off into the digital void.
              Don't worry, it happens to the best of us!
            </p>
          </header>

          <div className="notfound-illustration">
            <div className="floating-elements">
              <span className="element">🔍</span>
              <span className="element">📄</span>
              <span className="element">❓</span>
            </div>
          </div>

          <div className="notfound-actions">
            <Link
              to="/"
              className="home-button"
              data-testid="back-to-home"
            >
              <span>🏠</span>
              Back to Home
            </Link>

            <Link
              to="/contact"
              className="contact-button"
              data-testid="contact-us-link"
            >
              <span>📧</span>
              Contact Us
            </Link>
          </div>

          <section className="helpful-links">
            <h2>Maybe you were looking for:</h2>
            <ul>
              <li>
                <Link to="/" data-testid="nav-profile-link">
                  👤 My Profile
                </Link>
              </li>
              <li>
                <Link to="/about" data-testid="nav-about-link">
                  ℹ️ About Me
                </Link>
              </li>
              <li>
                <Link to="/contact" data-testid="nav-contact-link">
                  📬 Contact Page
                </Link>
              </li>
            </ul>
          </section>

          <div className="error-details">
            <p className="error-message">
              If you believe this is an error, please <Link to="/contact">let us know</Link>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
