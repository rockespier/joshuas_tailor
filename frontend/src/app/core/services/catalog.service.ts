import { Injectable } from '@angular/core';
import { CATEGORIES, FAQS, GUARANTEES, PROCESS, TESTIMONIALS } from '../data/catalog';
import { ServiceCategory } from '../models';

/**
 * Mock catalogue. In F1 the same API is backed by the .NET API (generated OpenAPI client)
 * so components do not change.
 */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly categories = CATEGORIES;
  readonly process = PROCESS;
  readonly testimonials = TESTIMONIALS;
  readonly guarantees = GUARANTEES;
  readonly faqs = FAQS;

  bySlug(slug: string): ServiceCategory | undefined {
    return this.categories.find((c) => c.slug === slug);
  }
}
