
export const SITE = {
  url: 'https://readertweaks.com',
  name: 'ReaderTweaks',
  tagline: 'Get more out of your e-reader',
  description:
    'Practical, device-specific setup guides, troubleshooting and customization for Kobo, Kindle, BOOX, PocketBook and reMarkable e-readers.',
} as const;

/** Absolute canonical URL for a site-relative path, always trailing-slashed. */
export function canonical(path: string): string {
  if (path === '/' || path === '') return `${SITE.url}/`;
  let p = path.startsWith('/') ? path : `/${path}`;
  if (!p.endsWith('/')) p += '/';
  return `${SITE.url}${p}`;
}

/** Trim to a meta-description length on a word boundary, adding an ellipsis. */
export function truncateMeta(text: string, limit = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  const slice = clean.slice(0, limit - 1);
  const lastSpace = slice.lastIndexOf(' ');
  return `${slice.slice(0, lastSpace > 0 ? lastSpace : slice.length).trimEnd()}…`;
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: canonical(c.path),
    })),
  };
}

export interface ArticleLdInput {
  title: string;
  description: string;
  path: string;
  lastUpdated: Date;
  datePublished?: Date;
}

export function articleJsonLd(input: ArticleLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    mainEntityOfPage: canonical(input.path),
    dateModified: input.lastUpdated.toISOString(),
    datePublished: (input.datePublished ?? input.lastUpdated).toISOString(),
    author: orgRef(),
    publisher: orgRef(),
  };
}

/** Stable schema.org @id for the publisher, referenced by every article node. */
export const ORG_ID = `${SITE.url}/#organization`;

/** Short reference to the publisher: the @id plus name/url for parsers that do not follow @id. */
export function orgRef() {
  return { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: `${SITE.url}/` };
}

/** The site's publisher, described in full on the homepage and referenced elsewhere by @id. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    email: 'hello@readertweaks.com',
    logo: `${SITE.url}/favicon.svg`,
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

/** Plain text for structured data: drop markdown link syntax and emphasis markers. */
export function plainText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** schema.org FAQPage for a page's "Common questions" block, or null when there are none. */
export function faqJsonLd(items: FaqItem[] | undefined) {
  if (!items || items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: plainText(it.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(it.a) },
    })),
  };
}
