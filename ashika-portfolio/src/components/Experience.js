import React from 'react';
import { FaBriefcase, FaChalkboardTeacher } from 'react-icons/fa';
import Reveal from './Reveal';
import './Experience.css';

/**
 * TODO: Personalize this list with real details — swap in the actual
 * internship title, company name, workshop topics/hosts, and a short
 * description of what you did and learned in each one.
 */
const TIMELINE = [
  {
    type: 'Internship',
    icon: <FaBriefcase />,
    title: 'Internship — Company Name',
    meta: 'Add duration',
    description:
      'Add a short description of your role, the tasks you worked on, and the key skills you practiced during this internship.',
    featured: true,
  },
  {
    type: 'Workshop',
    icon: <FaChalkboardTeacher />,
    title: 'Workshop 1 — Topic Name',
    meta: 'Add date',
    description:
      'Add details about what this workshop covered and what you took away from attending it.',
  },
  {
    type: 'Workshop',
    icon: <FaChalkboardTeacher />,
    title: 'Workshop 2 — Topic Name',
    meta: 'Add date',
    description:
      'Add details about what this workshop covered and what you took away from attending it.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">
            <span className="heading-accent">Learning by</span> doing
          </h2>
          <p className="section-sub">
            Hands-on moments that took me beyond the classroom — one
            internship and two workshops so far, with plenty more ahead.
          </p>
        </Reveal>

        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <Reveal as="div" key={item.title} delay={i * 120} className="timeline-item">
              <div className="timeline-marker">
                <span className="timeline-dot">{item.icon}</span>
                {i < TIMELINE.length - 1 && <span className="timeline-line" />}
              </div>
              <div className={`timeline-card ${item.featured ? 'is-featured' : ''}`}>
                <span className="timeline-type">{item.type}</span>
                <h3>{item.title}</h3>
                <span className="timeline-meta">{item.meta}</span>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
