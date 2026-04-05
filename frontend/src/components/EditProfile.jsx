import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import './EditProfile.css';

const EditProfile = () => {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    location: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) {
      navigate('/login');
      return;
    }

    setLoading(true);
    const result = await userAPI.getUserById(user.id);

    if (result.success) {
      setFormData({
        name: result.data.name || '',
        email: result.data.email || '',
        phoneNumber: result.data.phoneNumber || '',
        location: result.data.location || '',
      });
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    // Validation
    if (!formData.name || !formData.phoneNumber || !formData.location) {
      setError('Please fill in all required fields');
      setSubmitting(false);
      return;
    }

    // Prepare updates (exclude email as it cannot be changed)
    const updates = {
      name: formData.name,
      phoneNumber: formData.phoneNumber,
      location: formData.location,
    };

    const result = await userAPI.updateUser(user.id, updates);

    if (result.success) {
      // Update user in context and localStorage
      const updatedUser = { ...user, ...result.data };
      login(updatedUser);

      setSuccess('Profile updated successfully!');
      
      // Redirect to profile page after 2 seconds
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    } else {
      setError(result.error);
    }

    setSubmitting(false);
  };

  const handleCancel = () => {
    if (confirm('Discard changes?')) {
      navigate('/profile');
    }
  };

  if (loading) {
    return (
      <div className="edit-profile-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-profile-container">
      <div className="edit-profile-card">
        <div className="edit-profile-header">
          <h2>✏️ Edit Profile</h2>
          <p>Update your personal information</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-profile-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="name">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              disabled
              className="disabled-field"
            />
            <small className="field-note">Email cannot be changed</small>
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">
              Phone Number <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">
              Location <span className="required">*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your location"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : '💾 Save Changes'}
            </button>
            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={handleCancel}
              disabled={submitting}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
