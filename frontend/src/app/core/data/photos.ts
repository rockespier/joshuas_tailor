import { Photo } from '../models';

/** Stand-in photographs from Wikimedia Commons (see /credits). Replace with the client's own. */
const p = (id: string, sizes: number[], width: number, height: number, alt: string): Photo => {
  const largest = sizes[sizes.length - 1];
  return {
    src: `img/photo-${id}-${largest}.jpg`,
    srcset: sizes.map((s) => `img/photo-${id}-${s}.jpg ${s}w`).join(', '),
    width,
    height,
    alt,
  };
};

export const PHOTOS = {
  hero: {
    src: 'img/photo-f61846071-1280.jpg',
    srcset:
      'img/photo-f61846071-500.jpg 500w, img/photo-f61846071-960.jpg 960w, img/photo-f61846071-1280.jpg 1280w, img/photo-f61846071.jpg 1920w',
    width: 1920,
    height: 1280,
    alt: 'Pinstripe jacket on a tailor’s dress form with a measuring tape',
  } satisfies Photo,
  fitting: p('f79774199', [500, 960], 960, 1433, 'Tailor pinning the fit of a client’s suit jacket'),
  bespokeRoom: p('f74691748', [500, 960], 960, 722, 'Fitting room lined with suit fabrics'),
  bride: p('f94924924', [500], 500, 746, 'Bride in a white gown holding her bouquet'),
  gownsRack: p('f123879495', [500, 960], 960, 640, 'Wedding gowns hanging side by side'),
  sewingHands: p('f197346736', [500, 960], 960, 640, 'Hands guiding fabric under a sewing machine needle'),
  tape: p('f162891386', [500, 960], 960, 640, 'Tailor’s measuring tape'),
  tools: p('f63315527', [500, 960], 960, 640, 'Measuring tape, scissors and thread on a white table'),
  dryCleanRack: p('f3750563', [500, 960], 960, 640, 'Freshly cleaned garments in plastic covers on a rack'),
  ironing: p('f18357962', [500], 500, 746, 'Pressing a shirt collar with a steam iron'),
  thread: p('f198617895', [500, 960], 960, 640, 'Needle resting on spools of thread'),
  lapel: p('f85699021', [500], 500, 500, 'Close-up of a suit lapel'),
  scissors: p('f154091180', [500, 960], 960, 1280, 'Tailor’s shears'),
  singer: p('f88752360', [500, 960], 960, 640, 'Mending a garment on a sewing machine'),
  jacket: p('f153797373', [500], 500, 758, 'Made-to-measure jacket on a dress form'),
  pressing: p('f63274118', [500, 960], 960, 681, 'Tailor pressing cloth with a traditional iron'),
  gown: p('f165640864', [500, 960], 960, 1280, 'Handmade wedding gown on a dress form'),
};
