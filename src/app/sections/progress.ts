import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * Progress & adaptive rescheduling.
 *
 * Read from spec 021 and the application's Progress page: the roll-ups,
 * velocity and projection rules, the five charts, disruption loss and
 * reschedule proposals, proactive triggers, the tailored routine, tips and
 * feedback loop. Every one is deterministic local arithmetic.
 */
@Component({
  selector: 'dw-progress',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './progress.html',
})
export class Progress {
  readonly shot = {
    src: 'screenshots/progress-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Progress & adaptive rescheduling page: 95h of deep work, 38% completion, actual vs planned velocity, two active goals, macro analytics tiles and donut charts for completed vs remaining, goal status mix and time allocation.',
  };

  readonly cards = [
    {
      glyph: '◔',
      title: 'Roll-ups at every level',
      body: 'Goals, milestones, subtasks and standalone tasks each carry completion, planned and actual time, breakdown efficiency and a status chip — Ahead, On Track, At Risk, Behind or Done — built from your focus sessions and logged daily minutes.',
    },
    {
      glyph: '⤢',
      title: 'Velocity and honest projections',
      body: 'Planned pace against actual pace, an eight-week trend, variance, required-per-week pace and a projected finish date with a confidence level. Until real progress exists it falls back to the plan and says so.',
    },
    {
      glyph: '◕',
      title: 'Five charts, one story',
      body: 'Completed vs remaining, goal status mix, time allocation per goal, deep work per week and planned vs actual velocity — alongside macro analytics for the whole system and a micro view for every goal, milestone, leaf and task.',
    },
    {
      glyph: '△',
      title: 'Bottlenecks with next steps',
      body: 'Velocity, deadline, disruption, estimate overrun (more than 25% longer than planned) and overdue task checks each get a plain-language reason and a concrete suggestion — shrink the block, re-date it, batch shallow work.',
    },
    {
      glyph: '↻',
      title: 'Rescheduling around real life',
      body: 'Log a disruption — sickness, a personal event, travel, heavier workload or other — with dates, capacity and notes. A proposal shifts unfinished milestones, re-places remaining items and reserved sessions around blackout days, shifts task deadlines, preserves completed work and lists every change. Nothing moves until you apply it, and an applied disruption is never double-counted.',
    },
    {
      glyph: '☼',
      title: 'Check-ins, routine, tips and feedback',
      body: 'Proactive triggers cover session starts, milestone check-ins and deadline risk, inside quiet hours you choose. A tailored routine, productivity tips with a “why now” reason, preferences for block length, breaks, energy peak and intensity, and a 1–5 feedback loop turn your own patterns into small refinements — all computed by local rules.',
    },
  ] as const;
}
