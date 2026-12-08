export interface Photo {
  src: string;
  srcset?: string;
  width: number;
  height: number;
  alt: string;
}

export interface PricedService {
  id: string;
  name: string;
  /** Starting price in USD. Placeholder until the client confirms real prices. */
  fromPrice: number;
  unit?: string;
  turnaround: string;
  features: string[];
}

export interface ServiceCategory {
  slug: string;
  name: string;
  summary: string;
  description: string;
  photo: Photo;
  services: PricedService[];
}

export interface ProcessStep {
  title: string;
  text: string;
  photo: Photo;
}

export interface Testimonial {
  author: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Guarantee {
  title: string;
  text: string;
}

export interface DayHours {
  /** 0 = Sunday … 6 = Saturday */
  day: number;
  label: string;
  /** "HH:mm" 24 h, null when closed */
  open: string | null;
  close: string | null;
}

export type OrderStatus = 'received' | 'in-process' | 'quality-check' | 'ready' | 'picked-up';

export interface OrderEvent {
  status: OrderStatus;
  at: string;
}

export interface Order {
  number: string;
  items: string[];
  promisedFor: string;
  events: OrderEvent[];
}

export interface BookingRequest {
  categorySlug: string;
  serviceId: string | null;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export interface BookingConfirmation {
  code: string;
  request: BookingRequest;
}
