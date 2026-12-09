'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import { GripVertical, Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import { cn } from '@/lib/utils';
import type { Catalog, CatalogItem, CatalogNotes } from '../lib/catalog';
import { LIMITS, interpretPenalty } from '../lib/catalog';

/**
 * Inline field: reads as print until it is touched. A faint dashed rule on
 * hover says "editable", focus gets a real ring — never a bare outline-none.
 */
const inline =
  'w-full min-w-0 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-ink outline-none transition-colors placeholder:text-ink/40 hover:border-dashed hover:border-ink/25 focus:border-primary focus:bg-[hsl(40_60%_97%)] focus:ring-2 focus:ring-primary/25';

const iconButton =
  'grid size-11 shrink-0 place-items-center rounded-lg text-ink/45 transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

export interface SheetHandlers {
  setTeamName: (value: string) => void;
  setSeason: (value: string) => void;
  setNotes: (patch: Partial<CatalogNotes>) => void;
  renameCategory: (categoryId: string, name: string) => void;
  removeCategory: (categoryId: string) => void;
  addCategory: () => void;
  addItem: (categoryId: string, afterIndex?: number) => void;
  changeItem: (
    categoryId: string,
    itemId: string,
    patch: Partial<CatalogItem>,
  ) => void;
  /** Tidies the fine once the field is left: "3" becomes "3,00 €". */
  normalizePenalty: (categoryId: string, itemId: string) => void;
  removeItem: (
    categoryId: string,
    itemId: string,
    focusAfter?: 'previous',
  ) => void;
}

interface CatalogSheetProps {
  catalog: Catalog;
  handlers: SheetHandlers;
  kicker: string;
}

/**
 * The catalogue as the sheet it will become — the same order, the same dotted
 * leader between line and fine, the same note box and credit as the PDF. What
 * a coach edits here is what prints, so there is no preview step to keep in
 * sync. Lines and categories move by their grip (mouse, touch or keyboard:
 * space, arrows, space).
 * @returns A JSX element rendering the editable sheet.
 */
export default function CatalogSheet({
  catalog,
  handlers,
  kicker,
}: CatalogSheetProps) {
  const t = useTranslations('fineCatalogPage.generator');

  return (
    <div
      role='group'
      aria-label={t('sheetLabel')}
      className='relative rounded-[1.1rem] bg-white px-3 pb-6 pt-7 text-ink shadow-[0_2px_0_hsl(0_0%_0%/0.15),0_30px_60px_-30px_hsl(0_0%_0%/0.75)] sm:px-9 sm:pb-9 sm:pt-10'>
      {/* Two magnets hold the sheet to the board. */}
      {['left-6', 'right-6'].map((side) => (
        <span
          key={side}
          aria-hidden
          className={cn(
            'absolute -top-2.5 size-5 rounded-full ring-1 ring-black/15',
            side,
          )}
          style={{
            background:
              'radial-gradient(120% 120% at 32% 26%, hsl(22 96% 64%), hsl(22 92% 54%) 62%, hsl(22 90% 48%))',
            boxShadow: '0 4px 8px -3px hsl(222 30% 10% / 0.6)',
          }}
        />
      ))}

      {/* Header: what the PDF's header is. */}
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1'>
          <p className='px-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[hsl(22_85%_34%)]'>
            {kicker}
          </p>
          <label htmlFor='sk-team' className='sr-only'>
            {t('teamNameLabel')}
          </label>
          <GrowingField
            id='sk-team'
            value={catalog.teamName}
            placeholder={t('teamNamePlaceholder')}
            onChange={handlers.setTeamName}
            onKeyDown={(event) => {
              if (event.key === 'Enter')
                document.getElementById('sk-season')?.focus();
            }}
            className='mt-0.5 w-full font-display text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-[2.1rem]'
          />
          <div className='mt-0.5 flex items-center text-[15px] text-ink/65'>
            <label htmlFor='sk-season' className='pl-1.5'>
              {t('seasonLabel')}
            </label>
            <input
              id='sk-season'
              value={catalog.season}
              maxLength={20}
              placeholder={t('seasonPlaceholder')}
              onChange={(event) => handlers.setSeason(event.target.value)}
              className={cn(inline, 'ml-0.5 w-32 tabular-nums text-ink/80')}
            />
          </div>
        </div>
        <Image
          src='/statixLogo.png'
          alt='Statix'
          width={500}
          height={225}
          className='mt-1 h-auto w-20 shrink-0 sm:w-28'
        />
      </div>
      <span
        aria-hidden
        className='mx-1.5 mt-3 block h-[5px] w-28 rounded-full bg-primary'
      />

      <p className='mx-1.5 mt-5 rounded-lg bg-[hsl(40_33%_96%)] px-3 py-2 text-[14px] leading-6 text-ink/70'>
        {t('editHint')} <span className='text-ink/55'>{t('penaltyHint')}</span>
      </p>

      {/* Categories, reorderable. */}
      <Droppable droppableId='categories' type='CATEGORY'>
        {(listProvided) => (
          <div
            ref={listProvided.innerRef}
            {...listProvided.droppableProps}
            className='mt-4'>
            {catalog.categories.map((category, categoryIndex) => {
              const categoryName = category.name.trim() || t('newCategoryName');
              return (
                <Draggable
                  key={category.id}
                  draggableId={category.id}
                  index={categoryIndex}>
                  {(catProvided, catSnapshot) => (
                    <section
                      ref={catProvided.innerRef}
                      {...catProvided.draggableProps}
                      id={`sk-section-${category.id}`}
                      aria-label={categoryName}
                      className={cn(
                        'scroll-mt-28 rounded-xl bg-white pt-4',
                        catSnapshot.isDragging &&
                          'shadow-2xl ring-2 ring-primary',
                      )}>
                      <div className='flex items-center gap-1 border-b-2 border-ink pb-1'>
                        <div
                          {...catProvided.dragHandleProps}
                          aria-label={t('moveCategory', { name: categoryName })}
                          className={cn(
                            iconButton,
                            'size-9 cursor-grab active:cursor-grabbing',
                          )}>
                          <GripVertical aria-hidden className='size-5' />
                        </div>
                        <label
                          htmlFor={`sk-c-${category.id}`}
                          className='sr-only'>
                          {t('categoryNameLabel')}
                        </label>
                        <input
                          id={`sk-c-${category.id}`}
                          value={category.name}
                          maxLength={LIMITS.text}
                          placeholder={t('newCategoryName')}
                          onChange={(event) =>
                            handlers.renameCategory(
                              category.id,
                              event.target.value,
                            )
                          }
                          className={cn(
                            inline,
                            'font-display text-[1.2rem] font-extrabold tracking-[-0.02em]',
                          )}
                        />
                        <span
                          aria-hidden
                          className='rounded-full bg-ink/[0.06] px-2 py-0.5 text-[13px] font-semibold tabular-nums text-ink/60'>
                          {category.items.length}
                        </span>
                        <button
                          type='button'
                          onClick={() => handlers.removeCategory(category.id)}
                          aria-label={t('removeCategory', {
                            name: categoryName,
                          })}
                          title={t('removeCategory', { name: categoryName })}
                          className={cn(iconButton, 'size-9')}>
                          <X aria-hidden className='size-4' />
                        </button>
                      </div>

                      <Droppable droppableId={category.id} type='ITEM'>
                        {(itemsProvided, itemsSnapshot) => (
                          <ul
                            ref={itemsProvided.innerRef}
                            {...itemsProvided.droppableProps}
                            className={cn(
                              'min-h-12 rounded-b-lg transition-colors',
                              itemsSnapshot.isDraggingOver &&
                                'bg-primary/[0.06]',
                            )}>
                            {category.items.length === 0 &&
                            !itemsSnapshot.isDraggingOver ? (
                              <li className='px-3 py-3 text-[14px] text-ink/50'>
                                {t('emptyCategory')}
                              </li>
                            ) : null}
                            {category.items.map((item, itemIndex) => (
                              <SheetRow
                                key={item.id}
                                item={item}
                                index={itemIndex}
                                categoryId={category.id}
                                categoryName={categoryName}
                                handlers={handlers}
                              />
                            ))}
                            {itemsProvided.placeholder}
                          </ul>
                        )}
                      </Droppable>

                      {category.items.length < LIMITS.itemsPerCategory ? (
                        <button
                          id={`sk-add-${category.id}`}
                          type='button'
                          onClick={() => handlers.addItem(category.id)}
                          aria-label={t('addItemTo', {
                            category: categoryName,
                          })}
                          className='mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[14px] font-semibold text-[hsl(22_85%_34%)] transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
                          <Plus aria-hidden className='size-4' />
                          {t('addItem')}
                        </button>
                      ) : null}
                    </section>
                  )}
                </Draggable>
              );
            })}
            {listProvided.placeholder}
          </div>
        )}
      </Droppable>

      {catalog.categories.length < LIMITS.categories ? (
        <button
          id='sk-add-category'
          type='button'
          onClick={handlers.addCategory}
          className='mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/20 text-[15px] font-semibold text-ink/70 transition-colors hover:border-ink/45 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'>
          <Plus aria-hidden className='size-4' />
          {t('addCategory')}
        </button>
      ) : null}

      {/* Notes — the box at the foot of the PDF. */}
      <div className='mt-7 grid gap-x-6 gap-y-2 rounded-xl border-l-[5px] border-primary bg-[hsl(38_30%_94%)] px-3 py-3 sm:grid-cols-2 sm:px-5 sm:py-4'>
        <NoteField
          id='sk-due'
          label={t('notesDue')}
          placeholder={t('notesDuePlaceholder')}
          value={catalog.notes.due}
          onChange={(due) => handlers.setNotes({ due })}
        />
        <NoteField
          id='sk-treasurer'
          label={t('notesTreasurer')}
          placeholder={t('notesTreasurerPlaceholder')}
          value={catalog.notes.treasurer}
          onChange={(treasurer) => handlers.setNotes({ treasurer })}
        />
        <div className='sm:col-span-2'>
          <NoteField
            id='sk-extra'
            label={t('notesExtra')}
            placeholder={t('notesExtraPlaceholder')}
            value={catalog.notes.extra}
            multiline
            onChange={(extra) => handlers.setNotes({ extra })}
          />
        </div>
      </div>

      <p className='mx-1.5 mt-6 border-t border-ink/10 pt-3 text-[13px] font-semibold text-ink/50'>
        {t('sheetFooter')}
      </p>
    </div>
  );
}

interface SheetRowProps {
  item: CatalogItem;
  index: number;
  categoryId: string;
  categoryName: string;
  handlers: SheetHandlers;
}

/**
 * One line: grip, name, dotted leader, fine, delete. On a phone the fine
 * drops under the name; from `sm` up it sits on the right like in print.
 * Enter in the name jumps to the fine, Enter in the fine opens the next line,
 * Backspace in an empty line removes it — a catalogue types like a list.
 */
function SheetRow({
  item,
  index,
  categoryId,
  categoryName,
  handlers,
}: SheetRowProps) {
  const t = useTranslations('fineCatalogPage.generator');
  const name = item.label.trim() || t('unnamedItem');
  const penalty = interpretPenalty(item.penalty);
  const isTask = penalty.cents === null && penalty.task !== '';

  return (
    <Draggable draggableId={item.id} index={index}>
      {(provided, snapshot) => (
        <li
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={cn(
            'group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-1 border-b border-ink/[0.07] py-1 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]',
            index % 2 === 1 && 'bg-[hsl(38_30%_96%)]',
            snapshot.isDragging &&
              'rounded-lg border-transparent bg-white shadow-[0_18px_40px_-16px_hsl(222_30%_15%/0.55)] ring-2 ring-primary',
          )}>
          <div
            {...provided.dragHandleProps}
            aria-label={t('moveItem', { name })}
            className={cn(
              iconButton,
              'row-span-2 size-10 cursor-grab text-ink/30 active:cursor-grabbing sm:row-span-1',
            )}>
            <GripVertical aria-hidden className='size-[18px]' />
          </div>

          <div className='flex min-w-0 items-center'>
            <label htmlFor={`sk-l-${item.id}`} className='sr-only'>
              {t('itemLabelAria', {
                position: index + 1,
                category: categoryName,
              })}
            </label>
            <GrowingField
              id={`sk-l-${item.id}`}
              value={item.label}
              placeholder={t('itemPlaceholder')}
              onChange={(label) =>
                handlers.changeItem(categoryId, item.id, { label })
              }
              onKeyDown={(event) => {
                if (event.key === 'Enter')
                  document.getElementById(`sk-p-${item.id}`)?.focus();
                if (event.key === 'Backspace' && !item.label && !item.penalty) {
                  event.preventDefault();
                  handlers.removeItem(categoryId, item.id, 'previous');
                }
              }}
              className='w-full text-[15px] leading-6 sm:w-auto sm:max-w-full sm:text-base sm:[field-sizing:content]'
            />
            {/* The leader, as on the printed sheet. */}
            <span
              aria-hidden
              className='mx-1 hidden h-px min-w-6 flex-1 border-b-2 border-dotted border-ink/20 sm:block'
            />
          </div>

          <div className='col-start-2 row-start-2 sm:col-start-auto sm:row-start-auto'>
            <label htmlFor={`sk-p-${item.id}`} className='sr-only'>
              {t('penaltyAria', { name })}
            </label>
            <input
              id={`sk-p-${item.id}`}
              value={item.penalty}
              maxLength={LIMITS.penalty}
              placeholder={t('penaltyPlaceholder')}
              onChange={(event) =>
                handlers.changeItem(categoryId, item.id, {
                  penalty: event.target.value,
                })
              }
              onBlur={() => handlers.normalizePenalty(categoryId, item.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  handlers.addItem(categoryId, index);
                }
              }}
              size={Math.max(item.penalty.length, 7) + 1}
              className={cn(
                inline,
                'text-[14px] font-semibold tabular-nums sm:w-auto sm:min-w-[5rem] sm:[field-sizing:content] sm:max-w-[22rem] sm:text-right sm:text-base',
                isTask ? 'font-medium text-ink/80' : 'text-ink',
              )}
            />
          </div>

          <button
            type='button'
            onClick={() => handlers.removeItem(categoryId, item.id)}
            aria-label={t('removeItem', { name })}
            title={t('removeItem', { name })}
            className={cn(
              iconButton,
              'row-span-2 size-10 sm:row-span-1 sm:opacity-40 sm:group-hover:opacity-100 sm:focus-visible:opacity-100',
            )}>
            <X aria-hidden className='size-4' />
          </button>
        </li>
      )}
    </Draggable>
  );
}

interface NoteFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  multiline?: boolean;
  onChange: (value: string) => void;
}

function NoteField({
  id,
  label,
  placeholder,
  value,
  multiline,
  onChange,
}: NoteFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className='block px-1.5 text-[13px] font-semibold text-[hsl(22_85%_34%)]'>
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          rows={2}
          maxLength={LIMITS.note}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={cn(inline, 'resize-y text-[15px] leading-6')}
        />
      ) : (
        <input
          id={id}
          value={value}
          maxLength={LIMITS.text}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={cn(inline, 'text-[15px]')}
        />
      )}
    </div>
  );
}

interface GrowingFieldProps {
  id: string;
  value: string;
  placeholder: string;
  className?: string;
  onChange: (value: string) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}

/**
 * A one-line text that wraps instead of being cut off: a textarea that grows
 * with its content. Line breaks are not part of a catalogue line, so Enter is
 * left to `onKeyDown` and pasted breaks become spaces. From `sm` up it is as
 * wide as its text (`field-sizing`, with `cols` as the fallback), so the
 * dotted leader starts where the words end.
 */
function GrowingField({
  id,
  value,
  placeholder,
  className,
  onChange,
  onKeyDown,
}: GrowingFieldProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.style.height = 'auto';
    element.style.height = `${element.scrollHeight}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      id={id}
      rows={1}
      cols={Math.max(value.length, placeholder.length) + 1}
      value={value}
      maxLength={LIMITS.text}
      autoComplete='off'
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value.replace(/\n/g, ' '))}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.preventDefault();
        onKeyDown?.(event);
      }}
      className={cn(inline, 'block resize-none overflow-hidden', className)}
    />
  );
}
