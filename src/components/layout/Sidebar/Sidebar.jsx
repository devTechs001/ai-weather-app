import React from 'react';
import SidebarMenu from './SidebarMenu';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button className="sidebar-close" onClick={onClose}>×</button>
      <div className="sidebar-content">
        <h3>Menu</h3>
        <SidebarMenu />
      </div>
    </div>
  );
};

export default Sidebar;