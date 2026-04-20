'use client'

const TEXT_ANIMATION_ID = "text-sweep-keyframes";
const BUTTON_ANIMATION_ID = "btn-sweep-keyframes";

// AE-style: radial soft glow streak instead of a flat hard line
const SWEEP_ACTIVE = `
  background: linear-gradient(
    105deg,
    var(--sweep-base, currentColor)  0%,
    var(--sweep-base, currentColor)  40%,
    color-mix(in srgb, var(--sweep-color, #ffffff) 30%, var(--sweep-base, currentColor)) 46%,
    var(--sweep-color, #ffffff)      50%,
    color-mix(in srgb, var(--sweep-color, #ffffff) 30%, var(--sweep-base, currentColor)) 54%,
    var(--sweep-base, currentColor)  60%,
    var(--sweep-base, currentColor)  100%
  );
  background-size: var(--sweep-gap, 200%) auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: textSweep var(--sweep-duration, 5s) linear infinite;
  will-change: background-position;
`;

export function injectTextSweepKeyframes(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(TEXT_ANIMATION_ID)) return;

  const style = document.createElement("style");
  style.id = TEXT_ANIMATION_ID;
  style.textContent = `
    @keyframes textSweep {
    0%   { background-position: 200% center; }
    100% { background-position: -200% center; }
    }

    .text-light-sweep {
      ${SWEEP_ACTIVE}
    }

    .hover\\:text-light-sweep {
      color: var(--sweep-base, currentColor);
      -webkit-text-fill-color: var(--sweep-base, currentColor);
    }

    .hover\\:text-light-sweep:hover {
      ${SWEEP_ACTIVE}
    }
  `;
  document.head.appendChild(style);
}

export function injectButtonSweepKeyframes(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(BUTTON_ANIMATION_ID)) return;

  const style = document.createElement("style");
  style.id = BUTTON_ANIMATION_ID;
  style.textContent = `
    @keyframes btnTextSweep {
        0%   { background-position: 200% center; }
        100% { background-position: -200% center; }
    }

    .btn-sweep-text {
      --sweep-color: #ffffff;
      --sweep-base: #0E0E0E;
      --sweep-duration: 2.0s;
      --sweep-gap: 200%;
      color: var(--sweep-base);
      -webkit-text-fill-color: var(--sweep-base);
    }

    .btn-sweep-trigger:hover .btn-sweep-text {
      background: linear-gradient(
        105deg,
        var(--sweep-base)  0%,
        var(--sweep-base)  40%,
        color-mix(in srgb, var(--sweep-color) 30%, var(--sweep-base)) 46%,
        var(--sweep-color)  50%,
        color-mix(in srgb, var(--sweep-color) 30%, var(--sweep-base)) 54%,
        var(--sweep-base)  60%,
        var(--sweep-base)  100%
      );
      background-size: var(--sweep-gap, 800%) auto;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      color: transparent;
      animation: btnTextSweep var(--sweep-duration) linear infinite;
      will-change: background-position;
    }
  `;
  document.head.appendChild(style);
}

export function initTextSweepAnimation(): void {
  injectTextSweepKeyframes();
}

export function initButtonSweepAnimation(): void {
  injectButtonSweepKeyframes();
}

export function initAllSweepAnimations(): void {
  injectTextSweepKeyframes();
  injectButtonSweepKeyframes();
}