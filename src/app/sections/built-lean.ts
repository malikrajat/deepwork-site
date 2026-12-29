import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';
import { LEAN_CARDS, LEAN_CAVEATS, LEAN_STATS } from '../core/site';

/**
 * Built lean — the engineering side of the promise.
 *
 * Privacy claims are easier to believe when the app is also cheap to run. This
 * section puts the measured resource facts beside the privacy promise: a Rust
 * core compiled for size, local deterministic analysis, bounded caches and a
 * software collector, battery-aware loops, a small built UI and a documented
 * 181 MB speech model that is the one deliberate large file. Every figure is
 * in `core/site.ts` with its source in the application repository.
 */
@Component({
  selector: 'dw-built-lean',
  imports: [Reveal],
  templateUrl: './built-lean.html',
})
export class BuiltLean {
  readonly stats = LEAN_STATS;
  readonly cards = LEAN_CARDS;
  readonly caveats = LEAN_CAVEATS;
}
