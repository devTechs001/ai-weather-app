import React from 'react';
import { Layout } from '../../components/layout';
import './Profile.module.css';

const ProfilePage = () => {
  return (
    <Layout>
      <div className="profile-page">
        <h1>User Profile</h1>
        <div className="profile-info">
          <div className="profile-field">
            <label>Name</label>
            <input type="text" defaultValue="John Doe" />
          </div>
          <div className="profile-field">
            <label>Email</label>
            <input type="email" defaultValue="john@example.com" />
          </div>
          <div className="profile-field">
            <label>Joined</label>
            <span>January 1, 2023</span>
          </div>
        </div>
        <button className="save-button">Save Changes</button>
      </div>
    </Layout>
  );
};

export default ProfilePage;