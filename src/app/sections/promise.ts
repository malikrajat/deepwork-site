import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';
import { PROMISE_CARDS, PROMISE_KEYWORDS } from '../core/site';

/**
 * The promise, told as a story rather than a badge.
 *
 * The hero gives the keywords; this section explains why each one is true for
 * DeepWork and where the honest limits are. The keywords and cards live in
 * `core/site.ts` so every phrase can be checked in one place.
 */
@Component({
  selector: 'dw-promise',
  imports: [Reveal],
  templateUrl: './promise.html',
})
export class PromiseSection {
  readonly keywords = PROMISE_KEYWORDS;
  readonly cards = PROMISE_CARDS;
}
