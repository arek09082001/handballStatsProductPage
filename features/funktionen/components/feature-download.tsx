'use client';

import { Download, FileText } from 'lucide-react';
import { Grain } from '@/features/landing-page/components/tactic';
import type { Feature } from '../data/features';

/**
 * A free download offered on a feature page — today only the printable
 * Wurfbild template on `/funktionen/wurfbilder`. Sits on paper right after the
 * overview: whoever searched for "wurfbild pdf" gets the file without
 * scrolling past the app, and the note says what Statix does instead.
 * @returns A JSX element with the download card, or nothing without a download.
 */
export default function FeatureDownload({ feature }: { feature: Feature }) {
  const download = feature.download;
  if (!download) return null;

  return (
    <section
      id='vorlage'
      className='relative w-full scroll-mt-24 overflow-hidden bg-paper py-14 md:py-16'>
      <Grain tone='paper' />
      <div className='relative mx-auto w-full max-w-4xl px-6 sm:px-10'>
        <div className='flex flex-col gap-6 rounded-2xl border border-ink/15 bg-paper-2 p-6 sm:flex-row sm:items-center sm:p-8'>
          <span
            aria-hidden='true'
            className='flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary'>
            <FileText className='size-7' />
          </span>
          <div className='min-w-0 flex-1'>
            <h2 className='font-display text-2xl font-extrabold tracking-tight text-ink'>
              {download.title}
            </h2>
            <p className='mt-2 max-w-[62ch] text-[15px] leading-7 text-ink/75'>
              {download.body}
            </p>
            <p className='mt-2 max-w-[62ch] text-sm leading-6 text-ink/60'>
              {download.note}
            </p>
          </div>
          <a
            href={download.href}
            download
            className='inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-display text-[15px] font-bold tracking-tight text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2'>
            <Download className='size-4' aria-hidden />
            {download.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
