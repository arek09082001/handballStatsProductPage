import JsonLdScript from './json-ld-script';
import { absoluteUrl } from '@/lib/seo';
import {
    breadcrumbListNode,
    ORGANIZATION_ID,
    ref,
    WEBSITE_ID,
    type BreadcrumbEntry,
} from '@/lib/json-ld';

interface PageSchemaProps {
    id: string;
    name: string;
    description: string;
    path: string;
    type?: 'WebPage' | 'CollectionPage' | 'AboutPage';
    imagePath?: string;
    breadcrumbs?: BreadcrumbEntry[];
}

export default function PageSchema({
    id,
    name,
    description,
    path,
    type = 'WebPage',
    imagePath = '/heroImage.png',
    breadcrumbs = [],
}: PageSchemaProps) {
    const pageUrl = absoluteUrl(path);

    const webPageSchema = {
        '@type': type,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: 'de-DE',
        isPartOf: ref(WEBSITE_ID),
        about: ref(ORGANIZATION_ID),
        primaryImageOfPage: {
            '@type': 'ImageObject',
            url: absoluteUrl(imagePath),
        },
    };

    const breadcrumbSchema =
        breadcrumbs.length > 0 ? breadcrumbListNode(pageUrl, breadcrumbs) : null;

    return (
        <>
            <JsonLdScript id={`${id}-webpage-schema`} data={webPageSchema} />
            {breadcrumbSchema ? (
                <JsonLdScript id={`${id}-breadcrumb-schema`} data={breadcrumbSchema} />
            ) : null}
        </>
    );
}