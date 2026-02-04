'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousedown', () => setIsHovering(true));
    window.addEventListener('mouseup', () => setIsHovering(false));

    const hoverables = document.querySelectorAll('a, button, [role="button"]');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => setIsHovering(true));
      el.addEventListener('mouseleave', () => setIsHovering(false));
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousedown', () => setIsHovering(true));
      window.removeEventListener('mouseup', () => setIsHovering(false));
      hoverables.forEach(el => {
        el.removeEventListener('mouseenter', () => setIsHovering(true));
        el.removeEventListener('mouseleave', () => setIsHovering(false));
      });
    };
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{
          transform: `translate(${mousePosition.x - 16}px, ${mousePosition.y - 16}px) scale(${isHovering ? 2 : 1})`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <div
          className={`w-full h-full rounded-full transition-colors duration-200 ${
            isHovering ? 'bg-black/20 scale-150' : 'bg-black'
          }`}
        />
      </div>

      {/* Cursor Trail */}
      <div className="fixed inset-0 pointer-events-none z-[9998] hidden md:block">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-black/10 rounded-full absolute transition-opacity duration-300"
            style={{
              transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`,
              opacity: isHovering ? 0.3 : 0.6,
              transition: `transform ${i * 0.05}s ease-out, opacity 0.3s ease-out`,
            }}
          />
        ))}
      </div>

      {/* Click Ripple Effect */}
      {isHovering && (
        <div
          className="fixed w-8 h-8 rounded-full bg-black/5 pointer-events-none z-[9997]"
          style={{
            transform: `translate(${mousePosition.x - 16}px, ${mousePosition.y - 16}px) scale(0)`,
            animation: 'ripple 0.6s ease-out',
          }}
        />
      )}
    </>
  );
}
