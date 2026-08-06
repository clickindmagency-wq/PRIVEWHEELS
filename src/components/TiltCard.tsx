import React, { useState, useRef } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMax?: number;
  scale?: number;
  glareColor?: string;
  glowOnHover?: boolean;
  style?: React.CSSProperties;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  tiltMax = 8,
  scale = 1.02,
  glareColor = 'rgba(212, 175, 55, 0.25)',
  glowOnHover = true,
  style = {},
}) => {
  const [transform, setTransform] = useState('');
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    // Reduce tilt intensity on mobile screens (< 768px)
    const isMobile = window.innerWidth < 768;
    const effectiveTilt = isMobile ? tiltMax * 0.35 : tiltMax;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * effectiveTilt;
    const rotateY = ((x - centerX) / centerX) * effectiveTilt;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale}) translateZ(12px)`
    );
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.3,
    });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)');
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: transform.includes('rotateX(0deg)')
          ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.4s ease'
          : 'transform 0.1s ease-out, box-shadow 0.2s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        boxShadow: isHovered && glowOnHover
          ? '0 20px 50px -10px rgba(212, 175, 55, 0.22), 0 0 30px rgba(16, 185, 129, 0.12)'
          : undefined,
        ...style,
      }}
      className={`relative transition-all duration-300 ${className}`}
    >
      {/* Card Content with 3D Depth support */}
      <div className="relative z-10 w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {children}
      </div>

      {/* Golden Luxury Glare Reflection */}
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-inherit transition-opacity duration-300 overflow-hidden"
        style={{
          background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, ${glareColor}, transparent 65%)`,
          opacity: glarePosition.opacity,
          borderRadius: 'inherit',
        }}
      />
    </div>
  );
};
