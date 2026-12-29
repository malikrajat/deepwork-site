import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';
import { HONEST_LIMITS, STRENGTHS } from '../core/site';

/**
 * Why DeepWork — and what it is not.
 *
 * Two panels side by side: the things the app is genuinely good at, and the
 * honest boundaries of the promise. Both lists live in `core/site.ts` so the
 * wording is maintained and checked in one place.
 */
@Component({
  selector: 'dw-why',
  imports: [Reveal],
  templateUrl: './why.html',
})
export class Why {
  readonly strengths = STRENGTHS;
  readonly limits = HONEST_LIMITS;
}
