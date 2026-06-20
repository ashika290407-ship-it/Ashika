import React from 'react';

/**
 * Squiggle — the site's signature mark. A hand-drawn underline that
 * "sketches" itself in on load, echoing the idea of a designer's
 * pencil line meeting an engineer's precise stroke-path. Reused under
 * the hero role text and the logo mark.
 */
export default function Squiggle({ className = '' }) {
  return (
    <svg
      className={`squiggle ${className}`.trim()}
      viewBox="0 0 220 20"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M3 14 C 30 3, 55 3, 80 13 S 140 3, 165 13 S 200 18, 217 8" />
    </svg>
  );
}
