import React from 'react';

const CardSkeleton = () => {
  return (
    <div className="card-skeleton">
      <div className="skeleton-card">
        <div className="skeleton-card-header"></div>
        <div className="skeleton-card-content">
          <div className="skeleton-card-line"></div>
          <div className="skeleton-card-line"></div>
          <div className="skeleton-card-line short"></div>
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;