import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Share Kindness, <br />
            <span className="highlight">Transform Lives</span>
          </h1>
          <p className="hero-subtitle">
            KindKart connects people who want to give with those who need. 
            Donate items you no longer use and help someone in need.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started
            </Link>
            <Link to="/items" className="btn btn-outline btn-lg">
              Browse Items
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Register</h3>
            <p>Create a free account to start donating or browsing items</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎁</div>
            <h3>Donate</h3>
            <p>List items you no longer need and help someone else</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Browse</h3>
            <p>Find items you need from generous donors in your community</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Connect</h3>
            <p>Contact donors directly to arrange pickup or delivery</p>
          </div>
        </div>
      </section>



      <section className="cta-section">
        <h2>Ready to Make a Difference?</h2>
        <p>Join our community of kind-hearted individuals today</p>
        <div className="cta-buttons">
          {isAuthenticated ? (
            <Link to="/donate" className="btn btn-primary btn-lg">
              Donate an Item
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary btn-lg">
              Join KindKart Now
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
