/**
 * Content of `/fussball-statistik-app`, the search landing page for live
 * football statistics. Statix does NOT record football yet: every sentence
 * here says "geplant" and the only action is the waiting list. The page
 * carries the informational intent (which live statistics matter in amateur
 * football, how to record them) so it can rank before the product exists.
 *
 * German only on purpose: the search market is German and the copy is meant
 * for German queries. Kept in one module so the FAQ schema and the visible
 * FAQ can never differ.
 */

export const FOOTBALL_PAGE_PATH = '/fussball-statistik-app';

/** Eigene Produktseite „Statix für Fußball“; dort liegt auch die Warteliste. */
export const FOOTBALL_SITE_URL = 'https://fussball.statix-app.de';

export const FOOTBALL_WAITLIST_HREF = `${FOOTBALL_SITE_URL}/warteliste`;

export interface FootballStat {
  term: string;
  definition: string;
}

export interface FootballStatGroup {
  title: string;
  stats: FootballStat[];
}

export const FOOTBALL_STAT_GROUPS: FootballStatGroup[] = [
  {
    title: 'Abschluss',
    stats: [
      {
        term: 'Schüsse und Schüsse aufs Tor',
        definition:
          'Wie oft eine Mannschaft abschließt und wie viele davon der Torwart halten muss oder drin sind. Die einfachste Live-Statistik mit der größten Aussagekraft.',
      },
      {
        term: 'Chancenverwertung',
        definition:
          'Tore geteilt durch Schüsse. Im Amateurfußball liegt sie meist zwischen 8 und 15 Prozent – darunter fehlt es am Abschluss, nicht an den Chancen.',
      },
      {
        term: 'Expected Goals (xG)',
        definition:
          'Wie wahrscheinlich ein Schuss von dieser Stelle ein Tor ist. Aus dem Schussort geschätzt, zeigt xG, ob ein Spiel verdient verloren wurde oder nur unglücklich.',
      },
      {
        term: 'Torschussvorlagen',
        definition:
          'Der letzte Pass vor einem Schuss. Zeigt, wer Chancen erzeugt – auch wenn andere sie vergeben. Für Mittelfeldspieler oft aussagekräftiger als Tore.',
      },
      {
        term: 'Schusskarte',
        definition:
          'Woher die Schüsse kamen und wo sie das Tor trafen – Strafraum, Rückraum, Distanz, linke oder rechte Ecke.',
      },
    ],
  },
  {
    title: 'Standards',
    stats: [
      {
        term: 'Ecken und Ertrag',
        definition:
          'Wie viele Ecken zu einem Abschluss oder Tor führten. Im Amateurbereich fällt ein großer Teil der Tore nach Standards – und kaum jemand zählt es.',
      },
      {
        term: 'Freistöße und Elfmeter',
        definition:
          'Direkte und indirekte Freistöße in Tornähe, verursachte und herausgeholte Elfmeter je Spieler.',
      },
    ],
  },
  {
    title: 'Spiel gegen den Ball',
    stats: [
      {
        term: 'Ballgewinne nach Zone',
        definition:
          'Wo die Mannschaft den Ball erobert: hohe Ballgewinne zeigen, ob das Pressing greift.',
      },
      {
        term: 'Zweikampfquote',
        definition:
          'Gewonnene Zweikämpfe je Spieler. Live nur grob zu erfassen, darum am besten auf Schlüsselspieler beschränkt.',
      },
      {
        term: 'Fouls und Karten',
        definition:
          'Fouls, Gelbe und Rote Karten je Spieler – mit Blick auf Gelbsperren über die Saison.',
      },
    ],
  },
  {
    title: 'Kader und Einsatzzeit',
    stats: [
      {
        term: 'Spielminuten',
        definition:
          'Wer wie lange auf dem Platz stand, aus den Wechseln berechnet – die Grundlage für jede Quote je 90 Minuten.',
      },
      {
        term: 'Tore und Vorlagen',
        definition:
          'Scorerpunkte je Spieler über die Saison, mit Einwechselspielern gerecht verglichen.',
      },
    ],
  },
  {
    title: 'Für die Trainerentscheidung',
    stats: [
      {
        term: 'Plus/Minus je Spieler',
        definition:
          'Tordifferenz, während ein Spieler auf dem Platz stand. Zeigt Wirkung, die in keiner Torliste steht – besonders bei Verteidigern und Sechsern.',
      },
      {
        term: 'Tore und Gegentore je 15 Minuten',
        definition:
          'Wann eine Mannschaft trifft und wann sie einbricht. Häufen sich Gegentore nach der 75. Minute, ist das eine Frage der Fitness oder der Wechsel.',
      },
      {
        term: 'Wie Gegentore entstehen',
        definition:
          'Nach Standard, Konter, Ballverlust im Aufbau oder Angriff über die Flügel. Die Antwort sagt, was im nächsten Training drankommt.',
      },
      {
        term: 'Ballverluste in der eigenen Hälfte',
        definition:
          'Der gefährlichste Fehler im Amateurfußball. Gezählt je Spieler und Zone, zeigt er, ob der Spielaufbau zum Kader passt.',
      },
      {
        term: 'Wirkung der Einwechslungen',
        definition:
          'Torschüsse, Tore und Plus/Minus nach jedem Wechsel. Belegt, welcher Joker wirklich etwas bewegt.',
      },
      {
        term: 'Konter und Umschalten',
        definition:
          'Schüsse innerhalb von zehn Sekunden nach einem Ballgewinn – für uns und gegen uns. Misst, ob das Umschalten funktioniert.',
      },
    ],
  },
];

export const FOOTBALL_FAQS: { question: string; answer: string }[] = [
  {
    question: 'Kann ich mit Statix schon Fußball-Statistiken erfassen?',
    answer:
      'Noch nicht. Statix gibt es heute für Handball. Fußball ist in Planung – trag dich in die Warteliste ein, dann melden wir uns, sobald es etwas zum Testen gibt.',
  },
  {
    question: 'Welche Live-Statistiken lohnen sich im Amateurfußball?',
    answer:
      'Schüsse und Schüsse aufs Tor, Chancenverwertung, Standards (Ecken, Freistöße) und Spielminuten. Diese vier lassen sich von einer Person am Spielfeldrand zuverlässig erfassen und sagen mehr als jede Ballbesitzschätzung.',
  },
  {
    question: 'Kann eine Person allein Fußball-Statistiken live erfassen?',
    answer:
      'Ja, wenn die Erfassung auf wenige Tipps je Aktion beschränkt ist: Spieler antippen, Aktion wählen, fertig. Pässe und Ballbesitz live zu zählen überfordert eine Person – dafür braucht es Video.',
  },
  {
    question: 'Welche Statistiken helfen einem Trainer am meisten?',
    answer:
      'Neben Schüssen und Standards vor allem Plus/Minus je Spieler, Tore und Gegentore je 15 Minuten und wie Gegentore entstehen. Diese drei beantworten Aufstellungs-, Wechsel- und Trainingsfragen direkt.',
  },
  {
    question: 'Was ist xG und braucht man das in der Kreisliga?',
    answer:
      'Expected Goals schätzen aus dem Schussort, wie wahrscheinlich ein Tor war. Auch im Amateurbereich hilft es, zwischen Pech und schlechten Chancen zu unterscheiden – vorausgesetzt, der Schussort wird mit erfasst.',
  },
  {
    question: 'Was wird Statix für Fußball kosten?',
    answer:
      'Das steht noch nicht fest. Wer sich in die Warteliste einträgt, erfährt es zuerst und geht mit dem Eintrag keine Verpflichtung ein.',
  },
];
