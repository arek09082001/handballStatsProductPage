import {
  Grain,
  SectionHeading,
} from '@/features/landing-page/components/tactic';

/**
 * Two drawn previews of what football recording in Statix is planned to look
 * like: the live capture screen and the match report. Drawn in code, not
 * screenshots, because nothing of it exists yet — and labelled "Entwurf" on
 * both, so no visitor takes them for the product.
 */

const PLAYERS: { n: number; x: number; y: number }[] = [
  { n: 1, x: 50, y: 92 },
  { n: 2, x: 85, y: 72 },
  { n: 4, x: 62, y: 76 },
  { n: 5, x: 38, y: 76 },
  { n: 3, x: 15, y: 72 },
  { n: 6, x: 50, y: 58 },
  { n: 8, x: 30, y: 46 },
  { n: 10, x: 70, y: 46 },
  { n: 7, x: 85, y: 28 },
  { n: 9, x: 50, y: 22 },
  { n: 11, x: 15, y: 28 },
];

const ACTIONS = [
  'Schuss',
  'Tor',
  'Ecke',
  'Freistoß',
  'Foul',
  'Gelb',
  'Ballgewinn',
  'Wechsel',
];

const SHOTS: { x: number; y: number; goal: boolean }[] = [
  { x: 48, y: 14, goal: true },
  { x: 40, y: 22, goal: false },
  { x: 62, y: 18, goal: true },
  { x: 30, y: 34, goal: false },
  { x: 55, y: 30, goal: false },
  { x: 70, y: 12, goal: false },
  { x: 52, y: 9, goal: true },
  { x: 45, y: 40, goal: false },
];

const BARS: [string, number, number][] = [
  ['Schüsse', 14, 9],
  ['aufs Tor', 6, 3],
  ['Ecken', 7, 4],
  ['Fouls', 11, 15],
  ['Ballgewinne vorne', 9, 5],
];

function Draft({ className = 'right-3 top-3' }: { className?: string }) {
  return (
    <span className={`absolute ${className} z-10 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase text-white`}>
      Entwurf
    </span>
  );
}

function Pitch({ children }: { children: React.ReactNode }) {
  return (
    <div className='relative aspect-[68/105] w-full overflow-hidden rounded-lg bg-[#2f7d45]'>
      <svg
        viewBox='0 0 68 105'
        className='absolute inset-0 size-full'
        aria-hidden>
        <g fill='none' stroke='rgba(255,255,255,.55)' strokeWidth='.5'>
          <rect x='2' y='2' width='64' height='101' />
          <line x1='2' y1='52.5' x2='66' y2='52.5' />
          <circle cx='34' cy='52.5' r='9.15' />
          <rect x='13.85' y='2' width='40.3' height='16.5' />
          <rect x='24.85' y='2' width='18.3' height='5.5' />
          <rect x='13.85' y='86.5' width='40.3' height='16.5' />
          <rect x='24.85' y='97.5' width='18.3' height='5.5' />
        </g>
      </svg>
      {children}
    </div>
  );
}

function CaptureMock() {
  return (
    <div className='relative mx-auto w-full max-w-[320px] rounded-[2rem] border-[6px] border-ink bg-ink p-2 shadow-xl'>
      <Draft className='-top-4 left-1/2 -translate-x-1/2' />
      <div className='rounded-[1.5rem] bg-paper p-3'>
        <div className='flex items-center justify-between rounded-lg bg-court px-3 py-2 text-chalk'>
          <span className='text-xs font-semibold'>SV Muster</span>
          <span className='font-display text-lg font-extrabold'>2 : 1</span>
          <span className='text-xs font-semibold'>FC Beispiel</span>
        </div>
        <p className='mt-1 text-center text-[11px] font-semibold text-ink/60'>
          67:12 · 2. Halbzeit
        </p>
        <div className='mt-2'>
          <Pitch>
            {PLAYERS.map((p) => (
              <span
                key={p.n}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className={`absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-bold shadow ${
                  p.n === 10
                    ? 'bg-primary text-white ring-2 ring-white'
                    : 'bg-white text-ink'
                }`}>
                {p.n}
              </span>
            ))}
          </Pitch>
        </div>
        <p className='mt-2 text-[11px] font-semibold text-ink/60'>
          Nr. 10 gewählt – Aktion:
        </p>
        <div className='mt-1 grid grid-cols-4 gap-1.5'>
          {ACTIONS.map((a, i) => (
            <span
              key={a}
              className={`rounded-md px-1 py-2 text-center text-[11px] font-semibold ${
                i === 0 ? 'bg-primary text-white' : 'bg-ink/5 text-ink'
              }`}>
              {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportMock() {
  return (
    <div className='relative w-full rounded-2xl border border-ink/10 bg-white p-5 shadow-xl'>
      <Draft />
      <p className='pr-20 text-xs font-semibold text-ink/60'>
        Spielbericht · SV Muster – FC Beispiel
      </p>
      <p className='font-display text-3xl font-extrabold text-ink'>3 : 1</p>
      <div className='mt-4 grid grid-cols-3 gap-2 text-center'>
        {[
          ['xG', '2,4 : 0,9'],
          ['Chancenverw.', '21 %'],
          ['Tore n. Standard', '1'],
        ].map(([k, v]) => (
          <div key={k} className='rounded-lg bg-paper-2 p-2'>
            <p className='font-display text-lg font-bold text-ink'>{v}</p>
            <p className='text-[11px] text-ink/60'>{k}</p>
          </div>
        ))}
      </div>
      <div className='mt-4 space-y-2'>
        {BARS.map(([label, us, them]) => (
          <div key={label}>
            <div className='flex justify-between text-xs text-ink/70'>
              <span className='font-semibold text-ink'>{us}</span>
              <span>{label}</span>
              <span>{them}</span>
            </div>
            <div className='mt-1 flex h-2 overflow-hidden rounded-full bg-ink/10'>
              <span
                className='bg-primary'
                style={{ width: `${(us / (us + them)) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className='mt-4 text-xs font-semibold text-ink'>Schusskarte</p>
      <div className='mt-1 w-40'>
        <Pitch>
          {SHOTS.map((s, i) => (
            <span
              key={i}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              className={`absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white ${
                s.goal ? 'bg-primary' : 'bg-white/70'
              }`}
            />
          ))}
        </Pitch>
      </div>
      <p className='mt-2 text-[11px] text-ink/60'>
        Orange = Tor, weiß = kein Tor. Beispieldaten.
      </p>
    </div>
  );
}

/**
 * Section with both drafts side by side (stacked on a phone).
 * @returns The preview section of the football page.
 */
export default function FootballMockups() {
  return (
    <section
      id='vorschau'
      className='relative w-full overflow-hidden py-16 md:py-24'>
      <Grain tone='paper' />
      <div className='relative mx-auto w-full max-w-5xl px-6 sm:px-10'>
        <SectionHeading
          align='left'
          kicker='Entwurf'
          title='So könnte Statix für Fußball aussehen'
        />
        <p className='mt-4 max-w-[60ch] text-[15px] leading-6 text-ink/70'>
          Gezeichnete Entwürfe, keine Bildschirmfotos: links die Erfassung am
          Spielfeldrand, rechts der Bericht nach dem Abpfiff. Was davon wirklich
          kommt, entscheiden die Rückmeldungen der Testmannschaften.
        </p>
        <div className='mt-10 grid items-start gap-10 md:grid-cols-2'>
          <CaptureMock />
          <ReportMock />
        </div>
      </div>
    </section>
  );
}
