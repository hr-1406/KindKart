import React, { useState, useEffect } from 'react';
import { itemAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './ItemList.css';

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const { user } = useAuth();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    const result = await itemAPI.getAllItems();

    if (result.success) {
      setItems(result.data);
      setError('');
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const categories = ['All', 'Electronics', 'Clothing', 'Furniture', 'Books', 'Toys', 'Other'];

  const filteredItems = filter === 'All' 
    ? items 
    : items.filter(item => item.category === filter);

  if (loading) {
    return (
      <div className="items-container">
        <div className="loading">Loading items...</div>
      </div>
    );
  }

  return (
    <div className="items-container">
      <div className="items-header">
        <h1>Available Items</h1>
        <p>Browse donated items and find what you need</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filter-section">
        <label>Filter by Category:</label>
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="no-items">
          <p>No items found in this category.</p>
        </div>
      ) : (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-category-badge">{item.category}</div>
              <div className="item-content">
                <h3>{item.name}</h3>
                {item.description && (
                  <p className="item-description">{item.description}</p>
                )}
                <div className="item-details">
                  <div className="item-info">
                    <span className="label">Condition:</span>
                    <span className={`condition ${item.condition.toLowerCase()}`}>
                      {item.condition}
                    </span>
                  </div>
                  <div className="item-info">
                    <span className="label">Donated by:</span>
                    <span>{item.donorName}</span>
                  </div>
                  <div className="item-info">
                    <span className="label">Location:</span>
                    <span>📍 {item.location}</span>
                  </div>
                  <div className="item-info">
                    <span className="label">Phone:</span>
                    <span>📞 {item.phoneNumber}</span>
                  </div>
                  <div className="item-info">
                    <span className="label">Email:</span>
                    <span>✉️ {item.email}</span>
                  </div>
                </div>
              </div>
              <div className="item-footer">
                <a 
                  href={`mailto:${item.email}?subject=Interested in ${item.name}`}
                  className="btn-contact"
                >
                  Contact via Email
                </a>
                <a 
                  href={`tel:${item.phoneNumber}`}
                  className="btn-contact btn-contact-secondary"
                >
                  Call Donor
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItemList;
