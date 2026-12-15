import type { Metadata } from 'next';
import SportWartelistePage from '@/features/sport-warteliste/pages/sport-warteliste-page';
import { SPORT_WAITLIST_PAGE_PATH } from '@/features/sport-warteliste/data/sport-waitlist-content';
import PageSchema from '@/components/seo/page-schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Statix für Fußball, Volleyball & mehr – Warteliste',
  description:
    'Statix gibt es heute für Handball. Fußball, Volleyball, Floorball, Hockey und Basketball sind in Planung – trag dich ein, damit wir wissen, welche Sportart zuerst kommt.',
  path: SPORT_WAITLIST_PAGE_PATH,
  absoluteTitle: true,
  keywords: [
    'volleyball statistik app',
    'fußball statistik app amateur',
    'floorball statistik app',
    'hockey statistik app',
    'statix warteliste',
  ],
});

export default function Page() {
  return (
    <>
      <PageSchema
        id='weitere-sportarten'
        type='WebPage'
        name='Statix für Fußball, Volleyball & mehr – Warteliste'
        description='Warteliste für weitere Sportarten der Statistik-App Statix: Fußball, Volleyball, Floorball, Hockey und Basketball sind geplant, aber noch nicht verfügbar.'
        path={SPORT_WAITLIST_PAGE_PATH}
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Weitere Sportarten', path: SPORT_WAITLIST_PAGE_PATH },
        ]}
      />
      <SportWartelistePage />
    </>
  );
}
