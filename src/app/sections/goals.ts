import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * Goals, Breakdown & schedule, and the daily task breakdown.
 *
 * Every fact here was read from specs 018–020 and the application's Goals and
 * Breakdown pages: the extraction inputs, the 0–100 focus alignment weights,
 * the three breakdown shapes by goal length, the collision-free scheduling
 * rules and the 25-minute daily rhythm with its mandatory 5-minute break.
 */
@Component({
  selector: 'dw-goals',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './goals.html',
})
export class Goals {
  readonly shot = {
    src: 'screenshots/goals-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Goals page: Goal extraction over local records, focus alignment, status chips for On Track, At Risk, Blocked, Planned and Completed, and ranked immediate priorities including Publish a substantial piece of work.',
  };

  readonly breakdownShot = {
    src: 'screenshots/breakdown-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Breakdown & schedule page: goal plans and focus blocks above the Daily task breakdown, where Write the launch note is split into two 25-minute micro-tasks with a mandatory 5-minute break and [TODO] status chips.',
  };

  readonly goalPoints = [
    {
      title: 'Reads your records, and optional logs.',
      body: 'Tasks, focus sessions, journal notes, habits, planned blocks and any pasted task, activity or journal lines become candidate goals, each with the evidence that suggested it.',
    },
    {
      title: 'Suggests, then shows why.',
      body: 'The top three suggestions are ranked by deadline urgency, task leverage, focus alignment and timeline risk. Focus alignment scores 0–100 from uninterrupted deep-work ratio, task leverage, consistency and inverse shallow load.',
    },
    {
      title: 'Structured, not a sticky note.',
      body: 'Every goal carries an action-stated name, start and end dates, cadence, breakdown method, milestones, a parent goal and linked tasks. Live validation checks dates, linked blocks outside the window, overlapping goals, child bounds and hierarchy cycles.',
    },
    {
      title: 'Chips that mean something.',
      body: 'On Track, At Risk / Overlap Warning, Blocked / Overdue, Planned and Completed pair colour with text and a shape, and every issue carries a plain-language message and a concrete suggestion.',
    },
  ] as const;

  readonly breakdownPoints = [
    {
      title: 'Three shapes by length.',
      body: 'A 1–7 day goal becomes one action block per day; an 8–15 day goal becomes 2–5 multi-day blocks; a goal of 16 days or more becomes milestones with 1–3 child tasks inside each window.',
    },
    {
      title: 'Dependencies are enforced.',
      body: 'Every decomposition is a finish-to-start chain. The validator blocks missing dependencies, loops and a dependant that starts before its dependency ends, and names the next legal day.',
    },
    {
      title: 'Collision-free by construction.',
      body: 'Each actionable item reserves one focus block inside its own window, on or after today, at your focus length and inside the planner day window, snapped to 5 minutes. Existing planned blocks and other generated sessions are avoided; work with no free slot is flagged instead of double-booked.',
    },
    {
      title: 'Today, split into 25-minute steps.',
      body: 'The Daily task breakdown orders today’s open tasks and goal leaves Q1 → Q2 → Q3 → Q4, then priority and deadline, and splits each objective into chunks of 25 minutes or less. After 50 continuous minutes it inserts a mandatory 5-minute break; every step has [TODO] / [IN_PROGRESS] / [COMPLETED] chips, start and end markers, buffers, a parent and session ID, editable actual minutes and an activation gate for dependencies.',
    },
  ] as const;

  readonly shapes = [
    {
      range: '1–7 days',
      name: 'Daily action blocks',
      body: 'One action block per day, in a finish-to-start chain, with a reserved focus block for each day’s work.',
    },
    {
      range: '8–15 days',
      name: 'Multi-day blocks',
      body: 'Two to five action blocks split evenly into two- or three-day chunks, each with its own reserved session.',
    },
    {
      range: '16+ days',
      name: 'Milestones and child tasks',
      body: 'Milestones as the summary layer, each with one to three sized child tasks and checkpoints inside its dates.',
    },
  ] as const;
}
