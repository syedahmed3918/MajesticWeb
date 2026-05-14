import React from 'react';
import './Footer.css'; // Import the CSS file

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-tabs">
        <ul>
          <li><a href="/careers">Careers</a></li>
          <li><a href="/contact">Contact Us</a></li>
          <li><a href="/build-your-door">Build Your Door</a></li>
          <li><a href="/services">Services</a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
