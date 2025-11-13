import React from 'react';
import PropTypes from 'prop-types';
import './ShareButton.css';

const ShareButton = ({ title = 'Check out this weather app!', url = window.location.href }) => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          url
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
      } catch (error) {
        console.error('Error copying to clipboard:', error);
      }
    }
  };

  return (
    <button className="share-button" onClick={handleShare}>
      Share
    </button>
  );
};

ShareButton.propTypes = {
  title: PropTypes.string,
  url: PropTypes.string
};

export default ShareButton;