import React from 'react';
import { FaGraduationCap, FaPalette, FaSeedling, FaHandsHelping } from 'react-icons/fa';
import Reveal from './Reveal';
import './About.css';

const FACTS = [
  { icon: <FaGraduationCap />, label: 'CSE Undergrad' },
  { icon: <FaPalette />, label: 'Design & Artwork' },
  { icon: <FaSeedling />, label: 'Always Learning' },
  { icon: <FaHandsHelping />, label: 'Open to Opportunities' },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <Reveal className="about-visual">
          <div className="about-card">
            <div className="about-card-glow" />
            <p className="about-quote">
              “Code gives me logic.
              <br />
              Design gives me freedom.”
            </p>
          </div>
          <div className="about-facts">
            {FACTS.map((fact) => (
              <span key={fact.label} className="chip about-fact">
                {fact.icon}
                {fact.label}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="about-content">
          <span className="eyebrow">About Me</span>
          <h2 className="section-title">
            <span className="heading-accent">Curious by nature,</span> creative at heart
          </h2>
          <p className="about-text">
            I'm Ashika S.S, a Computer Science and Engineering student at
            Arunachala College of Engineering for Women. I spend my days
            untangling logic in code, and my evenings untangling color
            palettes on a sketchbook page — and somewhere in between, I've
            found that the two aren't so different after all.
          </p>
          <p className="about-text">
            Whether it's debugging a tricky function or refining a layout
            until it feels just right, I care about getting the small
            details correct. I'm endlessly curious, always picking up new
            tools and ideas, and genuinely excited about wherever the next
            opportunity takes me.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
