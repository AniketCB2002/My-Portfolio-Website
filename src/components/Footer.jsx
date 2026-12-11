import { contactInfo } from '../data/portfolioData';
import ContactForm from './ContactForm';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" id="contact">
      {/* Contact Form Section */}
      <div className="container contact-section reveal" id="contact-form">
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Send me a message</h3>
            <p>Have a project in mind? Fill out the form and I&apos;ll get back to you within 24 hours.</p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div>
                  <span>Email</span>
                  <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div>
                  <span>Phone</span>
                  <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div>
                  <span>Location</span>
                  <strong>{contactInfo.location}</strong>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>

      <div className="container footer-main reveal">
        <div className="footer-brand">
          <a href="#" className="brand">
            Aniket<span>Dev</span>
          </a>
          <p>Building sleek digital experiences for brands that want to stand out.</p>
        </div>

        <div className="footer-links">
          <h3>Navigation</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
        </div>

        <div className="footer-links">
          <h3>Services</h3>
          <a href="#">Landing Pages</a>
          <a href="#">UI Design</a>
          <a href="#">Website Maintenance</a>
          <a href="#">Brand Design</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {currentYear} Aniket Dev</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}
