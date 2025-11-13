import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import ChatHistory from './ChatHistory';
import './AIChat.css';

const AIChat = ({ weatherData, location }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello! I'm your AI weather assistant for ${location}. How can I help you?`, sender: 'ai', timestamp: new Date() }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSendMessage = (message) => {
    const userMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: `I understand you're asking about "${message}". Based on the current weather in ${location}, I can tell you that it's ${weatherData?.description || 'sunny'} with a temperature of ${weatherData?.temperature || '22'}°C.`,
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);
  };

  // Scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="ai-chat">
      <div className="chat-header">
        <h3>AI Weather Assistant</h3>
      </div>
      
      <div className="chat-messages">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isTyping && (
          <div className="typing-indicator">
            <span>AI is typing...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
};

AIChat.propTypes = {
  weatherData: PropTypes.object,
  location: PropTypes.string
};

export default AIChat;