import { hostRating } from './ratings';
const WA_NUMBER = '919048690340';

/** A WhatsApp link with a ready-written first message. */
export const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const site = {
  name: 'Marvelous Living',
  tagline: 'Serviced apartments in Bengaluru',
  url: 'https://marvelousliving.in',
  email: 'marvelousliving.blr@gmail.com',
  /** Shown on the page and used for tel: links and structured data. */
  phone: '+91 90486 90340',
  phoneHref: 'tel:+919048690340',
  airbnbProfile: 'https://www.airbnb.co.in/h/marvelousliving',
  checkIn: '12:00',
  checkOut: '10:00',
  whatsapp: 'https://wa.me/919048690340',
  whatsappEnquiry:
    "https://wa.me/919048690340?text=Hi%20Marvelous%20Living%2C%20I%27d%20like%20to%20check%20availability.",
  stats: [
    { value: hostRating, label: 'From our Airbnb guests' },
  ],
  pillars: [
    {
      title: 'All yours',
      text: 'No shared rooms. Every booking is a private apartment, set up to live in rather than just sleep in.',
    },
    {
      title: 'Ready for work',
      text: 'Fast WiFi, a workspace and a quiet bedroom. Good for video calls by day and rest by night.',
    },
    {
      title: 'Functional kitchen',
      text: 'Cook your own meals with a stove, cookware, clean drinking water and everyday essentials.',
    },
  ],
  faq: [
    {
      q: 'What are check-in and check-out times?',
      a: 'Check-in is from 12:00 PM, and check-out is by 10:00 AM. Early check-in or late check-out may be possible depending on availability. Message us in advance and we will do our best.',
    },
    {
      q: 'How quickly will I hear back on WhatsApp?',
      a: 'We usually reply within the hour, and always within 24 hours. For urgent same-day enquiries, mention that in your message.',
    },
    {
      q: 'Do you allow pets?',
      a: "Message us before booking and we'll let you know what's possible for your pet and stay.",
    },
    {
      q: 'Is parking available?',
      a: 'It depends on the home. Cassia has free car parking in the basement. At Aurelia, parking is on the street only; there is no parking inside the property.',
    },
    {
      q: 'Do you offer monthly stays?',
      a: 'Yes. Our apartments are furnished for stays of a few weeks to a few months, with no brokerage or long lease. Message us on WhatsApp with your dates for a monthly rate.',
    },
    {
      q: 'Can I book directly instead of through Airbnb?',
      a: "Message us on WhatsApp with your dates and we'll confirm availability and share the best way to book.",
    },
  ],
};
