'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Loader2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import {
  DragDropContext,
  type DropResult,
  type ResponderProvided,
} from '@hello-pangea/dnd';
import { DEFAULT_LOCALE, getHtmlLang, isAppLocale } from '@/i18n/config';
import { trackFineCatalogDownload } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import {
  BoardKicker,
  CourtDiagram,
  Grain,
  MarkerUnderline,
} from '@/features/landing-page/components/tactic';
import {
  CATALOG_TEMPLATES,
  DEFAULT_TEMPLATE_ID,
  type TemplateId,
} from '../data/catalog-content';
import {
  type Catalog,
  type CatalogItem,
  type CatalogNotes,
  type Suggestion,
  type TemplateCopy,
  LIMITS,
  catalogStats,
  createCatalog,
  createCategory,
  createItem,
  formatEuro,
  interpretPenalty,
  moveInList,
  moveItem,
  parseDraft,
  pdfFileName,
  penaltyText,
  suggestions as findSuggestions,
} from '../lib/catalog';
import type { PdfCopy } from '../lib/catalog-pdf';
import CatalogSheet, { type SheetHandlers } from './catalog-sheet';
import CatalogOverview, { type ExportStatus } from './catalog-overview';

const DRAFT_KEY = 'statix:strafenkatalog:v2';

/**
 * The generator as one board: headline, template chips, the sheet pinned to
 * the court with everything editable in place, and the overview beside it.
 *
 * Nothing asks for confirmation. Deleting a line, a category or swapping the
 * template is instant and comes with an undo in the toast — a coach should be
 * able to try a template and come back, not be interrogated before.
 *
 * State lives here and, as a draft, in this browser's storage. Nothing is
 * sent anywhere; the PDF is built in the browser (`lib/export-pdf.ts`).
 * @returns A JSX element rendering the fine-catalogue generator.
 */
export default function CatalogStudio() {
  const t = useTranslations('fineCatalogPage');
  const tg = useTranslations('fineCatalogPage.generator');
  const locale = useLocale();
  const htmlLang = getHtmlLang(isAppLocale(locale) ? locale : DEFAULT_LOCALE);

  const copy = useMemo<TemplateCopy>(
    () => ({
      categories: t.raw('categories') as Record<string, string>,
      items: t.raw('items') as Record<string, string>,
      tasks: t.raw('tasks') as Record<string, string>,
      or: t('pdf.or'),
    }),
    [t],
  );

  const [catalog, setCatalog] = useState<Catalog>(() =>
    createCatalog(DEFAULT_TEMPLATE_ID, copy, htmlLang),
  );
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<ExportStatus>({ tone: 'idle' });
  const [focusTarget, setFocusTarget] = useState<string | null>(null);
  const [inSection, setInSection] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [panelButtonVisible, setPanelButtonVisible] = useState(true);
  const restored = useRef(false);
  const lastLang = useRef(htmlLang);
  const sectionRef = useRef<HTMLElement>(null);
  const catalogRef = useRef(catalog);
  useEffect(() => {
    catalogRef.current = catalog;
  }, [catalog]);

  // Restore a draft once, after hydration.
  useEffect(() => {
    setMounted(true);
    try {
      const draft = parseDraft(window.localStorage.getItem(DRAFT_KEY));
      if (draft) {
        setCatalog(draft);
        setDirty(true);
      }
    } catch {
      // Storage blocked (private mode, settings): start from the template.
    }
    restored.current = true;
  }, []);

  // Keep the draft — only after the restore has run, so the server default
  // never overwrites a draft that has not been read yet.
  useEffect(() => {
    if (!restored.current) return;
    try {
      if (dirty)
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify(catalog));
      else window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      // A full or blocked storage only costs the draft, never the editor.
    }
  }, [catalog, dirty]);

  // An untouched template follows a language switch.
  useEffect(() => {
    if (lastLang.current === htmlLang) return;
    lastLang.current = htmlLang;
    if (!dirty)
      setCatalog((current) =>
        createCatalog(current.templateId, copy, htmlLang),
      );
  }, [htmlLang, copy, dirty]);

  useEffect(() => {
    if (!focusTarget) return;
    const element = document.getElementById(focusTarget);
    element?.focus();
    if (element instanceof HTMLInputElement) element.select();
    setFocusTarget(null);
  }, [focusTarget]);

  // The phone's download bar shows only while the generator is on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInSection(entry.isIntersecting),
      {
        rootMargin: '-35% 0px -10% 0px',
      },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // …and only while the panel's own download button is out of sight, so the
  // action is always one click away but never shown twice.
  useEffect(() => {
    const button = document.getElementById('sk-download');
    if (!button || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setPanelButtonVisible(entry.isIntersecting),
      { threshold: 0.9 },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, []);
  const barVisible = inSection && !panelButtonVisible;

  const update = useCallback((recipe: (current: Catalog) => Catalog) => {
    setCatalog(recipe);
    setDirty(true);
    setStatus((current) =>
      current.tone === 'busy' ? current : { tone: 'idle' },
    );
  }, []);

  /** Applies a destructive change and offers to take it back. */
  const withUndo = useCallback(
    (message: string, recipe: (current: Catalog) => Catalog) => {
      const before = catalogRef.current;
      update(recipe);
      toast(message, {
        action: {
          label: tg('undo'),
          onClick: () => {
            setCatalog(before);
            setDirty(true);
          },
        },
        duration: 6000,
      });
    },
    [tg, update],
  );

  const mapCategory = (
    categoryId: string,
    recipe: (items: CatalogItem[]) => CatalogItem[],
  ) =>
    update((current) => ({
      ...current,
      categories: current.categories.map((category) =>
        category.id === categoryId
          ? { ...category, items: recipe(category.items) }
          : category,
      ),
    }));

  const handlers: SheetHandlers = {
    setTeamName: (teamName) => update((current) => ({ ...current, teamName })),
    setSeason: (season) => update((current) => ({ ...current, season })),
    setNotes: (patch: Partial<CatalogNotes>) =>
      update((current) => ({
        ...current,
        notes: { ...current.notes, ...patch },
      })),
    renameCategory: (categoryId, name) =>
      update((current) => ({
        ...current,
        categories: current.categories.map((category) =>
          category.id === categoryId ? { ...category, name } : category,
        ),
      })),
    removeCategory: (categoryId) => {
      const category = catalog.categories.find(
        (entry) => entry.id === categoryId,
      );
      if (!category) return;
      withUndo(
        tg('removedCategory', {
          name: category.name.trim() || tg('newCategoryName'),
        }),
        (current) => ({
          ...current,
          categories: current.categories.filter(
            (entry) => entry.id !== categoryId,
          ),
        }),
      );
      setFocusTarget('sk-add-category');
    },
    addCategory: () => {
      const category = createCategory(tg('newCategoryName'));
      update((current) => ({
        ...current,
        categories: [...current.categories, category],
      }));
      setFocusTarget(`sk-c-${category.id}`);
    },
    addItem: (categoryId, afterIndex) => {
      const category = catalog.categories.find(
        (entry) => entry.id === categoryId,
      );
      if (!category || category.items.length >= LIMITS.itemsPerCategory) return;
      const item = createItem();
      mapCategory(categoryId, (items) => {
        const next = items.slice();
        next.splice(
          afterIndex === undefined ? next.length : afterIndex + 1,
          0,
          item,
        );
        return next;
      });
      setFocusTarget(`sk-l-${item.id}`);
    },
    changeItem: (categoryId, itemId, patch) =>
      mapCategory(categoryId, (items) =>
        items.map((item) =>
          item.id === itemId ? { ...item, ...patch } : item,
        ),
      ),
    normalizePenalty: (categoryId, itemId) => {
      const item = catalog.categories
        .find((category) => category.id === categoryId)
        ?.items.find((line) => line.id === itemId);
      if (!item || interpretPenalty(item.penalty).cents === null) return;
      const tidy = penaltyText(item, htmlLang, copy.or);
      if (tidy && tidy !== item.penalty)
        mapCategory(categoryId, (items) =>
          items.map((line) =>
            line.id === itemId ? { ...line, penalty: tidy } : line,
          ),
        );
    },
    removeItem: (categoryId, itemId, focusAfter) => {
      const category = catalog.categories.find(
        (entry) => entry.id === categoryId,
      );
      const index =
        category?.items.findIndex((item) => item.id === itemId) ?? -1;
      if (!category || index < 0) return;
      const item = category.items[index];
      const recipe = (current: Catalog) => ({
        ...current,
        categories: current.categories.map((entry) =>
          entry.id === categoryId
            ? {
                ...entry,
                items: entry.items.filter((line) => line.id !== itemId),
              }
            : entry,
        ),
      });
      if (item.label.trim() || item.penalty.trim()) {
        withUndo(
          tg('removedItem', { name: item.label.trim() || tg('unnamedItem') }),
          recipe,
        );
      } else {
        update(recipe);
      }
      const previous = category.items[index - 1];
      setFocusTarget(
        focusAfter === 'previous' && previous
          ? `sk-p-${previous.id}`
          : `sk-add-${categoryId}`,
      );
    },
  };

  const chooseTemplate = (id: TemplateId) => {
    if (id === catalog.templateId && !dirty) return;
    const name = tg(`templates.${id}.label`);
    const apply = (current: Catalog): Catalog => ({
      ...createCatalog(id, copy, htmlLang),
      teamName: current.teamName,
      season: current.season,
      notes: current.notes,
    });
    if (dirty) {
      withUndo(tg('templateApplied', { name }), apply);
    } else {
      setCatalog(apply);
    }
    setDirty(false);
  };

  const reset = () => {
    withUndo(tg('resetDone'), (current) =>
      createCatalog(current.templateId, copy, htmlLang),
    );
    setDirty(false);
  };

  const addSuggestion = (suggestion: Suggestion) => {
    const targetName = copy.categories[suggestion.categoryId];
    const item = createItem(suggestion.label, suggestion.penalty);
    update((current) => {
      if (current.categories.length === 0) {
        return {
          ...current,
          categories: [{ ...createCategory(targetName), items: [item] }],
        };
      }
      const target =
        current.categories.find(
          (category) => category.name.trim() === targetName,
        ) ?? current.categories[current.categories.length - 1];
      return {
        ...current,
        categories: current.categories.map((category) =>
          category.id === target.id
            ? { ...category, items: [...category.items, item] }
            : category,
        ),
      };
    });
    toast(tg('addedSuggestion', { name: suggestion.label }), {
      duration: 2500,
    });
  };

  // ── Drag and drop ──────────────────────────────────────────────────────
  const itemName = (draggableId: string) =>
    catalog.categories
      .flatMap((c) => c.items)
      .find((item) => item.id === draggableId)?.label ||
    catalog.categories.find((c) => c.id === draggableId)?.name ||
    tg('unnamedItem');

  const onDragStart = (
    start: { draggableId: string },
    provided: ResponderProvided,
  ) => provided.announce(tg('dragLift', { name: itemName(start.draggableId) }));

  const onDragUpdate = (
    change: { destination?: { index: number } | null },
    provided: ResponderProvided,
  ) => {
    if (change.destination)
      provided.announce(
        tg('dragMove', { position: change.destination.index + 1 }),
      );
  };

  const onDragEnd = (result: DropResult, provided: ResponderProvided) => {
    const { source, destination, type } = result;
    if (!destination) {
      provided.announce(tg('dragCancel'));
      return;
    }
    provided.announce(tg('dragDrop', { position: destination.index + 1 }));
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
    if (type === 'CATEGORY') {
      update((current) => ({
        ...current,
        categories: moveInList(
          current.categories,
          source.index,
          destination.index,
        ),
      }));
      return;
    }
    update((current) =>
      moveItem(
        current,
        { categoryId: source.droppableId, index: source.index },
        { categoryId: destination.droppableId, index: destination.index },
      ),
    );
  };

  // ── Overview numbers ───────────────────────────────────────────────────
  const stats = catalogStats(catalog);
  const range =
    stats.minCents === null || stats.maxCents === null
      ? tg('statNone')
      : stats.minCents === stats.maxCents
        ? formatEuro(stats.minCents, htmlLang)
        : `${formatEuro(stats.minCents, htmlLang).replace(/\s?€|€\s?/, '')}–${formatEuro(stats.maxCents, htmlLang)}`;
  const suggestionList = findSuggestions(catalog, copy, htmlLang);

  // ── Export ─────────────────────────────────────────────────────────────
  const download = async () => {
    if (stats.items === 0) {
      setStatus({ tone: 'error', reason: 'empty' });
      return;
    }
    setStatus({ tone: 'busy' });
    const season = catalog.season.trim();
    const pdfCopy: PdfCopy = {
      kicker: t('pdf.kicker'),
      untitledTeam: t('pdf.untitledTeam'),
      seasonLine: season ? t('pdf.seasonLine', { season }) : '',
      or: t('pdf.or'),
      dueLabel: t('pdf.dueLabel'),
      treasurerLabel: t('pdf.treasurerLabel'),
      notesLabel: t('pdf.notesLabel'),
      footerCredit: t('pdf.footerCredit'),
      footerApp: t('pdf.footerApp'),
      page: (page, total) => t('pdf.page', { page, total }),
    };
    const file = pdfFileName(t('pdf.fileBase'), catalog.teamName);
    try {
      const { downloadCatalogPdf } = await import('../lib/export-pdf');
      await downloadCatalogPdf(catalog, pdfCopy, htmlLang, file);
      setStatus({ tone: 'done', file });
      trackFineCatalogDownload(catalog.templateId);
    } catch {
      setStatus({ tone: 'error', reason: 'failed' });
    }
  };

  const facts = t.raw('hero.facts') as string[];

  // Rendered into <body>: an ancestor of the page sets its own containing
  // block, which would pin a `fixed` bar to the page instead of the screen.
  const bar = (
    <>
      {/* The one action stays in reach while editing: a bar on the phone,
          a floating pill on wide screens. */}
      <div
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-chalk/10 bg-court-2/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-chalk shadow-[0_-12px_30px_-18px_hsl(0_0%_0%/0.8)] backdrop-blur-sm transition-transform duration-300 motion-reduce:transition-none lg:inset-x-auto lg:bottom-6 lg:right-6 lg:rounded-2xl lg:border lg:pb-3',
          barVisible
            ? 'translate-y-0'
            : 'pointer-events-none translate-y-[calc(100%+2rem)]',
        )}
        aria-hidden={!barVisible}>
        <div className='mx-auto flex max-w-xl items-center gap-3'>
          <p className='min-w-0 flex-1 truncate text-[14px] font-semibold tabular-nums text-chalk/85'>
            {tg('summaryCount', { count: stats.items })}
          </p>
          <button
            type='button'
            onClick={download}
            tabIndex={barVisible ? 0 : -1}
            disabled={status.tone === 'busy'}
            className='inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk disabled:opacity-80'>
            {status.tone === 'busy' ? (
              <Loader2
                aria-hidden
                className='size-5 animate-spin motion-reduce:animate-none'
              />
            ) : (
              <Download aria-hidden className='size-5' />
            )}
            {tg('downloadCta')}
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <section
        ref={sectionRef}
        id='generator'
        aria-labelledby='strafenkatalog-title'
        className='relative isolate w-full overflow-clip bg-court pb-28 pt-28 text-chalk lg:pb-24 lg:pt-32'>
        <CourtDiagram
          variant='full'
          aria-hidden
          className='pointer-events-none absolute inset-x-0 top-40 mx-auto h-auto w-[140%] max-w-none -translate-x-[14%] text-chalk/[0.05] lg:w-full lg:max-w-6xl lg:translate-x-0'
        />
        <Grain tone='court' />

        <div className='relative mx-auto w-full max-w-6xl px-4 sm:px-8'>
          {/* Headline — short, because the tool is the answer. */}
          <BoardKicker color='chalk'>{t('hero.kicker')}</BoardKicker>
          <h1
            id='strafenkatalog-title'
            className='mt-4 max-w-3xl text-balance font-display text-[2.1rem] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[2.9rem]'>
            {t('hero.titleLead')}{' '}
            <span className='relative inline-block text-primary'>
              {t('hero.titleHighlight')}
              <MarkerUnderline color='marker' />
            </span>
          </h1>
          <p className='mt-4 max-w-[62ch] text-base leading-7 text-chalk/80 sm:text-[17px]'>
            {t('hero.lede')}
          </p>
          <ul className='mt-4 hidden flex-wrap gap-x-5 gap-y-1.5 sm:flex'>
            {facts.map((fact) => (
              <li
                key={fact}
                className='flex items-center gap-1.5 text-[14px] font-medium text-chalk/80'>
                <Check aria-hidden className='size-4 text-primary' />
                {fact}
              </li>
            ))}
          </ul>

          {/* Templates as one row of chips — a choice, not a page of cards. */}
          <div className='mt-8'>
            <p
              id='sk-templates'
              className='text-[13px] font-semibold uppercase tracking-wide text-chalk/60'>
              {tg('templateLegend')}
            </p>
            <div
              role='radiogroup'
              aria-labelledby='sk-templates'
              className='-mx-4 mt-2 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'>
              {CATALOG_TEMPLATES.map((template) => {
                const checked = template.id === catalog.templateId;
                return (
                  <label
                    key={template.id}
                    className={cn(
                      'relative flex min-h-11 shrink-0 cursor-pointer snap-start items-center rounded-full px-4 text-[15px] font-semibold transition-colors',
                      'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-chalk has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-court',
                      checked
                        ? 'bg-primary text-ink'
                        : 'bg-chalk/[0.08] text-chalk/85 ring-1 ring-chalk/15 hover:bg-chalk/[0.14] hover:text-chalk',
                    )}>
                    <input
                      type='radio'
                      name='sk-template'
                      value={template.id}
                      checked={checked}
                      onChange={() => chooseTemplate(template.id)}
                      className='sr-only'
                    />
                    {tg(`templates.${template.id}.label`)}
                  </label>
                );
              })}
            </div>
            <p
              aria-live='polite'
              className='mt-2 min-h-6 text-[14px] text-chalk/70'>
              {tg(`templates.${catalog.templateId}.description`)}
            </p>
          </div>

          <DragDropContext
            onDragStart={onDragStart}
            onDragUpdate={onDragUpdate}
            onDragEnd={onDragEnd}
            dragHandleUsageInstructions={tg('dragInstructions')}>
            <div className='mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start'>
              <CatalogSheet
                catalog={catalog}
                handlers={handlers}
                kicker={t('pdf.kicker')}
              />
              <aside
                aria-label={tg('overviewTitle')}
                className='lg:sticky lg:top-28'>
                <CatalogOverview
                  catalog={catalog}
                  stats={stats}
                  range={range}
                  suggestions={suggestionList}
                  status={status}
                  onDownload={download}
                  onAddSuggestion={addSuggestion}
                  onReset={reset}
                />
              </aside>
            </div>
          </DragDropContext>
        </div>
      </section>
      {mounted ? createPortal(bar, document.body) : null}
    </>
  );
}
