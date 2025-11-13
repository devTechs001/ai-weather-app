import React from 'react';
import SocialLinks from './SocialLinks';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AI Weather App</h3>
            <p>Providing accurate weather forecasts with AI-powered insights.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/forecast">Forecast</a></li>
              <li><a href="/map">Weather Map</a></li>
              <li><a href="/ai-insights">AI Insights</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/about">About Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect With Us</h4>
            <SocialLinks />
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AI Weather App. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;