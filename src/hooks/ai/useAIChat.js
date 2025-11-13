import { useState } from 'react';

// Custom hook for AI chat functionality
const useAIChat = (initialMessages = []) => {
  const [messages, setMessages] = useState(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (message, context = {}) => {
    if (!message.trim()) return;

    // Add user message to chat
    const userMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call to AI service
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate AI response based on message and context
      const aiResponse = generateAIResponse(message, context);

      setMessages(prev => [...prev, aiResponse]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Simple response generation function
  const generateAIResponse = (message, context) => {
    const lowerMessage = message.toLowerCase();
    let responseText = "I'm your AI weather assistant. How can I help you with weather information?";

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      responseText = "Hello! I'm your AI weather assistant. Ask me about current conditions, forecasts, or weather insights.";
    } else if (lowerMessage.includes('temperature') || lowerMessage.includes('temp')) {
      const temp = context.currentWeather?.temperature || 22;
      responseText = `The current temperature is ${temp}°C. Is there anything specific about the temperature you'd like to know?`;
    } else if (lowerMessage.includes('rain') || lowerMessage.includes('precipitation')) {
      responseText = "Based on the forecast, there's a low chance of rain in the next 6 hours. The precipitation probability is 20%.";
    } else if (lowerMessage.includes('forecast') || lowerMessage.includes('tomorrow')) {
      responseText = "Tomorrow's forecast shows partly cloudy conditions with a high of 24°C and a low of 16°C.";
    } else if (lowerMessage.includes('outfit') || lowerMessage.includes('what to wear')) {
      const temp = context.currentWeather?.temperature || 22;
      if (temp > 25) {
        responseText = "With the current temperature of " + temp + "°C, I recommend light clothing like t-shirts and shorts.";
      } else if (temp > 15) {
        responseText = "At " + temp + "°C, I suggest wearing a light jacket over your regular clothes.";
      } else {
        responseText = "With the temperature at " + temp + "°C, I recommend warm clothing including a jacket and possibly a sweater.";
      }
    }

    return {
      id: Date.now() + 1,
      text: responseText,
      sender: 'ai',
      timestamp: new Date()
    };
  };

  const clearChat = () => {
    setMessages([]);
  };

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat
  };
};

export default useAIChat;