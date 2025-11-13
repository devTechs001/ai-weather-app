import { useState } from 'react';

// Custom hook for copying text to clipboard
const useCopyToClipboard = (timeout = 2000) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = (text) => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.clipboard) {
      window.navigator.clipboard.writeText(text).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), timeout);
      });
    }
  };

  return { isCopied, copyToClipboard };
};

export default useCopyToClipboard;