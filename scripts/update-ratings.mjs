/**
 * Reads the guest ratings from the Airbnb listings and the host profile and
 * writes them to src/data/ratings.json. Run daily by
 * .github/workflows/airbnb-ratings.yml, or by hand with `npm run ratings`.
 *
 * Airbnb has no public API, so this reads the public listing pages. If a page
 * can't be read or its layout changes, the previous values are kept and the
 * script exits without failing, so the site never loses its rating.
 */
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../src/data/ratings.json', import.meta.url);
const listings = {
  cassia: 'https://www.airbnb.co.in/rooms/1744740533123257261',
  aurelia: 'https://www.airbnb.co.in/rooms/1831260016147654027',
};
const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  'Accept-Language': 'en-IN,en;q=0.9',
};

const previous = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{}'));
const next = { ...previous, listings: { ...(previous.listings ?? {}) } };
let changed = false;

for (const [slug, url] of Object.entries(listings)) {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();

    // The listing's own rating, once it has enough reviews to show one.
    const own = html.match(/Rated ([\d.]+) out of 5 from (\d+) reviews?/);
    if (own) {
      next.listings[slug] = { rating: Number(own[1]), reviews: Number(own[2]) };
    } else if (!next.listings[slug]) {
      next.listings[slug] = null;
    }

    // The host's overall rating across all listings, shown on every listing page.
    const host = html.match(/"ratingCount":(\d+),"ratingAverage":([\d.]+)/);
    if (host) next.host = { rating: Number(host[2]), reviews: Number(host[1]) };

    console.log(`${slug}: listing ${own ? `${own[1]} (${own[2]})` : 'no rating yet'}; host ${host ? `${host[2]} (${host[1]})` : 'not found'}`);
  } catch (err) {
    console.warn(`${slug}: could not read the listing (${err.message}); keeping the previous values`);
  }
}

const strip = (o) => JSON.stringify({ ...o, updated: undefined });
if (strip(next) !== strip(previous)) {
  next.updated = new Date().toISOString().slice(0, 10);
  await writeFile(OUT, JSON.stringify(next, null, 2) + '\n');
  changed = true;
}
console.log(changed ? 'ratings.json updated' : 'no change');
