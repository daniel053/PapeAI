import { useState } from 'react';
import { cx } from '../cx';
import { ClayIcon, type ClayIconName } from './ClayIcon';

/**
 * Final 3D clay renders live in `app/public/clay/` and are served by the app
 * itself (the CSP only allows images from our own origin). The type keeps
 * external URLs out at compile time.
 */
export type ClayAssetPath = `/clay/${string}.${'webp' | 'png' | 'avif'}`;

export interface ClayMediaProps {
  /** SVG clay icon shown while there is no final image, or if it fails to load. */
  fallback: ClayIconName;
  /** Optional final 3D image, e.g. `/clay/lock.webp` (square, at least 192×192). */
  src?: ClayAssetPath;
  className?: string;
}

/**
 * Slot for a clay illustration in an attention point. Today it draws the SVG
 * clay icon; to switch to a rendered 3D image, drop the file in
 * `app/public/clay/` and pass `src`. A missing or broken file falls back to
 * the SVG, so the screen never shows a broken image.
 * Always decorative: the text next to it carries the meaning.
 */
export function ClayMedia({ fallback, src, className }: ClayMediaProps) {
  const [failed, setFailed] = useState(false);
  const size = cx('size-12 shrink-0', className);

  if (!src || failed) return <ClayIcon name={fallback} className={size} />;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={cx(size, 'object-contain select-none')}
    />
  );
}
