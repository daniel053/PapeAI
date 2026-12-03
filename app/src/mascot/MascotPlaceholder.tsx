import { useId } from 'react';

/** One lock of the ear tuft, pointing up from its base at (0, 0). */
const TUFT_LOCK = 'M0 0C-14-18-13-48 0-74C13-48 14-18 0 0Z';
/** Fan of locks, in degrees away from vertical (mirrored on the right ear). */
const TUFT_ANGLES = [64, 42, 20] as const;

interface MascotPlaceholderProps {
  /** Accessible description, already translated by the caller. */
  label: string;
  className?: string;
}

/**
 * 2D stand-in for the 3D marmoset (F08), drawn as clay: radial gradients
 * give each part a soft volume lit from the top-left, white glints give the
 * clay sheen, a blurred ellipse is the contact shadow. Colours follow the
 * reference in docs/design/imagem mascote esperado.png. Plain SVG only: no
 * external images, no raw HTML, no style attributes.
 */
export function MascotPlaceholder({ label, className }: MascotPlaceholderProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg viewBox="-28 -8 256 218" role="img" aria-label={label} className={className}>
      <defs>
        <radialGradient id={`${id}-fur`} cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#9a8573" />
          <stop offset="0.5" stopColor="#6b5848" />
          <stop offset="1" stopColor="#3f3229" />
        </radialGradient>
        <radialGradient id={`${id}-face`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fbe9d4" />
          <stop offset="0.55" stopColor="#e7c9a6" />
          <stop offset="1" stopColor="#c49f7a" />
        </radialGradient>
        <radialGradient id={`${id}-tuft`} cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f1e9dd" />
          <stop offset="1" stopColor="#cbbca7" />
        </radialGradient>
        <radialGradient id={`${id}-eye`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#2f5a2a" />
          <stop offset="0.6" stopColor="#14261a" />
          <stop offset="1" stopColor="#070d09" />
        </radialGradient>
        <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Contact shadow */}
      <ellipse
        cx="100"
        cy="196"
        rx="56"
        ry="7"
        fill="rgb(60 40 20 / 0.28)"
        filter={`url(#${id}-blur)`}
      />

      {/* White ear tufts, typical of the common marmoset: a fan of pointed locks */}
      {TUFT_ANGLES.map((angle) => (
        <g key={angle}>
          <path
            d={TUFT_LOCK}
            transform={`translate(44 100) rotate(${-angle})`}
            fill={ref('tuft')}
          />
          <path
            d={TUFT_LOCK}
            transform={`translate(156 100) rotate(${angle})`}
            fill={ref('tuft')}
          />
        </g>
      ))}

      {/* Head */}
      <circle cx="100" cy="108" r="66" fill={ref('fur')} />
      {/* Ears */}
      <circle cx="40" cy="116" r="13" fill={ref('face')} />
      <circle cx="160" cy="116" r="13" fill={ref('face')} />
      {/* Face */}
      <ellipse cx="100" cy="126" rx="46" ry="42" fill={ref('face')} />
      {/* White forehead blaze */}
      <ellipse cx="100" cy="66" rx="16" ry="9" fill={ref('tuft')} />

      {/* Eyes: big and round, dark green like the reference */}
      <circle cx="80" cy="116" r="13" fill={ref('eye')} />
      <circle cx="120" cy="116" r="13" fill={ref('eye')} />
      <circle cx="84.5" cy="111" r="4.2" fill="#ffffff" />
      <circle cx="124.5" cy="111" r="4.2" fill="#ffffff" />
      <circle cx="76" cy="121" r="1.8" fill="#ffffff" opacity="0.8" />
      <circle cx="116" cy="121" r="1.8" fill="#ffffff" opacity="0.8" />

      {/* Nose and smile */}
      <ellipse cx="100" cy="137" rx="6" ry="4" fill="#4b362a" />
      <path
        d="M87 149 Q100 159 113 149"
        fill="none"
        stroke="#4b362a"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Clay sheen (light from the top-left) */}
      <ellipse
        cx="66"
        cy="68"
        rx="16"
        ry="8"
        transform="rotate(-35 66 68)"
        fill="rgb(255 255 255 / 0.22)"
      />
      <ellipse
        cx="78"
        cy="100"
        rx="9"
        ry="4"
        transform="rotate(-20 78 100)"
        fill="rgb(255 255 255 / 0.35)"
      />
    </svg>
  );
}
