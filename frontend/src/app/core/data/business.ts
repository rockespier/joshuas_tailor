import { DayHours } from '../models';

/**
 * Business facts taken from joshuastailor.com (2026-12-07).
 * TODO(client): confirm main phone (3 published) and the WhatsApp number.
 */
export const BUSINESS = {
  name: "Joshua's Alterations & Dry Cleaner",
  shortName: "Joshua's",
  since: 1991,
  street: '48a Rolfe Square',
  city: 'Cranston',
  region: 'RI',
  postalCode: '02910',
  phoneDisplay: '(401) 941-6330',
  phoneHref: 'tel:+14019416330',
  whatsappHref: 'https://wa.me/14019416330',
  email: 'info@joshuastailor.com',
  mapHref: 'https://www.google.com/maps/search/?api=1&query=48a+Rolfe+Square+Cranston+RI+02910',
  reviewsHref: 'https://www.google.com/maps/search/?api=1&query=Joshuas+Tailor+Dry+Cleaners+Cranston+RI',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/100046632131941/' },
    { label: 'Instagram', href: 'https://www.instagram.com/joshuastailordrycleaners' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@joshuastailor' },
  ],
} as const;

export const HOURS: DayHours[] = [
  { day: 1, label: 'Monday', open: '08:30', close: '17:00' },
  { day: 2, label: 'Tuesday', open: '08:30', close: '17:00' },
  { day: 3, label: 'Wednesday', open: '08:30', close: '17:00' },
  { day: 4, label: 'Thursday', open: '08:30', close: '17:00' },
  { day: 5, label: 'Friday', open: '08:30', close: '17:00' },
  { day: 6, label: 'Saturday', open: '08:30', close: '16:30' },
  { day: 0, label: 'Sunday', open: null, close: null },
];

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${suffix}`;
}
