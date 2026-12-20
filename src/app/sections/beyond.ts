import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * The reframe.
 *
 * The single hardest thing to communicate about this product is that the timer
 * is the smallest part of it. So this section does not describe features at
 * all — it lists the surfaces the app actually has, and lets the count make the
 * argument.
 *
 * Every entry below is a page or a system that exists in the repository:
 * `/tasks`, `/today`, `/matrix`, `/calendar`, `/habits`, `/journal`,
 * `/analytics`, `/settings`, plus the water reminder, the import/export
 * services and the SQLite store.
 */
@Component({
  selector: 'dw-beyond',
  imports: [Reveal],
  templateUrl: './beyond.html',
})
export class Beyond {
  readonly modules = [
    { name: 'Focus sessions', note: 'The Pomodoro timer, answered alerts and an offline model' },
    { name: 'Day planner', note: 'A timeline that schedules your tasks into focus blocks' },
    { name: 'Tasks', note: 'Board, dates, right-click actions and Start focus anywhere' },
    {
      name: 'Eisenhower matrix',
      note: 'Four quadrants, an all-folded overview and collapsible space',
    },
    { name: 'Today', note: 'Only the work that belongs to today, with All / Open / Done filters' },
    { name: 'Goals', note: 'Structured objectives extracted from your own records and logs' },
    {
      name: 'Breakdown & schedule',
      note: 'Action blocks, milestones and collision-free focus sessions',
    },
    { name: 'Daily task breakdown', note: 'Today as 25-minute steps with mandatory breaks' },
    { name: 'Progress', note: 'Velocity, projections, charts and approved adaptive rescheduling' },
    {
      name: 'Voice & language',
      note: 'Offline dictation, commands, vocabulary and a 9-language translator',
    },
    {
      name: 'Interface languages',
      note: 'English, German and French bundled offline; no translation API',
    },
    { name: 'Time by Task', note: 'The work your hours actually went to' },
    { name: 'Standing reminders', note: 'They keep asking until you answer' },
    { name: 'Habits', note: 'Check in all, keep a streak, filter what is at risk' },
    { name: 'Journal', note: 'A dated entry per day, Write today and voice typing' },
    {
      name: 'Hydration & movement',
      note: 'Two gentle body nudges, both offered rather than imposed',
    },
    { name: 'Insights', note: 'Deterministic rules read your own numbers; no model in the loop' },
    {
      name: 'Command palette & quick jump',
      note: 'Ctrl/Cmd+K for pages, actions and today’s tasks',
    },
    { name: 'Import & export', note: 'Excel and CSV in, CSV and JSON out' },
    { name: 'Quiet controls', note: 'Pause, mute and focus on every surface' },
    { name: 'Desktop behaviour', note: 'Tray, mini widget, always on top, start with system' },
    {
      name: 'Local database',
      note: 'One SQLite file on your machine — no account, no card, no cloud',
    },
  ] as const;
}
