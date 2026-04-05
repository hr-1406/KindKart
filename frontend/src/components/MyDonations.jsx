import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { itemAPI } from '../services/api';
import './MyDonations.css';

const MyDonations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [totalDonations, setTotalDonations] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadDonations();
  }, [user]);

  const loadDonations = async () => {
    if (!user?.id) {
      setError('Please login to view your donations');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const result = await itemAPI.getUserItems(user.id);

    if (result.success) {
      setDonations(result.data.items || []);
      setTotalDonations(result.data.totalDonations || 0);
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const handleEdit = (itemId) => {
    navigate(`/edit-donation/${itemId}`);
  };

  const handleDelete = async (itemId, itemName) => {
    if (!confirm(`Are you sure you want to delete "${itemName}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(itemId);
    const result = await itemAPI.deleteItem(itemId, user.id);

    if (result.success) {
      // Remove from local state
      setDonations(donations.filter(item => item.id !== itemId));
      setTotalDonations(totalDonations - 1);
    } else {
      alert(`Failed to delete item: ${result.error}`);
    }

    setDeletingId(null);
  };

  if (loading) {
    return (
      <div className="my-donations-container">
        <div className="loading">Loading your donations...</div>
      </div>
    );
  }

  return (
    <div className="my-donations-container">
      <div className="my-donations-header">
        <h1>My Donations</h1>
        <p className="subtitle">Track your generous contributions to the community</p>
        
        <div className="donation-stats">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>{totalDonations}</h3>
              <p>Total Donations</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">❤️</div>
            <div className="stat-info">
              <h3>{donations.length}</h3>
              <p>Active Items</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🌟</div>
            <div className="stat-info">
              <h3>{user?.name}</h3>
              <p>Donor Name</p>
            </div>
          </div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {!error && donations.length === 0 ? (
        <div className="no-donations">
          <div className="no-donations-icon">📭</div>
          <h3>No Donations Yet</h3>
          <p>You haven't donated any items yet. Start making a difference today!</p>
          <a href="/donate" className="btn btn-primary">Donate an Item</a>
        </div>
      ) : (
        <div className="donations-grid">
          {donations.map((item) => (
            <div key={item.id} className="donation-card">
              <div className="donation-card-header">
                <h3>{item.name}</h3>
                <span className={`condition-badge condition-${item.condition.toLowerCase().replace(' ', '-')}`}>
                  {item.condition}
                </span>
              </div>

              <div className="donation-card-body">
                <div className="donation-info">
                  <span className="info-label">📂 Category:</span>
                  <span className="info-value">{item.category}</span>
                </div>

                {item.description && (
                  <div className="donation-info full-width">
                    <span className="info-label">📝 Description:</span>
                    <p className="item-description">{item.description}</p>
                  </div>
                )}

                <div className="donation-info">
                  <span className="info-label">📍 Location:</span>
                  <span className="info-value">{item.location}</span>
                </div>

                <div className="donation-info">
                  <span className="info-label">📧 Email:</span>
                  <span className="info-value">{item.email}</span>
                </div>

                <div className="donation-info">
                  <span className="info-label">📞 Phone:</span>
                  <span className="info-value">{item.phoneNumber}</span>
                </div>
              </div>

              <div className="donation-card-footer">
                <div className="donation-meta">
                  <span className="donated-by">Donated by: {item.donorName}</span>
                </div>
                <div className="donation-actions">
                  <button 
                    className="btn-action btn-edit"
                    onClick={() => handleEdit(item.id)}
                    disabled={deletingId === item.id}
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    className="btn-action btn-delete"
                    onClick={() => handleDelete(item.id, item.name)}
                    disabled={deletingId === item.id}
                  >
                    {deletingId === item.id ? '⏳ Deleting...' : '🗑️ Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyDonations;
