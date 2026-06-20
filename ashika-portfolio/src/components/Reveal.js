import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

/**
 * Wraps any block of content and fades/slides it into view the first
 * time it crosses into the viewport. Pass `as` to render a different
 * element (e.g. "li", "article") and `delay` (ms) to stagger groups.
 */
export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const [ref, visible] = useScrollReveal();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'in-view' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
