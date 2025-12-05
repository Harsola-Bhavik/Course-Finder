import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">
          <a href="#top" className="navbar-brand">
            <span className="brand-icon">🎓</span>
            <span className="brand-text">Course Finder</span>
          </a>
          
          <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
            <a href="#main-content" className="nav-link" onClick={() => setIsOpen(false)}>Courses</a>
            <a href="#categories" className="nav-link" onClick={() => setIsOpen(false)}>Categories</a>
            <a href="#about" className="nav-link" onClick={() => setIsOpen(false)}>About</a>
            <a href="#contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
          
          <button className={`navbar-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)}></div>
    </>
  );
};

export default Navbar;