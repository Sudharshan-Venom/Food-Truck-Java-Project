import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="intro-section">
        <h1>Welcome to the Food Truck Portal</h1>
        <p>
          Your one-stop solution for managing food truck applications, inspections, and licenses. 
          Whether you are a vendor looking to apply, or an administrator managing the system, 
          we have the tools you need.
        </p>
      </div>
      <div className="action-buttons">
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/signup" className="btn btn-secondary">Signup</Link>
      </div>
    </div>
  );
};

export default Home;