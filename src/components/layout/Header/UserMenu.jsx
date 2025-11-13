import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './UserMenu.css';

const UserMenu = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="user-menu">
      <button className="user-menu-button" onClick={toggleMenu}>
        {user.name || user.email}
      </button>
      {isOpen && (
        <div className="user-menu-dropdown">
          <button onClick={() => {/* Navigate to profile */}}>Profile</button>
          <button onClick={onLogout}>Logout</button>
        </div>
      )}
    </div>
  );
};

UserMenu.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string,
    email: PropTypes.string
  }).isRequired,
  onLogout: PropTypes.func.isRequired
};

export default UserMenu;