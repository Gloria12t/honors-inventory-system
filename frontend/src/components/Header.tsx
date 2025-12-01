import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>Inventory Management System</h1>
          <div className="college-name">University of South Florida Judy Genshaft Honors College</div>
        </div>
        <div className="header-contact">
          <a href="mailto:contactus@honors.usf.edu" className="contact-item">
            contactus@honors.usf.edu
          </a>
          <span className="contact-item">
            (813) 974-3087
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;