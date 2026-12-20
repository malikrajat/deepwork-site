import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * How it works, in four movements.
 *
 * Deliberately procedural rather than feature-shaped: a visitor who reads only
 * this section should still be able to picture using the app. Every action
 * named here exists — quick add with its `Ctrl+N` shortcut, the matrix drag,
 * the timer, and the Analytics page.
 */
@Component({
  selector: 'dw-how-it-works',
  imports: [Reveal],
  templateUrl: './how-it-works.html',
})
export class HowItWorks {
  readonly steps = [
    {
      num: '01',
      title: 'Write it down — or say it',
      body: 'The round add button is on every page and Ctrl+N opens the same dialog. One title is enough — the deadline, priority and quadrant are already filled in with sensible answers. On the desktop, Ctrl/Cmd+Shift+V dictates from any page with the bundled local model, and “new task …” creates the task hands-free.',
    },
    {
      num: '02',
      title: 'Decide what it is for',
      body: 'Drag a task into a quadrant; that gesture is what the day planner schedules from. Goals goes a level up: it reads your tasks, sessions, notes, habits and planned blocks and proposes structured goals with evidence. Breakdown & schedule turns them into dated action blocks and reserves collision-free focus sessions.',
    },
    {
      num: '03',
      title: 'Work in blocks',
      body: 'Start a session and the ring fills from wherever the task is listed. The Daily task breakdown has already split today’s objectives into 25-minute steps with mandatory 5-minute breaks after 50 minutes of continuous focus, and the planner has laid the rest of the day out with breaks reserved — so the next thing is decided before you sit down.',
    },
    {
      num: '04',
      title: 'Read the week — and adapt it',
      body: 'Time by Task groups sessions by the work they paid for; Analytics turns sessions, tasks, habits and entries into numbers and deterministic plain-language readings. Progress rolls up pace, projects finish dates and, when sickness or travel takes capacity out of the week, proposes a reschedule you approve before anything moves.',
    },
  ] as const;
}
