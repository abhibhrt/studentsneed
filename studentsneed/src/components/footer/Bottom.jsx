import './Bottom.css';
import { Link } from 'react-router-dom';

const Bottom = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section footer-brand">
          <h2 className="footer-logo">Student Needs</h2>
          <p className="footer-description">
            Helping 12th-pass students find their dream colleges with a simple application process. Apply today for a small fee and start your journey!
          </p>
        </div>

        <div className="footer-section footer-links">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-list">
            <li><Link to="/colleges" className="footer-link">Colleges</Link></li>
            <li><Link to="/signin" className="footer-link">Sign In</Link></li>
            <li><Link to="/about" className="footer-link">About Us</Link></li>
            <li><Link to="/faq" className="footer-link">FAQs</Link></li>
          </ul>
        </div>

        <div className="footer-section footer-contact">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-list">
            <li className="footer-contact-item">
              <span className="footer-icon">📧</span>
              <a href="mailto:support@StudentNeeds.com" className="footer-link">support@StudentNeeds.com</a>
            </li>
            <li className="footer-contact-item">
              <span className="footer-icon">📞</span>
              <a href="tel:+911234567890" className="footer-link">+91 123 456 7890</a>
            </li>
            <li className="footer-contact-item">
              <span className="footer-icon">🏢</span>
              <span className="footer-text">123 Education Lane, New Delhi, India</span>
            </li>
          </ul>
        </div>

        <div className="footer-section footer-social">
          <h3 className="footer-heading">Follow Us</h3>
          <div className="footer-social-links">
            <a href="https://facebook.com" className="footer-social-link" aria-label="Facebook">
              <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
            <a href="https://twitter.com" className="footer-social-link" aria-label="Twitter">
              <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.29 4.29 0 001.88-2.36 8.57 8.57 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9 12.14 12.14 0 01-8.82-4.47 4.28 4.28 0 001.33 5.71 4.25 4.25 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.19 4.27 4.27 0 01-1.93.07 4.28 4.28 0 004 2.97 8.58 8.58 0 01-5.31 1.83c-.34 0-.68-.02-1.01-.06a12.15 12.15 0 006.59 1.93c7.91 0 12.24-6.55 12.24-12.24 0-.19 0-.37-.01-.56a8.74 8.74 0 002.14-2.22z" />
              </svg>
            </a>
            <a href="https://instagram.com" className="footer-social-link" aria-label="Instagram">
              <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.06 1.97.24 2.42.4a4.85 4.85 0 011.77 1.15 4.85 4.85 0 011.15 1.77c.16.45.34 1.25.4 2.42.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.06 1.17-.24 1.97-.4 2.42a4.85 4.85 0 01-1.15 1.77 4.85 4.85 0 01-1.77 1.15c-.45.16-1.25.34-2.42.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.06-1.97-.24-2.42-.4a4.85 4.85 0 01-1.77-1.15 4.85 4.85 0 01-1.15-1.77c-.16-.45-.34-1.25-.4-2.42-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.06-1.17.24-1.97.4-2.42a4.85 4.85 0 011.15-1.77A4.85 4.85 0 013.58 2.63c.45-.16 1.25-.34 2.42-.4 1.27-.06 1.65-.07 4.85-.07zm0-2.16c-3.25 0-3.66.01-4.94.07-1.28.06-2.16.26-2.93.55a7.01 7.01 0 00-2.54 1.65 7.01 7.01 0 00-1.65 2.54c-.29.77-.49 1.65-.55 2.93-.06 1.28-.07 1.69-.07 4.94s.01 3.66.07 4.94c.06 1.28.26 2.16.55 2.93a7.01 7.01 0 001.65 2.54 7.01 7.01 0 002.54 1.65c.77.29 1.65.49 2.93.55 1.28.06 1.69.07 4.94.07s3.66-.01 4.94-.07c1.28-.06 2.16-.26 2.93-.55a7.01 7.01 0 002.54-1.65 7.01 7.01 0 001.65-2.54c.29-.77.49-1.65.55-2.93.06-1.28.07-1.69.07-4.94s-.01-3.66-.07-4.94c-.06-1.28-.26-2.16-.55-2.93a7.01 7.01 0 00-1.65-2.54 7.01 7.01 0 00-2.54-1.65c-.77-.29-1.65-.49-2.93-.55-.28-.01-.69-.02-4.94-.07zm0 5.83a6.17 6.17 0 100 12.34 6.17 6.17 0 000-12.34zm0 10.18a4.01 4.01 0 110-8.02 4.01 4.01 0 010 8.02zm7.86-10.36a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} StudentNeeds. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Bottom;