# Marvelous Living website

Multi-property website for Marvelous Living serviced apartments, Bengaluru.

**This branch is the alternate "Garden City" design**, built to compare against the beige/olive redesign. Same content and photos; brand palette (cream, olive, rust, gold, deep brown), type (Antonio capitals, Ms Madi script, Jost body), layouts and motion: an arched hero that opens out to full screen on scroll, a parallax photo collage, printed-photo stacks, a scroll-driven marquee band, and a floating Menu / Book / WhatsApp set.

Built with [Astro](https://astro.build), [GSAP](https://gsap.com) (ScrollTrigger, SplitText) and [Lenis](https://lenis.darkroom.engineering) smooth scrolling. Page-to-page morphs use the browser's native View Transitions.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | File |
| --- | --- |
| Brand colours, type scale, buttons | `src/styles/global.css` |
| Properties (add a new stay here) | `src/data/properties.ts` |
| Site-wide copy, FAQ, stats | `src/data/site.ts` |
| Home | `src/pages/index.astro` |
| Stays list | `src/pages/stays/index.astro` |
| Property page template | `src/pages/stays/[slug].astro` |
| All animation | `src/scripts/motion.ts` |

## Photos

Photos are served from `public/images/` using the same file names as the current site
(`livingroom.webp`, `bedroom.webp`, `bedroom2.webp`, `tvunit.webp`, `interiordetail.webp`,
`dining.webp`, `kitchen.webp`, `kitchen2.webp`), converted from the photos on the current site. Higher-resolution originals (2000 px wide or more)
will make the large hero photos much sharper.

## Accessibility

- Target: WCAG 2.2 AA. Pages pass axe-core checks with no violations.
- All content is server-rendered and readable without JavaScript.
- With "reduce motion" switched on in the visitor's system settings, no scroll animation,
  smooth scrolling or page transition runs.
- Split-text animation keeps a single readable copy for screen readers.
- Hover effects also respond to keyboard focus; the photo viewer works with Esc and arrow keys.

## Search (SEO)

- Every page has its own title, description, canonical URL and social preview image (`public/og/`).
- Structured data (schema.org JSON-LD) is built in `src/data/schema.ts`: the organisation, each home as a
  `LodgingBusiness`, breadcrumbs, the list of stays and the FAQ. No prices, ratings or reviews are marked up.
- `sitemap-index.xml` is generated on build; `public/robots.txt` points to it.
- After launch: add the site to Google Search Console and Bing Webmaster Tools and submit the sitemap,
  and link the Google Business Profile for each home to its page.

## Ads and analytics (SEM)

Tracking is off until IDs are provided at build time (for example in `.env`):

```
PUBLIC_GA4_ID=G-XXXXXXX
PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXX
PUBLIC_GOOGLE_ADS_LEAD_LABEL=xxxxxxxx   # conversion label for "enquiry"
PUBLIC_GTM_ID=GTM-XXXXXX                # optional, if you manage tags in Tag Manager
PUBLIC_META_PIXEL_ID=xxxxxxxxxx         # optional, for Instagram / Facebook ads
```

Clicks on WhatsApp, Airbnb, phone and email links are sent as an `enquiry_click` dataLayer event,
a GA4 `generate_lead` event, a Google Ads conversion and a Meta `Contact` event, with the stay and any
`utm_*` / `gclid` values the visitor landed with. Use the stay pages as ad landing pages, for example
`/stays/aurelia/?utm_source=google&utm_medium=cpc&utm_campaign=btm-metro`. If you add tracking, add a
short privacy and cookie notice too.

## Airbnb ratings

The guest rating on the home page and each stay's booking card comes from
`src/data/ratings.json`. `npm run ratings` refreshes it from the public Airbnb
pages; `.github/workflows/airbnb-ratings.yml` does the same every morning at
8:00 AM India time and, if FTP secrets are set, rebuilds and uploads the site to
Hostinger. A home too new to have its own Airbnb rating shows the host's overall
rating. If Airbnb can't be read, the last values are kept.
