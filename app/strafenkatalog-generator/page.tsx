import type { Metadata } from 'next';
import StrafenkatalogPage from '@/features/strafenkatalog/pages/strafenkatalog-page';
import PageSchema from '@/components/seo/page-schema';
import JsonLdScript from '@/components/seo/json-ld-script';
import { faqPageNode } from '@/lib/json-ld';
import { absoluteUrl, createPageMetadata, SITE_URL } from '@/lib/seo';
import {
  CATALOG_FAQS,
  CATALOG_PAGE_PATH,
} from '@/features/strafenkatalog/data/catalog-content';

export const metadata: Metadata = createPageMetadata({
  // Absolute: with the "| Statix" suffix the title would run past what a
  // result shows, and the keyword has to lead.
  title: 'Strafenkatalog Handball Vorlage – kostenlos als PDF',
  absoluteTitle: true,
  description:
    'Kostenlose Strafenkatalog-Vorlage für Handball: 5 fertige Vorlagen von Jugend bis Profi, Beträge anpassen, PDF in 2 Minuten. Strafen danach per App tracken.',
  path: CATALOG_PAGE_PATH,
  keywords: [
    'strafenkatalog handball',
    'strafenkatalog vorlage',
    'vorlage strafenkatalog handball',
    'strafenkatalog handball vorlage',
    'mannschaftskasse',
    'strafenkatalog mannschaft',
    'strafenkatalog jugend',
    'strafenkatalog pdf',
  ],
  imagePath: '/strafen-katalog.png',
});

/**
 * Route shell for `/strafenkatalog-generator`. Emits WebApplication (the
 * generator is a free tool in its own right) plus FAQPage, as the other tools.
 */
export default function Page() {
  const pageUrl = absoluteUrl(CATALOG_PAGE_PATH);

  return (
    <>
      <PageSchema
        id='strafenkatalog-generator'
        name='Strafenkatalog Handball erstellen – kostenlos als PDF'
        description='Kostenloser Generator für den Strafenkatalog einer Handballmannschaft: Vorlagen für Hobby, Jugend, Aktive und Leistungsklasse, Betrag oder Aufgabe je Posten, Download als A4-PDF.'
        path={CATALOG_PAGE_PATH}
        imagePath='/strafen-katalog.png'
        breadcrumbs={[
          { name: 'Startseite', path: '/' },
          { name: 'Strafenkatalog-Generator', path: CATALOG_PAGE_PATH },
        ]}
      />
      <JsonLdScript
        id='strafenkatalog-generator-app-schema'
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          '@id': `${pageUrl}#generator`,
          name: 'Strafenkatalog-Generator',
          alternateName: 'Strafenkatalog Handball Vorlage',
          description:
            'Kostenloser Strafenkatalog-Generator für Handballmannschaften: Vorlage wählen, Posten, Beträge oder Aufgaben anpassen und den Katalog als druckfertiges A4-PDF herunterladen – erzeugt im Browser, ohne Anmeldung.',
          url: pageUrl,
          applicationCategory: 'SportsApplication',
          operatingSystem: 'Web',
          browserRequirements:
            'Requires JavaScript. Läuft in jedem modernen Browser.',
          inLanguage: 'de-DE',
          isAccessibleForFree: true,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
          },
          featureList: [
            'Vorlagen für Hobby-, Jugend-, Aktiven- und Leistungsmannschaften',
            'Direkt im Blatt bearbeiten: Posten und Kategorien hinzufügen, umbenennen, löschen',
            'Posten und Kategorien per Drag & Drop (auch per Tastatur) sortieren',
            'Ein Strafe-Feld für Betrag, Aufgabe oder beides (z. B. „0,50 oder Kuchen“)',
            'Hinweise zu Fälligkeit und Kassenwart',
            'Download als A4-PDF, erzeugt im Browser ohne Datenübertragung',
          ],
          publisher: {
            '@id': `${SITE_URL}/#organization`,
          },
        }}
      />
      <JsonLdScript
        id='strafenkatalog-generator-faq-schema'
        data={faqPageNode(pageUrl, CATALOG_FAQS)}
      />
      <StrafenkatalogPage />
    </>
  );
}
