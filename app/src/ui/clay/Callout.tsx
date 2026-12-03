import type { ReactNode } from 'react';
import { cx } from '../cx';
import type { ClayIconName } from './ClayIcon';
import { ClayMedia, type ClayAssetPath } from './ClayMedia';

/**
 * Kinds of attention point. Each one has its own clay tint and clay icon, so
 * the kind reads at a glance; the title still says it in words (colour is
 * never the only signal).
 */
export type CalloutTone = 'tip' | 'secure' | 'achievement' | 'pending';

const TONES: Record<CalloutTone, { surface: string; icon: ClayIconName }> = {
  tip: { surface: 'bg-sun-100', icon: 'bulb' },
  secure: { surface: 'bg-primary-50', icon: 'lock' },
  achievement: { surface: 'bg-mint-100', icon: 'star' },
  pending: { surface: 'bg-coral-100', icon: 'clock' },
};

export interface CalloutProps {
  tone: CalloutTone;
  /** Short title, already translated. */
  title: string;
  children?: ReactNode;
  /** Another clay icon instead of the tone's default. */
  icon?: ClayIconName;
  /** Final 3D image for the icon slot (see ClayMedia). */
  mediaSrc?: ClayAssetPath;
  /** Heading level when the title is part of the page outline. Default: plain text. */
  headingLevel?: 2 | 3;
  className?: string;
}

/** Clay card for attention points: tips, security notes, achievements, pending items. */
export function Callout({
  tone,
  title,
  children,
  icon,
  mediaSrc,
  headingLevel,
  className,
}: CalloutProps) {
  const { surface, icon: defaultIcon } = TONES[tone];
  const Title = headingLevel ? (`h${headingLevel}` as const) : 'p';

  return (
    <div
      className={cx(
        'flex items-start gap-4 rounded-card p-5 text-ink-900 shadow-clay',
        surface,
        className,
      )}
    >
      <ClayMedia fallback={icon ?? defaultIcon} src={mediaSrc} className="size-14" />
      <div className="flex min-w-0 flex-col gap-1 pt-1">
        <Title className="font-display text-lg leading-snug font-semibold text-ink-900">
          {title}
        </Title>
        {children && <div className="text-ink-600">{children}</div>}
      </div>
    </div>
  );
}
