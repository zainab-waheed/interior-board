import React, { useState } from 'react';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import './Login.css';
import loginImage from '../assets/login.jpg'; 

function LoginPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted with data:", formData);
    alert("Sign Up form submitted! Check console for data.");
  };
  const imagePanelStyle = {
    backgroundImage: `url(${loginImage})`,
  };
  
  return (
    <div className="login-container">
      <div className="login-card">
        
        {/* Left Panel: The Form (Unchanged) */}
        <div className="login-form-panel">
          
          <h2 className="title">Get Started</h2>
          
          <form className="login-form" onSubmit={handleSubmit}>
            
            <div className="input-group">
              <FaUser className="input-icon" />
              <input 
                type="text" 
                placeholder="Username" 
                aria-label="Username" 
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input 
                type="email" 
                placeholder="Example@mail.com" 
                aria-label="Email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input 
                type="password" 
                placeholder="Password" 
                aria-label="Password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input 
                type="password" 
                placeholder="Confirm Password" 
                aria-label="Confirm Password" 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <p className="login-link-text">
              Already have an account? <a href="#" className="login-link">Login</a>
            </p>

            <button type="submit" className="btn primary-btn">
              Sign Up
            </button>
            
            <p className="or-text">OR</p>
            
            <button type="button" className="btn google-btn">
              <FcGoogle size={20} style={{ marginRight: '8px' }} />
              Continue with Google
            </button>
            
          </form>

        </div>
        
        {/* Right Panel: The Image/Text */}
        {}
        <div className="login-image-panel" style={imagePanelStyle}> 
          <div className="image-overlay-text">
            <h1>Make Over Your Room</h1>
            <h2>Gain More Comfort</h2>
            <p>"Everyone deserves to be happy"</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LoginPage;