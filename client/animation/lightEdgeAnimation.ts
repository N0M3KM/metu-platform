'use client'

export const borderDrawKeyframes = `
  @keyframes border-draw {
    from { stroke-dashoffset: 600; }
    to { stroke-dashoffset: 0; }
  }
`;

export const lightEdgeClasses = {
  svg: "absolute inset-0 w-full h-full pointer-events-none overflow-visible",
  rect: "fill-none stroke-[2px] transition-all duration-500",
};