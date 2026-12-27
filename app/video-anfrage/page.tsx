import type { Metadata } from 'next';
import VideoAnfragePage from '@/features/video-anfrage/pages/video-anfrage-page';
import { VIDEO_REQUEST_PAGE_PATH } from '@/features/video-anfrage/data/video-request-content';
import PageSchema from '@/components/seo/page-schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Video Analyse anfragen – Fragen zum Video in Statix',
  description:
    'Video Basis und Video Team buchst du auf der Preisseite. Hier fragst du Video Analyse (noch in Arbeit) oder Video für den ganzen Verein an – oder stellst eine Frage vor dem Kauf.',
  path: VIDEO_REQUEST_PAGE_PATH,
  absoluteTitle: true,
  imagePath: '/video-tagging-spuren.png',
  keywords: [
    'statix video anfrage',
    'statix video analyse',
    'handball laufwege aus video',
    'handball video verein',
  ],
});

export default function Page() {
  return (
    <>
      <PageSchema
        id='video-anfrage'
        type='WebPage'
        name='Video Analyse anfragen – Fragen zum Video in Statix'
        description='Anfrageformular der Handball-Statistik-App Statix für Video Analyse (Laufwege und Ballerkennung aus dem Bild, noch in Arbeit), Video für den ganzen Verein und Fragen vor dem Kauf.'
        path={VIDEO_REQUEST_PAGE_PATH}
        imagePath='/video-tagging-spuren.png'
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          {
            name: 'Video-Anfrage',
            path: VIDEO_REQUEST_PAGE_PATH,
          },
        ]}
      />
      <VideoAnfragePage />
    </>
  );
}
