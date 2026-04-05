import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { itemAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './AddItem.css';

const AddItem = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    condition: 'Good',
    donorName: '',
    description: '',
    phoneNumber: '',
    email: '',
    location: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Pre-fill donor info if user is logged in
  React.useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        donorName: user.name || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        location: user.location || '',
      }));
    }
  }, [user]);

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
    setLoading(true);

    // Validation
    if (!formData.name || !formData.donorName || !formData.phoneNumber || !formData.email || !formData.location) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    // Add userId to the item data
    const itemData = {
      ...formData,
      userId: user?.id,
    };

    const result = await itemAPI.addItem(itemData);

    if (result.success) {
      setSuccess('Item donated successfully! Thank you for your kindness.');
      setFormData({
        name: '',
        category: 'Electronics',
        condition: 'Good',
        donorName: user?.name || '',
        description: '',
        phoneNumber: user?.phoneNumber || '',
        email: user?.email || '',
        location: user?.location || '',
      });
      
      // Redirect to items page after 2 seconds
      setTimeout(() => {
        navigate('/items');
      }, 2000);
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const categories = ['Electronics', 'Clothing', 'Furniture', 'Books', 'Toys', 'Other'];
  const conditions = ['New', 'Like New', 'Good', 'Fair', 'Used'];

  return (
    <div className="add-item-container">
      <div className="add-item-card">
        <div className="add-item-header">
          <h2>Donate an Item</h2>
          <p>Share what you don't need with those who do</p>
        </div>

        <form onSubmit={handleSubmit} className="add-item-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="name">Item Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Laptop, Winter Jacket, Study Table"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="condition">Condition *</label>
              <select
                id="condition"
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                {conditions.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Item Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide details about the item (size, color, brand, condition notes, etc.)"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label htmlFor="donorName">Your Name *</label>
            <input
              type="text"
              id="donorName"
              name="donorName"
              value={formData.donorName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="555-1234"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location">Pickup Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Downtown Toronto, North York"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Donating...' : 'Donate Item'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItem;
