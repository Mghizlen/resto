import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles['navbar-container']}>
        <Link to="/" className={styles.logo}>
          La Maison
        </Link>

        <button
          className={styles['mobile-menu-btn']}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`${styles['nav-links']} ${isMobileMenuOpen ? styles.open : ''}`}>
          <li>
            <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" onClick={() => setIsMobileMenuOpen(false)}>
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink to="/gallery" onClick={() => setIsMobileMenuOpen(false)}>
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              Contact
            </NavLink>
          </li>
          <li>
            <Link
              to="/reservations"
              className={styles['reserve-btn']}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Reserve a Table
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
