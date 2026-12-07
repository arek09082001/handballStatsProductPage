import type { Article } from '../../types';

export const handballVideobesprechung: Article = {
  slug: 'handball-videobesprechung',
  title: 'Videobesprechung im Handball: 20 Minuten, die im Training ankommen',
  metaTitle: 'Videobesprechung im Handball: so geht sie',
  metaDescription:
    'Videobesprechung mit der Handballmannschaft: welche Szenen du zeigst, wie lange sie dauert, wie du zeichnest statt redest und was du danach im Training siehst.',
  keywords: [
    'handball videobesprechung',
    'videobesprechung handball',
    'handball spielbesprechung video',
    'videoanalyse handball mannschaft',
    'handball video zeichnen',
    'handball telestrator',
    'handball video schneiden',
    'handball szenen für spieler',
  ],
  category: 'Team & Führung',
  archetype: 'rezept',
  datePublished: '2026-11-21',
  dateModified: '2026-11-21',
  readingTimeMinutes: 7,
  excerpt:
    'Eine Videobesprechung scheitert selten am Video, sondern an der Länge. Wie du aus einem ganzen Spiel acht Szenen machst, die Mannschaft eine Frage beantworten lässt und am Dienstag siehst, ob es angekommen ist.',
  heroEyebrow: 'Anleitung',
  imagePath: '/besprechung-zeichnen.png',
  imageAlt:
    'Der Besprechungsmodus in Statix mit Scheinwerfer, Pfeil und Laufweg auf einem angehaltenen Bild',
  body: `Wer zum ersten Mal ein Spiel gefilmt hat, möchte es der Mannschaft am liebsten komplett zeigen. Nach zehn Minuten schauen die ersten aufs Handy, nach zwanzig ist die Besprechung vorbei, ohne dass sie angefangen hat. Eine gute Videobesprechung zeigt nicht das Spiel. Sie zeigt fünf bis acht Szenen zu einer Frage – und sie endet, bevor die Aufmerksamkeit es tut.

## Was eine Videobesprechung leisten muss

Die Besprechung ist das Ende der [Videoanalyse](/handball-videoanalyse), nicht ihr Ersatz. Die Arbeit am Schreibtisch – Szenen finden, taggen, auswählen – passiert vorher. Vor der Mannschaft hat die Besprechung genau eine Aufgabe: ein Bild im Kopf zu erzeugen, das im nächsten Training wiedererkannt wird.

Daraus folgen drei Regeln: **eine Frage pro Besprechung** („Warum bekommen wir aus dem Rückraum keine freien Würfe?“), **mehr gute als schlechte Szenen** (eine Lösung zeigt man an einer gelungenen Szene, nicht an zehn misslungenen) und **höchstens 20 Minuten**.

## Woran du erkennst, dass die Besprechung zu lang ist

- Du spulst vor der Mannschaft vor und zurück, um eine Szene zu finden.
- Du kommentierst jede Szene, statt Fragen zu stellen.
- Dieselbe Spielerin taucht in jeder dritten Szene als Fehlerquelle auf.
- Nach der Besprechung kann niemand die eine Sache benennen, um die es ging.

Wenn zwei davon zutreffen, war die Auswahl am Schreibtisch zu groß – nicht die Mannschaft zu unaufmerksam.

## Der Ablauf im Detail

Die Zeitleiste unten ist ein Rahmen für 20 Minuten in der Kabine, vor dem Training oder in einer Videokonferenz. Die Reihenfolge ist wichtiger als die Minuten: erst die Frage, dann die Lösung, dann das, was misslang, und am Ende ein Satz, den alle mitnehmen.

## Bausteine einer guten Besprechung

Die Zahlen zur Szene liefern die [Wurfbilder](/funktionen/wurfbilder), die du gleich daneben zeigen kannst.

**Die Frage vorweg.** Schreib sie an die Tafel oder sag sie, bevor das erste Bild läuft. Wer weiß, worauf er achten soll, sieht es auch.

**Anhalten und zeichnen.** Ein Pfeil für den Pass, eine gestrichelte Linie für den Laufweg, ein Kreis um die Lücke: Was eingezeichnet ist, muss nicht erklärt werden. Halte das Bild in dem Moment an, in dem die Entscheidung fällt – nicht danach.

**Zoomen statt beschreiben.** Bei einer 6:0-Abwehr entscheidet oft ein halber Meter im Mittelblock. Ein Zoom auf die Stelle zeigt ihn; ein Satz darüber nicht.

**Spielerinnen fragen.** „Was siehst du hier?“ bringt mehr als jede Erklärung. Wer die Lösung selbst benennt, behält sie.

**Vorlauf und Nachlauf.** Jede Szene startet drei, vier Sekunden vor der Aktion, damit man sieht, wie sie entsteht. Die Aktion allein erklärt nichts.

**Einzelnes einzeln.** Szenen, die nur eine Spielerin betreffen, gehören nicht vor die Mannschaft. Schick sie ihr als eigenen Zusammenschnitt – sie sieht ihn sich an, ohne dass die anderen zuschauen.

## Wie die Besprechung zum Training passt

Die Besprechung ist die Überschrift, das Training der Text. Nimm die Frage aus der Besprechung als Schwerpunkt in die nächste Einheit und bau eine Spielform, in der genau die Situation aus dem Video vorkommt. Wenn das Video am Montag gezeigt wird und die Spielform am Dienstag läuft, erkennen die Spielerinnen die Szene wieder.

Hilfreich ist, die Frage aus Zahlen abzuleiten statt aus dem Gefühl: Wer weiß, dass die Wurfquote aus dem Rückraum bei 38 % lag, sucht im Video gezielt nach den Rückraumwürfen. Wie man die entscheidende Phase eines Spiels findet, steht im Artikel zur [Spielanalyse](/ratgeber/handball-spielanalyse).

## Was du danach beobachtest

- **Im nächsten Training:** Wird die Situation aus dem Video in der Spielform wiedererkannt? Benennt jemand die Lösung, bevor du es tust?
- **Im nächsten Spiel:** Taucht die besprochene Situation wieder auf, und wie geht sie aus? Ein, zwei gelungene Szenen sind die beste Eröffnung für die nächste Besprechung.
- **Über die Saison:** Ändert sich die Zahl, aus der die Frage kam – etwa die Quote aus dem Rückraum oder die Zahl der technischen Fehler im Positionsangriff?`,
  modules: [
    {
      kind: 'film',
      after: 'Der Ablauf im Detail',
      film: 'video-besprechung',
      caption: 'So sieht der Besprechungsmodus in Statix aus',
      feature: 'video-besprechung',
      featureLabel: 'Zum Besprechungsmodus',
    },
    {
      kind: 'answerBox',
      text: 'Eine Videobesprechung im Handball dauert höchstens 20 Minuten, beantwortet eine Frage und zeigt fünf bis acht Szenen – mehr gelungene als misslungene. Halte das Bild im Moment der Entscheidung an, zeichne Pass und Laufweg ein und frag die Spielerinnen, was sie sehen. Szenen, die nur eine Person betreffen, schickst du ihr einzeln.',
    },
    {
      after: 'Der Ablauf im Detail',
      kind: 'sessionTimeline',
      caption: 'Eine Videobesprechung in 20 Minuten',
      blocks: [
        {
          minutes: 2,
          label: 'Die Frage',
          note: 'Eine Frage an die Tafel, kein Rückblick aufs ganze Spiel',
        },
        {
          minutes: 6,
          label: 'Zwei, drei gelungene Szenen',
          note: 'Anhalten, Lösung einzeichnen, Spielerinnen benennen lassen',
        },
        {
          minutes: 7,
          label: 'Drei, vier misslungene Szenen',
          note: 'Gleiche Situation, andere Entscheidung – was fehlt?',
        },
        {
          minutes: 3,
          label: 'Gemeinsamer Satz',
          note: 'Die Lösung in einem Satz, den alle mitnehmen',
        },
        {
          minutes: 2,
          label: 'Ausblick aufs Training',
          note: 'Welche Spielform die Situation am Dienstag wiederholt',
        },
      ],
    },
    {
      after: 'Was du danach beobachtest',
      kind: 'appBridge',
      title: 'Besprechen im Vollbild',
      text: 'Im Besprechungsmodus von Statix laufen die getaggten Szenen nacheinander im Vollbild – anhalten, Pfeil, Laufweg und Scheinwerfer einzeichnen, zoomen und die Besprechung samt Stimme als Video zum Spiel speichern. Die Funktion ist in einer geschlossenen Beta und wird auf Anfrage freigeschaltet.',
      feature: 'video-besprechung',
      featureLabel: 'Video-Besprechung ansehen',
    },
  ],
  faqs: [
    {
      question: 'Wie lange sollte eine Videobesprechung im Handball dauern?',
      answer:
        'Höchstens 20 Minuten. Danach sinkt die Aufmerksamkeit deutlich, und die eine Botschaft geht in vielen Szenen unter. Besser zwei kurze Besprechungen in der Woche als eine lange.',
    },
    {
      question: 'Wie viele Szenen zeige ich in einer Videobesprechung?',
      answer:
        'Fünf bis acht zu einer einzigen Frage, mit mehr gelungenen als misslungenen Szenen. Jede Szene startet ein paar Sekunden vor der Aktion, damit man sieht, wie sie entsteht.',
    },
    {
      question:
        'Soll ich einzelne Spielerinnen vor der Mannschaft kritisieren?',
      answer:
        'Nein. Szenen, die nur eine Person betreffen, gehören in einen eigenen Zusammenschnitt, den du ihr schickst. Vor der Mannschaft geht es um Situationen, nicht um Personen.',
    },
    {
      question: 'Was brauche ich technisch für eine Videobesprechung?',
      answer:
        'Einen Laptop oder ein Tablet, einen Bildschirm oder Beamer und die vorher ausgewählten Szenen. Hilfreich ist ein Werkzeug, mit dem du auf dem angehaltenen Bild zeichnen und zoomen kannst, und eine Fernbedienung, damit du vor der Mannschaft stehen bleibst.',
    },
  ],
  relatedSlugs: [
    'handballspiel-filmen',
    'handball-spielanalyse',
    'handball-mannschaft-motivieren',
  ],
};
