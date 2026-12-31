import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BoardFaq from '@/components/custom-ui/board-faq';
import {
  BoardCard,
  BoardKicker,
  Grain,
  PlayerMagnet,
  SectionHeading,
} from '@/features/landing-page/components/tactic';
import FootballMockups from '../components/football-mockups';
import {
  FOOTBALL_FAQS,
  FOOTBALL_SITE_URL,
  FOOTBALL_STAT_GROUPS,
  FOOTBALL_WAITLIST_HREF,
} from '../data/football-content';

const STEPS = [
  {
    title: 'Aufstellung antippen',
    text: 'Vor dem Anpfiff die elf auf den Platz ziehen, Wechsel während des Spiels mit einem Tipp.',
  },
  {
    title: 'Aktion erfassen',
    text: 'Spieler antippen, Schuss, Ecke, Foul oder Karte wählen, den Ort auf dem Platz tippen. Die Spielminute läuft mit.',
  },
  {
    title: 'Auswertung nach Abpfiff',
    text: 'Schüsse, Chancenverwertung, Standards und Spielminuten je Spieler stehen sofort bereit – auch offline erfasst.',
  },
];

const CTA_CLASS =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ea580c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50';

const SITE_LINK_CLASS =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-chalk/30 px-6 font-display text-sm font-bold text-chalk transition-colors duration-200 hover:border-chalk/60 hover:bg-chalk/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50';

/**
 * `/fussball-statistik-app`: which live statistics matter in amateur football
 * and how Statix will record them. Honest about the state (planned, not
 * available) in the header, in the FAQ and at every button.
 * @returns The football landing page.
 */
export default function FussballStatistikPage() {
  return (
    <div className='flex w-full flex-col items-center justify-center bg-paper'>
      <header className='relative isolate w-full overflow-hidden bg-court text-chalk'>
        <Grain tone='court' />
        <div className='relative mx-auto w-full max-w-3xl px-6 pb-16 pt-28 text-center sm:px-10 lg:pb-20 lg:pt-32'>
          <BoardKicker color='chalk' className='justify-center'>
            In Planung – noch nicht verfügbar
          </BoardKicker>
          <h1 className='mt-5 text-balance font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-chalk sm:text-[3rem]'>
            Live-Statistiken im Fußball: am Spielfeldrand erfassen, nach Abpfiff auswerten
          </h1>
          <p className='mx-auto mt-5 max-w-[58ch] text-base leading-7 text-chalk/75 sm:text-lg sm:leading-8'>
            Schüsse, Chancenverwertung, Standards und Spielminuten – live vom Handy, auch ohne Netz.
            Statix macht das heute im Handball. Für Fußball bauen wir es gerade auf und suchen
            Mannschaften, die es als Erste testen.
          </p>
          <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
            <a href={FOOTBALL_WAITLIST_HREF} className={CTA_CLASS}>
              Auf die Warteliste für Fußball
              <ArrowRight className='size-4' aria-hidden />
            </a>
            <a href={FOOTBALL_SITE_URL} className={SITE_LINK_CLASS}>
              Statix für Fußball ansehen
            </a>
          </div>
        </div>
      </header>

      <FootballMockups />

      <section id='kennzahlen' className='relative w-full overflow-hidden py-16 md:py-24'>
        <Grain tone='paper' />
        <div className='relative mx-auto w-full max-w-5xl px-6 sm:px-10'>
          <SectionHeading
            align='left'
            kicker='Kennzahlen'
            title='Welche Fußball-Statistiken sich live erfassen lassen'
          />
          <div className='mt-10 grid gap-6 md:grid-cols-2'>
            {FOOTBALL_STAT_GROUPS.map((group) => (
              <BoardCard key={group.title} tone='paper'>
                <div className='p-5 sm:p-6'>
                  <h3 className='font-display text-xl font-bold tracking-tight text-ink'>
                    {group.title}
                  </h3>
                  <dl className='mt-4 space-y-4'>
                    {group.stats.map((stat) => (
                      <div key={stat.term}>
                        <dt className='font-semibold text-ink'>{stat.term}</dt>
                        <dd className='mt-1 text-[15px] leading-6 text-ink/70'>
                          {stat.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </BoardCard>
            ))}
          </div>
        </div>
      </section>

      <section id='so-gehts' className='relative w-full overflow-hidden bg-paper-2 py-16 md:py-20'>
        <Grain tone='paper' />
        <div className='relative mx-auto w-full max-w-4xl px-6 sm:px-10'>
          <SectionHeading
            align='left'
            kicker='Geplanter Ablauf'
            title='So soll die Live-Erfassung im Fußball funktionieren'
          />
          <ol className='mt-8 grid gap-6 sm:grid-cols-3'>
            {STEPS.map((step, index) => (
              <li key={step.title} className='flex gap-3.5'>
                <PlayerMagnet number={index + 1} size='sm' className='mt-0.5 shrink-0' />
                <div>
                  <h3 className='font-display text-lg font-bold tracking-tight text-ink'>
                    {step.title}
                  </h3>
                  <p className='mt-1.5 text-[15px] leading-6 text-ink/70'>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className='mt-8 text-[15px] leading-6 text-ink/70'>
            So funktioniert die Erfassung heute schon im Handball – mehr dazu unter{' '}
            <Link href='/handball-statistiken' className='font-semibold text-primary underline underline-offset-2'>
              Handball-Statistiken
            </Link>
            .
          </p>
        </div>
      </section>

      <BoardFaq
        id='faq'
        kicker='FAQ'
        title='Fragen zur Fußball-Statistik'
        description='Was heute geht, was geplant ist und was es braucht.'
        items={FOOTBALL_FAQS}
      />

      <section className='w-full bg-court py-16 text-center text-chalk'>
        <div className='mx-auto max-w-2xl px-6'>
          <h2 className='font-display text-3xl font-extrabold tracking-tight'>
            Du willst Fußball-Statistiken für deine Mannschaft?
          </h2>
          <p className='mt-4 text-chalk/75'>
            Trag dich ein. Je mehr Mannschaften sich melden, desto früher kommt Fußball –
            und die ersten testen kostenlos mit.
          </p>
          <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
            <a href={FOOTBALL_WAITLIST_HREF} className={CTA_CLASS}>
              Auf die Warteliste
              <ArrowRight className='size-4' aria-hidden />
            </a>
            <a href={FOOTBALL_SITE_URL} className={SITE_LINK_CLASS}>
              Statix für Fußball ansehen
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
