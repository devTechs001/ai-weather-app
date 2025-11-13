import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <ul className="nav-list">
        <li className="nav-item">
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/forecast" className="nav-link">Forecast</Link>
        </li>
        <li className="nav-item">
          <Link to="/map" className="nav-link">Map</Link>
        </li>
        <li className="nav-item">
          <Link to="/ai-insights" className="nav-link">AI Insights</Link>
        </li>
        <li className="nav-item">
          <Link to="/favorites" className="nav-link">Favorites</Link>
        </li>
        <li className="nav-item">
          <Link to="/settings" className="nav-link">Settings</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;