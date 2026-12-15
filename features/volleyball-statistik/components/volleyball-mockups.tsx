import {
  CircleSlash,
  ClipboardList,
  Ellipsis,
  LayoutGrid,
  Repeat,
  Timer,
} from 'lucide-react';
import {
  Grain,
  SectionHeading,
} from '@/features/landing-page/components/tactic';
import {
  APP_BG,
  CARD,
  Draft,
  KEEPER,
  NUM,
  ORANGE,
  PANEL,
  Toolbar,
} from '@/features/fussball-statistik/components/football-mockups';

/**
 * Drawn previews of volleyball recording in Statix, in the look of the real
 * handball capture screen: score tiles (with set score instead of a clock),
 * the six court positions with player cards (libero yellow), rating chips for
 * the reception and the Feld/Statistik/KI bar. Labelled "Entwurf" — nothing
 * of it exists yet.
 */

type Spot = { n: number; name: string; zone: number; x: number; y: number };

/** Net at the top; front row zones 4-3-2, back row 5-6-1. */
const COURT: Spot[] = [
  { n: 7, name: 'Lea M.', zone: 4, x: 18, y: 24 },
  { n: 12, name: 'Mia K.', zone: 3, x: 50, y: 24 },
  { n: 3, name: 'Jana S.', zone: 2, x: 82, y: 24 },
  { n: 9, name: 'Nina R.', zone: 5, x: 18, y: 70 },
  { n: 5, name: 'Pia L.', zone: 6, x: 50, y: 70 },
  { n: 1, name: 'Ella B.', zone: 1, x: 82, y: 70 },
];

const BENCH: [number, string][] = [
  [2, 'Sara T.'],
  [8, 'Lina F.'],
  [10, 'Ida W.'],
  [14, 'Zoe H.'],
];

const RATINGS: [string, string][] = [
  ['#', 'perfekt'],
  ['+', 'gut'],
  ['!', 'schlecht'],
  ['=', 'Fehler'],
];

type Row = [number, string, number, number, string, number, number, string];

/** Nr, Name, Aufschläge, Asse, Annahme pos., Angriffe, Punkte, Effizienz */
const ROWS: Row[] = [
  [3, 'Jana Schulz', 14, 2, '–', 22, 11, '36 %'],
  [7, 'Lea Meyer', 12, 1, '58 %', 18, 8, '28 %'],
  [12, 'Mia König', 11, 0, '–', 9, 5, '44 %'],
  [9, 'Nina Roth', 13, 3, '64 %', 15, 6, '20 %'],
  [5, 'Pia Lang', 0, 0, '71 %', 0, 0, '–'],
  [1, 'Ella Berg', 10, 1, '–', 3, 1, '33 %'],
];

/** Points won − lost per rotation (1–6). */
const ROTATIONS: [number, number][] = [
  [1, 4],
  [2, 2],
  [3, -5],
  [4, 1],
  [5, 3],
  [6, -1],
];

const SETS: [string, string][] = [
  ['1. Satz', '25 : 21'],
  ['2. Satz', '18 : 15'],
];

function SetScore({ compact = false }: { compact?: boolean }) {
  const big = compact ? 'text-lg' : 'text-2xl';
  return (
    <div className='flex items-stretch justify-center gap-1.5'>
      <div className='flex min-w-[64px] flex-col items-center justify-center rounded-lg bg-[#16223f] px-2 py-1 text-white'>
        <span className={`font-display font-extrabold leading-none ${big}`}>18</span>
        <span className='text-[10px] leading-tight text-white/80'>TV Muster</span>
      </div>
      <div className={`flex flex-col items-center justify-center rounded-lg ${PANEL} px-2.5 py-1 text-white`}>
        <span className={`font-mono font-bold leading-none ${big}`}>1 : 0</span>
        <span className='text-[10px] text-white/60'>Sätze · 2. Satz</span>
      </div>
      <div className={`flex min-w-[64px] flex-col items-center justify-center rounded-lg ${ORANGE} px-2 py-1 text-white`}>
        <span className={`font-display font-extrabold leading-none ${big}`}>15</span>
        <span className='text-[10px] leading-tight'>VC Beispiel</span>
      </div>
    </div>
  );
}

function Court() {
  return (
    <div className='relative aspect-square w-full overflow-hidden rounded-xl bg-[#152241]'>
      <svg viewBox='0 0 90 90' className='absolute inset-0 size-full' aria-hidden>
        <g fill='none' stroke='#8b5a3c' strokeWidth='.6'>
          <rect x='3' y='6' width='84' height='81' />
          <line x1='3' y1='33' x2='87' y2='33' strokeDasharray='2 1.5' />
        </g>
        <line x1='0' y1='6' x2='90' y2='6' stroke='white' strokeOpacity='.7' strokeWidth='1.4' />
      </svg>
      <span className='absolute left-1/2 top-0.5 -translate-x-1/2 text-[8px] font-bold uppercase tracking-wider text-white/60'>
        Netz
      </span>
      {COURT.map((p) => (
        <span
          key={p.n}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          className={`absolute flex w-[60px] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-md ${CARD} py-1 ${
            p.n === 3 ? 'ring-2 ring-[#f97316]' : ''
          }`}>
          <span className='absolute -left-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-white/15 text-[8px] font-bold text-white'>
            {p.zone}
          </span>
          <span
            className={`flex size-5 items-center justify-center rounded text-[10px] font-bold ${
              p.n === 5 ? KEEPER : NUM
            }`}>
            {p.n}
          </span>
          <span className='mt-0.5 w-full truncate px-0.5 text-center text-[9px] text-white/90'>
            {p.name}
          </span>
        </span>
      ))}
      <span className='absolute bottom-1.5 right-2 rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-white/75'>
        Aufschlag: Ella B. · Rotation 1
      </span>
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
          <SetScore />
        </div>

        <div className='px-3 pt-3'>
          <Court />

          <p className='mt-3 text-[10px] font-semibold text-white/70'>
            Annahme Nr. 3 – Bewertung:
          </p>
          <div className='mt-1 grid grid-cols-4 gap-1.5'>
            {RATINGS.map(([sym, label], i) => (
              <span
                key={sym}
                className={`flex flex-col items-center rounded-md py-1.5 ${
                  i === 0 ? `${ORANGE} text-white` : 'bg-white/5 text-white'
                }`}>
                <span className='font-mono text-sm font-bold leading-none'>{sym}</span>
                <span className='text-[9px] opacity-80'>{label}</span>
              </span>
            ))}
          </div>

          <p className='mt-3 text-center text-[10px] font-bold uppercase tracking-wider text-white/60'>
            Bank{' '}
            <span className='ml-1 rounded-full bg-white/10 px-1.5 py-0.5'>{BENCH.length}</span>
          </p>
          <div className='mt-1.5 grid grid-cols-4 gap-1.5'>
            {BENCH.map(([n, name]) => (
              <span key={n} className={`flex flex-col items-center rounded-md ${CARD} py-1.5`}>
                <span className={`flex size-5 items-center justify-center rounded text-[10px] font-bold ${NUM}`}>
                  {n}
                </span>
                <span className='mt-0.5 text-[9px] text-white/90'>{name}</span>
              </span>
            ))}
          </div>

          <div className='mt-2.5 grid grid-cols-3 gap-1.5'>
            {[
              { label: 'Wechsel', Icon: Repeat },
              { label: 'Auszeit', Icon: Timer },
              { label: 'Fehler', Icon: CircleSlash },
            ].map(({ label, Icon }) => (
              <span key={label} className='flex flex-col items-center gap-1 rounded-lg border border-white/5 bg-[#121a2b] py-2'>
                <span className='flex size-7 items-center justify-center rounded-md bg-white/85 text-[#111]'>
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
  const maxRot = Math.max(...ROTATIONS.map(([, v]) => Math.abs(v)));
  return (
    <div className={`relative w-full rounded-2xl ${APP_BG} p-3 pt-5 shadow-2xl`}>
      <Draft className='-top-4 left-1/2 -translate-x-1/2' />
      <SetScore compact />
      <div className='mt-2 flex justify-center gap-2'>
        {SETS.map(([k, v]) => (
          <span key={k} className='rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-white/70'>
            {k} <b className='text-white'>{v}</b>
          </span>
        ))}
      </div>

      <div className={`mt-3 rounded-xl ${PANEL} p-3`}>
        <p className='text-sm font-bold text-white'>Spielerinnen</p>
        <div className='mt-1 overflow-x-auto'>
          <table className='w-full min-w-[460px] border-collapse'>
            <thead>
              <tr className='border-b border-white/10'>
                {['Spielerin', 'Aufschl.', 'Asse', 'Annahme +', 'Angriffe', 'Punkte', 'Effizienz'].map((h) => (
                  <th key={h} className={head}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([n, name, serves, aces, rec, att, kills, eff]) => (
                <tr key={n} className='border-b border-white/5'>
                  <td className={`${cell} whitespace-nowrap`}>
                    <span
                      className={`mr-1.5 inline-flex size-5 items-center justify-center rounded text-[10px] font-bold ${
                        n === 5 ? KEEPER : NUM
                      }`}>
                      {n}
                    </span>
                    {name}
                  </td>
                  <td className={cell}>{serves}</td>
                  <td className={cell}>{aces}</td>
                  <td className={cell}>{rec}</td>
                  <td className={cell}>{att}</td>
                  <td className={`${cell} font-bold`}>{kills}</td>
                  <td className={cell}>{eff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className='mt-3 grid gap-3 sm:grid-cols-2'>
        <div className={`rounded-xl ${PANEL} p-3`}>
          <p className='text-sm font-bold text-white'>Punkte je Rotation</p>
          <div className='mt-2 space-y-1.5'>
            {ROTATIONS.map(([rot, value]) => (
              <div key={rot} className='grid grid-cols-[2.5rem_minmax(0,1fr)_2rem] items-center gap-2 text-[11px] text-white/80'>
                <span>R{rot}</span>
                <div className='relative h-2 rounded-full bg-white/5'>
                  <span
                    className={`absolute top-0 h-2 rounded-full ${value >= 0 ? 'left-1/2 bg-[#22c55e]' : 'right-1/2 bg-[#ec5b5b]'}`}
                    style={{ width: `${(Math.abs(value) / maxRot) * 50}%` }}
                  />
                </div>
                <span className={`text-right font-bold ${value >= 0 ? 'text-[#22c55e]' : 'text-[#ec5b5b]'}`}>
                  {value > 0 ? `+${value}` : value}
                </span>
              </div>
            ))}
          </div>
          <p className='mt-1.5 text-[10px] text-white/55'>Rotation 3 kostet die meisten Punkte</p>
        </div>
        <div className={`rounded-xl ${PANEL} p-3`}>
          <p className='text-sm font-bold text-white'>Wir · Gegner</p>
          <div className='mt-2 grid grid-cols-2 gap-1.5 text-center'>
            {[
              ['Side-out', '61 %'],
              ['Break-Punkte', '17'],
            ].map(([k, v]) => (
              <span key={k} className='rounded-lg bg-white/5 py-1.5'>
                <span className='block font-display text-base font-bold text-white'>{v}</span>
                <span className='text-[10px] text-white/55'>{k}</span>
              </span>
            ))}
          </div>
          <div className='mt-2 space-y-1.5'>
            {(
              [
                ['Asse', 7, 4],
                ['Aufschlagfehler', 5, 8],
                ['Blockpunkte', 6, 3],
                ['Eigenfehler', 9, 13],
              ] as [string, number, number][]
            ).map(([label, us, them]) => (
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
      </div>

      <div className={`mt-3 rounded-xl ${PANEL} p-3`}>
        <p className='text-sm font-bold text-white'>Angriff nach Annahmequalität</p>
        <div className='mt-2 grid grid-cols-3 gap-1.5 text-center'>
          {[
            ['# perfekt', '52 %'],
            ['+ gut', '38 %'],
            ['! schlecht', '19 %'],
          ].map(([k, v]) => (
            <span key={k} className='rounded-lg bg-white/5 py-1.5'>
              <span className='block font-display text-base font-bold text-white'>{v}</span>
              <span className='text-[10px] text-white/55'>{k}</span>
            </span>
          ))}
        </div>
      </div>
      <p className='mt-2 flex items-center justify-center gap-1 text-[10px] text-white/45'>
        <Ellipsis className='size-3' aria-hidden />
        Beispieldaten
      </p>
    </div>
  );
}

/**
 * Section with both volleyball drafts side by side (stacked on a phone).
 * @returns The preview section of the volleyball page.
 */
export default function VolleyballMockups() {
  return (
    <section id='vorschau' className='relative w-full overflow-hidden py-16 md:py-24'>
      <Grain tone='paper' />
      <div className='relative mx-auto w-full max-w-6xl px-6 sm:px-10'>
        <SectionHeading align='left' kicker='Entwurf' title='So könnte Statix für Volleyball aussehen' />
        <p className='mt-4 max-w-[62ch] text-[15px] leading-6 text-ink/70'>
          Gezeichnete Entwürfe nach dem Vorbild der Handball-Erfassung, keine
          Bildschirmfotos: links die Erfassung mit Rotation, Aufschlag und
          Annahme-Bewertung, rechts die Statistik mit Side-out-Quote und Punkten
          je Rotation. Was davon wirklich kommt, entscheiden die Rückmeldungen
          der Testmannschaften.
        </p>
        <div className='mt-12 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)]'>
          <CaptureMock />
          <StatsMock />
        </div>
      </div>
    </section>
  );
}
