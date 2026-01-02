import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Course Registration System. All rights reserved.</p>
        <p>Contact us: sam@courseregistration.com</p>
      </div>
    </footer>
  );
};

export default Footer;