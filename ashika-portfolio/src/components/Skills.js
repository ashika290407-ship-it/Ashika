import React from 'react';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaCode } from 'react-icons/fa';
import {
  FaPaintBrush,
  FaPencilRuler,
  FaRegImage,
  FaFeatherAlt,
  FaFeather,
} from 'react-icons/fa';
import Reveal from './Reveal';
import './Skills.css';

const CODE_SKILLS = [
  { icon: <FaHtml5 />, label: 'HTML' },
  { icon: <FaCss3Alt />, label: 'CSS' },
  { icon: <FaJsSquare />, label: 'JavaScript' },
  { icon: <FaReact />, label: 'React' },
];

const DESIGN_SKILLS = [
  { icon: <FaPencilRuler />, label: 'UI / UX Basics' },
  { icon: <FaPaintBrush />, label: 'Graphic Design' },
  { icon: <FaRegImage />, label: 'Digital Illustration' },
  { icon: <FaFeather />, label: 'Sketching & Artwork' },
  { icon: <FaFeatherAlt />, label: 'Color & Composition' },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt skills">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">
            <span className="heading-accent">Where logic</span> meets aesthetics
          </h2>
          <p className="section-sub">
            A toolkit that moves between the screen's logic and its look —
            built one workshop, project and sketch at a time.
          </p>
        </Reveal>

        <div className="skills-grid">
          <Reveal className="skill-card" delay={0}>
            <div className="skill-card-head">
              <span className="skill-icon skill-icon-code">
                <FaCode />
              </span>
              <h3>Code</h3>
            </div>
            <div className="skill-tags">
              {CODE_SKILLS.map((skill) => (
                <span key={skill.label} className="skill-tag skill-tag-code">
                  {skill.icon}
                  {skill.label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="skill-card" delay={120}>
            <div className="skill-card-head">
              <span className="skill-icon skill-icon-design">
                <FaPaintBrush />
              </span>
              <h3>Design &amp; Creative</h3>
            </div>
            <div className="skill-tags">
              {DESIGN_SKILLS.map((skill) => (
                <span key={skill.label} className="skill-tag skill-tag-design">
                  {skill.icon}
                  {skill.label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
