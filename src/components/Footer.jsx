import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export const Footer = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <footer className={styles.footer}>
      <div className={styles['footer-container']}>
        <div className={styles['footer-content']}>
          <div className={styles['footer-section']}>
            <h3>La Maison</h3>
            <p>123 Gourmet Street</p>
            <p>Downtown, City 12345</p>
            <p>Phone: (555) 123-4567</p>
            <p>Email: info@lamaison.com</p>
            <div className={styles['social-icons']}>
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
            </div>
          </div>

          <div className={styles['footer-section']}>
            <h3>Opening Hours</h3>
            <ul className={styles['hours-list']}>
              <li>
                <span>Monday - Thursday</span>
                <span>11:00 AM - 10:00 PM</span>
              </li>
              <li>
                <span>Friday - Saturday</span>
                <span>11:00 AM - 11:00 PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>10:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>

          <div className={styles['footer-section']}>
            <h3>Quick Links</h3>
            <Link to="/menu">Our Menu</Link>
            <Link to="/reservations">Make a Reservation</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className={styles['footer-section']}>
            <h3>Newsletter</h3>
            <p>Subscribe to receive updates and special offers</p>
            <form className={styles['newsletter-form']} onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className={styles['footer-bottom']}>
          <p>&copy; 2025 La Maison Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
