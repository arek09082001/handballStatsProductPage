'use client';

import { useTranslations } from 'next-intl';
import BoardCta from '@/components/custom-ui/board-cta';
import BoardFaq from '@/components/custom-ui/board-faq';
import { FEATURES_PAGE_PATH } from '../data/features';
import { useFeature } from '../data/use-features';
import FeatureHeader from '../components/feature-header';
import FeatureOverview from '../components/feature-overview';
import FeatureShots from '../components/feature-shots';
import FeatureCapabilities from '../components/feature-capabilities';
import FeatureSteps from '../components/feature-steps';
import FeatureLimits from '../components/feature-limits';
import FeatureRelated from '../components/feature-related';
import TaggingBenchMock from '../components/tagging-bench-mock';
import HoldGestureShowcase from '../components/hold-gesture-showcase';
import FeatureFilm from '../components/feature-film';
import FeatureDownload from '../components/feature-download';
import { FEATURE_FILMS } from '@/features/films/data/films';

/**
 * One feature page, `/funktionen/<slug>`.
 *
 * DIRECTION — "Die Trainertafel" (see DESIGN.md). Ground rhythm:
 * court (hero) → paper (what it is) → court (the screenshots) → paper (the
 * steps) → paper panel (the limits, then the FAQ) → paper (neighbours) → court
 * (the ask). The dark bands are the two that carry pictures of the app, which
 * is itself dark — a shot pinned to the court is a print on the board; the same
 * shot on paper is a cut-out. A feature with a list of the rest of its area
 * (`capabilities`, only `video-tagging`) puts it on paper between its drawn
 * bench and the screenshots, which also keeps those two court bands apart.
 *
 * ORDER — a coach decides in this sequence: is this the thing I mean (hero),
 * what is it exactly (overview), what else is in there (capabilities, where a
 * feature has them), show me (shots), how does my Tuesday change (steps),
 * where does it stop (limits), the two questions I still have (FAQ),
 * what else is there (related), fine (CTA).
 *
 * The page takes the slug rather than the feature: the catalogue's copy comes
 * from the bundle of the reader's language, which lives in client state, so the
 * text has to be looked up here and not handed down from the route. The German
 * catalogue still reaches the route file, which is what metadata and the
 * `FAQPage` node are built from.
 * @returns A JSX element composing the ordered sections of one feature page.
 */
export default function FeaturePage({ slug }: { slug: string }) {
  const t = useTranslations('featuresPage.detail');
  const feature = useFeature(slug);

  // Unreachable through the router — `dynamicParams` is off and every slug in
  // `generateStaticParams` has an entry in every bundle.
  if (!feature) return null;

  // Three features carry exactly one screenshot: the hero pins it and the shot
  // band renders nothing. Without a court in the middle the page would run five
  // paper bands in a row, so the steps take the court there instead — unless a
  // showcase already brings a court band of its own.
  const bandShots = feature.mock ? feature.shots : feature.shots.slice(1);
  const hasCourtBand = bandShots.length > 0 || Boolean(feature.showcase);

  // Wo es einen Schritt-Film gibt, ersetzt er die Textliste der Schritte und
  // rückt direkt unter den Überblick: „Zeig mir, wie es geht“ ist die zweite
  // Frage, nicht die fünfte. Folgt danach ein dunkles Band (Werkbank,
  // Gesten-Band, Screenshots), steht der Film auf Papier, sonst auf dem Feld.
  const film = FEATURE_FILMS[feature.slug];
  const courtAfterFilm = Boolean(feature.mock || feature.showcase) || bandShots.length > 0;

  return (
    <div className='flex w-full flex-col items-center bg-paper'>
      <FeatureHeader feature={feature} />
      <FeatureOverview feature={feature} />
      <FeatureDownload feature={feature} />
      {film ? <FeatureFilm feature={feature} film={film} tone={courtAfterFilm ? 'paper' : 'court'} /> : null}
      {feature.mock === 'tagging-bench' ? <TaggingBenchMock /> : null}
      {feature.showcase === 'hold-gesture' ? <HoldGestureShowcase /> : null}
      <FeatureCapabilities feature={feature} />
      <FeatureShots feature={feature} />
      {film ? null : <FeatureSteps feature={feature} tone={hasCourtBand ? 'paper' : 'court'} />}
      <FeatureLimits feature={feature} />
      <BoardFaq
        id='faq'
        kicker={t('faqKicker')}
        title={feature.faqTitle ?? t('faqTitle', { feature: feature.short || feature.name })}
        items={feature.faq}
      />
      <FeatureRelated feature={feature} />
      <BoardCta
        kicker={t('ctaKicker')}
        title={t('ctaTitle')}
        description={t('ctaDescription')}
        linkHref={FEATURES_PAGE_PATH}
        linkLabel={t('ctaLinkLabel')}
      />
    </div>
  );
}
