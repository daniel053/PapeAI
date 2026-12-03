import { useId, type ReactNode } from 'react';
import type { ClayIconName } from './clay/ClayIcon';
import { ClayMedia, type ClayAssetPath } from './clay/ClayMedia';
import { cx } from './cx';

export interface CardProps {
  /** Optional heading. With a title the card becomes a labelled <section>. */
  title?: string;
  description?: string;
  /** Heading level of the title, to keep the page outline correct. Default 2. */
  headingLevel?: 2 | 3 | 4;
  /** Decorative clay icon next to the title. */
  icon?: ClayIconName;
  /** Final 3D image for the icon slot (see ClayMedia). */
  iconSrc?: ClayAssetPath;
  className?: string;
  children?: ReactNode;
}

/** Clay surface: very round corners, soft outer shadow, inset light and shade. */
export function Card({
  title,
  description,
  headingLevel = 2,
  icon,
  iconSrc,
  className,
  children,
}: CardProps) {
  const titleId = useId();
  const Heading = `h${headingLevel}` as const;
  const classes = cx('rounded-card bg-surface-1 p-5 text-ink-900 shadow-clay sm:p-6', className);

  if (!title) return <div className={classes}>{children}</div>;

  return (
    <section aria-labelledby={titleId} className={classes}>
      <div className="flex items-center gap-4">
        {icon && <ClayMedia fallback={icon} src={iconSrc} />}
        <div className="flex min-w-0 flex-col gap-1">
          <Heading id={titleId} className="font-display text-xl font-semibold text-ink-900">
            {title}
          </Heading>
          {description && <p className="text-ink-600">{description}</p>}
        </div>
      </div>
      {children && <div className="mt-5">{children}</div>}
    </section>
  );
}
