import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) {
      setError('Please login to view your profile');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const result = await userAPI.getUserById(user.id);

    if (result.success) {
      setProfileData(result.data);
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <span className="avatar-icon">👤</span>
          </div>
          <h1>About Me</h1>
          <p className="profile-subtitle">Your personal information</p>
        </div>

        <div className="profile-body">
          <div className="profile-field">
            <div className="field-icon">👨</div>
            <div className="field-content">
              <label>Full Name</label>
              <span>{profileData?.name}</span>
            </div>
          </div>

          <div className="profile-field">
            <div className="field-icon">📧</div>
            <div className="field-content">
              <label>Email Address</label>
              <span>{profileData?.email}</span>
            </div>
          </div>

          <div className="profile-field">
            <div className="field-icon">📞</div>
            <div className="field-content">
              <label>Phone Number</label>
              <span>{profileData?.phoneNumber}</span>
            </div>
          </div>

          <div className="profile-field">
            <div className="field-icon">📍</div>
            <div className="field-content">
              <label>Location</label>
              <span>{profileData?.location}</span>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <Link to="/edit-profile" className="btn btn-primary">
            ✏️ Edit Profile
          </Link>
          <Link to="/my-donations" className="btn btn-outline">
            📦 My Donations
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
