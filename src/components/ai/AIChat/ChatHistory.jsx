import React from 'react';
import PropTypes from 'prop-types';
import ChatMessage from './ChatMessage';
import './ChatHistory.css';

const ChatHistory = ({ messages }) => {
  return (
    <div className="chat-history">
      <h4>Recent Conversations</h4>
      <div className="history-messages">
        {messages && messages.slice(0, 5).map((message) => (
          <div key={message.id} className="history-item">
            <ChatMessage message={message} />
          </div>
        ))}
      </div>
    </div>
  );
};

ChatHistory.propTypes = {
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      text: PropTypes.string.isRequired,
      sender: PropTypes.oneOf(['user', 'ai']).isRequired,
      timestamp: PropTypes.instanceOf(Date).isRequired
    })
  )
};

export default ChatHistory;