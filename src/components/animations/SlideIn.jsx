import React from 'react';
import PropTypes from 'prop-types';
import './SlideIn.css';

const SlideIn = ({ children, direction = 'left', delay = 0, duration = 0.5 }) => {
  return (
    <div 
      className={`slide-in slide-in--${direction}`} 
      style={{ 
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }}
    >
      {children}
    </div>
  );
};

SlideIn.propTypes = {
  children: PropTypes.node.isRequired,
  direction: PropTypes.oneOf(['left', 'right', 'up', 'down']),
  delay: PropTypes.number,
  duration: PropTypes.number
};

export default SlideIn;