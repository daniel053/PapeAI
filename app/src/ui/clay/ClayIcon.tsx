// Clay-style 3D icons drawn as plain SVG (ADR-0013): radial gradients give
// the soft "modelling clay" volume, a white highlight gives the light from
// the top-left, a blurred ellipse gives the contact shadow. No images, no
// external URLs, no `style` attributes (strict CSP).
//
// Colours are fixed on purpose: these are illustrations, not text, so they
// look the same in both themes (like the mascot). Every icon is decorative
// (aria-hidden): the meaning always comes from the text next to it.
import { useId, type ReactNode } from 'react';
import { cx } from '../cx';

export type ClayIconName = 'bulb' | 'lock' | 'star' | 'clock' | 'chat' | 'palette';

/** Base, light and dark tone of one clay material. */
interface Clay {
  light: string;
  base: string;
  dark: string;
}

const YELLOW: Clay = { light: '#fff3b0', base: '#ffc93c', dark: '#e08a00' };
const BLUE: Clay = { light: '#b9c6ff', base: '#5b74f0', dark: '#2539b8' };
const CORAL: Clay = { light: '#ffc2b2', base: '#ff7a5a', dark: '#d8452a' };
const MINT: Clay = { light: '#c8f5dc', base: '#4cc98a', dark: '#1f8a58' };
const CREAM: Clay = { light: '#ffffff', base: '#f4ece0', dark: '#cdbfa9' };
const GREY: Clay = { light: '#e9e4dc', base: '#b9b0a3', dark: '#7d7366' };

interface ShapeKit {
  /** Fill reference for a clay material: `fill={kit.fill(YELLOW)}`. */
  fill(clay: Clay): string;
  /** Soft white glint (top-left light). */
  glint: string;
}

/**
 * Each icon is a function of a kit, so gradient ids stay unique even when
 * the same icon appears many times on a page.
 */
const ICONS: Record<ClayIconName, { materials: Clay[]; draw(kit: ShapeKit): ReactNode }> = {
  bulb: {
    materials: [YELLOW, GREY],
    draw: (k) => (
      <>
        <path
          d="M32 8c-11 0-19 8-19 18.5 0 7 3.6 11.4 7 15 1.6 1.7 2.5 3.6 2.5 5.5h19c0-1.9.9-3.8 2.5-5.5 3.4-3.6 7-8 7-15C51 16 43 8 32 8Z"
          fill={k.fill(YELLOW)}
        />
        <rect x="22" y="47" width="20" height="5" rx="2.5" fill={k.fill(GREY)} />
        <rect x="24" y="52" width="16" height="5" rx="2.5" fill={k.fill(GREY)} />
        <path
          d="M27 38c0-5 2-7 5-12M37 38c0-5-2-7-5-12"
          stroke="#e08a00"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <ellipse cx="24" cy="20" rx="5" ry="3.2" transform="rotate(-35 24 20)" fill={k.glint} />
      </>
    ),
  },
  lock: {
    materials: [BLUE, CREAM],
    draw: (k) => (
      <>
        <path
          d="M21 30V19a11 11 0 0 1 22 0v11"
          stroke={k.fill(CREAM)}
          strokeWidth="5.5"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="11" y="27" width="42" height="29" rx="11" fill={k.fill(BLUE)} />
        <circle cx="32" cy="39" r="4.5" fill="#1e2a6e" />
        <rect x="30" y="41" width="4" height="8" rx="2" fill="#1e2a6e" />
        <ellipse cx="20" cy="33" rx="5" ry="2.6" transform="rotate(-15 20 33)" fill={k.glint} />
      </>
    ),
  },
  star: {
    materials: [YELLOW],
    draw: (k) => (
      <>
        <path
          d="M32 7.5c1.4 0 2.6.8 3.2 2.1l5.3 11.3 12.2 1.6c2.9.4 4 4 1.9 6l-9 8.6 2.3 12.2c.5 2.9-2.5 5.1-5.1 3.7L32 47l-10.8 6c-2.6 1.4-5.6-.8-5.1-3.7l2.3-12.2-9-8.6c-2.1-2-1-5.6 1.9-6l12.2-1.6 5.3-11.3c.6-1.3 1.8-2.1 3.2-2.1Z"
          fill={k.fill(YELLOW)}
        />
        <ellipse cx="25" cy="24" rx="4.5" ry="2.6" transform="rotate(-30 25 24)" fill={k.glint} />
      </>
    ),
  },
  clock: {
    materials: [CORAL, CREAM],
    draw: (k) => (
      <>
        <circle cx="32" cy="34" r="22" fill={k.fill(CORAL)} />
        <circle cx="32" cy="34" r="15.5" fill={k.fill(CREAM)} />
        <path
          d="M32 25v10l6 4"
          stroke="#7a2a18"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="27" y="6" width="10" height="7" rx="3.5" fill={k.fill(CORAL)} />
        <ellipse cx="21" cy="22" rx="5" ry="2.8" transform="rotate(-40 21 22)" fill={k.glint} />
      </>
    ),
  },
  chat: {
    materials: [MINT, CREAM],
    draw: (k) => (
      <>
        <path
          d="M12 22c0-7.2 5.8-13 13-13h14c7.2 0 13 5.8 13 13v6c0 7.2-5.8 13-13 13H28l-9.5 8.2c-1.3 1.1-3.2.2-3.2-1.5V39.6C13.3 37.3 12 34 12 30Z"
          fill={k.fill(MINT)}
        />
        <circle cx="24" cy="25.5" r="3.6" fill={k.fill(CREAM)} />
        <circle cx="32" cy="25.5" r="3.6" fill={k.fill(CREAM)} />
        <circle cx="40" cy="25.5" r="3.6" fill={k.fill(CREAM)} />
        <ellipse
          cx="20"
          cy="15.5"
          rx="4.5"
          ry="2.4"
          transform="rotate(-25 20 15.5)"
          fill={k.glint}
        />
      </>
    ),
  },
  palette: {
    materials: [CREAM, CORAL, BLUE, YELLOW, MINT],
    draw: (k) => (
      <>
        <path
          d="M32 9C18.2 9 9 18.6 9 31s9.6 22 21 22c3.6 0 5.4-2.2 5.4-4.6 0-1.5-.7-2.6-1.4-3.6-.7-1-1.3-1.9-1.3-3.1 0-2.4 1.9-4.1 4.4-4.1h5.3C50 37.6 55 33 55 26.6 55 16.4 44.6 9 32 9Z"
          fill={k.fill(CREAM)}
        />
        <circle cx="21" cy="30" r="4.6" fill={k.fill(CORAL)} />
        <circle cx="25" cy="19.5" r="4.6" fill={k.fill(BLUE)} />
        <circle cx="36.5" cy="17.5" r="4.6" fill={k.fill(YELLOW)} />
        <circle cx="45" cy="25" r="4.6" fill={k.fill(MINT)} />
      </>
    ),
  },
};

export interface ClayIconProps {
  name: ClayIconName;
  className?: string;
}

/** Decorative 3D clay icon. Size it with `className` (default 48px). */
export function ClayIcon({ name, className }: ClayIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const icon = ICONS[name];
  const gradientId = (clay: Clay) => `${uid}-${icon.materials.indexOf(clay)}`;

  const kit: ShapeKit = {
    fill: (clay) => `url(#${gradientId(clay)})`,
    glint: 'rgb(255 255 255 / 0.75)',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cx('size-12 shrink-0', className)}
    >
      <defs>
        {icon.materials.map((clay) => (
          // Light comes from the top-left: the gradient centre sits there.
          <radialGradient key={gradientId(clay)} id={gradientId(clay)} cx="0.35" cy="0.3" r="0.85">
            <stop offset="0" stopColor={clay.light} />
            <stop offset="0.45" stopColor={clay.base} />
            <stop offset="1" stopColor={clay.dark} />
          </radialGradient>
        ))}
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      {/* Contact shadow on the "table" */}
      <ellipse
        cx="32"
        cy="59"
        rx="17"
        ry="3"
        fill="rgb(60 40 20 / 0.25)"
        filter={`url(#${uid}-soft)`}
      />
      {icon.draw(kit)}
    </svg>
  );
}
