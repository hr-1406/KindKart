import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { itemAPI } from '../services/api';
import './EditDonation.css';

const EditDonation = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    condition: '',
    description: '',
    phoneNumber: '',
    email: '',
    location: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadItem();
  }, [id, user]);

  const loadItem = async () => {
    if (!user?.id) {
      navigate('/login');
      return;
    }

    if (!id) {
      setError('Invalid item ID');
      setLoading(false);
      return;
    }

    setLoading(true);
    const result = await itemAPI.getItemById(id);

    if (result.success) {
      // Check ownership
      if (result.data.userId !== user.id) {
        setError('You can only edit your own donations');
        setTimeout(() => navigate('/my-donations'), 2000);
        setLoading(false);
        return;
      }

      setFormData({
        itemName: result.data.itemName || '',
        category: result.data.category || '',
        condition: result.data.condition || '',
        description: result.data.description || '',
        phoneNumber: result.data.phoneNumber || '',
        email: result.data.email || '',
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
    if (!formData.itemName || !formData.category || !formData.condition || !formData.location) {
      setError('Please fill in all required fields');
      setSubmitting(false);
      return;
    }

    // Prepare updates with userId for ownership verification
    const updates = {
      ...formData,
      userId: user.id,
    };

    const result = await itemAPI.updateItem(id, updates);

    if (result.success) {
      setSuccess('Donation updated successfully!');
      
      // Redirect to my donations page after 2 seconds
      setTimeout(() => {
        navigate('/my-donations');
      }, 2000);
    } else {
      setError(result.error);
    }

    setSubmitting(false);
  };

  const handleCancel = () => {
    if (confirm('Discard changes?')) {
      navigate('/my-donations');
    }
  };

  if (loading) {
    return (
      <div className="edit-donation-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading donation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-donation-container">
      <div className="edit-donation-card">
        <div className="edit-donation-header">
          <h2>✏️ Edit Donation</h2>
          <p>Update your donation details</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-donation-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="itemName">
              Item Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="itemName"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g., Winter Jacket, Study Table, etc."
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">
                Category <span className="required">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Clothing">Clothing</option>
                <option value="Books">Books</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Toys">Toys</option>
                <option value="Food">Food</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="condition">
                Condition <span className="required">*</span>
              </label>
              <select
                id="condition"
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select Condition</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide additional details about the item..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Your contact number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your contact email"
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
              placeholder="Pickup/Delivery location"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Updating...' : '💾 Update Donation'}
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

export default EditDonation;
