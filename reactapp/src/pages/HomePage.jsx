import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // Import the specific CSS for this component

const HomePage = () => {
    return (
        <div className="home-container">
            <nav className="home-nav">
                <div className="nav-content">
                    <div className="nav-logo">FoodTruck Portal</div>
                    <div className="nav-buttons">
                        <Link to="/login" className="nav-button login-button">
                            Login
                        </Link>
                        <Link to="/signup" className="nav-button signup-button">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </nav>
            <main className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Streamline Your Food Truck Business
                    </h1>
                    <p className="hero-description">
                        From application to inspection, our portal simplifies every step of managing your food truck permits and licenses. Join us and get on the road faster!
                    </p>
                </div>
            </main>
        </div>
    );
};

export default HomePage;