// src/pages/Services.jsx

import React from 'react';
import { 
    FaCouch, 
    FaLightbulb, 
    FaHome, 
    FaPalette, 
    FaCheckCircle 
} from 'react-icons/fa';
import './Services.css';

function Services() {
  return (
    <div className="services-page-container bg-white py-5">
      <div className="container">
        
        {/* Main Heading */}
        <h2 className="text-center services-main-heading mb-5">
            What We Do?
        </h2>

        <div className="row g-4">
          
          {/* LEFT COLUMN: 4 Services (2x2 Grid) */}
          <div className="col-lg-8">
            <div className="row g-4 services-grid">
              
              {/* 1. Furniture Design */}
              <div className="col-md-6">
                <div className="service-card">
                  <h3 className="service-title">
                    <FaCouch className="service-icon" style={{ color: '#9932CC' }} /> 
                    Furniture Design
                  </h3>
                  <p className="service-description">
                    We create modern and functional furniture pieces that perfectly fit 
                    your space and reflect your personal style.
                  </p>
                </div>
              </div>

              {/* 2. Interior Design */}
              <div className="col-md-6">
                <div className="service-card">
                  <h3 className="service-title">
                    <FaLightbulb className="service-icon" style={{ color: '#FFA500' }} /> 
                    Interior Design
                  </h3>
                  <p className="service-description">
                    From concept to completion we design beautiful interiors that make 
                    every room feel like home.
                  </p>
                </div>
              </div>

              {/* 3. Housing Staging */}
              <div className="col-md-6">
                <div className="service-card">
                  <h3 className="service-title">
                    <FaHome className="service-icon" style={{ color: '#00BFFF' }} /> 
                    Housing Staging
                  </h3>
                  <p className="service-description">
                    From concept to completion we design beautiful and comfortable 
                    interiors that make every room feel like home.
                  </p>
                </div>
              </div>

              {/* 4. Sample Handling */}
              <div className="col-md-6">
                <div className="service-card">
                  <h3 className="service-title">
                    <FaPalette className="service-icon" style={{ color: '#FF4500' }} /> 
                    Sample Handling
                  </h3>
                  <p className="service-description">
                    We manage material and fabric samples efficiently to help clients 
                    visualize textures, patterns and final looks easily.
                  </p>
                </div>
              </div>
              
            </div>
          </div>

          {/* RIGHT COLUMN: Full Servicing Offering */}
          <div className="col-lg-4 d-flex flex-column align-items-start">
            <div className="offering-section p-4">
                
                <h3 className="offering-title mb-4">
                    Full Servicing Offering
                </h3>
                
                {/* List of services */}
                <ul className="offering-list">
                    <li><FaCheckCircle className="check-icon" /> Space planning</li>
                    <li><FaCheckCircle className="check-icon" /> Furniture selection</li>
                    <li><FaCheckCircle className="check-icon" /> Color and lighting setup</li>
                    <li><FaCheckCircle className="check-icon" /> Custom décor design</li>
                    <li><FaCheckCircle className="check-icon" /> Installation & finishing touches</li>
                </ul>
                
                {/* Learn More Button */}
                <div className="mt-5 text-center w-100">
                    <button className="learn-more-button">
                        Learn More
                    </button>
                </div>
                
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Services;