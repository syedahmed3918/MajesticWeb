import React from 'react';
import { Link } from 'react-router-dom';
import logo from './M.png';
import './Navs.css'; // Import the CSS file
 

function Navs() {
  return (
    <div className="navs">
      <header className="App-header">
        {/* Place any header content here */}
      </header>
      <nav className="navbar">
        <Link to="/">
          <img src={logo} alt="Logo" style={{ height: '70px' }} />
          <br />
          <span className="navbar-logo-text">Majestic Garage Doors</span>
        </Link>
        <ul className="navbar-tabs">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/services">Services</Link>
          </li>
          <li>
            <Link to ="/door">Build Your Door!</Link>
          </li>
          <li>
            <Link to ="/products">Products</Link>
          </li>
          <li>
            <Link to="/gallery">Gallery</Link>
          </li>
          <li>
            <Link to ="/contact">Contact Us</Link>
          </li>
         
        </ul>
      </nav>
    </div>
  );
}

export default Navs;
