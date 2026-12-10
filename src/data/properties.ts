export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Property {
  slug: string;
  /** Display name, e.g. "Cassia" */
  name: string;
  number: string;
  area: string;
  city: string;
  type: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  beds: string;
  parking: boolean;
  summary: string;
  description: string[];
  hero: Photo;
  gallery: Photo[];
  amenities: { title: string; text: string }[];
  distances: { value: string; label: string }[];
  airbnbUrl: string;
  mapsUrl?: string;
  address?: string;
  /** Search result title and description (keep under ~60 and ~155 characters). */
  seoTitle: string;
  seoDescription: string;
  /** True while the photos are still placeholders. */
  draft?: boolean;
}

const img = (src: string, alt: string, width: number, height: number): Photo => ({
  src: `/images/${src}`,
  alt,
  width,
  height,
});

const photos = {
  living: img('livingroom.webp', 'Living room with a pink sofa and a textured feature wall', 639, 654),
  bedroom: img('bedroom.webp', 'Double bed with beige linen between a wooden wardrobe and sheer curtains', 1400, 970),
  tv: img('tvunit.webp', 'Wall-mounted smart TV above a walnut floating console with two potted plants', 1400, 985),
  detail: img('interiordetail.webp', 'A gold and blue floral wall clock', 1400, 788),
  bedroom2: img('bedroom2.webp', 'Bedroom with a double bed and a mosaic mirror on the wardrobe', 1400, 788),
  dining: img('dining.webp', 'Dining area', 720, 812),
  kitchen: img('kitchen.webp', 'Kitchen with white cabinets and a bright window', 619, 1100),
  sofa: img('cassia-sofa.webp', 'Blush three-seater sofa with gold and marble nesting tables on a patterned rug', 1400, 942),
  openPlan: img('cassia-open-plan.webp', 'Open-plan living and dining area with a TV console, a desk and a four-seater dining table', 1400, 788),
  art: img('cassia-wall-art.webp', 'Two framed still-life prints of vases', 1400, 788),
  wall: img('cassia-feature-wall.webp', 'A palm plant against the textured feature wall', 619, 1100),
  kitchen2: img('kitchen2.webp', 'Sugar, coffee and tea jars on a kitchen shelf', 1400, 788),
};

const aurelia = {
  living: img('aurelia-living.webp', 'Aurelia living room: a brown three-seater sofa, a wooden coffee table and a framed moonlit painting', 989, 1100),
  tv: img('aurelia-tv-unit.webp', 'Wall-mounted TV on a wood panel with a shelf of books, a woven lamp and plants', 733, 1100),
  bedroom: img('aurelia-bedroom.webp', 'Double bed with a wooden headboard, olive cushions and maroon curtains', 830, 1100),
  wardrobe: img('aurelia-wardrobe.webp', 'Two-door wooden wardrobe with a full-length mirror on the side', 619, 1100),
  kitchen: img('aurelia-kitchen.webp', 'Kitchen counter with a two-burner gas stove and an electric cooker', 944, 1100),
  oven: img('aurelia-oven.webp', 'Oven toaster grill under a shelf of white and gold mugs', 829, 1100),
  water: img('aurelia-water-purifier.webp', 'Water purifier above the kitchen sink', 619, 1100),
  fridge: img('aurelia-fridge.webp', 'Single-door refrigerator in the utility area', 619, 1100),
  basin: img('aurelia-washbasin.webp', 'Wash basin and mirror in the bathroom', 619, 1100),
  lounge: img('aurelia-lounge.webp', 'Aurelia living room: a brown sofa set, a wooden coffee table, a floor lamp and a patterned rug', 1400, 788),
  lamp: img('aurelia-lamp.webp', 'A linen-shaded table lamp glowing in the corner', 620, 1100),
  bathroom: img('aurelia-bathroom.webp', 'Bathroom with a western toilet and grey stone tiles', 619, 1100),
};

const coreAmenities = [
  { title: 'High-speed WiFi', text: 'Fast, reliable and free. Good enough for video calls or streaming.' },
  { title: 'Full kitchen', text: 'Well-equipped for cooking your own meals, with a dedicated dining area.' },
  { title: 'Dedicated workspace', text: 'A proper desk and chair, not just a corner of the bed.' },
  { title: 'Free car parking', text: 'Convenient parking in the basement, at no extra cost.' },
  { title: 'Smart TV', text: 'Stream your own shows after a day out.' },
  { title: 'Comfortable living area', text: 'A proper living room to relax in, not just a bed to sleep in.' },
  { title: 'Cosy, quiet bedroom', text: 'A calm space to unwind after work or a day of exploring.' },
  { title: 'Direct WhatsApp support', text: 'A real person, not a chatbot, for anything you need.' },
];

export const properties: Property[] = [
  {
    slug: 'cassia',
    name: 'Cassia',
    seoTitle: 'Cassia: 1 BHK Serviced Apartment, BTM Layout | Marvelous Living',
    seoDescription:
      '1 BHK serviced apartment in BTM Layout 1st Stage, Bengaluru. Full kitchen, workspace, fast WiFi and free parking. 800 m to Silk Board Metro.',
    number: '01',
    area: 'BTM Layout 1st Stage',
    city: 'Bengaluru',
    type: '1 BHK apartment',
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    beds: '1 double + sofa',
    parking: true,
    summary:
      'A comfortable one-bedroom home for small families, business travellers and everyone in between.',
    description: [
      "Cassia sits in BTM Layout 1st Stage, one of Bengaluru's best-connected neighbourhoods: close to metro and bus links, everyday cafés, and the malls and restaurants of Koramangala.",
      'The apartment has a comfortable living room, a well-equipped kitchen, a dedicated dining area, and a cosy bedroom with a clean, functional bathroom. The whole space is yours for the length of your stay.',
    ],
    hero: photos.living,
    gallery: [photos.sofa, photos.openPlan, photos.living, photos.bedroom, photos.bedroom2, photos.dining, photos.tv, photos.kitchen, photos.kitchen2, photos.wall, photos.art, photos.detail],
    amenities: coreAmenities,
    distances: [
      { value: '450 m', label: 'Kuvempunagara Bus Terminal' },
      { value: '800 m', label: 'Silk Board Metro Station' },
      { value: '~10 min', label: 'Drive to Vega City Mall and Nexus Mall' },
      { value: 'Nearby', label: 'Cafés, restaurants and Koramangala nightlife' },
    ],
    airbnbUrl: 'https://www.airbnb.co.in/h/marvelousliving',
    mapsUrl: 'https://maps.app.goo.gl/ko3RnA2fruG1Bn977',
    address: 'Jaya Bheema Nagar, BTM 1st Stage, Bengaluru',
  },
  {
    slug: 'aurelia',
    name: 'Aurelia',
    seoTitle: 'Aurelia: 1 BHK Serviced Apartment near BTM Metro | Marvelous Living',
    seoDescription:
      '1 BHK serviced apartment in BTM Layout 2nd Stage, about 400 m from BTM Metro and 5 min from Jayadeva Hospital. Full kitchen, workspace, fast WiFi.',
    number: '02',
    area: 'BTM Layout 2nd Stage',
    city: 'Bengaluru',
    type: '1 BHK apartment',
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    beds: 'Queen + sofa',
    parking: false,
    summary:
      'A one-bedroom home a short walk from BTM Metro.',
    description: [
      'Aurelia is in BTM Layout 2nd Stage, about 400 m from BTM Metro, with cafés and restaurants nearby and Vega City Mall a few minutes away. It suits business travellers, visiting academics and families in town for treatment at Jayadeva Hospital.',
      'The apartment sleeps two, with a queen bed in the bedroom, a sofa in the living room, a full kitchen and one bathroom. The whole space is yours for the length of your stay. Parking is on the street only; there is no parking inside the property.',
    ],
    hero: aurelia.living,
    gallery: [aurelia.lounge, aurelia.living, aurelia.tv, aurelia.bedroom, aurelia.wardrobe, aurelia.kitchen, aurelia.oven, aurelia.water, aurelia.fridge, aurelia.basin, aurelia.bathroom, aurelia.lamp],
    amenities: coreAmenities.map((a) =>
      a.title === 'Free car parking'
        ? { title: 'On-street parking', text: 'Parking is on the street outside. There is no parking inside the property.' }
        : a,
    ),
    distances: [
      { value: '~400 m', label: 'BTM Metro Station' },
      { value: '5 min', label: 'Jayadeva Hospital' },
      { value: '~7 min', label: 'Vega City Mall' },
      { value: '~10 min', label: 'IIM Bangalore' },
      { value: 'Nearby', label: 'Cafés and restaurants' },
    ],
    airbnbUrl: 'https://www.airbnb.co.in/h/marvelousliving',
    // Address search until we have the exact pin link from Google Maps.
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7th+Cross%2C+8th+Main%2C+8th+Main%2C+BTM+2nd+Stage%2C+Bengaluru',
    address: '7th Cross, 8th Main, BTM 2nd Stage, Bengaluru',
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
