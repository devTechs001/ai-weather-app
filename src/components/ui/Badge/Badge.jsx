import React from 'react';
import PropTypes from 'prop-types';

const Badge = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClass = 'badge';
  const classes = `${baseClass} ${baseClass}--${variant} ${className}`.trim();

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'danger', 'warning', 'info']),
  className: PropTypes.string
};

export default Badge;