import {
  CATALOG_TEMPLATES,
  type CategoryId,
  type TemplateId,
  type TemplateItem,
} from '../data/catalog-content';

/**
 * One line of the catalogue. The fine is one free text field — "5", "2,50 €",
 * "Bälle aufpumpen" or "0,50 oder Kuchen" — read by {@link interpretPenalty},
 * so a coach never has to pick a mode before typing.
 */
export interface CatalogItem {
  id: string;
  label: string;
  penalty: string;
}

export interface CatalogCategory {
  id: string;
  name: string;
  items: CatalogItem[];
}

export interface CatalogNotes {
  due: string;
  treasurer: string;
  extra: string;
}

export interface Catalog {
  templateId: TemplateId;
  teamName: string;
  season: string;
  categories: CatalogCategory[];
  notes: CatalogNotes;
}

/** The translated words a template is filled with. */
export interface TemplateCopy {
  categories: Record<string, string>;
  items: Record<string, string>;
  tasks: Record<string, string>;
  /** The word between an amount and a task, e.g. "oder". */
  or: string;
}

/** Limits that keep a pasted novel out of a one-page handout. */
export const LIMITS = {
  text: 80,
  penalty: 80,
  note: 400,
  categories: 12,
  itemsPerCategory: 40,
} as const;

let counter = 0;

/**
 * Id for lines and categories added in the browser. Template lines get
 * positional ids instead (see {@link createCatalog}), so the server render and
 * the first client render agree — the drag-and-drop ids are in the markup.
 */
export function createId(prefix: string): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter.toString(36)}`;
}

/**
 * Reads a euro amount as a coach types it — "2,50", "2.5", "2 €", "€2.50",
 * "10" — and returns cents. Empty, negative or unreadable input gives `null`.
 */
export function parseAmount(value: string): number | null {
  const cleaned = value.replace(/€|eur(o)?/gi, '').replace(/\s/g, '');
  if (cleaned === '') return null;
  // Whichever separator comes last is the decimal one: "1.234,50" and
  // "1,234.50" are both 1234.50; a lone comma is decimal ("2,5" → 2.5).
  const decimalIsComma = cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.');
  const normalized = decimalIsComma
    ? cleaned.replace(/\./g, '').replace(',', '.')
    : cleaned.replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const cents = Math.round(Number(normalized) * 100);
  return Number.isFinite(cents) && cents >= 0 && cents <= 10_000_000
    ? cents
    : null;
}

/** Words that join an amount and a task, in every language of the site. */
const OR_WORDS = ['oder', 'or', 'o', 'ou', 'albo', 'lub'];
const PENALTY_PATTERN = new RegExp(
  String.raw`^(€\s*)?(\d[\d.,]*)\s*(€|eur(?:o)?)?\s*(?:(?:${OR_WORDS.join('|')}|/|\+)\s+(.+))?$`,
  'i',
);

export interface Penalty {
  cents: number | null;
  task: string;
}

/**
 * Splits the fine field into money and task. "5" and "2,50 €" are amounts,
 * "0,50 oder Kuchen" is both, anything else — "10 Liegestütze" included — is
 * a task, printed as typed.
 */
export function interpretPenalty(text: string): Penalty {
  const value = text.trim();
  if (!value) return { cents: null, task: '' };
  const match = PENALTY_PATTERN.exec(value);
  if (match) {
    const cents = parseAmount(match[2]);
    if (cents !== null) return { cents, task: (match[4] ?? '').trim() };
  }
  return { cents: null, task: value };
}

/** Formats cents as euros for display and print, e.g. "2,50 €". */
export function formatEuro(cents: number, htmlLang: string): string {
  return new Intl.NumberFormat(htmlLang, {
    style: 'currency',
    currency: 'EUR',
  })
    .format(cents / 100)
    .replace(/ | /g, ' ');
}

/**
 * What a line costs, as printed: "5,00 €", "Bälle aufpumpen" or
 * "0,50 € oder Bälle aufpumpen". `null` when the field is empty.
 */
export function penaltyText(
  item: Pick<CatalogItem, 'penalty'>,
  htmlLang: string,
  orWord: string,
): string | null {
  const { cents, task } = interpretPenalty(item.penalty);
  const money = cents === null ? null : formatEuro(cents, htmlLang);
  if (money && task) return `${money} ${orWord} ${task}`;
  return money ?? (task || null);
}

function templatePenalty(
  item: TemplateItem,
  copy: TemplateCopy,
  htmlLang: string,
): string {
  const money =
    item.cents !== undefined ? formatEuro(item.cents, htmlLang) : null;
  const task = item.mode === 'amount' ? '' : (copy.tasks[item.id] ?? '');
  if (item.mode === 'both' && money && task)
    return `${money} ${copy.or} ${task}`;
  return item.mode === 'task' ? task : (money ?? '');
}

/** A catalogue filled from a template in the reader's language. */
export function createCatalog(
  templateId: TemplateId,
  copy: TemplateCopy,
  htmlLang: string,
): Catalog {
  const template =
    CATALOG_TEMPLATES.find((entry) => entry.id === templateId) ??
    CATALOG_TEMPLATES[0];

  return {
    templateId: template.id,
    teamName: '',
    season: '',
    categories: template.categories.map((category, categoryIndex) => ({
      id: `${template.id}-c${categoryIndex}`,
      name: copy.categories[category.id] ?? category.id,
      items: category.items.map((item, itemIndex) => ({
        id: `${template.id}-c${categoryIndex}-i${itemIndex}`,
        label: copy.items[item.id] ?? item.id,
        penalty: templatePenalty(item, copy, htmlLang),
      })),
    })),
    notes: { due: '', treasurer: '', extra: '' },
  };
}

export function createItem(label = '', penalty = ''): CatalogItem {
  return { id: createId('item'), label, penalty };
}

export function createCategory(name = ''): CatalogCategory {
  return { id: createId('cat'), name, items: [] };
}

/** Categories and lines that would print — lines without a name are left out. */
export function printableCategories(catalog: Catalog): CatalogCategory[] {
  return catalog.categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => item.label.trim() !== ''),
    }))
    .filter((category) => category.items.length > 0);
}

export interface CatalogStats {
  items: number;
  categories: number;
  tasks: number;
  minCents: number | null;
  maxCents: number | null;
}

/** The numbers of the overview panel. */
export function catalogStats(catalog: Catalog): CatalogStats {
  const categories = printableCategories(catalog);
  const penalties = categories.flatMap((category) =>
    category.items.map((item) => interpretPenalty(item.penalty)),
  );
  const amounts = penalties
    .map((penalty) => penalty.cents)
    .filter((cents): cents is number => cents !== null);
  return {
    items: penalties.length,
    categories: categories.length,
    tasks: penalties.filter((penalty) => penalty.task !== '').length,
    minCents: amounts.length ? Math.min(...amounts) : null,
    maxCents: amounts.length ? Math.max(...amounts) : null,
  };
}

export interface Suggestion {
  /** Template item id, e.g. `lateTraining`. */
  id: string;
  label: string;
  penalty: string;
  categoryId: CategoryId;
}

/**
 * Classic lines that are not in the catalogue yet, priced the way the current
 * template prices them (or, for a line the template lacks, the way the first
 * template that has it does). One tap puts them back.
 */
export function suggestions(
  catalog: Catalog,
  copy: TemplateCopy,
  htmlLang: string,
): Suggestion[] {
  const present = new Set(
    catalog.categories.flatMap((category) =>
      category.items.map((item) => item.label.trim().toLowerCase()),
    ),
  );
  const order: TemplateId[] = [
    catalog.templateId,
    'active',
    'hobby',
    'elite',
    'youth',
  ];
  const seen = new Set<string>();
  const result: Suggestion[] = [];

  for (const templateId of order) {
    const template = CATALOG_TEMPLATES.find((entry) => entry.id === templateId);
    for (const category of template?.categories ?? []) {
      for (const item of category.items) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        const label = copy.items[item.id];
        if (!label || present.has(label.toLowerCase())) continue;
        result.push({
          id: item.id,
          label,
          penalty: templatePenalty(item, copy, htmlLang),
          categoryId: category.id,
        });
      }
    }
  }
  return result;
}

/** Moves an element of a list, returning a new list. */
export function moveInList<T>(list: T[], from: number, to: number): T[] {
  const next = list.slice();
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

/**
 * Moves a line within or between categories — the drop of a drag. Unknown ids
 * or positions leave the catalogue as it was.
 */
export function moveItem(
  catalog: Catalog,
  from: { categoryId: string; index: number },
  to: { categoryId: string; index: number },
): Catalog {
  const source = catalog.categories.find((c) => c.id === from.categoryId);
  const target = catalog.categories.find((c) => c.id === to.categoryId);
  const moved = source?.items[from.index];
  if (!source || !target || !moved) return catalog;

  if (source.id === target.id) {
    return {
      ...catalog,
      categories: catalog.categories.map((category) =>
        category.id === source.id
          ? {
              ...category,
              items: moveInList(category.items, from.index, to.index),
            }
          : category,
      ),
    };
  }

  return {
    ...catalog,
    categories: catalog.categories.map((category) => {
      if (category.id === source.id)
        return {
          ...category,
          items: category.items.filter((_, i) => i !== from.index),
        };
      if (category.id === target.id) {
        const items = category.items.slice();
        items.splice(Math.min(to.index, items.length), 0, moved);
        return { ...category, items };
      }
      return category;
    }),
  };
}

/** File name from the team, e.g. "strafenkatalog-hsg-musterstadt-damen-1.pdf". */
export function pdfFileName(base: string, teamName: string): string {
  const slug = teamName
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${base}${slug ? `-${slug}` : ''}.pdf`;
}

const isString = (value: unknown): value is string => typeof value === 'string';
const clip = (value: unknown, max: number) =>
  isString(value) ? value.slice(0, max) : '';
const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object';

/**
 * Reads a draft back from browser storage. Anything that does not look like a
 * catalogue gives `null`, so a stale or tampered entry cannot break the page.
 */
export function parseDraft(raw: string | null): Catalog | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(data) || !Array.isArray(data.categories)) return null;

  const templateId = CATALOG_TEMPLATES.some((t) => t.id === data.templateId)
    ? (data.templateId as TemplateId)
    : 'blank';
  const notes = isRecord(data.notes) ? data.notes : {};

  return {
    templateId,
    teamName: clip(data.teamName, LIMITS.text),
    season: clip(data.season, LIMITS.text),
    categories: data.categories
      .filter(isRecord)
      .slice(0, LIMITS.categories)
      .map((category) => ({
        id: createId('cat'),
        name: clip(category.name, LIMITS.text),
        items: (Array.isArray(category.items) ? category.items : [])
          .filter(isRecord)
          .slice(0, LIMITS.itemsPerCategory)
          .map((item) => ({
            id: createId('item'),
            label: clip(item.label, LIMITS.text),
            penalty: clip(item.penalty, LIMITS.penalty),
          })),
      })),
    notes: {
      due: clip(notes.due, LIMITS.text),
      treasurer: clip(notes.treasurer, LIMITS.text),
      extra: clip(notes.extra, LIMITS.note),
    },
  };
}
