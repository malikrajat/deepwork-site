import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';
import { METRICS } from '../core/site';

/**
 * Insights.
 *
 * The analysis is deterministic local arithmetic over the visitor's own records:
 * rule-based sentences and totals computed on the machine from sessions, tasks,
 * habits and journal entries. Nothing is uploaded, no model is in the loop, and
 * the same records always produce the same reading.
 */
@Component({
  selector: 'dw-insights',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './insights.html',
})
export class Insights {
  readonly metrics = METRICS;

  readonly shot = {
    src: 'screenshots/analytics-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Analytics page: focus and task trend tiles, habit consistency and journalling figures, a What the numbers say list of plain-language readings, and the 12-week focus consistency heatmap below.',
  };

  /** Real readings of the kind the app writes — phrased as the app phrases them. */
  readonly readings = [
    'You have focused 5 days in a row — the habit is doing the work.',
    'Best habit: Reading at 82% over 30 days (11-day streak).',
    'Focus is longest between 09:00 and 11:00 — 34% of all your focus.',
    'Focus averages 96m on the days you wrote, against 61m on the days you did not.',
  ] as const;
}
