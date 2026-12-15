import {
  ArrowLeft,
  Check,
  CircleSlash,
  ClipboardList,
  Ellipsis,
  LayoutGrid,
  Pencil,
  Play,
  Radio,
  Target,
  Undo2,
  Zap,
} from 'lucide-react';
import {
  Grain,
  SectionHeading,
} from '@/features/landing-page/components/tactic';

/**
 * Two drawn previews of football recording in Statix, modelled on the real
 * handball capture screen (`mobil-live-erfassung.png`) and the in-game
 * statistics table (`statsTableInGame.png`): same dark ground, same score
 * tiles with the orange opponent field, same player cards with red numbers
 * (yellow for the keeper), bench, action buttons and the Feld/Statistik/KI
 * bar. Drawn in code, not screenshots, because football does not exist yet,
 * and labelled "Entwurf" so no visitor takes them for the product.
 */

export const APP_BG = 'bg-[#0d1220]';
export const PANEL = 'bg-[#151c2e]';
export const CARD = 'bg-[#121a2b] border border-white/5';
export const NUM = 'bg-[#ec5b5b] text-[#1a0d0d]';
export const KEEPER = 'bg-[#fbbf24] text-[#2a1a00]';
export const ORANGE = 'bg-gradient-to-b from-[#fb923c] to-[#f97316]';

type Player = { n: number; name: string; x: number; y: number };

/** 4-3-3, attacking upwards. Coordinates are % of the pitch. */
const LINEUP: Player[] = [
  { n: 9, name: 'Ben K.', x: 50, y: 13 },
  { n: 11, name: 'Paul M.', x: 17, y: 19 },
  { n: 7, name: 'Marc V.', x: 83, y: 19 },
  { n: 8, name: 'Erik L.', x: 30, y: 39 },
  { n: 10, name: 'David R.', x: 70, y: 39 },
  { n: 6, name: 'Sami D.', x: 50, y: 50 },
  { n: 3, name: 'Tim S.', x: 13, y: 64 },
  { n: 4, name: 'Nico K.', x: 37, y: 69 },
  { n: 5, name: 'Felix W.', x: 63, y: 69 },
  { n: 2, name: 'Jan H.', x: 87, y: 64 },
  { n: 1, name: 'Lukas B.', x: 50, y: 88 },
];

const BENCH: [number, string][] = [
  [12, 'Tom A.'],
  [13, 'Luca F.'],
  [14, 'Tobias R.'],
  [15, 'Jonas P.'],
];

type Row = [number, string, string, number, number, number, number, string];

/** Nr, Name, Min, Tore, Schüsse, aufs Tor, Vorlagen, Zweikämpfe */
const ROWS: Row[] = [
  [9, 'Ben Kaiser', "90'", 2, 5, 3, 0, '46 %'],
  [10, 'David Roth', "90'", 1, 3, 2, 2, '58 %'],
  [7, 'Marco Vogt', "72'", 0, 2, 1, 1, '41 %'],
  [11, 'Paul Meier', "64'", 0, 1, 0, 0, '50 %'],
  [8, 'Erik Lang', "90'", 0, 1, 0, 0, '62 %'],
  [13, 'Luca Fischer', "26'", 0, 2, 0, 0, '33 %'],
];

const COMPARE: [string, number, number][] = [
  ['Schüsse', 14, 9],
  ['aufs Tor', 6, 3],
  ['Ecken', 7, 4],
  ['Fouls', 11, 15],
];

/** Minute window, our goals, goals against (season). */
const PHASES: [string, number, number][] = [
  ["0'", 2, 1],
  ["15'", 3, 1],
  ["30'", 2, 2],
  ["45'", 3, 1],
  ["60'", 2, 2],
  ["75'", 1, 4],
];

const PLUS_MINUS: [number, string, number][] = [
  [6, 'Sami Diallo', 9],
  [10, 'David Roth', 6],
  [4, 'Nico Kraus', 2],
  [13, 'Luca Fischer', -1],
  [2, 'Jan Huber', -3],
];

export function Draft({ className = 'right-3 top-3' }: { className?: string }) {
  return (
    <span
      className={`absolute ${className} z-20 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase text-white shadow`}>
      Entwurf
    </span>
  );
}

export function Toolbar() {
  const icon = 'size-4';
  return (
    <div className='flex items-center gap-3 px-1 text-white/80'>
      <ArrowLeft className={icon} />
      <Check className={`${icon} text-emerald-400`} />
      <span className='h-4 w-px bg-white/15' />
      <Undo2 className={icon} />
      <span className='h-4 w-px bg-white/15' />
      <Zap className={icon} />
      <span className='h-4 w-px bg-white/15' />
      <span className='rounded-md bg-[#3a1620] p-1'>
        <Radio className='size-3.5 text-[#f87171]' />
      </span>
    </div>
  );
}

function Scoreboard({ compact = false }: { compact?: boolean }) {
  const big = compact ? 'text-lg' : 'text-2xl';
  return (
    <div className='flex items-stretch justify-center gap-1.5'>
      <div className='flex min-w-[64px] flex-col items-center justify-center rounded-lg bg-[#16223f] px-2 py-1 text-white'>
        <span className={`font-display font-extrabold leading-none ${big}`}>2</span>
        <span className='text-[10px] leading-tight text-white/80'>SV Muster</span>
      </div>
      <div className={`flex flex-col items-center justify-center rounded-lg ${PANEL} px-2 py-1 text-white`}>
        <span className={`font-mono font-bold leading-none ${big}`}>67:12</span>
        <span className='flex items-center gap-1 text-[10px] text-white/60'>
          <Pencil className='size-2.5' />
          2. Halbzeit
        </span>
      </div>
      <span className='flex size-11 items-center justify-center self-center rounded-full bg-[#f97316] ring-2 ring-[#fbbf24]/70'>
        <Play className='size-5 text-[#1a0d0d]' />
      </span>
      <div className={`relative flex min-w-[64px] flex-col items-center justify-center rounded-lg ${ORANGE} px-2 py-1 text-white`}>
        <span className='absolute right-1 top-0.5 rounded bg-white/25 px-1 text-[8px] font-bold'>
          +1
        </span>
        <span className={`font-display font-extrabold leading-none ${big}`}>1</span>
        <span className='text-[10px] leading-tight'>FC Beispiel</span>
      </div>
    </div>
  );
}

function PlayerCard({ p, keeper }: { p: Player; keeper?: boolean }) {
  return (
    <span
      style={{ left: `${p.x}%`, top: `${p.y}%` }}
      className={`absolute flex w-[52px] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-md ${CARD} py-1 ${
        p.n === 10 ? 'ring-2 ring-[#f97316]' : ''
      }`}>
      <span
        className={`flex size-5 items-center justify-center rounded text-[10px] font-bold ${
          keeper ? KEEPER : NUM
        }`}>
        {p.n}
      </span>
      <span className='mt-0.5 w-full truncate px-0.5 text-center text-[9px] text-white/90'>
        {p.name}
      </span>
    </span>
  );
}

function Pitch({
  children,
  className = '',
  half = false,
}: {
  children?: React.ReactNode;
  className?: string;
  half?: boolean;
}) {
  return (
    <div
      className={`relative ${half ? 'aspect-[68/46]' : 'aspect-[68/90]'} w-full overflow-hidden rounded-xl bg-[#152241] ${className}`}>
      <svg
        viewBox={half ? '0 0 68 46' : '0 0 68 90'}
        preserveAspectRatio='none'
        className='absolute inset-0 size-full'
        aria-hidden>
        <g fill='none' stroke='#8b5a3c' strokeWidth='.45'>
          <rect x='3' y='2' width='62' height={half ? 42 : 86} />
          {half ? (
            <path d='M3 44 H65 M26 44 A8 8 0 0 1 42 44' />
          ) : (
            <>
              <line x1='3' y1='45' x2='65' y2='45' />
              <circle cx='34' cy='45' r='8' />
              <rect x='15' y='74' width='38' height='14' />
              <rect x='25' y='83' width='18' height='5' />
            </>
          )}
          <rect x='15' y='2' width='38' height='14' />
          <rect x='25' y='2' width='18' height='5' />
        </g>
      </svg>
      {children}
    </div>
  );
}

function CaptureMock() {
  return (
    <div className='relative mx-auto w-full max-w-[340px] rounded-[2.2rem] border-[7px] border-[#05070d] bg-[#05070d] shadow-2xl'>
      <Draft className='-top-4 left-1/2 -translate-x-1/2' />
      <div className={`overflow-hidden rounded-[1.7rem] ${APP_BG} pt-3`}>
        <div className='space-y-2.5 border-b border-white/5 px-3 pb-3'>
          <Toolbar />
          <Scoreboard />
        </div>

        <div className='px-3 pt-3'>
          <Pitch>
            {LINEUP.map((p) => (
              <PlayerCard key={p.n} p={p} keeper={p.n === 1} />
            ))}
          </Pitch>

          <p className='mt-3 text-center text-[10px] font-bold uppercase tracking-wider text-white/60'>
            Bank{' '}
            <span className='ml-1 rounded-full bg-white/10 px-1.5 py-0.5'>
              {BENCH.length}
            </span>
          </p>
          <div className='mt-1.5 grid grid-cols-4 gap-1.5'>
            {BENCH.map(([n, name]) => (
              <span
                key={n}
                className={`flex flex-col items-center rounded-md ${CARD} py-1.5`}>
                <span
                  className={`flex size-5 items-center justify-center rounded text-[10px] font-bold ${NUM}`}>
                  {n}
                </span>
                <span className='mt-0.5 text-[9px] text-white/90'>{name}</span>
              </span>
            ))}
          </div>

          <div className='mt-2.5 grid grid-cols-3 gap-1.5'>
            {[
              { label: 'Elfmeter', Icon: Target, tone: 'bg-[#fbbf24] text-[#2a1a00]', frame: 'border-[#a16207]/60 bg-[#2a2214]' },
              { label: 'Foul / Karte', Icon: CircleSlash, tone: 'bg-white/85 text-[#111]', frame: 'border-white/5 bg-[#121a2b]' },
              { label: 'Mehr', Icon: Ellipsis, tone: 'bg-white/85 text-[#111]', frame: 'border-white/5 bg-[#121a2b]' },
            ].map(({ label, Icon, tone, frame }) => (
              <span
                key={label}
                className={`flex flex-col items-center gap-1 rounded-lg border ${frame} py-2`}>
                <span className={`flex size-7 items-center justify-center rounded-md ${tone}`}>
                  <Icon className='size-4' />
                </span>
                <span className='text-[10px] font-bold text-white'>{label}</span>
              </span>
            ))}
          </div>
        </div>

        <div className='mt-3 grid grid-cols-3 gap-1 border-t border-white/5 p-2 text-[10px]'>
          <span className={`flex flex-col items-center rounded-lg ${ORANGE} py-1.5 font-semibold text-white`}>
            <LayoutGrid className='size-4' />
            Feld
          </span>
          <span className='flex flex-col items-center py-1.5 text-white/60'>
            <ClipboardList className='size-4' />
            Statistik
          </span>
          <span className='flex flex-col items-center justify-center py-1.5 font-display font-bold text-[#f97316]'>
            Statix
            <span className='font-sans font-normal text-white/60'>KI</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function StatsMock() {
  const head = 'px-2 py-2 text-left text-[9px] font-semibold uppercase tracking-wider text-white/45';
  const cell = 'px-2 py-2 text-[12px] text-white/90 tabular-nums';
  return (
    <div className={`relative w-full rounded-2xl ${APP_BG} p-3 pt-5 shadow-2xl`}>
      <Draft className='-top-4 left-1/2 -translate-x-1/2' />
      <div>
        <Scoreboard compact />
      </div>

      <div className={`mt-3 rounded-xl ${PANEL} p-3`}>
        <p className='text-sm font-bold text-white'>Feldspieler</p>
        <div className='mt-1 overflow-x-auto'>
          <table className='w-full min-w-[420px] border-collapse'>
            <thead>
              <tr className='border-b border-white/10'>
                {['Spieler', 'Min', 'Tore', 'Schüsse', 'aufs Tor', 'Vorlagen', 'Zweik.'].map((h) => (
                  <th key={h} className={head}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([n, name, min, goals, shots, onTarget, assists, duels]) => (
                <tr key={n} className='border-b border-white/5'>
                  <td className={`${cell} whitespace-nowrap`}>
                    <span className={`mr-1.5 inline-flex size-5 items-center justify-center rounded text-[10px] font-bold ${NUM}`}>
                      {n}
                    </span>
                    {name}
                  </td>
                  <td className={cell}>{min}</td>
                  <td className={`${cell} font-bold`}>{goals}</td>
                  <td className={cell}>{shots}</td>
                  <td className={cell}>{onTarget}</td>
                  <td className={cell}>{assists}</td>
                  <td className={cell}>{duels}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className='mt-3 grid gap-3 sm:grid-cols-2'>
        <div className={`rounded-xl ${PANEL} p-3`}>
          <p className='text-sm font-bold text-white'>Wir · Gegner</p>
          <div className='mt-2 grid grid-cols-2 gap-1.5 text-center'>
            {[
              ['xG', '2,4 : 0,9'],
              ['Chancenverw.', '14 %'],
            ].map(([k, v]) => (
              <span key={k} className='rounded-lg bg-white/5 py-1.5'>
                <span className='block font-display text-base font-bold text-white'>{v}</span>
                <span className='text-[10px] text-white/55'>{k}</span>
              </span>
            ))}
          </div>
          <div className='mt-2 space-y-1.5'>
            {COMPARE.map(([label, us, them]) => (
              <div key={label}>
                <div className='flex justify-between text-[11px] text-white/70'>
                  <span className='font-bold text-white'>{us}</span>
                  <span>{label}</span>
                  <span>{them}</span>
                </div>
                <div className='mt-0.5 flex h-1.5 overflow-hidden rounded-full bg-[#f97316]/30'>
                  <span className='bg-[#4f7cff]' style={{ width: `${(us / (us + them)) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={`rounded-xl ${PANEL} p-3`}>
          <p className='text-sm font-bold text-white'>Schussposition</p>
          <Pitch half className='mt-2'>
            {[
              [48, 22, true],
              [40, 34, false],
              [62, 28, false],
              [28, 55, false],
              [55, 40, true],
              [70, 18, false],
              [52, 12, true],
              [45, 70, false],
            ].map(([x, y, goal], i) => (
              <span
                key={i}
                style={{ left: `${x}%`, top: `${y}%` }}
                className={`absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                  goal ? 'bg-[#22c55e]' : 'bg-[#ec5b5b]'
                }`}
              />
            ))}
          </Pitch>
          <p className='mt-1.5 text-[10px] text-white/55'>
            Grün = Tor, rot = kein Tor · 6 von 14 aufs Tor
          </p>
        </div>
      </div>
      <div className='mt-3 grid gap-3 sm:grid-cols-2'>
        <div className={`rounded-xl ${PANEL} p-3`}>
          <p className='text-sm font-bold text-white'>Tore je 15 Minuten</p>
          <div className='mt-3 flex h-24 items-end gap-2'>
            {PHASES.map(([label, us, them]) => (
              <div key={label} className='flex flex-1 flex-col items-center gap-1'>
                <div className='flex h-20 w-full items-end justify-center gap-0.5'>
                  <span className='w-2.5 rounded-t bg-[#4f7cff]' style={{ height: `${us * 22}%` }} />
                  <span className='w-2.5 rounded-t bg-[#f97316]' style={{ height: `${them * 22}%` }} />
                </div>
                <span className='text-[9px] text-white/55'>{label}</span>
              </div>
            ))}
          </div>
          <p className='mt-1.5 text-[10px] text-white/55'>
            Blau = unsere Tore, orange = Gegentore · Saison, 12 Spiele
          </p>
        </div>
        <div className={`rounded-xl ${PANEL} p-3`}>
          <p className='text-sm font-bold text-white'>Plus/Minus</p>
          <div className='mt-2 space-y-1.5'>
            {PLUS_MINUS.map(([n, name, value]) => (
              <div key={n} className='flex items-center gap-2 text-[12px] text-white/90'>
                <span className={`inline-flex size-5 items-center justify-center rounded text-[10px] font-bold ${NUM}`}>
                  {n}
                </span>
                <span className='flex-1 truncate'>{name}</span>
                <span className={`font-bold tabular-nums ${value > 0 ? 'text-[#22c55e]' : value < 0 ? 'text-[#ec5b5b]' : 'text-white/60'}`}>
                  {value > 0 ? `+${value}` : value}
                </span>
              </div>
            ))}
          </div>
          <p className='mt-1.5 text-[10px] text-white/55'>Tordifferenz auf dem Platz · Saison</p>
        </div>
      </div>
      <p className='mt-2 text-center text-[10px] text-white/45'>Beispieldaten</p>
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
      <div className='relative mx-auto w-full max-w-6xl px-6 sm:px-10'>
        <SectionHeading
          align='left'
          kicker='Entwurf'
          title='So könnte Statix für Fußball aussehen'
        />
        <p className='mt-4 max-w-[62ch] text-[15px] leading-6 text-ink/70'>
          Gezeichnete Entwürfe nach dem Vorbild der Handball-Erfassung, keine
          Bildschirmfotos: links die Erfassung am Spielfeldrand mit Aufstellung,
          Bank und Aktionen, rechts die Statistik während und nach dem Spiel.
          Was davon wirklich kommt, entscheiden die Rückmeldungen der
          Testmannschaften.
        </p>
        <div className='mt-12 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)]'>
          <CaptureMock />
          <StatsMock />
        </div>
      </div>
    </section>
  );
}
