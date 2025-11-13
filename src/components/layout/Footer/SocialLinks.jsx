import React from 'react';
import './SocialLinks.css';

const SocialLinks = () => {
  return (
    <div className="social-links">
      <a href="#" aria-label="Twitter" className="social-icon">🐦</a>
      <a href="#" aria-label="Facebook" className="social-icon">📘</a>
      <a href="#" aria-label="Instagram" className="social-icon">📸</a>
      <a href="#" aria-label="LinkedIn" className="social-icon">💼</a>
    </div>
  );
};

export default SocialLinks;