import React, { useState } from 'react';
import { Link } from 'gatsby'; // Assuming Gatsby for routing

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <header className="site-header">
      <div className="logo">
        <h1>Simmons Foundation 101</h1>
      </div>
      <nav className={`site-navigation ${showMenu ? 'active' : ''}`}>
        <div className="menu-toggle" onClick={toggleMenu}>
          <div className="hamburger"></div>
        </div>
        <ul className="menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="#our-mission">Our Mission</Link></li>
          {/* Add more navigation links if needed */}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
