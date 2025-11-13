import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout/Layout';
import ErrorBoundary from './components/layout/ErrorBoundary/ErrorBoundary';
import { useOfflineStatus } from './hooks/pwa/useOfflineStatus';
import { useInstallPrompt } from './hooks/pwa/useInstallPrompt';

// Lazy load pages
import Home from './pages/Home/Home';
import Forecast from './pages/Forecast/Forecast';
import Map from './pages/Map/Map';
import Favorites from './pages/Favorites/Favorites';
import AIInsights from './pages/AIInsights/AIInsights';
import Settings from './pages/Settings/Settings';
import NotFound from './pages/NotFound/NotFound';
import Offline from './pages/Offline/Offline';

// Removed App.css import - using Tailwind CSS instead

function App() {
  const isOffline = useOfflineStatus();
  const { promptInstall, isInstallable } = useInstallPrompt();

  useEffect(() => {
    // Initialize app
    console.log('AI Weather App initialized');
  }, []);

  if (isOffline) {
    return <Offline />;
  }

  return (
    <ErrorBoundary>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/map" element={<Map />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/ai-insights" element={<AIInsights />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
        <Toaster position="top-right" />
      </Layout>
    </ErrorBoundary>
  );
}

export default App;