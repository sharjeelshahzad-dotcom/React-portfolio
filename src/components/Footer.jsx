import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <p>
          &copy; 2025 Sharjeel Shahzad — Full Stack Developer. Built with
          <i className="fas fa-heart" style={{ color: '#ef4444', margin: '0 4px' }}></i>
          and modern web tools.
        </p>
        <div style={{ marginTop: '0.8rem' }}>
          <a href="https://github.com/sharjeelshahzad-dotcom" target="_blank" rel="noreferrer" style={{ color: '#9ca3af', margin: '0 0.6rem' }}><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/sharjeel-shahzad-1527623aa/" target="_blank" rel="noreferrer" style={{ color: '#9ca3af', margin: '0 0.6rem' }}><i className="fab fa-linkedin-in"></i></a>
          <a href="https://x.com/Sharjeel_Pro" target="_blank" rel="noreferrer" style={{ color: '#9ca3af', margin: '0 0.6rem' }}><i className="fab fa-x-twitter"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;