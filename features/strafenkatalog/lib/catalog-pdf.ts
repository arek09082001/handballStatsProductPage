import type { jsPDF as JsPdf } from 'jspdf';
import { CLUB_CONFIG } from '@/lib/club-config';
import { type Catalog, penaltyText, printableCategories } from './catalog';

/** The fonts and the logo, already loaded — base64 for the fonts. */
export interface PdfAssets {
  archivoExtraBold: string;
  interRegular: string;
  interSemiBold: string;
  logo: Uint8Array;
  /** Pixel size of the logo, for its aspect ratio. */
  logoSize: { width: number; height: number };
}

/** The printed words, in the reader's language. */
export interface PdfCopy {
  kicker: string;
  untitledTeam: string;
  /** Already filled, e.g. "Saison 2026/27"; empty when no season was given. */
  seasonLine: string;
  or: string;
  dueLabel: string;
  treasurerLabel: string;
  notesLabel: string;
  footerCredit: string;
  footerApp: string;
  page: (page: number, total: number) => string;
}

type Rgb = readonly [number, number, number];

/**
 * The design tokens of `app/globals.css`, converted to RGB once. The page is
 * white on purpose — the paper tone and the dark court would cost a club
 * printer a cartridge — so paper only shows as the light zebra and note fill.
 */
const COLOR = {
  ink: [25, 30, 41],
  inkMuted: [88, 94, 107],
  hairline: [222, 216, 206],
  paper2: [241, 236, 228],
  marker: [245, 103, 20],
  markerInk: [160, 67, 13],
} as const satisfies Record<string, Rgb>;

const PAGE = { width: 210, height: 297, margin: 18 } as const;
const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;
/** Lowest y for content; the footer sits below it. */
const CONTENT_BOTTOM = 268;
const PT = 0.3528; // mm per point

const lineHeight = (sizePt: number, factor = 1.32) => sizePt * PT * factor;

/** Link target of the footer, tagged so the handout shows up in analytics. */
export const PDF_LINK = `${CLUB_CONFIG.website.url}/funktionen/mannschaftskasse?utm_source=strafenkatalog-pdf&utm_medium=pdf`;

/**
 * Lays out the fine catalogue as an A4 handout: Statix wordmark, team and
 * season, one block per category with the line and its price set apart by a
 * dotted leader (as the app's own catalogue does), the notes, and on every page
 * the credit and the hint that the kitty can run in the app.
 *
 * Takes the jsPDF constructor instead of importing it, so the browser can load
 * the library only when somebody actually asks for a PDF, and the tests can
 * run the same code in Node.
 */
export function buildCatalogPdf(
  JsPdfCtor: typeof JsPdf,
  catalog: Catalog,
  copy: PdfCopy,
  assets: PdfAssets,
  htmlLang: string,
): JsPdf {
  const doc = new JsPdfCtor({ unit: 'mm', format: 'a4', compress: true });

  doc.addFileToVFS('Archivo-ExtraBold.ttf', assets.archivoExtraBold);
  doc.addFont('Archivo-ExtraBold.ttf', 'Archivo', 'bold');
  doc.addFileToVFS('Inter-Regular.ttf', assets.interRegular);
  doc.addFont('Inter-Regular.ttf', 'Inter', 'normal');
  doc.addFileToVFS('Inter-SemiBold.ttf', assets.interSemiBold);
  doc.addFont('Inter-SemiBold.ttf', 'Inter', 'bold');

  const teamName = catalog.teamName.trim() || copy.untitledTeam;
  doc.setProperties({
    title: `${copy.kicker} – ${teamName}`,
    subject: copy.kicker,
    creator: 'Statix – statix-app.de',
    author: teamName,
  });
  // jsPDF types the language as a fixed list; the value is a BCP 47 tag.
  doc.setLanguage(htmlLang as Parameters<JsPdf['setLanguage']>[0]);

  const font = (
    family: 'Archivo' | 'Inter',
    style: 'normal' | 'bold',
    size: number,
    color: Rgb,
  ) => {
    doc.setFont(family, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
  };

  // ── Header ────────────────────────────────────────────────────────────
  const logoWidth = 30;
  const logoHeight =
    (logoWidth * assets.logoSize.height) / assets.logoSize.width;
  doc.addImage(
    assets.logo,
    'PNG',
    PAGE.width - PAGE.margin - logoWidth,
    PAGE.margin - 4,
    logoWidth,
    logoHeight,
  );

  let y = PAGE.margin + 4;
  font('Inter', 'bold', 10, COLOR.markerInk);
  doc.text(copy.kicker.toUpperCase(), PAGE.margin, y, { charSpace: 0.4 });

  y += 9;
  font('Archivo', 'bold', 24, COLOR.ink);
  const titleLines: string[] = doc.splitTextToSize(
    teamName,
    CONTENT_WIDTH - logoWidth - 6,
  );
  titleLines.forEach((line) => {
    doc.text(line, PAGE.margin, y);
    y += lineHeight(24, 1.08);
  });

  if (copy.seasonLine) {
    font('Inter', 'normal', 11, COLOR.inkMuted);
    doc.text(copy.seasonLine, PAGE.margin, y);
    y += lineHeight(11);
  }

  // The marker swipe under the title, as on every heading of the site.
  y += 1;
  doc.setDrawColor(...COLOR.marker);
  doc.setLineWidth(1.4);
  doc.setLineCap('round');
  doc.line(PAGE.margin + 0.7, y, PAGE.margin + 34, y);
  doc.setLineCap('butt');
  y += 8.5;

  const newPage = () => {
    doc.addPage();
    y = PAGE.margin + 2;
  };

  // ── Categories ────────────────────────────────────────────────────────
  const BODY = 10.5;
  const ROW_PAD = 1.6;
  const PENALTY_WIDTH = 66;
  const LABEL_WIDTH = CONTENT_WIDTH - PENALTY_WIDTH - 8;
  const bodyLine = lineHeight(BODY);

  for (const category of printableCategories(catalog)) {
    const rows = category.items.map((item) => {
      font('Inter', 'normal', BODY, COLOR.ink);
      const label: string[] = doc.splitTextToSize(
        item.label.trim(),
        LABEL_WIDTH,
      );
      font('Inter', 'bold', BODY, COLOR.ink);
      const penalty: string[] = doc.splitTextToSize(
        penaltyText(item, htmlLang, copy.or) ?? '–',
        PENALTY_WIDTH,
      );
      const height =
        Math.max(label.length, penalty.length) * bodyLine + ROW_PAD * 2;
      return { label, penalty, height };
    });

    // Keep a heading together with at least its first line.
    const headingHeight = 9;
    if (y + headingHeight + rows[0].height > CONTENT_BOTTOM) newPage();

    font('Archivo', 'bold', 13, COLOR.ink);
    doc.text(category.name.trim() || '–', PAGE.margin, y);
    y += 2.6;
    doc.setDrawColor(...COLOR.ink);
    doc.setLineWidth(0.45);
    doc.line(PAGE.margin, y, PAGE.margin + CONTENT_WIDTH, y);
    y += 0.2;

    rows.forEach((row, index) => {
      if (y + row.height > CONTENT_BOTTOM) newPage();

      if (index % 2 === 1) {
        doc.setFillColor(...COLOR.paper2);
        doc.rect(PAGE.margin, y, CONTENT_WIDTH, row.height, 'F');
      }

      const baseline = y + ROW_PAD + BODY * PT * 0.95;
      font('Inter', 'normal', BODY, COLOR.ink);
      row.label.forEach((line, lineIndex) =>
        doc.text(line, PAGE.margin + 2, baseline + lineIndex * bodyLine),
      );
      const labelEnd =
        PAGE.margin + 2 + doc.getTextWidth(row.label[0] ?? '') + 2;

      font('Inter', 'bold', BODY, COLOR.ink);
      const right = PAGE.margin + CONTENT_WIDTH - 2;
      row.penalty.forEach((line, lineIndex) =>
        doc.text(line, right, baseline + lineIndex * bodyLine, {
          align: 'right',
        }),
      );
      const penaltyStart = right - doc.getTextWidth(row.penalty[0] ?? '') - 2;

      if (penaltyStart - labelEnd > 6) {
        doc.setDrawColor(...COLOR.inkMuted);
        doc.setLineWidth(0.25);
        doc.setLineDashPattern([0.25, 1.1], 0);
        doc.line(labelEnd, baseline - 0.4, penaltyStart, baseline - 0.4);
        doc.setLineDashPattern([], 0);
      }

      y += row.height;
      doc.setDrawColor(...COLOR.hairline);
      doc.setLineWidth(0.2);
      doc.line(PAGE.margin, y, PAGE.margin + CONTENT_WIDTH, y);
    });

    y += 7.5;
  }

  // ── Notes ─────────────────────────────────────────────────────────────
  // Due date and treasurer are short: they share a row, the free text runs
  // the full width below them.
  const NOTE = 10;
  const NOTE_PAD = 4.5;
  const noteLine = lineHeight(NOTE);
  const innerWidth = CONTENT_WIDTH - NOTE_PAD * 2 - 1.2;
  const columnGap = 8;
  const short = [
    { label: copy.dueLabel, value: catalog.notes.due.trim() },
    { label: copy.treasurerLabel, value: catalog.notes.treasurer.trim() },
  ].filter((note) => note.value);
  const extra = catalog.notes.extra.trim();

  if (short.length > 0 || extra) {
    font('Inter', 'normal', NOTE, COLOR.ink);
    const columnWidth =
      short.length === 2 ? (innerWidth - columnGap) / 2 : innerWidth;
    const shortBlocks = short.map((note) => ({
      label: note.label,
      lines: doc.splitTextToSize(note.value, columnWidth) as string[],
    }));
    const extraLines: string[] = extra
      ? doc.splitTextToSize(extra, innerWidth)
      : [];
    const shortHeight = shortBlocks.length
      ? noteLine * (1 + Math.max(...shortBlocks.map((b) => b.lines.length)))
      : 0;
    const extraHeight = extra ? noteLine * (1 + extraLines.length) : 0;
    const boxHeight =
      NOTE_PAD * 2 +
      shortHeight +
      extraHeight +
      (shortHeight && extraHeight ? 2.5 : 0);
    if (y + boxHeight > CONTENT_BOTTOM) newPage();

    doc.setFillColor(...COLOR.paper2);
    doc.roundedRect(PAGE.margin, y, CONTENT_WIDTH, boxHeight, 2, 2, 'F');
    doc.setFillColor(...COLOR.marker);
    doc.rect(PAGE.margin, y, 1.2, boxHeight, 'F');

    const left = PAGE.margin + 1.2 + NOTE_PAD;
    let noteY = y + NOTE_PAD + NOTE * PT * 0.95;
    const drawBlock = (
      label: string,
      lines: string[],
      x: number,
      top: number,
    ) => {
      font('Inter', 'bold', NOTE, COLOR.markerInk);
      doc.text(label, x, top);
      font('Inter', 'normal', NOTE, COLOR.ink);
      lines.forEach((line, index) =>
        doc.text(line, x, top + noteLine * (index + 1)),
      );
    };
    shortBlocks.forEach((block, index) =>
      drawBlock(
        block.label,
        block.lines,
        left + index * (columnWidth + columnGap),
        noteY,
      ),
    );
    if (shortHeight) noteY += shortHeight + (extraHeight ? 2.5 : 0);
    if (extra) drawBlock(copy.notesLabel, extraLines, left, noteY);
    y += boxHeight;
  }

  // ── Footer on every page ──────────────────────────────────────────────
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    const top = CONTENT_BOTTOM + 6;
    doc.setDrawColor(...COLOR.hairline);
    doc.setLineWidth(0.3);
    doc.line(PAGE.margin, top, PAGE.margin + CONTENT_WIDTH, top);

    font('Inter', 'bold', 8.5, COLOR.ink);
    doc.textWithLink(copy.footerCredit, PAGE.margin, top + 5, {
      url: PDF_LINK,
    });

    font('Inter', 'normal', 8.5, COLOR.inkMuted);
    const appLines: string[] = doc.splitTextToSize(
      copy.footerApp,
      CONTENT_WIDTH - 32,
    );
    appLines.forEach((line, index) =>
      doc.text(line, PAGE.margin, top + 9 + index * lineHeight(8.5)),
    );

    doc.text(copy.page(page, total), PAGE.margin + CONTENT_WIDTH, top + 5, {
      align: 'right',
    });
  }

  return doc;
}
