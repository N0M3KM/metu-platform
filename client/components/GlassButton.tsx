'use client';
import React, { useRef, useState } from 'react';

export interface GlassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  width?: string;
  height?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  gradientStartColor?: string;
  gradientEndColor?: string;
}

const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative flex justify-center items-center rounded-[118px] cursor-pointer overflow-hidden backdrop-blur-md transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed w-full sm:w-[160px] h-[45px] ${className}`}
        style={{
          background: isHovered
            ? 'linear-gradient(135deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.08) 100%)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.35),
            inset 0 -1px 0 rgba(255,255,255,0.08),
            inset 1px 0 0 rgba(255,255,255,0.15),
            inset -1px 0 0 rgba(255,255,255,0.05),
            0 8px 32px rgba(0,0,0,0.3),
            0 2px 8px rgba(0,0,0,0.2)
          `,
          outline: '1px solid rgba(255,255,255,0.2)',
          zIndex: 1,
        }}
      >
        {/* Inner top gloss */}
        <div
          className="absolute top-0 left-0 right-0 h-[50%] rounded-t-[118px] pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0) 100%)' }}
        />
        <span className="relative z-[1] font-['Gotham'] font-normal text-[16px] leading-[15px] text-white/90">
          {children}
        </span>
      </button>
  );
};

export default GlassButton;