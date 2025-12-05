import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/home" className="nav-logo" onClick={closeMenu}>
          <span className="nav-logo-text">vedron</span>
        </Link>

        <div className={`nav-links ${isMenuOpen ? 'nav-links-open' : ''}`}>
          <Link to="/zora" className="nav-link" onClick={closeMenu}>Products</Link>
          <Link to="/research" className="nav-link" onClick={closeMenu}>Research</Link>
          <Link to="/for-businesses" className="nav-link" onClick={closeMenu}>For businesses</Link>
          <Link to="/start-working" className="nav-link" onClick={closeMenu}>Start working</Link>
          <Link to="/search-roles" className="nav-link" onClick={closeMenu}>Search roles</Link>
          <Link to="/book-demo" className="nav-cta" onClick={closeMenu}>
            Book a Demo →
          </Link>
          <Link to="/login" className="nav-login" onClick={closeMenu}>Log In</Link>
        </div>

        <button 
          className={`nav-menu-toggle ${isMenuOpen ? 'nav-menu-toggle-open' : ''}`}
          aria-label="Menu"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
