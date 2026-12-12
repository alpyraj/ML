/**
 * Reports enquiry clicks as conversions for Google Analytics 4, Google Ads,
 * Google Tag Manager and Meta. Does nothing when no tracking ID is configured.
 *
 * It also remembers how the visitor arrived (utm_* tags and Google's gclid)
 * for the rest of their visit, so a WhatsApp click on any page can be credited
 * to the ad that brought them in.
 */
type Config = { ga4: string; ads: string; adsLabel: string; pixel: string };
declare global {
  interface Window { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}

const config: Config = JSON.parse(document.getElementById('tracking-config')?.textContent || '{}');
const KEY = 'ml-landing';
const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid'];

function campaign(): Record<string, string> {
  try {
    const params = new URLSearchParams(location.search);
    const found = Object.fromEntries(CAMPAIGN_KEYS.filter((k) => params.get(k)).map((k) => [k, params.get(k) as string]));
    if (Object.keys(found).length) sessionStorage.setItem(KEY, JSON.stringify(found));
    return JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}
const landing = campaign();

const kinds: [RegExp, string, string][] = [
  [/wa\.me|whatsapp/i, 'whatsapp', 'WhatsApp'],
  [/airbnb\./i, 'airbnb', 'Airbnb'],
  [/^tel:/i, 'phone', 'Phone'],
  [/^mailto:/i, 'email', 'Email'],
];

document.addEventListener('click', (e) => {
  const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const kind = kinds.find(([re]) => re.test(href));
  if (!kind) return;
  const [, method, label] = kind;
  const stay = document.querySelector<HTMLElement>('[data-stay]')?.dataset.stay;
  const detail = { method, link_text: link.textContent?.trim().slice(0, 60), page_path: location.pathname, stay, ...landing };

  window.dataLayer?.push({ event: 'enquiry_click', ...detail });
  window.gtag?.('event', 'generate_lead', detail);
  if (config.ads && config.adsLabel) window.gtag?.('event', 'conversion', { send_to: `${config.ads}/${config.adsLabel}` });
  window.fbq?.('track', 'Contact', { content_name: label, content_category: stay });
});

export {};
