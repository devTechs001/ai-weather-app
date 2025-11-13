import { useState, useEffect, useRef } from 'react';

// Custom hook for intersection observer
const useIntersectionObserver = (options = {}) => {
  const [entry, setEntry] = useState({});
  const [node, setNode] = useState(null);
  
  const observer = useRef();

  useEffect(() => {
    // Create the observer
    observer.current = new IntersectionObserver(([entry]) => setEntry(entry), options);
  }, [options]);

  useEffect(() => {
    if (observer.current && node) {
      observer.current.observe(node);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [node]);

  return [setNode, entry];
};

export default useIntersectionObserver;