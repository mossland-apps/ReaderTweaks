/**
 * /llms.txt — a plain-text map of the site for AI assistants and answer engines
 * (see llmstxt.org). Generated from the content collections at build time, so
 * it never drifts from what is actually published.
 */
import { loadBrands, loadDevices, loadLearn } from '../lib/content';
import { deviceHref } from '../lib/devices';
import { SITE, canonical } from '../lib/seo';

export async function GET() {
  const [learn, devices, brands] = await Promise.all([loadLearn(), loadDevices(), loadBrands()]);

  const lines: string[] = [];
  lines.push(`# ${SITE.name}`, '');
  lines.push(`> ${SITE.description}`, '');
  lines.push(
    'ReaderTweaks is an independent reference site. Guides are researched from manufacturers\' help centres, developer documentation and the official instructions and release notes of the software projects (such as KOReader and Calibre), and state the software version they were written against and the date they were last updated. E-reader software changes often; where something is unconfirmed, the page says so.',
    '',
  );

  lines.push('## Guides for any e-reader', '');
  for (const g of [...learn].sort((a, b) => a.order - b.order)) {
    lines.push(`- [${g.title}](${canonical(`/guides/${g.slug}/`)}): ${g.summary}`);
  }
  lines.push('');

  lines.push('## Device hubs', '');
  lines.push(
    'Each device hub has the same seven sections: guides, KOReader, Calibre, customization, troubleshooting, accessories and comparisons.',
    '',
  );
  for (const brand of [...brands].sort((a, b) => a.order - b.order)) {
    const own = devices.filter((d) => d.brand === brand.slug).sort((a, b) => a.order - b.order);
    if (own.length === 0) continue;
    lines.push(`### ${brand.name}`, '');
    for (const d of own) {
      lines.push(`- [${d.name}](${canonical(deviceHref(d))}): ${d.summary}`);
    }
    lines.push('');
  }

  lines.push('## About', '');
  lines.push(`- [About ReaderTweaks, research method and funding](${canonical('/about/')})`);
  lines.push(`- [All guides](${canonical('/guides/')})`);
  lines.push(`- [All devices](${canonical('/devices/')})`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
