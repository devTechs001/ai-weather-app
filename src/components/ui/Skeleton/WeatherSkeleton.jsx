import React from 'react';
import './WeatherSkeleton.css';

const WeatherSkeleton = () => {
  return (
    <div className="weather-skeleton">
      <div className="skeleton-header">
        <div className="skeleton-text skeleton-text-large"></div>
      </div>
      <div className="skeleton-content">
        <div className="skeleton-temperature"></div>
        <div className="skeleton-condition"></div>
        <div className="skeleton-details">
          <div className="skeleton-detail-item"></div>
          <div className="skeleton-detail-item"></div>
        </div>
      </div>
    </div>
  );
};

export default WeatherSkeleton;