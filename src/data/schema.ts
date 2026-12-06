/**
 * schema.org structured data (JSON-LD) so search engines understand who we are
 * and what each home offers. Only facts stated elsewhere on the site go here:
 * no prices, ratings or reviews, which Google treats as self-serving markup.
 */
import { site } from './site';
import type { Property } from './properties';

const abs = (path: string) => new URL(path, site.url).toString();
export const ORG_ID = `${site.url}/#organization`;

export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  url: site.url,
  logo: abs('/icon-512.png'),
  email: site.email,
  telephone: site.phone.replace(/\s/g, ''),
  sameAs: [site.airbnbProfile],
  areaServed: { '@type': 'City', name: 'Bengaluru' },
};

export const website = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

export const stayList = (stays: Property[]) => ({
  '@type': 'ItemList',
  name: 'Marvelous Living stays in Bengaluru',
  itemListElement: stays.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: abs(`/stays/${p.slug}/`),
    name: `${p.name}, ${p.area}`,
  })),
});

export const lodging = (p: Property) => ({
  '@type': 'LodgingBusiness',
  '@id': abs(`/stays/${p.slug}/#lodging`),
  name: `${site.name} ${p.name}`,
  description: [p.summary, ...p.description].join(' '),
  url: abs(`/stays/${p.slug}/`),
  image: p.gallery.map((g) => abs(g.src)),
  telephone: site.phone.replace(/\s/g, ''),
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: p.address,
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  ...(p.mapsUrl ? { hasMap: p.mapsUrl } : {}),
  checkinTime: site.checkIn,
  checkoutTime: site.checkOut,
  numberOfRooms: p.bedrooms,
  amenityFeature: p.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a.title, value: true })),
  containedInPlace: { '@type': 'Place', name: `${p.area}, Bengaluru` },
  parentOrganization: { '@id': ORG_ID },
  sameAs: [p.airbnbUrl],
});
