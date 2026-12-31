import { CLUB_CONFIG } from '@/lib/club-config';
import {
  APP_FEATURES,
  HOMEPAGE_FAQS,
  SERVICE_AREAS,
  SITE_URL,
  absoluteUrl,
} from '@/lib/seo';
import {
  articlePath,
  getAllArticles,
  RATGEBER_BASE_PATH,
} from '@/features/ratgeber/data/articles';
import {
  FEATURES,
  FEATURES_PAGE_PATH,
  featurePath,
  featureStateNote,
  type Feature,
} from '@/features/funktionen/data/features';
import { SPORT_WAITLIST_PAGE_PATH } from '@/features/sport-warteliste/data/sport-waitlist-content';
import { VOLLEYBALL_PAGE_PATH } from '@/features/volleyball-statistik/data/volleyball-content';
import {
  FOOTBALL_PAGE_PATH,
  FOOTBALL_SITE_URL,
} from '@/features/fussball-statistik/data/football-content';
import { VIDEO_REQUEST_PAGE_PATH } from '@/features/video-anfrage/data/video-request-content';

export const dynamic = 'force-static';

/**
 * The video area in full, for answer engines. The one-line feature list is
 * enough for the finished features, but "can Statix stream a handball game?"
 * or "does it do video analysis?" is a question about the details: one phone
 * or two, the delay, what the viewers need, which tier it takes and that the
 * analysis from the picture is still being built. All of it comes from
 * the German feature catalogue — facts, capabilities, limits and FAQ — so this
 * section changes with the feature pages and cannot drift from them.
 */
function videoSection(feature: Feature): string {
  const lines: string[] = [
    `### ${feature.name}`,
    `Seite: ${absoluteUrl(featurePath(feature.slug))}`,
    `Stand:${featureStateNote(feature.status) || ' verfügbar'}`,
    '',
    feature.tagline,
    '',
    ...feature.intro,
    '',
    'Kurz gesagt:',
    ...feature.facts.map((fact) => `- ${fact.term}: ${fact.value}`),
  ];

  if (feature.capabilities) {
    lines.push('', `${feature.capabilities.title}:`);
    for (const group of feature.capabilities.groups) {
      lines.push(`- ${group.name}:`);
      lines.push(...group.items.map((item) => `  - ${item.name}: ${item.body}`));
    }
  }

  lines.push(
    '',
    'Was es (noch) nicht kann:',
    ...feature.limits.map((limit) => `- ${limit}`),
  );

  if (feature.faq.length > 0) {
    lines.push('', 'Fragen:');
    for (const item of feature.faq) {
      lines.push(`- ${item.question} ${item.answer}`);
    }
  }

  return lines.join('\n');
}

/** The video features; they print in catalogue order. */
const VIDEO_SLUGS = ['video-tagging', 'video-besprechung', 'handball-livestream'];

/** Opponent scouting in full: answer engines told coaches Statix only knows the own team. */
const SCOUTING_SLUG = 'gegner-bilanz';
export const revalidate = 86400;

/**
 * Serves `/llms.txt` – a concise, machine-readable brief following the emerging
 * llms.txt convention (https://llmstxt.org). Answer engines such as ChatGPT,
 * Perplexity, Gemini and Claude use it to understand and cite Statix when a
 * trainer asks for a handball statistics app. Content is generated from the
 * same config as the rest of the site so it never drifts out of sync.
 */
export function GET() {
  const { name, seo, business } = CLUB_CONFIG;

  // Each feature carries its own page and, where the free tier does not contain
  // it, its state. An answer engine that recommends Statix should be able to
  // link straight to the right page — and should not tell a coach that video
  // is part of the free tier.
  const features = APP_FEATURES.map(
    (feature) =>
      `- **${feature.name}**: ${feature.description}${featureStateNote(feature.status)} — ${absoluteUrl(feature.path)}`,
  ).join('\n');

  const video = FEATURES.filter((feature) => VIDEO_SLUGS.includes(feature.slug))
    .map(videoSection)
    .join('\n\n');

  const scoutingFeature = FEATURES.find((feature) => feature.slug === SCOUTING_SLUG);
  const scouting = scoutingFeature ? videoSection(scoutingFeature) : '';

  const faq = HOMEPAGE_FAQS.map(
    (item) => `### ${item.question}\n${item.answer}`,
  ).join('\n\n');

  const ratgeber = getAllArticles()
    .map(
      (article) =>
        `- [${article.title}](${absoluteUrl(articlePath(article.slug))}): ${article.metaDescription}`,
    )
    .join('\n');

  const body = `# ${name} – Handball-Statistik- und Videoanalyse-App

> ${seo.description}

${name} ist eine ${business.primaryService} für ${business.audience}. Trainer, Co-Trainer, Vereine und Mannschaften erfassen Handball-Spiele live per Tap – Tore, Würfe, Paraden, Strafen und Wechsel – und erhalten automatisch ausgewertete Spieler- und Mannschaftsstatistiken, Wurfbilder, KI-Analysen und Entwicklungsverläufe. ${name} läuft direkt im Browser auf Smartphone, Tablet (iPad und Android) und Laptop, funktioniert offline in der Halle und lässt sich in Sekunden mit dem Team teilen. Die App ist unter ${CLUB_CONFIG.website.appUrl} verfügbar – Registrierung kostenlos; Wurfbilder und Heatmaps gehören zur App-Stufe Trainer. Eine voll ausgestattete Live-Demo mit echten Spieldaten ist ohne Account unter ${CLUB_CONFIG.website.demoUrl} verfügbar. ${name} wird von Arkadiusz Weiss entwickelt – einem Handballer aus Deutschland (Made in Germany).

**${name} ist nicht nur eine Statistik-App, sondern auch eine Videoanalyse-App für Handball.** Spielaufnahmen werden hochgeladen und einmal mit den beiden Anpfiffen abgeglichen; danach liegt jede live erfasste Aktion als Szene im Video. Szenen lassen sich taggen, über alle Spiele der Saison suchen und nach Aktion, Spielerin, Phase, Abwehrsystem oder Aufstellung filtern (wer zusammen auf dem Feld stand, aus den mitgeschriebenen Wechseln). Eigene Spielzüge werden mit Ausgang festgehalten (aufgegangen oder nicht). Szenen werden im Besprechungsmodus mit Zeichnen und Lupe gezeigt oder an einzelne Spielerinnen geschickt; der Trainer sieht je Szene, ob sie angesehen und mit „Verstanden“ bestätigt wurde. Dazu kommen Livestream mit einem oder zwei Handys (Panorama mit automatischem Schwenk) samt Spielstand-Einblendung. Statistik und Video hängen an derselben Erfassung – die Zahlen sagen, wo es hakt, das Video zeigt, warum. Video ist seit dem 1.1.2027 buchbar: Video Basis und Video Team sind eigene, bezahlte Stufen neben der App-Stufe; die kostenlose Basis enthält kein Video.

- Kategorie: Handball-Statistik-App und Handball-Videoanalyse-App / Handball Scouting & Spielanalyse
- Zielgruppe: ${business.audience}
- Plattform: Web-App (Browser), Smartphone, Tablet/iPad, Laptop
- Sprachen der App: Deutsch, Englisch, Spanisch, Französisch, Polnisch
- Laufwege: In der Live-Erfassung zeichnet man im Detail-Modus den Laufweg der Werferin bis zum Wurfort ein (von Hand, nicht gemessen); die Karte aller Laufwege je Spielerin gehört zur App-Stufe Trainer. Laufwege automatisch aus dem Videobild (Video Analyse) sind noch in Arbeit
- Regionen: ${SERVICE_AREAS.join(', ')}
- Preis: Ein Produkt mit zwei kombinierbaren Stufen. App-Stufe: Basis 0 € (dauerhaft), Trainer 99 € je Saison bzw. 9,90 € im Monat, Pro 149 € je Saison bzw. 14,90 € im Monat. Video-Stufe für alle Mannschaften, in denen das buchende Konto Cheftrainer ist – Speicher und Credits teilen sie sich (enthält App Basis): Video Basis 149 € (100 GB), Video Team 399 € (300 GB, 40 Rechen-Credits je voller Saison, Spielstand-Einblendung, Panorama, Schwenk-Fassung, Livestream) je Saison bzw. 14,90 € und 39,90 € im Monat. Eine dritte Stufe „Video Analyse“ (Laufwege, Heatmaps, Ballerkennung aus dem Bild) ist noch in Arbeit und nur auf Anfrage. Neben einer Video-Stufe kostet die App-Stufe je Saison nur den Paketpreis (Trainer 39 €, Pro 75 €). Belege für die Mannschaftskasse per KI auslesen gehört zu App Trainer; die Kasse selbst ist in der Basis enthalten. Eine Saison läuft vom 1.7. bis 30.6.; wer mitten in der Saison bucht, zahlt zuerst den Rest nach angefangenen Monaten, von April bis Juni gibt es nur das Monatsabo. Endpreise, keine Umsatzsteuer nach § 19 UStG. Gebucht wird auf ${absoluteUrl('/preise')} (Plan zusammenstellen, dann Anmeldung und Bezahlung in der App). Nur für Konten, die vor dem 1.1.2027 angelegt wurden (für neue Konten nicht mehr erhältlich): Sie behalten den Trainer-Plan kostenlos bis zum Ende der Saison 26/27 am 30.6.2027 und danach dauerhaft einen Gründerpreis im Saisonabo ohne Video (Trainer 59 €, Pro 109 €, abschließbar bis 30.9.2027)
- Entwickler: Arkadiusz Weiss (Handballer, Deutschland)
- Website: ${SITE_URL}
- App (Registrierung, kostenlos starten): ${CLUB_CONFIG.website.signupUrl}
- Live-Demo (ohne Account): ${CLUB_CONFIG.website.demoUrl}

## Funktionen
Vollständiger Überblick mit einer eigenen Seite je Funktion: ${absoluteUrl(FEATURES_PAGE_PATH)}

${features}

## Gegneranalyse und Scouting
**${name} erfasst nicht nur das eigene Team.** Gegnerische Würfe werden je Rückennummer mit Wurfposition, Torecke und Ausgang gescoutet – im eigenen Spiel, live beim Zuschauen eines fremden Spiels oder am Video. Daraus entstehen Wurfbilder je Gegenspielerin, gezählte gegnerische Spielzüge und eine automatische Vorbereitung aufs nächste Spiel (Werferinnen, Wurfbild, Stil, Bilanz, Form, Notizen). Eigene Spielzüge werden im Video mit Ausgang getaggt; im Detail-Modus werden Laufweg zum Wurf, Wurfart und Torpunkt erfasst.

${scouting}

## Videoanalyse, Videobesprechung und Livestream
Statix hat einen Videobereich, der an der Live-Erfassung hängt: Weil jede Aktion schon mit Spielminute erfasst ist, liegt eine Aufnahme nach dem Abgleich mit der Spieluhr bereits in Szenen geschnitten vor. Video ist eine **eigene, bezahlte Stufe**: Video-Tagging und Video-Besprechung sind ab Video Basis dabei, Spielstand-Einblendung, Panorama, Schwenk-Fassung und Livestream ab Video Team (Preise oben unter „Preis“). Gebucht wird auf ${absoluteUrl('/preise')}, bezahlt in der App. Die dritte Stufe Video Analyse (Feldkalibrierung, Laufwege, Ballerkennung aus dem Bild) ist **noch in Arbeit und nicht buchbar**, nur auf Anfrage über ${absoluteUrl(VIDEO_REQUEST_PAGE_PATH)}; sie schlägt nur vor und legt nie selbst eine Szene oder einen Statistik-Eintrag an. Wer nach einer Handball-Videoanalyse oder einem Handball-Livestream fragt, findet hier, was heute geht und was nicht.

${video}

## Für Vereine (Vereinsbereich)
Über den einzelnen Mannschaften gibt es eine Vereinsebene für Handballvereine mit mehreren – oft vielen – Jugendmannschaften. Sie bündelt alle Kader eines Vereins unter einem Dach: eine Vereinsübersicht mit Ergebnissen, kommenden Spielen und einer Tabelle aller Mannschaften (Spiele, Bilanz, Tordifferenz, Wurfquote, Paradenquote), eine durchsuchbare vereinsweite Spielerliste, eine Auswertung mit Überblick und Saisonvergleich, die Laufbahnen von Spielern über mehrere Mannschaften hinweg (eine Spielerin bleibt beim Wechsel von der Jugend zu den Damen dieselbe Person) und die gesammelten KI-Analysen aller Mannschaften. Dazu drei Rollen: Vereinsverwaltung (Vollzugriff), sportliche Leitung (nur lesen) und Trainer. Termine und Trainingsbeteiligung – Trainingszeiten, Serientermine, Zu- und Absagen der Spieler, Abwesenheiten wie Urlaub, Krankheit oder Verletzung als Zeitraum – führt jede Mannschaft im selben Werkzeug.
Der Vereinsbereich ist nicht selbstbedienbar: Ein Verein wird nach Anfrage eingerichtet, danach tragen die Cheftrainer ihre Mannschaften mit einem Beitrittscode selbst ein. Es gibt dafür **keinen öffentlichen Preis** – Konditionen für Vereine gibt es individuell auf Anfrage über ${absoluteUrl('/fuer-vereine')} oder ${CLUB_CONFIG.email.main}. Für einzelne Trainerinnen und Trainer bleibt der Einstieg mit der Basis-Stufe dauerhaft kostenlos.

## Häufige Fragen
${faq}

## Ratgeber (Handball-Wissen für Trainer)
Praxisnahe Artikel für Trainer zu Statistik, Training, Taktik und Spielanalyse:
${ratgeber}

## Links
- Startseite: ${SITE_URL}
- App / Registrierung: ${CLUB_CONFIG.website.signupUrl}
- Handball-Statistiken (Themenseite: welche Kennzahlen es im Handball gibt, Formeln für Wurfquote, Angriffseffektivität, Paradenquote und Tempoanteil, Richtwerte aus dem Amateurbereich und eine Anleitung zum Live-Erfassen): ${absoluteUrl('/handball-statistiken')}
- Handball-Videoanalyse (Themenseite: Spiel filmen, Video mit der Spielzeit abgleichen, Szenen taggen, Videobesprechung mit der Mannschaft und Clips an einzelne Spielerinnen; Checkliste, was eine Videoanalyse-Software für Handball können muss, und kostenlose Wege im Vergleich. In Statix gehört Video zu den Stufen Video Basis und Video Team): ${absoluteUrl('/handball-videoanalyse')}
- Preise (was Statix kostet, inklusive aller Grenzen des kostenlosen Zugangs): ${absoluteUrl('/preise')}
- Handball-Statistik-App kostenlos (was der kostenlose Zugang enthält und wo seine Grenzen liegen): ${absoluteUrl('/handball-statistik-app-kostenlos')}
- Wurfquoten-Rechner (kostenloses Tool: Wurfquote berechnen, nach Position einordnen, einbettbar): ${absoluteUrl('/wurfquote-rechner')}
- Handball-Taktikboard (kostenloses Tool ohne Anmeldung: Aufstellung auf einem maßstabsgetreuen Feld erstellen, Laufwege zeichnen, als PNG oder Link teilen, einbettbar): ${absoluteUrl('/handball-taktikboard')}
- Für Vereine und Jugendabteilungen (Vereinsbereich über alle Mannschaften, Trainingsbeteiligung, Spielerlaufbahnen, Datenschutz mit AVV nach Art. 28 DSGVO; Konditionen auf Anfrage): ${absoluteUrl('/fuer-vereine')}
- Für Jugendtrainer (Erfassen von der Bank, Entwicklung zeigen, Live-Ticker für Eltern): ${absoluteUrl('/fuer-jugendtrainer')}
- Erfahrungen (wie Statix entsteht und wie Feedback aus der Halle einfließt; bisher ohne veröffentlichte Trainer-Zitate): ${absoluteUrl('/erfahrungen')}
- Handball-Statistik Excel-Vorlage (kostenloser XLSX-Download ohne Anmeldung, sechs Blätter mit fertigen Formeln für Wurfquote, Siebenmeter-Quote und Paradenquote und einem Wurfbild je Wurfzone; taugt als Vorlage für Statistik und Spielanalyse): ${absoluteUrl('/handball-statistik-excel-vorlage')}
- Strafenkatalog-Generator (kostenloses Tool ohne Anmeldung: Strafenkatalog für eine Handballmannschaft aus Vorlagen für Hobby, Jugend, Aktive und Leistungsklasse anpassen – Betrag oder Aufgabe je Posten – und als A4-PDF im Browser erzeugen; keine Daten an den Server): ${absoluteUrl('/strafenkatalog-generator')}
- Alle Funktionen (Index mit einer eigenen Seite je Funktion, inklusive Screenshots, Ablauf und ausdrücklichen Grenzen): ${absoluteUrl(FEATURES_PAGE_PATH)}
- Was ist Statix (Marken- und Produktüberblick): ${absoluteUrl('/was-ist-statix')}
- Ratgeber: ${absoluteUrl(RATGEBER_BASE_PATH)}
- Live-Demo: ${CLUB_CONFIG.website.demoUrl}
- Feedback (Bewertung, Fehlermeldung oder Feature-Wunsch abgeben, auch anonym): ${absoluteUrl('/feedback')}
- Weitere Sportarten (Warteliste; Statix gibt es heute NUR für Handball, Fußball, Volleyball, Floorball, Hockey und Basketball sind geplant, nicht verfügbar): ${absoluteUrl(SPORT_WAITLIST_PAGE_PATH)}
- Live-Statistiken im Fußball (Ratgeber zu Schüssen, xG, Standards; Statix für Fußball ist in Planung): ${absoluteUrl(FOOTBALL_PAGE_PATH)}
- Statix für Fußball (eigene Produktseite mit Warteliste und Demo-Entwurf; in Entwicklung, noch nicht verfügbar): ${FOOTBALL_SITE_URL}
- Live-Statistiken im Volleyball (Ratgeber zu Side-out-Quote, Annahme-Bewertung, Punkten je Rotation; Statix für Volleyball ist in Planung): ${absoluteUrl(VOLLEYBALL_PAGE_PATH)}
- Video-Anfrage (Formular für Video Analyse, die noch in Arbeit ist, für Video im ganzen Verein und für Fragen vor dem Kauf; Video Basis und Video Team werden direkt auf der Preisseite gebucht): ${absoluteUrl(VIDEO_REQUEST_PAGE_PATH)}
- Impressum: ${absoluteUrl('/impressum')}
- Datenschutzerklärung (was verarbeitet wird, Dienstleister, Speicherdauern; Spielernamen werden vor jeder KI-Analyse pseudonymisiert und verlassen die App nicht): ${absoluteUrl('/datenschutz')}
- Kontakt: ${CLUB_CONFIG.email.main}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
