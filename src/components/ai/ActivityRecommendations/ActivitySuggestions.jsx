import React from 'react';
import PropTypes from 'prop-types';
import './ActivitySuggestions.css';

const ActivitySuggestions = ({ weatherData }) => {
  if (!weatherData) {
    return (
      <div className="activity-suggestions">
        <h3>Suggested Activities</h3>
        <p>Provide weather data to get activity recommendations.</p>
      </div>
    );
  }

  // Generate suggestions based on weather conditions
  const getActivities = (condition, temp) => {
    if (condition.includes('rain') || condition.includes('shower')) {
      return {
        indoor: ["Read a book", "Watch movies", "Indoor yoga", "Cooking"],
        outdoor: ["Only if waterproof gear is available"],
        caution: "Stay indoors during heavy rain"
      };
    } else if (condition.includes('snow')) {
      return {
        indoor: ["Warm indoors with hot beverages"],
        outdoor: ["Sledding", "Building snowmen", "Winter hiking"],
        caution: "Dress warmly, check road conditions"
      };
    } else if (condition.includes('clear') || condition.includes('sunny')) {
      if (temp > 25) {
        return {
          indoor: ["Exercise in AC", "Museum visit"],
          outdoor: ["Beach visit", "Swimming", "Outdoor games", "Evening walks"],
          caution: "Use sunscreen, stay hydrated"
        };
      } else {
        return {
          indoor: ["Light activities"],
          outdoor: ["Hiking", "Cycling", "Picnic", "Outdoor sports"],
          caution: "Enjoy the nice weather!"
        };
      }
    } else if (condition.includes('cloud') || condition.includes('overcast')) {
      return {
        indoor: ["Exercise", "Gardening (covered)", "Art projects"],
        outdoor: ["Walking", "Photography", "Leisurely cycling"],
        caution: "Perfect weather for outdoor activities"
      };
    } else {
      return {
        indoor: ["Stay indoors"],
        outdoor: ["Limited outdoor activities"],
        caution: "Check weather conditions before going out"
      };
    }
  };

  const activities = getActivities(weatherData.description, weatherData.temperature);

  return (
    <div className="activity-suggestions">
      <h3>Activity Recommendations for {weatherData.description}</h3>
      <div className="activities-grid">
        <div className="activity-section">
          <h4>Indoor Activities</h4>
          <ul>
            {activities.indoor.map((activity, index) => (
              <li key={index}>{activity}</li>
            ))}
          </ul>
        </div>
        <div className="activity-section">
          <h4>Outdoor Activities</h4>
          <ul>
            {activities.outdoor.map((activity, index) => (
              <li key={index}>{activity}</li>
            ))}
          </ul>
        </div>
        <div className="activity-section caution">
          <h4>Caution</h4>
          <p>{activities.caution}</p>
        </div>
      </div>
    </div>
  );
};

ActivitySuggestions.propTypes = {
  weatherData: PropTypes.shape({
    description: PropTypes.string.isRequired,
    temperature: PropTypes.number.isRequired
  })
};

export default ActivitySuggestions;