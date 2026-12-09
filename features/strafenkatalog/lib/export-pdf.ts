import type { Catalog } from './catalog';
import { buildCatalogPdf, type PdfAssets, type PdfCopy } from './catalog-pdf';

/** Files under /public; the fonts are the site's Archivo and Inter as TTF. */
const ASSET_PATHS = {
  archivoExtraBold: '/fonts/pdf/Archivo-ExtraBold.ttf',
  interRegular: '/fonts/pdf/Inter-Regular.ttf',
  interSemiBold: '/fonts/pdf/Inter-SemiBold.ttf',
  logo: '/statixLogo.png',
} as const;

/** Real pixel size of `/statixLogo.png`. */
const LOGO_SIZE = { width: 500, height: 225 } as const;

function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

async function fetchBuffer(path: string): Promise<ArrayBuffer> {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.arrayBuffer();
}

let assetsPromise: Promise<PdfAssets> | null = null;

/** Loads fonts and logo once per page visit; a failure allows a retry. */
function loadAssets(): Promise<PdfAssets> {
  assetsPromise ??= Promise.all([
    fetchBuffer(ASSET_PATHS.archivoExtraBold),
    fetchBuffer(ASSET_PATHS.interRegular),
    fetchBuffer(ASSET_PATHS.interSemiBold),
    fetchBuffer(ASSET_PATHS.logo),
  ])
    .then(([archivo, regular, semi, logo]) => ({
      archivoExtraBold: toBase64(archivo),
      interRegular: toBase64(regular),
      interSemiBold: toBase64(semi),
      logo: new Uint8Array(logo),
      logoSize: LOGO_SIZE,
    }))
    .catch((error: unknown) => {
      assetsPromise = null;
      throw error;
    });
  return assetsPromise;
}

/**
 * Builds the PDF in the browser and hands it to the reader as a download.
 * Nothing leaves the device: the only requests are for the library, the two
 * fonts and the logo, all from this site.
 */
export async function downloadCatalogPdf(
  catalog: Catalog,
  copy: PdfCopy,
  htmlLang: string,
  fileName: string,
): Promise<void> {
  const [{ jsPDF }, assets] = await Promise.all([
    import('jspdf'),
    loadAssets(),
  ]);
  const doc = buildCatalogPdf(jsPDF, catalog, copy, assets, htmlLang);
  doc.save(fileName);
}
