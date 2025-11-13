import { useState, useEffect } from 'react';
import usePWA from './usePWA';

// Custom hook for install prompt
const useInstallPrompt = () => {
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const { canInstall, installPWA } = usePWA();

  useEffect(() => {
    setShowInstallPrompt(canInstall);
  }, [canInstall]);

  const handleInstall = async () => {
    const success = await installPWA();
    if (success) {
      setShowInstallPrompt(false);
    }
  };

  return {
    showInstallPrompt,
    handleInstall
  };
};

export default useInstallPrompt;