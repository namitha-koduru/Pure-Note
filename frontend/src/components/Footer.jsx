import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo.png" alt="Pure Note" className="footer-logo-img" />
            <span className="brand-text">Pure Note</span>
          </div>
          <p className="footer-tagline">Every feeling deserves a beautiful note.</p>
          <p className="footer-desc">
            An exquisite digital stationery & invitation publishing atelier. Create breathtaking personalized celebration websites and invitation cards for weddings, birthdays, anniversaries, and special human milestones.
          </p>
        </div>

        <div className="footer-links-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="/#occasions">Collections</a></li>
            <li><Link to="/templates">Invitation Cards & Templates</Link></li>
            <li><a href="/#how-it-works">How It Works</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>Invitations</h4>
          <ul>
            <li><Link to="/templates">💒 Wedding Invitation</Link></li>
            <li><Link to="/templates">🎂 Birthday Invitation</Link></li>
            <li><Link to="/templates">💍 Anniversary Celebration</Link></li>
            <li><Link to="/templates">🎉 Party Invitation</Link></li>
            <li><Link to="/templates">☕ Get Together</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>Occasions</h4>
          <ul>
            <li><Link to="/templates/birthday">🎂 Birthday Wishes</Link></li>
            <li><Link to="/templates/anniversary">💍 Anniversary</Link></li>
            <li><Link to="/templates/graduation">🎓 Graduation</Link></li>
            <li><Link to="/templates/valentines">❤️ Valentine's</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Pure Note. All rights reserved. Every feeling deserves a beautiful note.</p>
          <p className="footer-secondary-note">Crafted with luxury stationery design.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
