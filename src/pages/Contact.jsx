import { useState } from 'react';
import { ScrollAnimationWrapper } from '../components/ScrollAnimationWrapper';
import styles from './Contact.module.css';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className={styles['contact-page']}>
      <div className={styles['contact-header']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you</p>
        </ScrollAnimationWrapper>
      </div>

      <div className={styles['contact-container']}>
        <div className={styles['contact-grid']}>
          <ScrollAnimationWrapper animation="slideInLeft">
            <div className={styles['contact-info']}>
              <h2>Get in Touch</h2>
              
              <div className={styles['info-item']}>
                <div className={styles['info-icon']}>📍</div>
                <div className={styles['info-content']}>
                  <h3>Address</h3>
                  <p>123 Gourmet Street<br />Downtown, City 12345</p>
                </div>
              </div>

              <div className={styles['info-item']}>
                <div className={styles['info-icon']}>📞</div>
                <div className={styles['info-content']}>
                  <h3>Phone</h3>
                  <p>(555) 123-4567</p>
                </div>
              </div>

              <div className={styles['info-item']}>
                <div className={styles['info-icon']}>✉️</div>
                <div className={styles['info-content']}>
                  <h3>Email</h3>
                  <p>info@lamaison.com<br />reservations@lamaison.com</p>
                </div>
              </div>

              <div className={styles['info-item']}>
                <div className={styles['info-icon']}>🕐</div>
                <div className={styles['info-content']}>
                  <h3>Opening Hours</h3>
                  <table className={styles['hours-table']}>
                    <tbody>
                      <tr>
                        <td>Monday - Thursday</td>
                        <td>11:00 AM - 10:00 PM</td>
                      </tr>
                      <tr>
                        <td>Friday - Saturday</td>
                        <td>11:00 AM - 11:00 PM</td>
                      </tr>
                      <tr>
                        <td>Sunday</td>
                        <td>10:00 AM - 9:00 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </ScrollAnimationWrapper>

          <ScrollAnimationWrapper animation="slideInRight">
            <form className={styles['contact-form']} onSubmit={handleSubmit}>
              <h2>Send us a Message</h2>
              
              <div className={styles['form-group']}>
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  required
                />
              </div>

              <button type="submit" className={styles['submit-btn']}>
                Send Message
              </button>
            </form>
          </ScrollAnimationWrapper>
        </div>

        <div className={styles['map-section']}>
          <ScrollAnimationWrapper animation="fadeUp">
            <h2>Find Us</h2>
            <div className={styles['map-container']}>
              <div className={styles['map-placeholder']}>
                <div>
                  <p>📍 123 Gourmet Street, Downtown, City 12345</p>
                  <p style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                    Map integration placeholder
                    <br />
                    (Add Google Maps embed with your actual address)
                  </p>
                </div>
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>

        <ScrollAnimationWrapper animation="fadeUp">
          <div className={styles['parking-info']}>
            <h3>Parking & Transportation</h3>
            <div className={styles['parking-grid']}>
              <div className={styles['parking-item']}>
                <span>🚗</span>
                <div>
                  <h4>Parking</h4>
                  <p>Valet parking available. Street parking nearby.</p>
                </div>
              </div>
              <div className={styles['parking-item']}>
                <span>🚇</span>
                <div>
                  <h4>Metro</h4>
                  <p>5 minutes walk from Downtown Station</p>
                </div>
              </div>
              <div className={styles['parking-item']}>
                <span>🚌</span>
                <div>
                  <h4>Bus</h4>
                  <p>Routes 10, 15, and 22 stop nearby</p>
                </div>
              </div>
              <div className={styles['parking-item']}>
                <span>♿</span>
                <div>
                  <h4>Accessibility</h4>
                  <p>Wheelchair accessible entrance and facilities</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollAnimationWrapper>
      </div>
    </div>
  );
};
