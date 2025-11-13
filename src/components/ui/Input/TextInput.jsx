import React from 'react';
import PropTypes from 'prop-types';

const TextInput = ({ label, value, onChange, placeholder, error, ...props }) => {
  return (
    <div className="text-input-container">
      {label && <label className="text-input-label">{label}</label>}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`text-input-field ${error ? 'text-input-error' : ''}`}
        {...props}
      />
      {error && <span className="text-input-error-message">{error}</span>}
    </div>
  );
};

TextInput.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  error: PropTypes.string
};

export default TextInput;