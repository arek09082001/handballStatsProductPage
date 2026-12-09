import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CATALOG_TEMPLATES, TEMPLATE_ITEM_IDS } from '../data/catalog-content';
import {
  catalogStats,
  createCatalog,
  createItem,
  formatEuro,
  interpretPenalty,
  moveItem,
  parseAmount,
  parseDraft,
  pdfFileName,
  penaltyText,
  suggestions,
  type TemplateCopy,
} from './catalog';

const LOCALES = ['de', 'en', 'es', 'fr', 'pl'] as const;

function copyFor(locale: string): TemplateCopy {
  const page = JSON.parse(
    readFileSync(`messages/${locale}.json`, 'utf8'),
  ).fineCatalogPage;
  return {
    categories: page.categories,
    items: page.items,
    tasks: page.tasks,
    or: page.pdf.or,
  };
}

test('parseAmount reads what a coach types', () => {
  assert.equal(parseAmount('2,50'), 250);
  assert.equal(parseAmount('2.5'), 250);
  assert.equal(parseAmount('10'), 1000);
  assert.equal(parseAmount(' 5 € '), 500);
  assert.equal(parseAmount('€2.50'), 250);
  assert.equal(parseAmount('1.234,50'), 123450);
  assert.equal(parseAmount(''), null);
  assert.equal(parseAmount('abc'), null);
  assert.equal(parseAmount('-2'), null);
  assert.equal(parseAmount('2,505'), null);
});

test('one fine field understands amount, task and both', () => {
  assert.deepEqual(interpretPenalty('5'), { cents: 500, task: '' });
  assert.deepEqual(interpretPenalty('2,50 €'), { cents: 250, task: '' });
  assert.deepEqual(interpretPenalty('€2.50'), { cents: 250, task: '' });
  assert.deepEqual(interpretPenalty('Bälle aufpumpen'), {
    cents: null,
    task: 'Bälle aufpumpen',
  });
  assert.deepEqual(interpretPenalty('0,50 oder Kuchen'), {
    cents: 50,
    task: 'Kuchen',
  });
  assert.deepEqual(interpretPenalty('0,50 € oder Kuchen mitbringen'), {
    cents: 50,
    task: 'Kuchen mitbringen',
  });
  assert.deepEqual(interpretPenalty('1 / Runde'), {
    cents: 100,
    task: 'Runde',
  });
  assert.deepEqual(interpretPenalty('10 Liegestütze'), {
    cents: null,
    task: '10 Liegestütze',
  });
  assert.deepEqual(interpretPenalty('  '), { cents: null, task: '' });

  assert.equal(
    penaltyText({ penalty: '0,5 oder Kuchen' }, 'de-DE', 'oder'),
    '0,50 € oder Kuchen',
  );
  assert.equal(penaltyText({ penalty: '5' }, 'de-DE', 'oder'), '5,00 €');
  assert.equal(penaltyText({ penalty: 'Kuchen' }, 'de-DE', 'oder'), 'Kuchen');
  assert.equal(penaltyText({ penalty: '' }, 'de-DE', 'oder'), null);
});

test('formatEuro uses the reader’s number style', () => {
  assert.equal(formatEuro(250, 'de-DE'), '2,50 €');
  assert.equal(formatEuro(250, 'en-GB'), '€2.50');
});

test('every template line has a label and, where needed, a task in all bundles', () => {
  for (const locale of LOCALES) {
    const copy = copyFor(locale);
    assert.ok(copy.or, `${locale}: pdf.or`);
    for (const id of TEMPLATE_ITEM_IDS)
      assert.ok(copy.items[id], `${locale}: items.${id}`);
    for (const template of CATALOG_TEMPLATES) {
      for (const category of template.categories) {
        assert.ok(
          copy.categories[category.id],
          `${locale}: categories.${category.id}`,
        );
        for (const item of category.items) {
          if (item.mode !== 'amount')
            assert.ok(copy.tasks[item.id], `${locale}: tasks.${item.id}`);
        }
      }
    }
  }
});

test('templates fill the sheet; the fine field reads back what the template meant', () => {
  const copy = copyFor('de');
  for (const template of CATALOG_TEMPLATES) {
    const catalog = createCatalog(template.id, copy, 'de-DE');
    const stats = catalogStats(catalog);
    if (template.id === 'blank') {
      assert.equal(stats.items, 0);
      continue;
    }
    assert.ok(stats.items >= 8, template.id);
    template.categories.forEach((category, ci) =>
      category.items.forEach((item, ii) => {
        const line = catalog.categories[ci].items[ii];
        const read = interpretPenalty(line.penalty);
        assert.equal(
          read.cents,
          item.mode === 'task' ? null : (item.cents ?? null),
          line.penalty,
        );
        assert.equal(read.task !== '', item.mode !== 'amount', line.penalty);
      }),
    );
  }
  const youth = catalogStats(createCatalog('youth', copy, 'de-DE'));
  assert.equal(youth.tasks, youth.items);
  assert.ok((youth.maxCents ?? 0) <= 100);
  const elite = catalogStats(createCatalog('elite', copy, 'de-DE'));
  const active = catalogStats(createCatalog('active', copy, 'de-DE'));
  assert.ok(elite.maxCents! > active.maxCents!);
});

test('template ids are stable, so server and browser render the same markup', () => {
  const copy = copyFor('de');
  assert.deepEqual(
    createCatalog('hobby', copy, 'de-DE').categories.map((c) =>
      c.items.map((i) => i.id),
    ),
    createCatalog('hobby', copy, 'de-DE').categories.map((c) =>
      c.items.map((i) => i.id),
    ),
  );
});

test('moveItem reorders within and across categories', () => {
  const catalog = createCatalog('active', copyFor('de'), 'de-DE');
  const [training, game] = catalog.categories;
  const first = training.items[0];

  const within = moveItem(
    catalog,
    { categoryId: training.id, index: 0 },
    { categoryId: training.id, index: 2 },
  );
  assert.equal(within.categories[0].items[2].id, first.id);
  assert.equal(within.categories[0].items.length, training.items.length);

  const across = moveItem(
    catalog,
    { categoryId: training.id, index: 0 },
    { categoryId: game.id, index: 1 },
  );
  assert.equal(across.categories[0].items.length, training.items.length - 1);
  assert.equal(across.categories[1].items[1].id, first.id);
  assert.equal(catalogStats(across).items, catalogStats(catalog).items);

  assert.equal(
    moveItem(
      catalog,
      { categoryId: 'nope', index: 0 },
      { categoryId: game.id, index: 0 },
    ),
    catalog,
  );
});

test('suggestions offer the missing classics and disappear once added', () => {
  const copy = copyFor('de');
  const blank = createCatalog('blank', copy, 'de-DE');
  const all = suggestions(blank, copy, 'de-DE');
  assert.equal(all.length, TEMPLATE_ITEM_IDS.length);
  const active = createCatalog('active', copy, 'de-DE');
  const missing = suggestions(active, copy, 'de-DE').map((s) => s.id);
  assert.ok(missing.includes('latePhysio'));
  assert.ok(!missing.includes('lateTraining'));
});

test('pdfFileName builds a safe slug', () => {
  assert.equal(
    pdfFileName('strafenkatalog', 'HSG Müßighausen Damen 1'),
    'strafenkatalog-hsg-muessighausen-damen-1.pdf',
  );
  assert.equal(pdfFileName('strafenkatalog', '  '), 'strafenkatalog.pdf');
  assert.equal(
    pdfFileName('taryfikator-kar', 'Łódź'),
    'taryfikator-kar-odz.pdf',
  );
});

test('parseDraft round-trips and rejects garbage', () => {
  const catalog = createCatalog('hobby', copyFor('de'), 'de-DE');
  catalog.teamName = 'Testteam';
  catalog.categories[0].items.push(
    createItem('Eigener Posten', '0,5 oder Kuchen'),
  );
  const restored = parseDraft(JSON.stringify(catalog));
  assert.ok(restored);
  assert.equal(restored.teamName, 'Testteam');
  assert.equal(catalogStats(restored).items, catalogStats(catalog).items);
  assert.equal(restored.categories[0].items.at(-1)?.penalty, '0,5 oder Kuchen');
  assert.equal(parseDraft('not json'), null);
  assert.equal(parseDraft('{"categories": 3}'), null);
  assert.equal(parseDraft(null), null);
  const odd = parseDraft(
    JSON.stringify({
      templateId: 'nope',
      categories: [
        { name: 1, items: [{ label: 'x'.repeat(500), penalty: 7 }] },
      ],
    }),
  );
  assert.ok(odd);
  assert.equal(odd.templateId, 'blank');
  assert.equal(odd.categories[0].items[0].label.length, 80);
  assert.equal(odd.categories[0].items[0].penalty, '');
});
