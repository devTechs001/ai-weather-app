import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const FullPageLoader = () => {
  return (
    <div className="full-page-loader">
      <LoadingSpinner size="large" />
      <p>Loading...</p>
    </div>
  );
};

export default FullPageLoader;