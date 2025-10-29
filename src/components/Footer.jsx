import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} MyStore | All Rights Reserved</p>
      <div>
        <a href="#">Privacy Policy</a> | <a href="#">Contact Us</a>
      </div>
    </footer>
  );
}

export default Footer;