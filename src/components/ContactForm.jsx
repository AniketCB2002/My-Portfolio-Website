import { useState } from 'react';
import { contactInfo } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  budget: '',
  service: '',
  message: '',
  _gotcha: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData._gotcha) return;

    setStatus('loading');
    setStatusMessage('');

    try {
      const response = await fetch(contactInfo.formspreeAction, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setStatusMessage("Thanks! Your message has been sent. I'll get back to you within 24 hours.");
        setFormData(INITIAL_FORM);
      } else {
        setStatus('error');
        setStatusMessage('Something went wrong. Please try again or email directly.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error. Please try again or email directly.');
    }
  };

  return (
    <form
      className="contact-form"
      id="contactForm"
      action={contactInfo.formspreeAction}
      method="POST"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your name"
          required
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="hello@example.com"
          required
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone">
            Phone <span className="optional">(optional)</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+91 1234567890"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="budget">Budget Range</label>
          <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
            <option value="" disabled>
              Select a range
            </option>
            <option value="< ₹10,000">Less than ₹10,000</option>
            <option value="₹10,000 - ₹25,000">₹10,000 – ₹25,000</option>
            <option value="₹25,000 - ₹50,000">₹25,000 – ₹50,000</option>
            <option value="₹50,000+">₹50,000+</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="service">Service Needed</label>
        <select id="service" name="service" required value={formData.service} onChange={handleChange}>
          <option value="" disabled>
            What can I help with?
          </option>
          <option value="Landing Page">Landing Page</option>
          <option value="Portfolio Website">Portfolio Website</option>
          <option value="E-Commerce UI">E-Commerce UI</option>
          <option value="Responsive Redesign">Responsive Redesign</option>
          <option value="Website Maintenance">Website Maintenance</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">Project Details</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Tell me about your project, timeline, and goals..."
          required
          value={formData.message}
          onChange={handleChange}
        ></textarea>
      </div>

      {/* Honeypot anti-spam */}
      <input
        type="text"
        name="_gotcha"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
        value={formData._gotcha}
        onChange={handleChange}
      />

      <button
        type="submit"
        className={`btn btn-primary btn-submit${status === 'loading' ? ' loading' : ''}${
          status === 'success' ? ' success' : ''
        }`}
        id="submitBtn"
        disabled={status === 'loading'}
      >
        <span className="btn-text">Send Message</span>
        <span className="btn-loading">
          <svg className="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" strokeDasharray="31.4" strokeDashoffset="10"></circle>
          </svg>
          Sending...
        </span>
        <span className="btn-success">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Sent!
        </span>
      </button>

      <div
        className={`form-status${status === 'success' ? ' success' : ''}${status === 'error' ? ' error' : ''}`}
        id="formStatus"
        role="alert"
        aria-live="polite"
      >
        {statusMessage}
      </div>
    </form>
  );
}
