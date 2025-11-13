import React from 'react';
import PropTypes from 'prop-types';
import Navigation from './Navigation';
import UserMenu from './UserMenu';
import './Header.css';

const Header = ({ user, onLogout }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>AI Weather App</h1>
        </div>
        <Navigation />
        {user && <UserMenu user={user} onLogout={onLogout} />}
      </div>
    </header>
  );
};

Header.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string,
    email: PropTypes.string
  }),
  onLogout: PropTypes.func
};

export default Header;