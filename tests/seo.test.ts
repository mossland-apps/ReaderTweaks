import { describe, it, expect } from 'vitest';
import { SITE, ORG_ID, canonical, truncateMeta, breadcrumbJsonLd, articleJsonLd, faqJsonLd, organizationJsonLd } from '@lib/seo';

describe('site config', () => {
  it('knows its own origin and name', () => {
    expect(SITE.url).toBe('https://readertweaks.com');
    expect(SITE.name).toBe('ReaderTweaks');
  });
});

describe('canonical', () => {
  it('joins a path onto the origin and keeps a trailing slash', () => {
    expect(canonical('/devices/kobo/libra-colour/')).toBe('https://readertweaks.com/devices/kobo/libra-colour/');
  });
  it('normalises a missing leading slash and adds a trailing one', () => {
    expect(canonical('guides')).toBe('https://readertweaks.com/guides/');
  });
  it('leaves the bare origin as a single slash', () => {
    expect(canonical('/')).toBe('https://readertweaks.com/');
  });
});

describe('truncateMeta', () => {
  it('leaves short strings alone', () => {
    expect(truncateMeta('short text')).toBe('short text');
  });
  it('cuts long strings on a word boundary with an ellipsis, under the limit', () => {
    const long = 'word '.repeat(60).trim();
    const out = truncateMeta(long, 160);
    expect(out.length).toBeLessThanOrEqual(160);
    expect(out.endsWith('…')).toBe(true);
    expect(out).not.toMatch(/ …$/);
  });
});

describe('breadcrumbJsonLd', () => {
  it('produces a BreadcrumbList with positioned, absolute-URL items', () => {
    const ld = breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Devices', path: '/devices/' },
      { name: 'Kobo Libra Colour', path: '/devices/kobo/libra-colour/' },
    ]);
    expect(ld['@type']).toBe('BreadcrumbList');
    expect(ld.itemListElement).toHaveLength(3);
    expect(ld.itemListElement[0]).toMatchObject({ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://readertweaks.com/' });
    expect(ld.itemListElement[2].item).toBe('https://readertweaks.com/devices/kobo/libra-colour/');
  });
});

describe('articleJsonLd', () => {
  it('builds an Article node with dates in ISO form and an absolute URL', () => {
    const ld = articleJsonLd({
      title: 'Install KOReader on the Kobo Libra Colour',
      description: 'Step by step.',
      path: '/devices/kobo/libra-colour/koreader/install/',
      lastUpdated: new Date('2026-08-01T00:00:00Z'),
    });
    expect(ld['@type']).toBe('Article');
    expect(ld.headline).toContain('KOReader');
    expect(ld.dateModified).toBe('2026-08-01T00:00:00.000Z');
    expect(ld.mainEntityOfPage).toBe('https://readertweaks.com/devices/kobo/libra-colour/koreader/install/');
    expect(ld.publisher.name).toBe('ReaderTweaks');
  });
  it('points author and publisher at the one site-wide organisation node', () => {
    const ld = articleJsonLd({ title: 'T', description: 'D', path: '/guides/x/', lastUpdated: new Date('2026-08-01T00:00:00Z') });
    expect(ld.publisher['@id']).toBe(ORG_ID);
    expect(ld.author['@id']).toBe(ORG_ID);
  });
});

describe('organizationJsonLd', () => {
  it('describes the publisher with a stable @id, URL and contact address', () => {
    const ld = organizationJsonLd();
    expect(ld['@type']).toBe('Organization');
    expect(ld['@id']).toBe('https://readertweaks.com/#organization');
    expect(ld.url).toBe('https://readertweaks.com/');
    expect(ld.email).toBe('hello@readertweaks.com');
  });
});

describe('faqJsonLd', () => {
  it('returns null when there are no questions', () => {
    expect(faqJsonLd([])).toBeNull();
    expect(faqJsonLd(undefined)).toBeNull();
  });
  it('builds a FAQPage with one Question and accepted Answer per item', () => {
    const ld = faqJsonLd([
      { q: 'Is KOReader free?', a: 'Yes.' },
      { q: 'Is it on Google Play?', a: 'No.' },
    ])!;
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity).toHaveLength(2);
    expect(ld.mainEntity[0]).toMatchObject({
      '@type': 'Question',
      name: 'Is KOReader free?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes.' },
    });
  });
  it('strips markdown link syntax from answers, keeping the link text', () => {
    const ld = faqJsonLd([{ q: 'Where?', a: 'See [the guide](/guides/x/) for more.' }])!;
    expect(ld.mainEntity[0].acceptedAnswer.text).toBe('See the guide for more.');
  });
});
