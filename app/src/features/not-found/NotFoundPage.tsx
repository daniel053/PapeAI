import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { MascotPlaceholder } from '../../mascot/MascotPlaceholder';
import { buttonClassName } from '../../ui';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-card bg-surface-1 p-8 text-center shadow-clay">
      {/* Decorative here: the heading says what happened. */}
      <div aria-hidden="true">
        <MascotPlaceholder label="" className="size-28" />
      </div>
      <h1 className="font-display text-3xl font-semibold text-ink-900">{t('notFound.title')}</h1>
      <p className="text-ink-600">{t('notFound.body')}</p>
      <Link to="/" className={buttonClassName({ size: 'lg', className: 'mt-2' })}>
        {t('notFound.back')}
      </Link>
    </section>
  );
}
