import type { Metadata } from 'next';
import { CLUB_CONFIG } from '@/lib/club-config';
import {
    FEATURES,
    featurePath,
} from '@/features/funktionen/data/features';

export const SITE_URL = (
    process.env.NEXT_PUBLIC_BASE_URL || CLUB_CONFIG.website.url
).replace(/\/$/, '');

export const SITE_NAME = CLUB_CONFIG.fullName;

/** Purpose-built social card. Measured: 1200×630 PNG. */
export const DEFAULT_OG_IMAGE = '/defaultOgImage.png';

/** Real pixel size of `DEFAULT_OG_IMAGE` – keep in sync with the file. */
export const DEFAULT_OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/**
 * Home page title, keyword first and brand last: "Statix" means nothing to
 * someone who has never heard of it, so the first 30 characters – the part a
 * SERP actually shows – go to what the app is and who it is for. It already
 * ends in the brand, so pages using it must pass `absoluteTitle: true` to keep
 * the layout template from appending "| Statix" a second time. 57 characters.
 * "kostenlos" since Oct 2026: the page sat at position 4–5 for "handball
 * statistik app" with a 10 % click rate, and free is the first thing a coach
 * wants to know — true, because recording is never gated (PRODUCT.md).
 */
export const HOME_TITLE =
    'Handball-Statistik-App – kostenlos live erfassen | Statix';

/**
 * Keyword sets kept for machine-readable surfaces only: the
 * `SoftwareApplication` schema and `/llms.txt`. They are deliberately not
 * rendered as a `<meta name="keywords">` tag – see `createPageMetadata`.
 */
export const SEO_KEYWORDS = Array.from(
    new Set([
        ...CLUB_CONFIG.seo.keywords,
        // Core recording intent (primary German search terms)
        'handball statistiken',
        'handball statistiken erfassen',
        'handball statistiken app',
        'handball statistiken live',
        'handball statistiken führen',
        'handball statistik erfassen',
        'handball statistik aufnehmen',
        'handball statistik aufzeichnen',
        'handball spielstatistik erfassen',
        'handball statistik führen',
        'handball stats erfassen',
        'handball live statistik erfassen',
        'spielstatistik handball app',
        // Product / category terms
        'handball statistik app',
        'handball stats app',
        'handball scouting app',
        'handball live statistik',
        'handball spielanalyse app',
        'handball trainer software',
        'spielerstatistik handball',
        'wurfquote handball',
        'handball team app',
        'handball verein statistik',
        'handball videoanalyse',
        'handball videoanalyse app',
        'handball videoanalyse software',
        'videoanalyse handball',
        'handball video analyse app',
        'handball video tagging',
        'handball szenen taggen',
        'handball videobesprechung',
        'handball spiel filmen app',
        'handball livestream app',
        'statix videoanalyse',
        'app für handball statistik und videoanalyse',
        'handball dashboard',
        'handball app deutsch',
        'beste handball app',
        // Brand terms
        'statix',
        'statix handball',
        'statix app',
        'statix handball statistik',
        'statix handball app',
        'was ist statix',
        'statix statistik app',
        'statix demo',
        'statix kostenlos',
        'statix erfahrungen',
        'statix-app.de',
        // Conversational / chatbot-style intent queries
        'welche app zum handball statistiken erfassen',
        'beste handball statistik app für trainer',
        'kostenlose handball statistik app',
        'handball statistik app für vereine',
        'handball statistik app tablet',
        'handball statistik app ipad',
        'app für handball spielanalyse',
        'handball statistik software für trainer',
        'handball statistik app offline',
        'handball wurfquote berechnen app',
        'handball spielanalyse',
        'handball statistik erfassen kostenlos',
        'handball statistik app kostenlos testen',
        'handball statistik demo',
        'handball wurfbilder erstellen',
        'handball analyse tool',
        'handball statistik excel alternative',
        'handball ki analyse',
        'handball statistik software kostenlos',
        // New feature intents
        'handball live ticker',
        'handball live ticker app',
        'handball spiel live verfolgen',
        'handball liveticker verein',
        'handball team umfrage app',
        'handball trainer zusammenarbeit app',
        'handball gegner bilanz app',
        // Club / youth-department intent (the Vereinsbereich)
        'handball statistik verein',
        'handball vereinssoftware statistik',
        'handball statistik mehrere mannschaften',
        'handball jugendabteilung statistik',
        'handball statistik jugendmannschaften einheitlich',
        'handball trainingsbeteiligung erfassen',
        'handball kader verwalten app',
        'handball spielerentwicklung dokumentieren',
        'handball statistik software jugendabteilung',
        'statistik app für handballverein',
    ]),
);

export const SITE_LINKS = [
    {
        name: 'Startseite',
        path: '/',
        description:
            'Statix – die Statistik-App für Trainer, Vereine und Handball-Teams. Mit Live-Demo ohne Account.',
    },
    {
        name: 'Funktionen',
        path: '/funktionen',
        description:
            'Alle Funktionen von Statix mit einer eigenen Seite je Funktion: Live-Erfassung, Wurfbilder, KI-Analyse, Terminverwaltung mit Trainingsbeteiligung, Turniere, Live-Ticker, Vereinsbereich, dazu Video-Tagging, Videobesprechung und Livestream in den Video-Stufen.',
    },
    {
        name: 'Handball-Statistiken',
        path: '/handball-statistiken',
        description:
            'Alle Handball-Statistiken im Überblick: welche Kennzahlen es gibt, wie Wurfquote, Angriffseffektivität, Paradenquote und Tempoanteil berechnet werden, welche Richtwerte im Amateurbereich gelten und wie du sie live erfasst.',
    },
    {
        name: 'Handball-Videoanalyse',
        path: '/handball-videoanalyse',
        description:
            'Handball-Videoanalyse für Trainer: Spiel filmen, Szenen taggen, mit der Mannschaft besprechen und Clips an einzelne Spielerinnen schicken – mit Checkliste für die Software-Wahl und kostenlosen Wegen im Vergleich. In Statix gehört Video zu den Video-Stufen Video Basis und Video Team.',
    },
    {
        name: 'Preise',
        path: '/preise',
        description:
            'Was die Handball-Statistik-App Statix kostet: Basis dauerhaft 0 €, Trainer 99 € und Pro 149 € je Saison, Video-Stufen ab 149 € für alle Mannschaften, in denen du Cheftrainer bist – mit Plan-Konfigurator und allen Funktionen und Grenzen je Stufe im Vergleich.',
    },
    {
        name: 'Erfahrungen',
        path: '/erfahrungen',
        description:
            'Erfahrungen mit Statix: wer die Handball-Statistik-App entwickelt, wie Feedback aus der Halle zu neuen Funktionen wird und wie du dir selbst ein Bild machst.',
    },
    {
        name: 'Für Vereine',
        path: '/fuer-vereine',
        description:
            'Handball-Statistik-App für Vereine und Jugendabteilungen: ein Erfassungsstandard über alle Mannschaften, Kader und Trainingsbeteiligung an einem Ort, Spielerlaufbahnen über alle Jugenden und eine Auswertung für die Abteilungsleitung. Konditionen auf Anfrage.',
    },
    {
        name: 'Für Jugendtrainer',
        path: '/fuer-jugendtrainer',
        description:
            'Handball-Statistik für Jugendtrainer: ein Tap pro Aktion von der Bank, Entwicklung über die Saison zeigen, Spielerkarten fürs Team und Live-Ticker für die Eltern.',
    },
    {
        name: 'Wurfquoten-Rechner',
        path: '/wurfquote-rechner',
        description:
            'Kostenloser Rechner für die Wurfquote im Handball: Tore und Würfe eintragen, Quote nach Position einordnen, Zielquote rückwärts rechnen – auch zum Einbinden.',
    },
    {
        name: 'Handball-Taktikboard',
        path: '/handball-taktikboard',
        description:
            'Kostenloses Handball-Taktikboard: Magnete auf ein maßstabsgetreues Feld ziehen, Laufwege und Pässe einzeichnen, fertige Aufstellungen laden und das Board als PNG oder Link teilen – ohne Anmeldung.',
    },
    {
        name: 'Handball-Statistik-App kostenlos',
        path: '/handball-statistik-app-kostenlos',
        description:
            'Was bei Statix kostenlos ist und wo die Grenzen liegen: Spiele live erfassen, auswerten und teilen – ohne Kreditkarte, mit Live-Demo ohne Account.',
    },
    {
        name: 'Handball-Statistik Excel-Vorlage',
        path: '/handball-statistik-excel-vorlage',
        description:
            'Kostenlose Excel-Vorlage für Handball-Statistiken und Spielanalyse: Kader, Spielprotokoll, Auswertung, Wurfbild je Zone und Saison mit fertigen Formeln für Wurfquote und Paradenquote – Download ohne Anmeldung.',
    },
    {
        name: 'Impressum',
        path: '/impressum',
        description: 'Anbieterkennzeichnung und rechtliche Informationen.',
    },
    {
        name: 'Datenschutzerklärung',
        path: '/datenschutz',
        description:
            'Welche Daten Statix verarbeitet, welche Dienstleister beteiligt sind, wie lange gespeichert wird und wie die KI-Analyse mit pseudonymisierten Spielernamen arbeitet.',
    },
    {
        name: 'AGB',
        path: '/agb',
        description:
            'Allgemeine Geschäftsbedingungen für die Nutzung der Statix App.',
    },
    {
        name: 'Ratgeber',
        path: '/ratgeber',
        description:
            'Handball-Ratgeber für Trainer: Wurfquote berechnen, Training planen, Abwehrsysteme, Spielanalyse und mehr – praxisnah erklärt.',
    },
    {
        name: 'Was ist Statix?',
        path: '/was-ist-statix',
        description:
            'Statix im Überblick: die Handball-Statistik-App aus Deutschland – Funktionen, Zielgruppe, Preise und die Geschichte hinter der App.',
    },
] as const;

export const SERVICE_AREAS = Array.from(new Set([...CLUB_CONFIG.seo.focusRegions]));

/**
 * The canonical feature list, in the shape the machine-readable surfaces need:
 * the `SoftwareApplication` schema, `/llms.txt` and the ruled index on
 * `/was-ist-statix`.
 *
 * Derived from the feature catalogue (`features/funktionen/data/features.ts`)
 * rather than maintained here. It used to be its own hand-written array, and
 * that is how "Termine & Trainingsbeteiligung" ended up in the schema while no
 * page, screenshot or navigation entry on the site mentioned it.
 */
export const APP_FEATURES = FEATURES.map((feature) => ({
    slug: feature.slug,
    name: feature.name,
    description: feature.summary,
    /** Route of the feature's own page — used by llms.txt and the schema. */
    path: featurePath(feature.slug),
    status: feature.status,
}));

/**
 * Devices Statix runs on. Surfaced in SoftwareApplication schema so answer
 * engines can respond to "läuft die App auf dem iPad / Tablet?" style queries.
 */
export const SUPPORTED_DEVICES = [
    'Smartphone',
    'Tablet',
    'iPad',
    'Laptop',
    'Desktop',
] as const;

/**
 * Machine-readable screenshots for SoftwareApplication schema. Answer engines
 * and app-style rich results use these to illustrate the product.
 */
export const APP_SCREENSHOTS = [
    '/heroImage.png',
    '/recordStatsInGame.png',
    '/statsTableInGame.png',
    '/shotMaps.png',
    '/gameListOverview.png',
] as const;

/**
 * Fallback FAQ used for structured data when translations are unavailable.
 * The live FAQ schema in `components/seo/structured-data.tsx` is generated
 * from the same translations as the visible FAQ section, so the rich-result
 * markup always matches the on-page content (a Google requirement). Keep this
 * text in sync with `productPage.faq.items` in `messages/de.json`.
 */
export const HOMEPAGE_FAQS = [
    {
        question: 'Was ist Statix?',
        answer:
            'Statix ist eine Handball-Statistik-App für Trainer, Vereine und Teams. Du erfasst ein Spiel live per Tap – Tore, Würfe, Paraden, Strafen und Wechsel – und Statix berechnet daraus automatisch Wurfquoten, Spieler- und Mannschaftsstatistiken, Wurfbilder und Entwicklungsverläufe. Alles lässt sich sofort mit dem Team teilen.',
    },
    {
        question: 'Kann ich Statix ohne Anmeldung testen?',
        answer:
            'Ja. Die Live-Demo ist eine voll ausgestattete Version von Statix mit echten Spieldaten: Live-Statistiken, Wurfbilder und KI-Analyse direkt im Browser – ganz ohne Account. Du siehst in zwei Minuten, wie Statix in der Halle funktioniert.',
    },
    {
        question: 'Welche App eignet sich, um Handball-Statistiken live zu erfassen?',
        answer:
            'Statix ist eine Handball-Statistik-App, die speziell für das Live-Erfassen am Spielfeldrand gebaut ist. Jede Aktion ist einen Tap entfernt, die Auswertung passiert automatisch, und die App funktioniert offline in der Halle. Sie richtet sich an Trainer, Co-Trainer, Vereine und Teams im Amateur-, Jugend- und Leistungsbereich.',
    },
    {
        question: 'Für wen ist Statix geeignet?',
        answer:
            'Statix richtet sich an Handball-Trainer, Co-Trainer, Vereine und Mannschaften aller Spielklassen – vom Jugend- und Amateurhandball bis zum Leistungssport. Technisches Vorwissen ist nicht nötig; du bist in wenigen Minuten startklar.',
    },
    {
        question: 'Auf welchen Geräten läuft Statix?',
        answer:
            'Statix läuft direkt im Browser auf Smartphone, Tablet (iPad und Android) und Laptop – am Spielfeldrand genauso wie zur Nachbereitung zu Hause. Eine Installation aus dem App Store ist nicht erforderlich.',
    },
    {
        question: 'Welche Statistiken kann ich mit Statix erfassen?',
        answer:
            'Du erfasst Tore, Würfe und Wurfquoten, Paraden, Tempogegenstöße, technische Fehler, Strafen (2 Minuten, Gelb, Rot) und Wechsel. Daraus entstehen automatisch Spieler- und Mannschaftsstatistiken, Wurfbilder, Heatmaps und Entwicklungsverläufe über die ganze Saison.',
    },
    {
        question: 'Gibt es eine kostenlose Handball-Statistik-App?',
        answer:
            'Ja. Die Basis-Stufe von Statix bleibt dauerhaft kostenlos – Live-Erfassung, Terminplan, Kaderkarten und Live-Ticker für eine Mannschaft, ohne Kreditkarte. Seit dem 1. Januar 2027 gibt es dazu bezahlte App- und Video-Stufen; Konten, die vorher angelegt wurden, behalten den Trainer-Plan bis zum 30. Juni 2027 kostenlos. Was welche Stufe kostet, steht auf der Preisseite.',
    },
    {
        question: 'Brauche ich technisches Vorwissen?',
        answer:
            'Nein. Statix ist so gestaltet, dass du nach wenigen Minuten dein erstes Spiel live erfassen kannst. Jede Aktion ist nur einen Tap entfernt – ganz ohne Schulung.',
    },
    {
        question: 'Funktioniert die App offline in der Halle?',
        answer:
            'Ja. Du kannst Spiele komplett offline erfassen. Sobald wieder Internet verfügbar ist, werden deine Daten automatisch synchronisiert.',
    },
    {
        question: 'Kann ich Statistiken mit meinem Team teilen?',
        answer:
            'Selbstverständlich. Spieler und Co-Trainer erhalten Zugriff auf Auswertungen, Wurfbilder und Entwicklungsverläufe – als Link oder PDF-Export.',
    },
    {
        question: 'Kann ich mit Statix auch Spielvideos auswerten?',
        answer:
            'Ja, mit einer Video-Stufe. Du lädst die Aufnahme hoch und stellst die beiden Anpfiffe ein – danach liegt jede live erfasste Aktion als Szene im Video. Du taggst weitere Szenen, suchst über alle Spiele, zeigst sie im Besprechungsmodus und schickst sie einzelnen Spielerinnen; je Szene siehst du, ob sie angesehen und verstanden wurde. Video Basis und Video Team buchst du auf der Preisseite.',
    },
    {
        question: 'Was kostet Statix?',
        answer:
            'Der Einstieg nichts: Registriere dich unter app.statix-app.de und erfasse dein erstes Spiel ohne Kreditkarte. Die Basis bleibt dauerhaft kostenlos; dazu gibt es bezahlte App-Stufen und Video-Stufen für alle Mannschaften, in denen du Cheftrainer bist – die Preise stehen auf der Preisseite. Konten, die vor dem 1. Januar 2027 angelegt wurden, behalten den Trainer-Plan kostenlos bis zum 30. Juni 2027. Wenn du erst schauen willst, probierst du die Live-Demo ganz ohne Account aus.',
    },
    {
        question: 'Wer steckt hinter Statix?',
        answer:
            'Hinter Statix steht Arkadiusz Weiss – ein Handballer aus Deutschland, der die App aus der eigenen Praxis am Spielfeldrand heraus entwickelt. Kein anonymes Tool: Feedback aus der Halle fließt direkt in die Entwicklung ein.',
    },
] as const;

export function absoluteUrl(path = '/') {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    if (normalizedPath === '/') {
        return SITE_URL;
    }

    return `${SITE_URL}${normalizedPath}`;
}

type CreatePageMetadataArgs = {
    title: string;
    description: string;
    path?: string;
    /**
     * Documentation only – the search intents a page is written for. It is
     * deliberately NOT emitted as a `<meta name="keywords">` tag: Google has
     * ignored that tag since 2009 and a 2 KB list repeated on every page reads
     * as spam to a human reviewer. Keep it filled in – it is the cheapest place
     * to record what a page is supposed to rank for.
     */
    keywords?: string[];
    imagePath?: string;
    noIndex?: boolean;
    /**
     * When true, the title is used as-is and the parent layout's title
     * template (`%s | Statix`) is NOT appended. Use this for the
     * home page, whose title already contains the brand – otherwise the
     * brand would be duplicated ("… | Statix | Statix").
     */
    absoluteTitle?: boolean;
    /**
     * OpenGraph object type. Defaults to 'website'. Use 'article' for blog /
     * Ratgeber pages so social + answer engines treat them as articles.
     */
    ogType?: 'website' | 'article';
    /**
     * Article-specific OpenGraph fields, applied only when `ogType` is
     * 'article'. Dates are ISO 8601 strings.
     */
    article?: {
        publishedTime?: string;
        modifiedTime?: string;
        authors?: string[];
        section?: string;
        tags?: string[];
    };
};

export function createPageMetadata({
    title,
    description,
    path = '/',
    imagePath = DEFAULT_OG_IMAGE,
    noIndex = false,
    absoluteTitle = false,
    ogType = 'website',
    article,
}: CreatePageMetadataArgs): Metadata {
    const canonical = absoluteUrl(path);
    const imageUrl = absoluteUrl(imagePath);

    // Titles that already carry the brand (home page, "Was ist Statix?") must
    // not get a second "| Statix" glued to the image alt.
    const imageAlt = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

    // Only the purpose-built card has a measured size. For any other image we
    // stay silent instead of declaring dimensions we have not verified –
    // scrapers read the real file anyway, and a wrong `og:image:width` makes
    // previews crop badly.
    const ogImages = [
        {
            url: imageUrl,
            ...(imagePath === DEFAULT_OG_IMAGE ? DEFAULT_OG_IMAGE_SIZE : {}),
            alt: imageAlt,
        },
    ];

    const openGraph: Metadata['openGraph'] =
        ogType === 'article'
            ? {
                type: 'article',
                locale: 'de_DE',
                url: canonical,
                title,
                description,
                siteName: SITE_NAME,
                images: ogImages,
                publishedTime: article?.publishedTime,
                modifiedTime: article?.modifiedTime,
                authors: article?.authors,
                section: article?.section,
                tags: article?.tags,
            }
            : {
                type: 'website',
                locale: 'de_DE',
                url: canonical,
                title,
                description,
                siteName: SITE_NAME,
                images: ogImages,
            };

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: {
            canonical,
        },
        openGraph,
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [imageUrl],
        },
        robots: noIndex
            ? {
                index: false,
                follow: false,
                googleBot: {
                    index: false,
                    follow: false,
                },
            }
            : undefined,
    };
}