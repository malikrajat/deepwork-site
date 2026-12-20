import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { HERO_KEYWORDS, SITE, SOURCE_LABEL } from '../core/site';

/**
 * The first screen.
 *
 * The job of this component is to answer four questions before a visitor
 * scrolls: what it is, what it is not, what it costs, and where the data goes.
 * Everything else on the page is detail.
 *
 * The mockup is a real screenshot of the real application inside a browser
 * frame — not a redrawn illustration — and it is the only image on the page
 * that is loaded eagerly. It is also deliberately never animated from zero
 * opacity: it is the largest paint on the page, so animating it in would delay
 * the one measurement the site is trying to protect.
 */
@Component({
  selector: 'dw-hero',
  imports: [NgOptimizedImage],
  templateUrl: './hero.html',
})
export class Hero {
  readonly site = SITE;
  readonly sourceLabel = SOURCE_LABEL;
  readonly keywords = HERO_KEYWORDS;

  /** The dashboard capture is 1440x900; the frame keeps that ratio. */
  readonly shot = {
    src: 'screenshots/dashboard-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork dashboard: a 25-minute focus session linked to Write the launch note, the daily focus goal at 4 of 8, the session cycle showing the next long break, the live activity rail of today’s four sessions, and the current focus card below.',
  };

  readonly facts = [
    'Windows · macOS · Linux · any browser',
    'Your data, your machine',
    'No account · No card · Nothing',
  ] as const;
}
