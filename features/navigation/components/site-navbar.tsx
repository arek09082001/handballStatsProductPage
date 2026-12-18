'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { trackDemoClick, trackRegisterClick } from '@/lib/analytics';
import { CLUB_CONFIG } from '@/lib/club-config';
import { cn } from '@/lib/utils';
import LanguageSwitcher from './language-switcher';
import NavDropdown from './nav-dropdown';
import NavSpotlight from './nav-spotlight';
import {
  navigationSpotlight,
  primaryNavigationItems,
  siteLinkGroups,
} from '../config';
import { useSiteNavbar } from '../hooks/use-site-navbar';

export default function SiteNavbar() {
  const t = useTranslations('navigationSection');
  const tCommon = useTranslations('common');
  const {
    isOpen,
    isScrolled,
    isScrollingUp,
    toggleMenu,
    closeMenu,
    isItemActive,
    handleBrandClick,
  } = useSiteNavbar();

  const [hoveredIdent, setHoveredIdent] = useState<number | null>(null);
  const spotlightActive = usePathname() === navigationSpotlight.href;

  const isNavInFocus = isOpen || isScrollingUp || !isScrolled;

  // The highlight pill rests on the active (scroll-spy) item, but follows the
  // hovered item while the pointer is over the nav.
  const activeItem = primaryNavigationItems.find((item) => isItemActive(item));
  const highlightedIdent = hoveredIdent ?? activeItem?.ident ?? null;

  return (
    <>
      <nav
        className={cn(
          'fixed inset-x-0 top-0 z-50 flex justify-end px-4 pt-4 transition-transform duration-500 ease-out sm:px-6 lg:block lg:justify-start lg:translate-y-0',
          isNavInFocus ? 'translate-y-0' : '-translate-y-1',
        )}>
        <div
          className={cn(
            // No `overflow-hidden` here: the "Für Trainer" dropdown panel hangs
            // below the bar and would be clipped by it.
            // On a phone the bar is a full pill too — logo, the register
            // action and the menu. It used to be the menu button alone,
            // floating at the right edge: no brand on the first screen and
            // the primary conversion two taps deep.
            'relative isolate flex h-14 w-full items-center gap-2 overflow-visible rounded-[22px] border border-slate-200/90 bg-white/95 pl-2.5 pr-1.5 shadow-[0_14px_36px_-24px_rgba(15,23,42,0.55)] transition-all duration-500 ease-out supports-[backdrop-filter]:bg-white/90 supports-[backdrop-filter]:backdrop-blur-[2px] sm:gap-3 lg:mx-auto lg:h-16 lg:w-auto lg:max-w-7xl lg:justify-normal lg:rounded-[28px] lg:pl-6 lg:pr-6 xl:px-8',
            'lg:scale-100 lg:border-slate-200/85 lg:bg-white lg:shadow-[0_18px_45px_-28px_rgba(15,23,42,0.45)] lg:backdrop-blur-none lg:supports-[backdrop-filter]:bg-white',
            isNavInFocus
              ? 'lg:bg-white/94 lg:shadow-[0_18px_45px_-28px_rgba(15,23,42,0.45)] lg:backdrop-blur-[2px] lg:supports-[backdrop-filter]:bg-white/78'
              : 'lg:border-white/55 lg:bg-white/72 lg:shadow-[0_20px_52px_-34px_rgba(15,23,42,0.38)] lg:backdrop-blur-[4px] lg:supports-[backdrop-filter]:bg-white/54',
            !isNavInFocus && 'lg:scale-[0.95]',
          )}>
          <div
            className={cn(
              'pointer-events-none hidden absolute inset-0 transition-opacity duration-500 supports-[backdrop-filter]:backdrop-saturate-150 lg:hidden',
              isNavInFocus
                ? 'bg-[linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.36)_100%)] backdrop-blur-[2px]'
                : 'bg-[linear-gradient(135deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.34)_40%,rgba(226,232,240,0.22)_100%)] backdrop-blur-[4px]',
            )}
          />

          <div
            className={cn(
              'pointer-events-none hidden absolute inset-[1px] rounded-[27px] transition-opacity duration-500 lg:hidden',
              isNavInFocus
                ? 'opacity-75 bg-[linear-gradient(180deg,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0.22)_100%)]'
                : 'opacity-90 bg-[linear-gradient(135deg,rgba(255,255,255,0.74)_0%,rgba(255,255,255,0.36)_42%,rgba(203,213,225,0.16)_100%)]',
            )}
          />

          <div className='relative z-10 min-w-0 flex-1 lg:w-40 lg:flex-none xl:w-60'>
            <button
              type='button'
              onClick={handleBrandClick}
              className='flex min-w-0 items-center gap-2 rounded-xl text-left transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-700 lg:gap-3'>
              <span className='relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-2xl lg:size-11'>
                <Image
                  src={CLUB_CONFIG.branding.logo.path}
                  alt={CLUB_CONFIG.display.logoAlt}
                  title={CLUB_CONFIG.display.logoAlt}
                  fill
                  sizes='44px'
                  priority
                  className='object-contain p-1.5'
                />
              </span>

              <span className='flex min-w-0 flex-col items-start leading-none'>
                {/* Below 360px the icon carries the brand alone, so the
                 * register action keeps its full label. */}
                <span className='relative hidden h-6 w-24 min-[360px]:block lg:h-7 lg:w-32'>
                  <Image
                    src={CLUB_CONFIG.branding.logoName.path}
                    alt={CLUB_CONFIG.display.logoAlt}
                    title={CLUB_CONFIG.display.logoAlt}
                    fill
                    className='object-contain'
                    sizes='128px'
                    priority
                  />
                </span>

                {/* Only from `xl`, where the brand column is wide enough for
                 * one line — at `lg` it wrapped and spilled out of the bar. */}
                <span className='mt-1 hidden text-left text-[13px] font-medium text-slate-500 xl:block'>
                  {t('brandTagline')}
                </span>
              </span>
            </button>
          </div>

          <div className='hidden flex-1 items-center justify-center lg:flex'>
            <div
              className='flex items-center gap-1 rounded-full bg-slate-100/80 p-1'
              onMouseLeave={() => setHoveredIdent(null)}>
              {primaryNavigationItems.map((item) => {
                const active = isItemActive(item);
                const highlighted = item.ident === highlightedIdent;

                if (item.groups) {
                  return (
                    <NavDropdown
                      key={item.ident}
                      item={item}
                      active={active}
                      highlighted={highlighted}
                      onHoverChange={setHoveredIdent}
                    />
                  );
                }

                return (
                  <Link
                    key={item.ident}
                    // Every item without `groups` carries an href (see config).
                    href={item.href ?? '/'}
                    title={t(`items.${item.labelKey}`)}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-current={active ? 'page' : undefined}
                    onMouseEnter={() => setHoveredIdent(item.ident)}
                    // The only external nav item is the live demo.
                    onClick={
                      item.external ? () => trackDemoClick('navbar') : undefined
                    }
                    className={cn(
                      'relative inline-flex items-center whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-200 xl:px-3.5',
                      highlighted
                        ? 'text-slate-950'
                        : item.external
                          ? 'text-[#ea580c] hover:text-[#c2410c]'
                          : 'text-slate-500 hover:text-slate-900',
                    )}>
                    {highlighted && (
                      <motion.span
                        layoutId='navActivePill'
                        className='absolute inset-0 rounded-full bg-white shadow-sm'
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                    <span className='relative z-10 inline-flex items-center gap-1.5'>
                      {item.external && (
                        <span
                          className={cn(
                            'size-1.5 animate-pulse rounded-full',
                            highlighted ? 'bg-[#ea580c]' : 'bg-[#f97316]',
                          )}
                        />
                      )}
                      {t(`items.${item.labelKey}`)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* The spotlight magnet, outside the pill on purpose: it is not a
           * sixth section of the site but a pointer at something new — see
           * `navigationSpotlight`.
           *
           * Its slot only takes what the row has left. The entries are long in
           * French and Spanish ("Preguntas frecuentes"), and at 1024px the pill
           * alone already fills the row there — a fixed-width magnet pushed the
           * register button out of the bar. So the slot is a size container
           * (its min-content is zero, the pill never gives way to it), it
           * shrinks first, and the magnet shows only while the whole magnet
           * fits. The negative margin cancels the row's gap, so a collapsed
           * slot costs nothing either. */}
          <div className='@container relative z-10 hidden min-w-0 shrink basis-[4.25rem] lg:-ml-3 lg:block'>
            <div className='hidden justify-end pl-3 @min-[3.5rem]:flex'>
              <NavSpotlight variant='bar' active={spotlightActive} />
            </div>
          </div>

          {/* At least the brand column's width, so the pill stays centred —
           * but never less than its content. "Jetzt registrieren" makes the
           * pair 263px wide against a fixed `w-60`, and right-aligned it
           * spilled out to the left: invisible while nothing stood there,
           * on top of the spotlight magnet once it did. */}
          <div className='ml-auto hidden shrink-0 items-center justify-end gap-3 lg:flex lg:min-w-60'>
            <LanguageSwitcher />
            <Link
              href={CLUB_CONFIG.website.loginUrl}
              className='inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-semibold text-slate-700 transition-colors hover:text-slate-950'>
              {t('loginCta')}
            </Link>
            <Link
              href={CLUB_CONFIG.website.signupUrl}
              target='_blank'
              rel='noopener noreferrer'
              title={t('registerCta')}
              onClick={() => trackRegisterClick('navbar')}
              className='group inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-5 font-display text-sm font-bold tracking-tight text-ink shadow-[0_8px_18px_-10px_hsl(22_90%_45%/0.9)] transition-all duration-200 hover:-translate-y-px hover:bg-[#ea580c] active:translate-y-0 active:scale-95'>
              {t('registerCta')}
              <ArrowRight className='size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5' />
            </Link>
          </div>

          {/* The phone's register action, beside the menu button. The
           * spotlight magnet that used to sit here moved into the menu (its
           * card opens the panel) — two orange round things side by side read
           * as two calls to action, and this one is the conversion. */}
          <Link
            href={CLUB_CONFIG.website.signupUrl}
            target='_blank'
            rel='noopener noreferrer'
            title={t('registerCta')}
            onClick={() => trackRegisterClick('navbar')}
            className='relative z-10 inline-flex h-10 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-primary px-3.5 font-display text-[13px] font-bold tracking-tight text-ink shadow-[0_8px_18px_-10px_hsl(22_90%_45%/0.9)] transition-transform active:scale-95 sm:px-4 sm:text-sm lg:hidden'>
            {t('registerCta')}
            <ArrowRight className='size-3.5 shrink-0' />
          </Link>

          <button
            type='button'
            onClick={toggleMenu}
            className={cn(
              'relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors duration-300 hover:bg-slate-50 lg:hidden',
            )}
            aria-label={isOpen ? tCommon('closeMenu') : tCommon('openMenu')}
            aria-expanded={isOpen}>
            {isOpen ? <X className='size-5' /> : <Menu className='size-5' />}
          </button>
        </div>
      </nav>

      {/* The mobile menu only mounts while open, so crawlers don't see a
       * second copy of every nav link in the server-rendered HTML. */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key='mobile-menu-overlay'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className='fixed inset-0 z-40 bg-slate-950/12 backdrop-blur-[1px] lg:hidden'
              onClick={closeMenu}
            />

            {/* Capped by `dvh`, not `vh`: on a phone `100vh` is the height with
             * the browser's toolbars retracted, so while they show, the foot
             * of the panel — the last links of the list — sat underneath the
             * address bar and could not be scrolled into view. `vh` stays only
             * as the fallback for browsers without `dvh`. */}
            <motion.div
              key='mobile-menu-panel'
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className='fixed left-4 right-4 top-24 z-40 max-h-[calc(100vh-112px)] overflow-y-auto overscroll-contain rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_48px_-32px_rgba(15,23,42,0.45)] supports-[height:100dvh]:max-h-[calc(100dvh-112px)] sm:left-6 sm:right-6 lg:hidden'>
              <div className='space-y-4 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]'>
                {/* The language picker rides in the top row, not at the foot of
                 * the panel. Below the groups it was two screens down a list
                 * that scrolls — invisible unless you went looking for it — and
                 * once you got there it sat on the very bottom edge, which is
                 * where phone browsers park their own floating controls and the
                 * gesture bar. Up here it is on screen the moment the menu
                 * opens. */}
                <div className='flex items-stretch gap-2'>
                  <button
                    type='button'
                    onClick={() => {
                      handleBrandClick();
                      closeMenu();
                    }}
                    className='flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition-colors hover:bg-slate-100'>
                    <span className='relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl'>
                      <Image
                        src={CLUB_CONFIG.branding.logo.path}
                        alt={CLUB_CONFIG.display.logoAlt}
                        title={CLUB_CONFIG.display.logoAlt}
                        fill
                        sizes='44px'
                        className='object-contain p-1.5'
                      />
                    </span>

                    <span className='min-w-0'>
                      <span className='block truncate text-base font-semibold tracking-[-0.03em] text-slate-950'>
                        {CLUB_CONFIG.name}
                      </span>
                      <span className='block truncate text-[13px] font-medium text-slate-500'>
                        {t('brandTagline')}
                      </span>
                    </span>
                  </button>

                  <LanguageSwitcher
                    onLocaleChange={closeMenu}
                    className='shrink-0 rounded-2xl'
                  />
                </div>

                {/* Above the groups, not below them: the panel now scrolls, and
                 * the primary conversion should not be at the end of it. */}
                <Link
                  href={CLUB_CONFIG.website.signupUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  title={t('registerCta')}
                  onClick={() => {
                    trackRegisterClick('navbar');
                    closeMenu();
                  }}
                  className='inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 font-display text-sm font-bold tracking-tight text-ink shadow-[0_8px_18px_-10px_hsl(22_90%_45%/0.9)] transition-all duration-200 hover:bg-[#ea580c] active:scale-95'>
                  {t('registerCta')}
                  <ArrowRight className='size-4 shrink-0' />
                </Link>

                {/* Wer schon ein Konto hat: direkt zum Login, nicht durch den
                 * Einstieg der Registrierung. */}
                <Link
                  href={CLUB_CONFIG.website.loginUrl}
                  onClick={closeMenu}
                  className='inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50'>
                  {t('loginCta')}
                </Link>

                <NavSpotlight
                  variant='card'
                  active={spotlightActive}
                  onNavigate={closeMenu}
                />

                {/* Same taxonomy, same order and same labels as the footer
                 * columns: one grouped list instead of the flat run of
                 * seventeen pills the menu used to be. */}
                <div className='space-y-5'>
                  {siteLinkGroups.map((group) => (
                    <div key={group.labelKey}>
                      <p className='px-1 pb-2 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-slate-400'>
                        {t(`groups.${group.labelKey}`)}
                      </p>

                      <div className='overflow-hidden rounded-2xl border border-slate-200 bg-slate-50'>
                        {group.items.map((link) => {
                          const label = t(`items.${link.labelKey}`);
                          const active = isItemActive(link);

                          return (
                            <Link
                              key={link.ident}
                              href={link.href}
                              title={label}
                              target={link.external ? '_blank' : undefined}
                              rel={
                                link.external
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              aria-current={active ? 'page' : undefined}
                              onClick={() => {
                                // The only external entry is the live demo.
                                if (link.external) trackDemoClick('navbar');
                                closeMenu();
                              }}
                              className={cn(
                                'flex items-center justify-between gap-3 border-b border-slate-200/70 px-4 py-3 text-sm font-medium tracking-[-0.01em] transition-colors last:border-b-0',
                                link.external
                                  ? 'text-[#ea580c] hover:bg-orange-50'
                                  : active
                                    ? 'bg-slate-950 text-white'
                                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950',
                              )}>
                              <span className='inline-flex items-center gap-2'>
                                {link.external && (
                                  <span className='size-1.5 animate-pulse rounded-full bg-[#f97316]' />
                                )}
                                {label}
                              </span>
                              {link.external ? (
                                <ArrowUpRight className='size-4 shrink-0' />
                              ) : (
                                active && (
                                  <span className='size-2 shrink-0 rounded-full bg-white' />
                                )
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
