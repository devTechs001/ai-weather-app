import React from 'react';
import PropTypes from 'prop-types';
import './ErrorFallback.css';

const ErrorFallback = ({ error, errorInfo, onReset }) => {
  return (
    <div className="error-fallback">
      <h2>Something went wrong 😢</h2>
      <details style={{ whiteSpace: 'pre-wrap' }}>
        {error && error.toString()}
        <br />
        {errorInfo.componentStack}
      </details>
      <button onClick={onReset}>Try again</button>
    </div>
  );
};

ErrorFallback.propTypes = {
  error: PropTypes.instanceOf(Error),
  errorInfo: PropTypes.shape({
    componentStack: PropTypes.string
  }),
  onReset: PropTypes.func.isRequired
};

export default ErrorFallback;