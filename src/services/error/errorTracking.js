// Error Tracking Service
const errorTrackingService = {
  // Log error to console and remote service
  logError: (error, context = {}) => {
    console.error('[Error Tracking]', error, context);
    
    // In a real app, this would send error data to a service like Sentry, Bugsnag, etc.
    // fetch('/api/errors', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     message: error.message,
    //     stack: error.stack,
    //     context,
    //     timestamp: new Date().toISOString(),
    //     userAgent: navigator.userAgent,
    //     url: window.location.href
    //   })
    // });
  },

  // Log warning
  logWarning: (message, context = {}) => {
    console.warn('[Warning]', message, context);
    
    // In a real app, you might send warnings to your error tracking service
    // especially if they could lead to errors
  },

  // Track handled errors (like API failures that have fallbacks)
  logHandledError: (error, context = {}) => {
    console.info('[Handled Error]', error, context);
    
    // You might still want to track these for monitoring purposes
  }
};

export default errorTrackingService;