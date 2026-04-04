import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { organization, navbar } from '../../data/data';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          <img src="/image.png" alt={`${organization.name} Logo`} className="navbar__logo-icon" />
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">{organization.name}</span>
            <span className="navbar__logo-sub">Research Organisation</span>
          </div>
        </Link>

        <nav className="navbar__links">
          {['/', '/about', '/services', '/contact'].map((path, i) => (
            <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
              {navbar.links[i]}
            </NavLink>
          ))}
        </nav>

        <button className={`navbar__hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>

      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {['/', '/about', '/services', '/contact'].map((path, i) => (
          <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`} onClick={closeMenu}>
            {navbar.links[i]}
          </NavLink>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
