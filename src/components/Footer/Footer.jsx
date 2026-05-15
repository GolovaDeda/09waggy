import React from 'react';
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__copyright">
          ©2026 Waggy. All rights reserved.
        </p>
        <p className="footer__student">
          тут ваша фамилия
        </p>
      </div>
    </footer>
  );
};

export default Footer;