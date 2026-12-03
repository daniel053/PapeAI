import { useTranslation } from 'react-i18next';
import { MascotPlaceholder } from '../../mascot/MascotPlaceholder';
import { Callout } from '../../ui';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6">
      {/* Hero: the clay marmoset is the one bright moment of the screen. */}
      <section
        aria-labelledby="home-title"
        className="grid items-center gap-6 rounded-card bg-surface-1 p-6 shadow-clay sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8"
      >
        <div className="mx-auto flex size-44 items-center justify-center rounded-full bg-primary-50 shadow-clay sm:size-52">
          <MascotPlaceholder label={t('mascot.placeholderLabel')} className="size-40 sm:size-48" />
        </div>
        <div className="flex flex-col gap-3 text-center sm:text-left">
          <h1
            id="home-title"
            className="font-display text-3xl leading-tight font-semibold text-balance text-ink-900 sm:text-4xl"
          >
            {t('home.title')}
          </h1>
          <p className="text-lg text-pretty text-ink-600">{t('home.intro')}</p>
        </div>
      </section>

      {/* Attention points */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Callout tone="secure" title={t('home.keyTitle')}>
          {t('home.keyBody')}
        </Callout>
        <Callout tone="pending" title={t('home.statusTitle')}>
          {t('home.statusBody')}
        </Callout>
      </div>
    </div>
  );
}
