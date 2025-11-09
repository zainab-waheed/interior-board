import React from 'react';
// React Icons se icons import kar rahe hain (FaGg/FaPhone/FaMap ki jagah yahan kuch milte-julte icons istemaal kiye gaye hain)
import { FaBuilding, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className="main-footer">
      

      
      <div className="footer-content">
        
        {/* Column 1: About Us */}
        <div className="footer-col about-us">
          {/* Icon from image (Using FaBuilding as a generic place icon) */}
          <div className="icon-placeholder">
             <FaBuilding size={35} color="#48b7b7" /> 
          </div>
          <h3>About Us</h3>
          <p>
            We're an interior design team dedicated to turning your spaces into elegant,
            functional, and personalized homes
          </p>
        </div>

        {/* Column 2: Contact Information */}
        <div className="footer-col contact-info">
          {/* Icon from image (Using FaPhoneAlt for phone) */}
          <div className="icon-placeholder">
            <FaPhoneAlt size={35} color="#48b7b7" />
          </div>
          <h3> </h3> {}
          <p>+92 0453271843</p>
          <p>zch672893@gmail.com</p>
          <p>interior45@gmail.com</p>
        </div>

        {/* Column 3: Location */}
        <div className="footer-col location-info">
          {/* Icon from image (Using FaMapMarkerAlt for location) */}
          <div className="icon-placeholder">
            <FaMapMarkerAlt size={35} color="#48b7b7" />
          </div>
          <h3> </h3> {}
          <p>Building 56, Behria Town</p>
          <p>Lahore, Pakistan</p>
        </div>
      </div>
      
      {}
    </footer>
  );
}

export default Footer;