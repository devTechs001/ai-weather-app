import React from 'react';
import { Layout } from '../../components/layout';
import { 
  GeneralSettings, 
  NotificationSettings, 
  UnitSettings, 
  PrivacySettings 
} from './index'; // Assuming these components exist
import './Settings.module.css';

const SettingsPage = () => {
  return (
    <Layout>
      <div className="settings-page">
        <h1>Settings</h1>
        <div className="settings-tabs">
          <GeneralSettings />
          <UnitSettings />
          <NotificationSettings />
          <PrivacySettings />
        </div>
      </div>
    </Layout>
  );
};

export default SettingsPage;