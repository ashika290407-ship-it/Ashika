import React, { useRef } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { FaCode, FaPaintBrush } from 'react-icons/fa';
import Squiggle from './Squiggle';
import './Hero.css';

export default function Hero() {
  const shapesRef = useRef(null);
  const rafId = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (rafId.current) return;

    const { clientX, clientY, currentTarget } = e;
    rafId.current = requestAnimationFrame(() => {
      const rect = currentTarget.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;

      const shapes = shapesRef.current?.querySelectorAll('[data-depth]') || [];
      shapes.forEach((el) => {
        const depth = parseFloat(el.dataset.depth);
        el.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
      rafId.current = null;
    });
  };

  return (
    <section id="home" className="hero" onMouseMove={handleMouseMove}>
      <div className="hero-bg" />
      <div className="hero-bg dot-grid" />

      <div className="container hero-inner">
        <div className="hero-text">
          <span className="eyebrow">Open to opportunities</span>
          <h1 className="hero-name">
            Ashika <span>S.S</span>
          </h1>
          <h2 className="hero-role">
            CSE Student <span className="hero-amp">&amp;</span> Creative Designer
            <Squiggle className="hero-squiggle" />
          </h2>
          <p className="hero-tagline">
            I write clean code by day and chase color, shape and story the
            rest of the time — always sketching the next idea, in pixels
            or in pencil.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get In Touch
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>2</strong>
              <span>Workshops attended</span>
            </div>
            <div className="hero-stat">
              <strong>1</strong>
              <span>Internship completed</span>
            </div>
            <div className="hero-stat">
              <strong>1</strong>
              <span>Paper presentation</span>
            </div>
          </div>
        </div>

        <div className="hero-graphic" ref={shapesRef}>
          <div className="hero-monogram" data-depth="6">
            <span>AS</span>
          </div>
          <div className="hero-badge hero-badge-code" data-depth="20">
            <FaCode />
          </div>
          <div className="hero-badge hero-badge-brush" data-depth="-16">
            <FaPaintBrush />
          </div>
          <div className="hero-blob hero-blob-blue" data-depth="-10" />
          <div className="hero-blob hero-blob-yellow" data-depth="14" />
          <div className="hero-ring" data-depth="8" />
        </div>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <FiArrowDown />
      </a>
    </section>
  );
}
