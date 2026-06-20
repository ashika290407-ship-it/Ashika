import React from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import Reveal from './Reveal';
import './Projects.css';

/**
 * TODO: Swap these placeholders for real projects — update the title,
 * description, tags and links as your work comes together.
 */
const PROJECTS = [
  {
    title: 'Project One',
    tags: ['React', 'CSS'],
    description: 'A short description of this project will go here.',
  },
  {
    title: 'Project Two',
    tags: ['UI Design', 'Figma'],
    description: 'A short description of this project will go here.',
  },
  {
    title: 'Project Three',
    tags: ['JavaScript', 'HTML'],
    description: 'A short description of this project will go here.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">
            <span className="heading-accent">A few things</span> I'm building
          </h2>
          <p className="section-sub">
            More projects are on the way as I keep learning — here's a
            preview of what's coming.
          </p>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <Reveal as="article" key={project.title} delay={i * 100} className="project-card">
              <div className="project-thumb">
                <span className="project-thumb-tag">Coming Soon</span>
              </div>
              <div className="project-overlay">
                <button className="project-overlay-btn" type="button">
                  <FiArrowUpRight /> View Project
                </button>
                <button className="project-overlay-btn" type="button">
                  <FiGithub /> Source
                </button>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
