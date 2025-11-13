// Analytics Service
const analyticsService = {
  // Track custom events
  trackEvent: (eventName, properties = {}) => {
    // In a real app, this would send data to an analytics service like GA4, Mixpanel, etc.
    console.log(`[Analytics] Event: ${eventName}`, properties);
    
    // Example of sending to a hypothetical analytics endpoint
    // fetch('/api/analytics/track', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     event: eventName,
    //     properties,
    //     timestamp: new Date().toISOString(),
    //     userAgent: navigator.userAgent,
    //   })
    // });
  },

  // Track page views
  trackPageView: (pageName, properties = {}) => {
    analyticsService.trackEvent('page_view', {
      page: pageName,
      ...properties
    });
  },

  // Track weather-related events
  trackWeatherSearch: (location, units = 'metric') => {
    analyticsService.trackEvent('weather_search', {
      location,
      units,
      timestamp: new Date().toISOString()
    });
  },

  trackForecastView: (location, type = 'daily') => {
    analyticsService.trackEvent('forecast_view', {
      location,
      type,
      timestamp: new Date().toISOString()
    });
  },

  trackAIFeatureUse: (feature, properties = {}) => {
    analyticsService.trackEvent('ai_feature_use', {
      feature,
      ...properties,
      timestamp: new Date().toISOString()
    });
  },

  // Track user preferences
  trackPreferenceChange: (preference, newValue, oldValue = null) => {
    analyticsService.trackEvent('preference_change', {
      preference,
      newValue,
      oldValue,
      timestamp: new Date().toISOString()
    });
  }
};

export default analyticsService;