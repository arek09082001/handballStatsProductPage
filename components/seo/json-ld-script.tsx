import { serializeJsonLd, withContext, type JsonLdNode } from '@/lib/json-ld';

interface JsonLdScriptProps {
  id: string;
  /**
   * Ein fertiges Dokument (mit `@context`) oder Knoten ohne `@context` —
   * fehlt er, wird er ergänzt (ein Array wird zum `@graph`).
   */
  data: JsonLdNode | JsonLdNode[];
}

/** Die EINE Stelle, an der JSON-LD ins HTML geschrieben wird. */
export default function JsonLdScript({ id, data }: JsonLdScriptProps) {
  const doc = Array.isArray(data) || !('@context' in data) ? withContext(data) : data;
  return (
    <script
      id={id}
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(doc) }}
    />
  );
}
