/**
 * Neighbourhood landing pages (/serviced-apartments/<slug>/).
 * Brand copy stays city-wide; locality names live here and on each home's
 * own page. Add an entry when a home opens in a new area.
 * Every distance below is copied from the homes' own details in properties.ts.
 */
export interface Area {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string[];
  homes: string[];
  nearby: { value: string; label: string; home: string }[];
  goodFor: { title: string; text: string }[];
  faq: { q: string; a: string }[];
}

export const areas: Area[] = [
  {
    slug: 'btm-layout',
    name: 'BTM Layout',
    seoTitle: 'Serviced Apartments in BTM Layout, Bengaluru | 1 BHK near Silk Board & BTM Metro',
    seoDescription:
      '1 BHK serviced apartments in BTM Layout, Bengaluru: 400 m from BTM Metro, 800 m from Silk Board Metro and 5 min from Jayadeva Hospital. Full kitchen, workspace, fast WiFi.',
    h1: 'Serviced apartments in BTM Layout',
    intro: [
      'Both of our current homes are in BTM Layout, in south Bengaluru, between Koramangala, Jayanagar and Bannerghatta Road. It is one of the best-connected parts of the city, with two metro stations, a major bus terminal and Silk Board junction on its edge.',
      'Each home is a private 1 BHK service apartment with a full kitchen, a workspace and fast WiFi. They suit short business trips, monthly stays while you relocate, and families in town for treatment at Jayadeva Hospital.',
    ],
    homes: ['cassia', 'aurelia'],
    nearby: [
      { value: '~400 m', label: 'BTM Metro Station', home: 'Aurelia' },
      { value: '800 m', label: 'Silk Board Metro Station', home: 'Cassia' },
      { value: '450 m', label: 'Kuvempunagara Bus Terminal', home: 'Cassia' },
      { value: '5 min', label: 'Jayadeva Hospital', home: 'Aurelia' },
      { value: '~7 min', label: 'Vega City Mall', home: 'Aurelia' },
      { value: '~10 min', label: 'IIM Bangalore', home: 'Aurelia' },
    ],
    goodFor: [
      { title: 'Hospital visits', text: 'Jayadeva Hospital is about five minutes from Aurelia. Cook your own meals and rest properly between visits.' },
      { title: 'Work trips', text: 'Quick links to Koramangala, HSR Layout and Electronic City by metro or road, with a workspace and fast WiFi at home.' },
      { title: 'Monthly stays', text: 'Relocating or on a project? Stay a few weeks or a few months with a full kitchen, a workspace and room to unpack.' },
    ],
    faq: [
      {
        q: 'Where exactly are your BTM Layout apartments?',
        a: 'Cassia is in Jaya Bheema Nagar, BTM 1st Stage, about 800 m from Silk Board Metro. Aurelia is on 7th Cross, 8th Main, BTM 2nd Stage, about 400 m from BTM Metro.',
      },
      {
        q: 'Which apartment is closest to Jayadeva Hospital?',
        a: 'Aurelia, in BTM 2nd Stage, is about five minutes from Jayadeva Hospital.',
      },
      {
        q: 'Can I stay for a month or longer?',
        a: 'Yes. Message us on WhatsApp with your dates and we will confirm availability and the best rate for a longer stay.',
      },
      {
        q: 'Is there parking?',
        a: 'Cassia has free car parking in the basement. At Aurelia, parking is on the street only.',
      },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
