import React from 'react';
import './Home.css';
import backgroundImage from '../assets/back.jpg'; 

function Home() {
  
  // Inline style for setting the background image dynamically
  const heroStyle = {
    backgroundImage: `url(${backgroundImage})`,
  };

  return (
    // 🔑 Style prop apply kiya
    <div className="hero-section" style={heroStyle}>
      <div className="hero-content">
        
        {/* Title */}
        <h1 className="hero-title">Find Your Interior Inspiration</h1>
        
        {/* Heading / Description */}
        <p className="hero-description">
          Interior design brings beauty, comfort and style to your spaces. Explore ideas
          that match your personality and lifestyle
        </p>
        
        {/* Button */}
        <button className="hero-button">
          View More
        </button>
        
      </div>
    </div>
  );
}

export default Home;