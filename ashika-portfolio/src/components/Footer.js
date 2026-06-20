import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram, FaBehance } from 'react-icons/fa';
import './Footer.css';

const SOCIALS = [
  { icon: <FaLinkedin />, label: 'LinkedIn', href: '#' },
  { icon: <FaGithub />, label: 'GitHub', href: '#' },
  { icon: <FaInstagram />, label: 'Instagram', href: '#' },
  { icon: <FaBehance />, label: 'Behance', href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-logo">
          Ashika<span>.S.S</span>
        </a>
        <p className="footer-tagline">Designed &amp; coded with curiosity.</p>
        <div className="footer-socials">
          {SOCIALS.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label}>
              {social.icon}
            </a>
          ))}
        </div>
        <p className="footer-copy">© {year} Ashika S.S. Built with React.</p>
      </div>
    </footer>
  );
}
