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
import VolleyballMockups from '../components/volleyball-mockups';
import {
  VOLLEYBALL_FAQS,
  VOLLEYBALL_STAT_GROUPS,
  VOLLEYBALL_WAITLIST_HREF,
} from '../data/volleyball-content';

const STEPS = [
  {
    title: 'Aufstellung und Rotation',
    text: 'Die sechs auf ihre Positionen ziehen, Libero markieren. Statix dreht die Rotation nach jedem Side-out selbst weiter.',
  },
  {
    title: 'Ballwechsel erfassen',
    text: 'Aufschlag, Annahme mit Note, Angriff und Ausgang – wenige Tipps je Ballwechsel. Der Spielstand zählt mit.',
  },
  {
    title: 'Auswertung nach dem Satz',
    text: 'Side-out-Quote, Punkte je Rotation und Annahme je Spielerin stehen nach jedem Satz bereit – auch offline erfasst.',
  },
];

const CTA_CLASS =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ea580c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50';

/**
 * `/volleyball-statistik-app`: which live statistics matter in amateur volleyball
 * and how Statix will record them. Honest about the state (planned, not
 * available) in the header, in the FAQ and at every button.
 * @returns The football landing page.
 */
export default function VolleyballStatistikPage() {
  return (
    <div className='flex w-full flex-col items-center justify-center bg-paper'>
      <header className='relative isolate w-full overflow-hidden bg-court text-chalk'>
        <Grain tone='court' />
        <div className='relative mx-auto w-full max-w-3xl px-6 pb-16 pt-28 text-center sm:px-10 lg:pb-20 lg:pt-32'>
          <BoardKicker color='chalk' className='justify-center'>
            In Planung – noch nicht verfügbar
          </BoardKicker>
          <h1 className='mt-5 text-balance font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-chalk sm:text-[3rem]'>
            Volleyball-Statistik live: Annahme, Angriff und Rotation vom Handy erfassen
          </h1>
          <p className='mx-auto mt-5 max-w-[58ch] text-base leading-7 text-chalk/75 sm:text-lg sm:leading-8'>
            Side-out-Quote, Annahme-Bewertung, Angriffseffizienz und Punkte je Rotation – live vom Handy, auch ohne Netz.
            Statix macht das heute im Handball. Für Volleyball bauen wir es gerade auf und suchen
            Mannschaften, die es als Erste testen.
          </p>
          <Link href={VOLLEYBALL_WAITLIST_HREF} className={`${CTA_CLASS} mt-8`}>
            Auf die Warteliste für Volleyball
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </div>
      </header>

      <VolleyballMockups />

      <section id='kennzahlen' className='relative w-full overflow-hidden py-16 md:py-24'>
        <Grain tone='paper' />
        <div className='relative mx-auto w-full max-w-5xl px-6 sm:px-10'>
          <SectionHeading
            align='left'
            kicker='Kennzahlen'
            title='Welche Volleyball-Statistiken sich live erfassen lassen'
          />
          <div className='mt-10 grid gap-6 md:grid-cols-2'>
            {VOLLEYBALL_STAT_GROUPS.map((group) => (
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
            title='So soll die Live-Erfassung im Volleyball funktionieren'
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
        title='Fragen zur Volleyball-Statistik'
        description='Was heute geht, was geplant ist und was es braucht.'
        items={VOLLEYBALL_FAQS}
      />

      <section className='w-full bg-court py-16 text-center text-chalk'>
        <div className='mx-auto max-w-2xl px-6'>
          <h2 className='font-display text-3xl font-extrabold tracking-tight'>
            Du willst Volleyball-Statistiken für deine Mannschaft?
          </h2>
          <p className='mt-4 text-chalk/75'>
            Trag dich ein. Je mehr Mannschaften sich melden, desto früher kommt Volleyball –
            und die ersten testen kostenlos mit.
          </p>
          <Link href={VOLLEYBALL_WAITLIST_HREF} className={`${CTA_CLASS} mt-8`}>
            Auf die Warteliste
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
