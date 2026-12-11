import { describe, it, expect } from 'vitest';
import { amazonSearch, withAmazonTag, isAmazonUrl, deviceShopLink, deviceShopLinks } from '@lib/affiliate';

describe('isAmazonUrl', () => {
  it('recognises amazon storefronts', () => {
    expect(isAmazonUrl('https://www.amazon.com/dp/B0ABC')).toBe(true);
    expect(isAmazonUrl('https://amazon.co.uk/s?k=case')).toBe(true);
    expect(isAmazonUrl('https://smile.amazon.de/x')).toBe(true);
  });
  it('rejects everything else', () => {
    expect(isAmazonUrl('https://kobo.com')).toBe(false);
    expect(isAmazonUrl('not a url')).toBe(false);
    expect(isAmazonUrl('https://notamazon.com/amazon.com')).toBe(false);
  });
});

describe('amazonSearch', () => {
  it('builds a search URL for the query', () => {
    const url = amazonSearch('Kobo Sage SleepCover', '');
    expect(url).toBe('https://www.amazon.com/s?k=Kobo+Sage+SleepCover');
  });
  it('appends the associate tag when one is given', () => {
    const url = amazonSearch('reading light', 'readertweaks-20');
    expect(url).toBe('https://www.amazon.com/s?k=reading+light&tag=readertweaks-20');
  });
  it('url-encodes special characters in the query', () => {
    expect(amazonSearch('USB-C cable & charger', '')).toBe(
      'https://www.amazon.com/s?k=USB-C+cable+%26+charger',
    );
  });
});

describe('withAmazonTag', () => {
  it('adds the tag to an untagged amazon URL', () => {
    expect(withAmazonTag('https://www.amazon.com/dp/B0ABC', 'readertweaks-20')).toBe(
      'https://www.amazon.com/dp/B0ABC?tag=readertweaks-20',
    );
  });
  it('replaces an existing tag param', () => {
    expect(
      withAmazonTag('https://www.amazon.com/dp/B0ABC?tag=someone-else-20&x=1', 'readertweaks-20'),
    ).toBe('https://www.amazon.com/dp/B0ABC?tag=readertweaks-20&x=1');
  });
  it('leaves non-amazon URLs untouched', () => {
    expect(withAmazonTag('https://kobo.com/x', 'readertweaks-20')).toBe('https://kobo.com/x');
  });
  it('returns the URL unchanged when no tag is set', () => {
    expect(withAmazonTag('https://www.amazon.com/dp/B0ABC', '')).toBe(
      'https://www.amazon.com/dp/B0ABC',
    );
  });
});

describe('deviceShopLink', () => {
  const url =
    'https://www.amazon.com/Kobo-Glare-Free/dp/B0D1KTKVY3?crid=9RB&linkCode=ll2&tag=rainpuddle-20&linkId=b53';

  it('builds the "Shop … at Amazon" label from the device name', () => {
    expect(deviceShopLink({ name: 'Kobo Libra Colour', amazonUrl: url })).toEqual({
      href: url,
      label: 'Shop Kobo Libra Colour at Amazon',
    });
  });
  it('keeps the product link exactly as supplied (its own tag and tracking)', () => {
    expect(deviceShopLink({ name: 'Kobo Libra Colour', amazonUrl: url })?.href).toBe(url);
  });
  it('returns null when a device has no Amazon listing', () => {
    expect(deviceShopLink({ name: 'Kobo Sage' })).toBeNull();
    expect(deviceShopLink({ name: 'Kobo Sage', amazonUrl: '  ' })).toBeNull();
  });
  it('returns null for a link that is not an Amazon storefront', () => {
    expect(deviceShopLink({ name: 'Kobo Sage', amazonUrl: 'https://kobo.com/sage' })).toBeNull();
  });
});

describe('deviceShopLinks', () => {
  const bw = 'https://www.amazon.com/Kobo-Clara-BW/dp/B0D1KV8J76?tag=rainpuddle-20';
  const colour = 'https://www.amazon.com/Kobo-Clara-Colour/dp/B0D1KWK8WY?tag=rainpuddle-20';

  it('falls back to the single amazonUrl button', () => {
    expect(deviceShopLinks({ name: 'Kobo Libra Colour', amazonUrl: bw })).toEqual([
      { href: bw, label: 'Shop Kobo Libra Colour at Amazon' },
    ]);
  });
  it('gives one button per named listing, in order, when amazonLinks is set', () => {
    expect(
      deviceShopLinks({
        name: 'Kobo Clara Colour / BW',
        amazonUrl: bw,
        amazonLinks: [
          { name: 'Kobo Clara BW', url: bw },
          { name: 'Kobo Clara Colour', url: colour },
        ],
      }),
    ).toEqual([
      { href: bw, label: 'Shop Kobo Clara BW at Amazon' },
      { href: colour, label: 'Shop Kobo Clara Colour at Amazon' },
    ]);
  });
  it('drops listings that are not Amazon storefronts, and returns [] when none remain', () => {
    expect(deviceShopLinks({ name: 'X', amazonLinks: [{ name: 'X', url: 'https://kobo.com/x' }] })).toEqual([]);
    expect(deviceShopLinks({ name: 'Kobo Sage' })).toEqual([]);
  });
});
