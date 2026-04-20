'use client';
import React, { useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';

function hexToRgba(hex: string, alpha: number): string {
  if (hex.startsWith('rgb')) {
    return hex.replace(/[\d.]+\)$/, `${alpha})`);
  }
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export interface BorderGradientAnimationProps {
  children: React.ReactNode;
  className?: string;
  /** Border radius in px — match your button's border-radius. */
  borderRadius?: number;
  /** Single sweep color. */
  color?: string;
  /** How many milliseconds one full revolution takes. Default: 1800 */
  revolutionMs?: number;
}

const BorderGradientAnimation: React.FC<BorderGradientAnimationProps> = ({
  children,
  className = '',
  borderRadius = 118,
  color = '#ffffff',
  revolutionMs = 1800,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const angleRef = useRef(0);

  const sharpRef = useRef<HTMLDivElement>(null);
  const haloRef  = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);

  const getSharp = (a: number) =>
    `conic-gradient(from ${a}deg at 50% 50%,
      transparent 0deg,
      ${hexToRgba(color, 0.15)} 20deg,
      ${hexToRgba(color, 1)}    40deg,
      ${hexToRgba(color, 0.9)}  60deg,
      ${hexToRgba(color, 0.3)}  80deg,
      ${hexToRgba(color, 0.05)} 120deg,
      transparent 360deg)`;

  const getHalo = (a: number) =>
    `conic-gradient(from ${a}deg at 50% 50%,
      transparent 0deg,
      ${hexToRgba(color, 0.5)}  25deg,
      ${hexToRgba(color, 0.25)} 70deg,
      ${hexToRgba(color, 0.05)} 110deg,
      transparent 140deg,
      transparent 360deg)`;

  const getBloom = (a: number) =>
    `conic-gradient(from ${a}deg at 50% 50%,
      transparent 0deg,
      ${hexToRgba(color, 0.2)}  40deg,
      ${hexToRgba(color, 0.08)} 100deg,
      transparent 160deg,
      transparent 360deg)`;

  useAnimationFrame((_, delta) => {
    if (!isHovered) return;
    angleRef.current = (angleRef.current + (delta / revolutionMs) * 360) % 360;
    const a = angleRef.current;
    if (sharpRef.current) sharpRef.current.style.background = getSharp(a);
    if (haloRef.current)  haloRef.current.style.background  = getHalo(a);
    if (bloomRef.current) bloomRef.current.style.background = getBloom(a);
  });

  const maskStyle = {
    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
  };

  const r = borderRadius;

  return (
    <div
      className={`relative flex ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Layer 1: Wide bloom */}
      <div
        ref={bloomRef}
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          inset: '-4px',
          borderRadius: `${r + 4}px`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          padding: '4px',
          filter: 'blur(10px)',
          ...maskStyle,
        }}
      />

      {/* Layer 2: Soft halo */}
      <div
        ref={haloRef}
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          inset: '-3px',
          borderRadius: `${r + 2}px`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          padding: '2px',
          filter: 'blur(4px)',
          ...maskStyle,
        }}
      />

      {/* Layer 3: Sharp ring */}
      <div
        ref={sharpRef}
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          inset: '-2px',
          borderRadius: `${r + 1.5}px`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.5s ease',
          padding: '1.5px',
          filter: 'blur(0.5px)',
          ...maskStyle,
        }}
      />

      {children}
    </div>
  );
};

export default BorderGradientAnimation;