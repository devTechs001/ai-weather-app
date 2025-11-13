import React from 'react';
import PropTypes from 'prop-types';

const SearchInput = ({ value, onChange, placeholder, onSearch, ...props }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-input-form">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input-field"
        {...props}
      />
      <button type="submit" className="search-input-button">Search</button>
    </form>
  );
};

SearchInput.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  onSearch: PropTypes.func
};

export default SearchInput;