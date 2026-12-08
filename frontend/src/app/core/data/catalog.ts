import { Faq, Guarantee, ProcessStep, ServiceCategory, Testimonial } from '../models';
import { PHOTOS } from './photos';

/**
 * Service catalogue built from the services listed on joshuastailor.com.
 * PRICES ARE ILLUSTRATIVE PLACEHOLDERS — TODO(client): replace with real "from" prices.
 */
export const CATEGORIES: ServiceCategory[] = [
  {
    slug: 'alterations',
    name: 'Alterations',
    summary: 'Hems, tapering, resizing and zips for everyday clothes, uniforms and formal wear.',
    description:
      'Every alteration is pinned on you and finished on the premises. You try it on before you leave, so the fit is right the first time.',
    photo: PHOTOS.fitting,
    services: [
      { id: 'pant-hem', name: 'Pants & jeans hem', fromPrice: 15, turnaround: '2–3 days', features: ['Original hem kept on jeans', 'Pinned at the fitting', 'Same-day available'] },
      { id: 'taper', name: 'Taper or take in', fromPrice: 22, turnaround: '3–4 days', features: ['Pants, shirts and blouses', 'Seams graded for a clean line', 'Try-on before pickup'] },
      { id: 'sleeves', name: 'Jacket sleeves', fromPrice: 30, turnaround: '4–5 days', features: ['Shortened from the cuff or shoulder', 'Working buttonholes kept', 'Lining re-set by hand'] },
      { id: 'dress-hem', name: 'Dress or skirt hem', fromPrice: 28, turnaround: '3–5 days', features: ['Blind stitch or rolled hem', 'Linings and layers matched', 'Formal and everyday'] },
      { id: 'zipper', name: 'Zipper replacement', fromPrice: 18, turnaround: '2–3 days', features: ['Pants, skirts, jackets, coats', 'Metal or invisible zips', 'Colour-matched'] },
    ],
  },
  {
    slug: 'bridal',
    name: 'Wedding & Bridal',
    summary: 'Gowns, bridesmaid dresses, suits and tuxedos fitted for the day.',
    description:
      'From the first fitting to the morning of the wedding, one tailor follows your gown: hem, bustle, bodice and straps, then pressing and a garment bag to take it home.',
    photo: PHOTOS.bride,
    services: [
      { id: 'gown-hem', name: 'Wedding gown hem', fromPrice: 150, turnaround: '2–4 weeks', features: ['Every layer and lace edge', 'Two or three fittings', 'Final press included'] },
      { id: 'bustle', name: 'Bustle', fromPrice: 75, turnaround: '1–2 weeks', features: ['French or American bustle', 'Shown to your helper at pickup', 'Hand-sewn points'] },
      { id: 'bodice', name: 'Bodice take-in', fromPrice: 95, turnaround: '2–3 weeks', features: ['Side seams and boning', 'Straps and cups adjusted', 'Fitted on you'] },
      { id: 'tux', name: 'Suit or tuxedo fitting', fromPrice: 45, turnaround: '1 week', features: ['Groom and groomsmen', 'Sleeves, waist and hems', 'Pressed for the day'] },
      { id: 'gown-clean', name: 'Gown cleaning & preservation', fromPrice: 180, turnaround: '3–4 weeks', features: ['Stain treatment by hand', 'Acid-free box', 'Yellowing restored'] },
    ],
  },
  {
    slug: 'custom-tailoring',
    name: 'Custom Tailoring',
    summary: 'Suits, women’s suits and formal wear cut and made to your measurements.',
    description:
      'Choose the cloth, the cut and the details at a fitting in the shop or by video call. The garment is made to your measurements and fitted until it sits right.',
    photo: PHOTOS.bespokeRoom,
    services: [
      { id: 'custom-suit', name: 'Custom suit', fromPrice: 650, turnaround: '4–6 weeks', features: ['Cloth chosen at the fitting', 'Two fittings', 'Free adjustments for 30 days'] },
      { id: 'womens-suit', name: 'Women’s suit', fromPrice: 600, turnaround: '4–6 weeks', features: ['Jacket with pants or skirt', 'Cut to your measurements', 'Two fittings'] },
      { id: 'formal', name: 'Formal wear', fromPrice: 450, turnaround: '3–5 weeks', features: ['Dinner jackets and gowns', 'Silk lapels and trims', 'Pressed and bagged'] },
      { id: 'virtual', name: 'Virtual consultation', fromPrice: 0, turnaround: '30 min', features: ['By video call', 'Cloth and style advice', 'Free'] },
    ],
  },
  {
    slug: 'dry-cleaning',
    name: 'Dry Cleaning & Care',
    summary: 'Suits, delicates, leather, bedding and comforters cleaned and pressed on site.',
    description:
      'Every piece is inspected before cleaning, treated for stains by hand and pressed on the premises, following the care label.',
    photo: PHOTOS.dryCleanRack,
    services: [
      { id: 'shirt', name: 'Shirt, laundered & pressed', fromPrice: 4, turnaround: 'Next day', features: ['On a hanger or folded', 'Light or medium starch', 'Same-day before 10 AM'] },
      { id: 'suit-clean', name: 'Two-piece suit', fromPrice: 18, turnaround: '2 days', features: ['Pre-clean inspection', 'Spot removal by hand', 'Hand-finished press'] },
      { id: 'dress-clean', name: 'Dress or delicate', fromPrice: 16, turnaround: '2–3 days', features: ['Silk, beading and lace', 'Care label followed', 'Covered on the hanger'] },
      { id: 'leather', name: 'Leather cleaning', fromPrice: 60, turnaround: '1–2 weeks', features: ['Jackets, bags and suede', 'Colour and finish kept', 'Conditioned'] },
      { id: 'comforter', name: 'Comforter & bedding', fromPrice: 35, turnaround: '3–4 days', features: ['Down and synthetic', 'Sheets, towels and linens', 'Folded in a bag'] },
    ],
  },
  {
    slug: 'repairs',
    name: 'Repair & Restoration',
    summary: 'Mending, patching, leather repair and embroidery to bring clothes back.',
    description:
      'Tears, worn seams and broken linings mended so they disappear. Bring the piece in and we quote before any work starts.',
    photo: PHOTOS.singer,
    services: [
      { id: 'mending', name: 'Mending & seams', fromPrice: 10, turnaround: '2–3 days', features: ['Split seams and small tears', 'Buttons replaced', 'Matched thread'] },
      { id: 'patching', name: 'Patching', fromPrice: 15, turnaround: '3–4 days', features: ['Invisible or visible', 'Denim and workwear', 'Elbows and knees'] },
      { id: 'lining', name: 'Lining replacement', fromPrice: 65, turnaround: '1–2 weeks', features: ['Jackets and coats', 'Bemberg or satin', 'Pockets rebuilt'] },
      { id: 'leather-repair', name: 'Leather repair', fromPrice: 40, turnaround: '1–2 weeks', features: ['Seams and tears', 'Zips and panels', 'Colour touched up'] },
      { id: 'embroidery', name: 'Embroidery', fromPrice: 20, turnaround: '1 week', features: ['Names and monograms', 'Uniforms and gifts', 'Quote on your design'] },
    ],
  },
  {
    slug: 'laundry',
    name: 'Wash & Fold',
    summary: 'Everyday laundry washed, dried and folded, with locker pickup and drop-off.',
    description:
      'Drop a bag at the counter or in a laundry locker and collect it clean and folded. Same-day service when it’s in before 10 AM.',
    photo: PHOTOS.pressing,
    services: [
      { id: 'wash-fold', name: 'Wash & fold', fromPrice: 2, unit: 'lb', turnaround: 'Next day', features: ['Sorted by colour', 'Your detergent on request', '10 lb minimum'] },
      { id: 'same-day', name: 'Same-day service', fromPrice: 10, unit: 'order', turnaround: 'Same day', features: ['In by 10 AM', 'Ready after 4 PM', 'Laundry and pressing'] },
      { id: 'locker', name: 'Laundry locker', fromPrice: 0, turnaround: '24/7 drop-off', features: ['Drop off any time', 'Text when ready', 'Pay online'] },
    ],
  },
];

export const PROCESS: ProcessStep[] = [
  { title: 'Drop off or book a fitting', text: 'Come to the counter, use a laundry locker or book a time for a fitting.', photo: PHOTOS.fitting },
  { title: 'Inspection', text: 'Each piece is checked for stains, wear and its care label before anything starts.', photo: PHOTOS.tape },
  { title: 'Tailoring and care', text: 'Alterations, repairs and cleaning are all done on the premises, never sent out.', photo: PHOTOS.sewingHands },
  { title: 'Pressed and checked', text: 'Hand-finished pressing, then a last look at every seam, button and hem.', photo: PHOTOS.ironing },
  { title: 'Ready for pickup', text: 'We text you when it’s ready. Try it on at the counter before you leave.', photo: PHOTOS.dryCleanRack },
];

/** From joshuastailor.com (punctuation lightly tidied). */
export const TESTIMONIALS: Testimonial[] = [
  { author: 'Eric Semper', quote: 'Amazing work. All alterations done accurately and had me inspect and try everything on before leaving. Truly recommend.' },
  { author: 'Karla Sherman', quote: 'Pablo is excellent! I dropped of a dress and he was able to tailor it exactly how I needed it in just one hour. Highly recommended! So glad to see this business in Cranston.' },
  { author: 'Greg Stascavage', quote: 'Perfect tailored pants! The fit was perfect! I did ask for a lot of altering and he did it with ease. Great customer service! Definitely will use them for all my dry cleaning and tailored needs!' },
];

/** Proposed wording — TODO(client): confirm guarantees. */
export const GUARANTEES: Guarantee[] = [
  { title: 'Fit guarantee', text: 'Not right at the try-on? We adjust it again at no charge for 30 days.' },
  { title: 'Inspected before cleaning', text: 'Stains, loose buttons and wear are noted with you before we start.' },
  { title: 'Ready when promised', text: 'If an order isn’t ready on the promised day, the next one is on us.' },
];

export const FAQS: Faq[] = [
  { question: 'Do I need an appointment?', answer: 'Not for dry cleaning or simple alterations: just come in during opening hours. Book a time for bridal fittings, custom tailoring and anything you want to try on with the tailor.' },
  { question: 'How long do alterations take?', answer: 'Most hems and take-ins are ready in 2 to 4 days. Same-day service is available for many items when they’re in by 10 AM. Bridal work takes 2 to 4 weeks, so book early.' },
  { question: 'When should I bring my wedding dress?', answer: 'Six to eight weeks before the wedding for the first fitting, with the shoes and undergarments you’ll wear on the day.' },
  { question: 'Do you clean leather, suede and comforters?', answer: 'Yes. Leather and suede are cleaned and conditioned, and comforters, bedding and towels are washed on the premises.' },
  { question: 'How do the laundry lockers work?', answer: 'Drop your bag in a locker at any time and we text you when it’s clean and ready. You pay online and collect from the same locker.' },
  { question: 'Can I check where my order is?', answer: 'Yes. Enter the order number on your ticket on the Track order page to see whether it’s received, in progress or ready for pickup.' },
  { question: 'How do I pay?', answer: 'Cash and all major cards in the shop. Online payment for locker orders.' },
];
