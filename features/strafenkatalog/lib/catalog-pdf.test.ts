import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { jsPDF } from 'jspdf';
import { createCatalog, createItem, type TemplateCopy } from './catalog';
import { buildCatalogPdf, type PdfAssets, type PdfCopy } from './catalog-pdf';

const bundle = JSON.parse(
  readFileSync('messages/de.json', 'utf8'),
).fineCatalogPage;
const copy: TemplateCopy = {
  categories: bundle.categories,
  items: bundle.items,
  tasks: bundle.tasks,
  or: bundle.pdf.or,
};
const pdfCopy: PdfCopy = {
  ...bundle.pdf,
  seasonLine: 'Saison 2026/27',
  page: (page: number, total: number) => `Seite ${page} von ${total}`,
};
const font = (name: string) =>
  readFileSync(`public/fonts/pdf/${name}.ttf`).toString('base64');
const assets: PdfAssets = {
  archivoExtraBold: font('Archivo-ExtraBold'),
  interRegular: font('Inter-Regular'),
  interSemiBold: font('Inter-SemiBold'),
  logo: new Uint8Array(readFileSync('public/statixLogo.png')),
  logoSize: { width: 500, height: 225 },
};

test('the biggest template plus an own line and all notes fits on one A4 page', () => {
  const catalog = createCatalog('active', copy, 'de-DE');
  catalog.categories[2].items.push(createItem('Schmuck nicht abgelegt', '3'));
  catalog.teamName = 'HSG Musterstadt Damen 1';
  catalog.notes = {
    due: 'Bis Monatsende',
    treasurer: 'Lena',
    extra:
      'Das Geld geht in die Saisonabschlussfahrt. Über Ausnahmen entscheidet der Mannschaftsrat.',
  };
  const doc = buildCatalogPdf(jsPDF, catalog, pdfCopy, assets, 'de-DE');
  assert.equal(doc.getNumberOfPages(), 1);
  const size = doc.internal.pageSize;
  assert.equal(Math.round(size.getWidth()), 210);
  assert.equal(Math.round(size.getHeight()), 297);
  const output = doc.output();
  assert.ok(output.startsWith('%PDF-'));
  assert.ok(output.includes('/FontName /'), 'embedded font');
  assert.ok(output.includes('statix-app.de'), 'footer link');
});

test('a long catalogue breaks onto further pages', () => {
  const catalog = createCatalog('blank', copy, 'de-DE');
  catalog.categories[0].items = Array.from({ length: 40 }, (_, index) =>
    createItem(
      `Posten Nummer ${index + 1} mit einem etwas längeren Namen`,
      '2,50',
    ),
  );
  const doc = buildCatalogPdf(jsPDF, catalog, pdfCopy, assets, 'de-DE');
  assert.ok(doc.getNumberOfPages() >= 2);
});
