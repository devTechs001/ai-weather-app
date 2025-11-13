import React from 'react';
import { Link } from 'react-router-dom';
import './SidebarMenu.css';

const SidebarMenu = () => {
  return (
    <ul className="sidebar-menu">
      <li><Link to="/" className="sidebar-link">Home</Link></li>
      <li><Link to="/forecast" className="sidebar-link">Forecast</Link></li>
      <li><Link to="/map" className="sidebar-link">Weather Map</Link></li>
      <li><Link to="/ai-insights" className="sidebar-link">AI Insights</Link></li>
      <li><Link to="/favorites" className="sidebar-link">Favorites</Link></li>
      <li><Link to="/settings" className="sidebar-link">Settings</Link></li>
      <li><Link to="/profile" className="sidebar-link">Profile</Link></li>
    </ul>
  );
};

export default SidebarMenu;