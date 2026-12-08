#!/usr/bin/env node
/**
 * Helper script to inspect and sync latest publications & featured works from ORCID.
 * Usage: npm run sync:orcid
 */

const ORCID_ID = '0000-0002-0711-919X';

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Yang-Tianyi-Academic-Site/1.0',
      ...headers,
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.json();
}

async function main() {
  const [featured, extended] = await Promise.all([
    fetchJson(`https://orcid.org/${ORCID_ID}/featuredWorks.json`),
    fetchJson(
      `https://orcid.org/${ORCID_ID}/worksExtendedPage.json?offset=0&sort=date&sortAsc=false&pageSize=50`
    ),
  ]);

  const featuredMap = new Map(
    featured.map((w) => [String(w.putCode?.value), w.featuredDisplayIndex ?? 0])
  );

  const works = [];
  for (const grp of extended.groups ?? []) {
    const w0 = grp.works?.[0];
    if (!w0) continue;
    const putCode = String(w0.putCode?.value ?? '');
    const detail = await fetchJson(`https://pub.orcid.org/v3.0/${ORCID_ID}/work/${putCode}`);
    const authors = (detail.contributors?.contributor ?? [])
      .map((c) => c['credit-name']?.value)
      .filter(Boolean);
    const doi = (w0.workExternalIdentifiers ?? []).find(
      (e) => e.externalIdentifierType?.value === 'doi'
    )?.externalIdentifierId?.value;

    works.push({
      putCode,
      featuredRank: featuredMap.get(putCode) || w0.featuredDisplayIndex || null,
      title: (w0.title?.value ?? '').replace(/&amp;/g, '&'),
      venue: (w0.journalTitle?.value ?? '').replace(/&amp;/g, '&'),
      type: w0.workType?.value === 'conference-paper' ? 'conference' : 'journal',
      year: Number(w0.publicationDate?.year ?? 0),
      month: w0.publicationDate?.month ? Number(w0.publicationDate.month) : undefined,
      doi: doi ?? '',
      authors,
    });
  }

  console.log(JSON.stringify({ orcid: ORCID_ID, count: works.length, works }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
