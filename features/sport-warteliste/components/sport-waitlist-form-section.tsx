'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Mail, Send, User, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { useBrowserSearch } from '@/lib/hooks/use-browser-search';
import { useApiErrorMessage } from '@/lib/hooks/use-api-error-message';
import { useSportWaitlist } from '@/lib/hooks/use-sport-waitlist';
import { Button } from '@/components/ui/button';
import { BoardCard, Grain } from '@/features/landing-page/components/tactic';
import {
  DEFAULT_SPORT_WAITLIST_ROLE,
  SPORT_WAITLIST_MAX_MESSAGE_LENGTH,
  SPORT_WAITLIST_MAX_NAME_LENGTH,
  SPORT_WAITLIST_MAX_TEAM_LENGTH,
  SPORT_WAITLIST_MIN_NAME_LENGTH,
  SPORT_WAITLIST_ROLE_IDS,
  SPORT_WAITLIST_SPORT_IDS,
  SPORT_WAITLIST_SPORT_PARAM,
  isSportWaitlistSportId,
  type SportWaitlistRoleId,
  type SportWaitlistSportId,
} from '../data/sport-waitlist-content';

const INPUT_CLASS =
  'h-12 w-full rounded-xl border border-ink/15 bg-white pl-10 pr-3.5 text-sm text-ink outline-none transition-all duration-200 placeholder:text-ink/60 hover:border-ink/25 focus:border-primary focus:ring-2 focus:ring-primary/25';

const chipClass = (selected: boolean) =>
  `cursor-pointer rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors duration-200 focus-within:ring-2 focus-within:ring-primary/50 ${
    selected
      ? 'border-primary bg-primary/10 text-primary'
      : 'border-ink/15 bg-white text-ink/70 hover:border-ink/30 hover:text-ink'
  }`;

/**
 * The waiting-list form. Required: name, e-mail, at least one sport. A sport
 * can arrive preselected as `?sportart=` from a sport's landing page, read
 * after mount so the route stays static.
 */
export default function SportWaitlistFormSection() {
  const t = useTranslations('sportWaitlistPage');
  const tCommon = useTranslations('common');
  const apiErrorMessage = useApiErrorMessage();
  const mutation = useSportWaitlist();

  const fromSport = new URLSearchParams(useBrowserSearch()).get(
    SPORT_WAITLIST_SPORT_PARAM,
  );
  const [entered, setEntered] = useState<SportWaitlistSportId[] | null>(null);
  const sports =
    entered ?? (isSportWaitlistSportId(fromSport) ? [fromSport] : []);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [team, setTeam] = useState('');
  const [role, setRole] = useState<SportWaitlistRoleId>(
    DEFAULT_SPORT_WAITLIST_ROLE,
  );
  const [message, setMessage] = useState('');
  const [wantsToTest, setWantsToTest] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [website, setWebsite] = useState('');

  const toggleSport = (id: SportWaitlistSportId) =>
    setEntered(
      sports.includes(id) ? sports.filter((s) => s !== id) : [...sports, id],
    );

  const trimmedEmail = email.trim();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
  const isFormValid =
    name.trim().length >= SPORT_WAITLIST_MIN_NAME_LENGTH &&
    isValidEmail &&
    sports.length > 0 &&
    acceptPrivacy;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmail) {
      toast.error(t('invalidEmail'));
      return;
    }
    if (!isFormValid) return;

    mutation.mutate(
      {
        name: name.trim(),
        email: trimmedEmail,
        sports,
        role,
        team: team.trim(),
        message: message.trim(),
        wantsToTest,
        acceptPrivacy,
        website,
      },
      {
        onSuccess: () => {
          toast.success(t('successTitle'), {
            description: t('successDescription'),
            duration: 8000,
          });
          setName('');
          setEmail('');
          setTeam('');
          setEntered([]);
          setMessage('');
          setWantsToTest(false);
          setAcceptPrivacy(false);
        },
        onError: (error: Error) => {
          toast.error(t('errorTitle'), {
            description: apiErrorMessage(error),
            duration: 6000,
          });
        },
      },
    );
  };

  return (
    <section
      id='warteliste'
      className='relative w-full scroll-mt-24 overflow-hidden bg-paper py-16 md:py-24'>
      <Grain tone='paper' />
      <div className='relative mx-auto w-full max-w-2xl px-6 sm:px-10'>
        <form onSubmit={handleSubmit} className='w-full'>
          <BoardCard tone='paper' pin='tape'>
            <div className='space-y-6 p-5 sm:p-6'>
              <fieldset className='space-y-2'>
                <legend className='text-sm font-semibold text-ink'>
                  {t('sportsLabel')}
                </legend>
                <div className='flex flex-wrap gap-2'>
                  {SPORT_WAITLIST_SPORT_IDS.map((id) => (
                    <label key={id} className={chipClass(sports.includes(id))}>
                      <input
                        type='checkbox'
                        checked={sports.includes(id)}
                        onChange={() => toggleSport(id)}
                        className='sr-only'
                      />
                      {t(`sports.${id}`)}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className='space-y-2'>
                <p className='text-sm font-semibold text-ink'>
                  {t('contactLabel')}
                </p>
                <div className='grid gap-4 sm:grid-cols-2'>
                  <div className='relative'>
                    <label className='sr-only' htmlFor='sport-waitlist-name'>
                      {t('namePlaceholder')}
                    </label>
                    <User className='pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/40' />
                    <input
                      id='sport-waitlist-name'
                      type='text'
                      required
                      maxLength={SPORT_WAITLIST_MAX_NAME_LENGTH}
                      autoComplete='name'
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={t('namePlaceholder')}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className='relative'>
                    <label className='sr-only' htmlFor='sport-waitlist-email'>
                      {t('emailPlaceholder')}
                    </label>
                    <Mail className='pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/40' />
                    <input
                      id='sport-waitlist-email'
                      type='email'
                      required
                      autoComplete='email'
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={t('emailPlaceholder')}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>

              <fieldset className='space-y-2'>
                <legend className='text-sm font-semibold text-ink'>
                  {t('roleLabel')}
                </legend>
                <div className='flex flex-wrap gap-2'>
                  {SPORT_WAITLIST_ROLE_IDS.map((id) => (
                    <label key={id} className={chipClass(role === id)}>
                      <input
                        type='radio'
                        name='sport-waitlist-role'
                        checked={role === id}
                        onChange={() => setRole(id)}
                        className='sr-only'
                      />
                      {t(`roles.${id}`)}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className='space-y-2'>
                <label
                  className='block text-sm font-semibold text-ink'
                  htmlFor='sport-waitlist-team'>
                  {t('teamLabel')}{' '}
                  <span className='font-normal text-ink/50'>{t('optional')}</span>
                </label>
                <div className='relative'>
                  <Users className='pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/40' />
                  <input
                    id='sport-waitlist-team'
                    type='text'
                    maxLength={SPORT_WAITLIST_MAX_TEAM_LENGTH}
                    autoComplete='organization'
                    value={team}
                    onChange={(event) => setTeam(event.target.value)}
                    placeholder={t('teamPlaceholder')}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className='space-y-2'>
                <label
                  className='block text-sm font-semibold text-ink'
                  htmlFor='sport-waitlist-message'>
                  {t('messageLabel')}{' '}
                  <span className='font-normal text-ink/50'>{t('optional')}</span>
                </label>
                <textarea
                  id='sport-waitlist-message'
                  rows={4}
                  maxLength={SPORT_WAITLIST_MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={t('messagePlaceholder')}
                  className='w-full resize-none rounded-xl border border-ink/15 bg-white px-3.5 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-ink/60 hover:border-ink/25 focus:border-primary focus:ring-2 focus:ring-primary/25'
                />
              </div>

              <input
                type='text'
                name='website'
                tabIndex={-1}
                autoComplete='off'
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
                className='hidden'
                aria-hidden='true'
              />

              <label className='flex items-start gap-3 text-left text-sm leading-6 text-ink/75'>
                <input
                  type='checkbox'
                  checked={wantsToTest}
                  onChange={(event) => setWantsToTest(event.target.checked)}
                  className='mt-1 size-4 rounded border-ink/25 bg-transparent text-primary focus:ring-primary'
                />
                <span>{t('testLabel')}</span>
              </label>

              <label className='flex items-start gap-3 text-left text-sm leading-6 text-ink/75'>
                <input
                  type='checkbox'
                  checked={acceptPrivacy}
                  onChange={(event) => setAcceptPrivacy(event.target.checked)}
                  className='mt-1 size-4 rounded border-ink/25 bg-transparent text-primary focus:ring-primary'
                />
                <span>
                  {t('privacyPrefix')}{' '}
                  <Link
                    href='/datenschutz'
                    title={tCommon('privacyLinkTitle')}
                    className='font-semibold text-primary underline underline-offset-2'>
                    {t('privacyLink')}
                  </Link>{' '}
                  {t('privacySuffix')}
                </span>
              </label>

              <Button
                type='submit'
                disabled={mutation.isPending || !isFormValid}
                className='inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 font-display text-sm font-bold text-white shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ea580c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:scale-[0.98] disabled:pointer-events-none disabled:bg-ink/10 disabled:text-ink/40'>
                <Send className='size-4' />
                {mutation.isPending ? t('pending') : t('button')}
              </Button>

              <p className='text-center text-[13px] leading-5 text-ink/50'>
                {t('note')}
              </p>
            </div>
          </BoardCard>
        </form>
      </div>
    </section>
  );
}
