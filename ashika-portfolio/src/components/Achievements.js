import React from 'react';
import { FaAward } from 'react-icons/fa';
import Reveal from './Reveal';
import './Achievements.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section section-alt achievements">
      <div className="container">
        <Reveal className="achievement-spotlight">
          <div className="achievement-icon">
            <FaAward />
          </div>
          <div className="achievement-body">
            <span className="eyebrow">Achievement</span>
            <h3>Paper Presentation</h3>
            <p>
              Participated in a paper presentation at college.{' '}
              <em>Add your paper title and a short summary of the topic here.</em>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
