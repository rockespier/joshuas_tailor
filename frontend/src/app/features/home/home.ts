import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HomeBridal } from './home-bridal';
import { HomeFaq } from './home-faq';
import { HomeHero } from './home-hero';
import { HomePrices } from './home-prices';
import { HomeProcess } from './home-process';
import { HomeReviews } from './home-reviews';
import { HomeServices } from './home-services';
import { HomeVisit } from './home-visit';

@Component({
  selector: 'app-home',
  imports: [HomeHero, HomeServices, HomePrices, HomeProcess, HomeBridal, HomeReviews, HomeFaq, HomeVisit],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-home-hero />
    <app-home-services />
    <app-home-prices />
    <app-home-process />
    <app-home-bridal />
    <app-home-reviews />
    <app-home-faq />
    <app-home-visit />
  `,
})
export class Home {}
