import React from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo.png";
import "./Header.css";

function Header() {
  return (
    // 'navbar-expand-lg' for proper mobile collapse behavior
    // py-3: adds padding top/bottom which is managed by fixed height in CSS
    <nav className="navbar navbar-expand-lg py-3 shadow-sm">
      {/* Container-fluid is the main wrapper */}
      <div className="container-fluid">

        {/* Logo (Stays on the left) */}
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Logo" className="logo-img" />
        </Link>
        
        {/* Hamburger Toggler Button (for mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavContent" 
          aria-controls="navbarNavContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          {/* Default Bootstrap Toggler Icon */}
          <span className="navbar-toggler-icon"></span> 
        </button>

        {/* Collapsible Content: Links, Search, and Login */}
        <div className="collapse navbar-collapse" id="navbarNavContent">
          
          {/* Navbar links: me-auto pushes the search/login form to the right on PC */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/gallery">Gallery</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/myboard">My Board</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
          </ul>

          {/* RIGHT SIDE: Search + Login (w-100 on mobile, w-lg-auto on large screens) */}
          <form className="d-flex align-items-center gap-3 mt-3 mt-lg-0 w-80 w-lg-auto"> 
            <input
              className="form-control search-input flex-grow-1"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
            {/* Login Icon: text-white removed; color managed by CSS for consistency */}
            <Link to="/login" className="login-icon">
               <FaUserCircle size={32} />
            </Link>
          </form>
        </div>
        
      </div>
    </nav>
  );
}

export default Header;