import React from 'react';
import PropTypes from 'prop-types';
import './FadeIn.css';

const FadeIn = ({ children, delay = 0, duration = 0.5 }) => {
  return (
    <div 
      className="fade-in" 
      style={{ 
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }}
    >
      {children}
    </div>
  );
};

FadeIn.propTypes = {
  children: PropTypes.node.isRequired,
  delay: PropTypes.number,
  duration: PropTypes.number
};

export default FadeIn;