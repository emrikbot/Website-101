'use client';

import { ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export default function MagneticButton({ children, onClick, href, className = '' }: MagneticButtonProps) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = React.useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setPosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setPosition({ x: 0, y: 0 });
  };

  const content = (
    <span className="relative inline-block">
      {children}
    </span>
  );

  return (
    <div
      className={`inline-block ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <div
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
          transition: isHovering ? 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none',
        }}
      >
        {href ? (
          <a href={href} className="block">
            {content}
          </a>
        ) : (
          <button className="block">
            {content}
          </button>
        )}
      </div>
    </div>
  );
}
