// Performance Monitoring Service
const performanceMonitoring = {
  // Measure function execution time
  measureFunction: async (fn, name) => {
    const start = performance.now();
    try {
      const result = await fn();
      const end = performance.now();
      
      console.log(`[Performance] Function ${name} took ${end - start} milliseconds`);
      
      // In a real app, you'd send this to a monitoring service
      performanceMonitoring.sendMetric('function_execution_time', {
        function_name: name,
        execution_time: end - start
      });
      
      return result;
    } catch (error) {
      const end = performance.now();
      console.log(`[Performance] Function ${name} failed after ${end - start} milliseconds`);
      throw error;
    }
  },

  // Measure API call performance
  measureApiCall: async (apiCall, endpoint) => {
    const start = performance.now();
    try {
      const result = await apiCall();
      const end = performance.now();
      
      console.log(`[Performance] API call to ${endpoint} took ${end - start} milliseconds`);
      
      performanceMonitoring.sendMetric('api_call_duration', {
        endpoint,
        duration: end - start,
        status: 'success'
      });
      
      return result;
    } catch (error) {
      const end = performance.now();
      console.log(`[Performance] API call to ${endpoint} failed after ${end - start} milliseconds`);
      
      performanceMonitoring.sendMetric('api_call_duration', {
        endpoint,
        duration: end - start,
        status: 'error'
      });
      
      throw error;
    }
  },

  // Send performance metrics to server
  sendMetric: (name, value) => {
    // In a real app, this would send metrics to a monitoring service
    console.log(`[Metrics] ${name}:`, value);
    
    // Example of sending to a metrics endpoint
    // navigator.sendBeacon('/api/metrics', JSON.stringify({
    //   name,
    //   value,
    //   timestamp: new Date().toISOString(),
    //   userAgent: navigator.userAgent
    // }));
  },

  // Track page load performance
  trackPageLoad: () => {
    if (performance.timing) {
      const timing = performance.timing;
      const loadTime = timing.loadEventEnd - timing.navigationStart;
      
      console.log(`[Performance] Page loaded in ${loadTime} milliseconds`);
      
      performanceMonitoring.sendMetric('page_load_time', loadTime);
    }
  },

  // Track web vitals (Core Web Vitals)
  trackWebVitals: () => {
    // This would track metrics like LCP, FID, CLS
    // using the web-vitals library or similar
    console.log('[Performance] Tracking web vitals...');
    
    // In a real app, you'd use Google's web-vitals library:
    // import { getLCP, getFID, getCLS } from 'web-vitals';
    // getLCP(console.log);
    // getFID(console.log);
    // getCLS(console.log);
  }
};

export default performanceMonitoring;