import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaLinkedin, FaGithub, FaInstagram, FaBehance } from 'react-icons/fa';
import Reveal from './Reveal';
import './Contact.css';

/**
 * TODO: Replace the placeholder email, phone number and social links
 * below with your real contact details. The form currently just shows
 * a confirmation message — connect it to a service like EmailJS or
 * Formspree to actually receive messages.
 */
const SOCIALS = [
  { icon: <FaLinkedin />, label: 'LinkedIn', href: '#' },
  { icon: <FaGithub />, label: 'GitHub', href: '#' },
  { icon: <FaInstagram />, label: 'Instagram', href: '#' },
  { icon: <FaBehance />, label: 'Behance', href: '#' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section section-alt contact">
      <div className="container contact-grid">
        <Reveal className="contact-info">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">
            <span className="heading-accent">Let's create</span> something great
          </h2>
          <p className="section-sub">
            Have an idea, an opportunity, or just want to talk design and
            code? My inbox is open.
          </p>

          <ul className="contact-list">
            <li>
              <span className="contact-icon">
                <FiMail />
              </span>
              <a href="mailto:ashika.ss@example.com">ashika.ss@example.com</a>
            </li>
            <li>
              <span className="contact-icon">
                <FiPhone />
              </span>
              <a href="tel:+910000000000">+91 00000 00000</a>
            </li>
            <li>
              <span className="contact-icon">
                <FiMapPin />
              </span>
              <span>Tamil Nadu, India</span>
            </li>
          </ul>

          <div className="contact-socials">
            {SOCIALS.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} className="contact-social-link">
                {social.icon}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="name">Your Name</label>
            </div>

            <div className="form-field">
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="email">Your Email</label>
            </div>

            <div className="form-field">
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="message">Your Message</label>
            </div>

            <button type="submit" className="btn btn-primary contact-submit">
              Send Message <FiSend />
            </button>

            {sent && (
              <p className="contact-success" role="status">
                Thanks for reaching out! Your message has been noted.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
