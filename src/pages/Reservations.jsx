import { useState } from 'react';
import { ScrollAnimationWrapper } from '../components/ScrollAnimationWrapper';
import styles from './Reservations.module.css';

export const Reservations = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });

  const [selectedTime, setSelectedTime] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM'
  ];

  const unavailableSlots = ['12:30 PM', '7:00 PM'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTimeSelect = (time) => {
    if (!unavailableSlots.includes(time)) {
      setSelectedTime(time);
      setFormData({
        ...formData,
        time: time,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className={styles['reservations-page']}>
        <div className={styles['reservations-header']}>
          <ScrollAnimationWrapper animation="fadeUp">
            <h1>Reservation Confirmed!</h1>
          </ScrollAnimationWrapper>
        </div>
        <div className={styles['reservations-container']}>
          <ScrollAnimationWrapper animation="scaleIn">
            <div className={styles.confirmation}>
              <h3>✓ Thank You, {formData.name}!</h3>
              <p>Your reservation has been confirmed. We look forward to seeing you!</p>
              <div className={styles['confirmation-details']}>
                <p><strong>Date:</strong> {formData.date}</p>
                <p><strong>Time:</strong> {formData.time}</p>
                <p><strong>Guests:</strong> {formData.guests}</p>
                <p><strong>Email:</strong> {formData.email}</p>
              </div>
              <p style={{ marginTop: '1.5rem', fontSize: '0.95rem' }}>
                A confirmation email has been sent to {formData.email}
              </p>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    );
  }

  return (
    <div className={styles['reservations-page']}>
      <div className={styles['reservations-header']}>
        <ScrollAnimationWrapper animation="fadeUp">
          <h1>Make a Reservation</h1>
          <p>Book your table and experience culinary excellence</p>
        </ScrollAnimationWrapper>
      </div>

      <div className={styles['reservations-container']}>
        <ScrollAnimationWrapper animation="fadeUp" delay={0.2}>
          <form className={styles['reservation-form']} onSubmit={handleSubmit}>
            <div className={styles['form-grid']}>
              <div className={styles['form-group']}>
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="guests">Number of Guests *</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                  <option value="10+">10+ Guests</option>
                </select>
              </div>

              <div className={`${styles['form-group']} ${styles['full-width']}`}>
                <label>Select Time *</label>
                <div className={styles['time-slots']}>
                  {timeSlots.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      className={`${styles['time-slot']} ${
                        selectedTime === slot ? styles.selected : ''
                      } ${
                        unavailableSlots.includes(slot) ? styles.unavailable : ''
                      }`}
                      onClick={() => handleTimeSelect(slot)}
                      disabled={unavailableSlots.includes(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className={styles['form-group']}>
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  required
                />
              </div>

              <div className={`${styles['form-group']} ${styles['full-width']}`}>
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className={`${styles['form-group']} ${styles['full-width']}`}>
                <label htmlFor="notes">Special Requests</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Allergies, dietary restrictions, special occasions..."
                />
              </div>
            </div>

            <button type="submit" className={styles['submit-btn']}>
              Confirm Reservation
            </button>
          </form>
        </ScrollAnimationWrapper>
      </div>
    </div>
  );
};
