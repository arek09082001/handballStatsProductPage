import { SPORT_WAITLIST_PAGE_PATH } from '@/features/sport-warteliste/data/sport-waitlist-content';

/**
 * Content of `/volleyball-statistik-app`, the search landing page for live
 * volleyball statistics. Statix does NOT record volleyball yet: the page says
 * "in Planung" everywhere and its only action is the waiting list. German
 * only on purpose (German search market); one module so the FAQ schema and
 * the visible FAQ can never differ.
 */

export const VOLLEYBALL_PAGE_PATH = '/volleyball-statistik-app';

export const VOLLEYBALL_WAITLIST_HREF = `${SPORT_WAITLIST_PAGE_PATH}?sportart=volleyball#warteliste`;

export interface VolleyballStatGroup {
  title: string;
  stats: { term: string; definition: string }[];
}

export const VOLLEYBALL_STAT_GROUPS: VolleyballStatGroup[] = [
  {
    title: 'Aufschlag und Annahme',
    stats: [
      {
        term: 'Asse und Aufschlagfehler',
        definition:
          'Direkte Punkte gegen verschenkte Aufschläge. Wer viele Asse und viele Fehler hat, riskiert bewusst – das Verhältnis zeigt, ob es sich lohnt.',
      },
      {
        term: 'Annahme-Bewertung (0–3)',
        definition:
          'Jede Annahme bekommt eine Note: perfekt, gut, schlecht, Fehler. Daraus die positive Annahmequote je Spielerin – die wichtigste Zahl für die Aufstellung.',
      },
      {
        term: 'Aufschlagdruck',
        definition:
          'Wie oft der eigene Aufschlag die gegnerische Annahme aus dem Konzept bringt. Ein Aufschlag ohne Ass kann trotzdem den Punkt vorbereiten.',
      },
    ],
  },
  {
    title: 'Angriff, Block, Abwehr',
    stats: [
      {
        term: 'Angriffseffizienz',
        definition:
          '(Punkte − Fehler − geblockt) ÷ Angriffe. Fehler zählen hier doppelt, darum ist sie ehrlicher als die reine Erfolgsquote.',
      },
      {
        term: 'Angriff nach Annahmequalität',
        definition:
          'Wie gut die Mannschaft nach perfekter, mittlerer und schlechter Annahme punktet. Zeigt, ob das Zuspiel eine schlechte Annahme noch rettet.',
      },
      {
        term: 'Blockpunkte und Blockberührungen',
        definition:
          'Direkte Blockpunkte und Bälle, die der Block für die Abwehr entschärft.',
      },
      {
        term: 'Abwehr (Dig) und Fehler',
        definition:
          'Abgewehrte Angriffe und Eigenfehler je Spielerin – leise Zahlen, die Sätze entscheiden.',
      },
    ],
  },
  {
    title: 'Für die Trainerentscheidung',
    stats: [
      {
        term: 'Side-out-Quote',
        definition:
          'Wie oft die Mannschaft nach gegnerischem Aufschlag den Punkt macht. Im Amateurbereich gewinnt meist, wer hier über 55 Prozent liegt.',
      },
      {
        term: 'Punkte je Rotation',
        definition:
          'Plus/Minus in jeder der sechs Rotationen. Die schwächste Rotation zeigt sofort, wo umgestellt oder eingewechselt werden muss.',
      },
      {
        term: 'Break-Punkte',
        definition:
          'Punkte bei eigenem Aufschlag. Sie entscheiden enge Sätze und messen Aufschlag, Block und Abwehr zusammen.',
      },
      {
        term: 'Satzverlauf',
        definition:
          'Wann der Satz kippt: Läufe von drei oder mehr Punkten, für uns und gegen uns, und was die Auszeit danach bewirkt hat.',
      },
    ],
  },
];

export const VOLLEYBALL_FAQS: { question: string; answer: string }[] = [
  {
    question: 'Kann ich mit Statix schon Volleyball-Statistiken erfassen?',
    answer:
      'Noch nicht. Statix gibt es heute für Handball. Volleyball ist in Planung – trag dich in die Warteliste ein, dann melden wir uns, sobald es etwas zum Testen gibt.',
  },
  {
    question: 'Welche Volleyball-Statistiken helfen einem Trainer am meisten?',
    answer:
      'Side-out-Quote, Punkte je Rotation und die Annahme-Bewertung. Sie beantworten direkt, welche Aufstellung funktioniert und wo im Training angesetzt werden muss.',
  },
  {
    question: 'Kann eine Person allein Volleyball live erfassen?',
    answer:
      'Ja, wenn je Ballwechsel nur die entscheidenden Aktionen getippt werden: Aufschlag, Annahme mit Note, Angriff, Ausgang. Jede Berührung zu erfassen schafft live kaum jemand.',
  },
  {
    question: 'Gibt es das nicht schon als Profi-Software?',
    answer:
      'Ja, für Profi- und Leistungsteams, meist am Laptop und mit eigenem Statistiker. Statix soll dasselbe Prinzip aufs Handy bringen, für Vereine ohne Analysten.',
  },
  {
    question: 'Was wird Statix für Volleyball kosten?',
    answer:
      'Das steht noch nicht fest. Wer sich in die Warteliste einträgt, erfährt es zuerst und geht mit dem Eintrag keine Verpflichtung ein.',
  },
];
