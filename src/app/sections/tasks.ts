import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * Tasks: the board, the quick-add, recurrence, and moving work in and out of
 * the app.
 *
 * The column names and their colours are `STATUS_CONFIG`, the keyboard moves
 * (`1`/`2`/`3`, arrows, `Enter`) are documented in the README and implemented in
 * `task-board`, `Ctrl+N` opens quick add, the repeat rules are the
 * `RecurrenceConfig` shape, and the export is the 24-column CSV written by
 * `task-export.service.ts`.
 */
@Component({
  selector: 'dw-tasks',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './tasks.html',
})
export class Tasks {
  readonly shot = {
    src: 'screenshots/today-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Today page: All 4, Open 3 and Done 1 filter chips above the To Do, In Progress and Done columns, with a search field, Focus next and Add task actions.',
  };

  readonly columns = [
    { name: 'To Do', color: 'var(--todo)' },
    { name: 'In Progress', color: 'var(--in-progress)' },
    { name: 'Done', color: 'var(--done)' },
  ] as const;

  readonly cards = [
    {
      glyph: '＋',
      title: 'Adding a task takes one field',
      body: 'The round add button floats on every page and Ctrl+N opens the same dialog. Type a title and press Add to Today — priority, deadline, quadrant and repeat are already decided, and Advanced options is there if you disagree.',
    },
    {
      glyph: '↻',
      title: 'Work that comes back',
      body: 'A task can repeat daily, weekly or monthly, on the weekdays you choose, with an end date. Recurring work arrives as its own instance, so finishing today’s does not erase next week’s.',
    },
    {
      glyph: '⇄',
      title: 'Your spreadsheet still works',
      body: 'Import .xlsx, .xlsm or .csv — with a downloadable template that documents every column — and see a validated preview before a single row is written. Repeated titles are labelled, never silently dropped.',
    },
    {
      glyph: '⇩',
      title: 'An export that opens cleanly',
      body: 'Twenty-four columns per task, quick ranges from today to all time, filters by status and priority, and an optional totals block. Written as UTF-8 with a BOM so Excel shows your accents and em dashes correctly.',
    },
  ] as const;

  readonly boardNotes = [
    'Cards are dragged between columns — the colour is the status, everywhere at once.',
    'Right-click a Today or future board card for Edit task, Start focus, Add to or Remove from Today, Move to quadrant and Status; past date sections leave the browser’s own menu alone.',
    'Start focus sits beside Edit on Today, the Tasks board, the Matrix and the Calendar, offered for open work in the day’s active Eisenhower quadrant — so finishing the last Do First task moves the button everywhere at once.',
    'On Tasks the board is filed by date and the sections fold away, so a long list stays readable; Today gains All / Open / Done filter chips and a filter-aware empty state.',
    'Today means today: a task dated today, an overdue task still open, or one written today with no deadline. Starring carries the day it was set on, so yesterday’s starred work expires instead of following you in.',
    'Unfinished work carries forward by default. Turn it off and yesterday closes itself.',
    'A pencil on every card — board, matrix, calendar, dashboard — opens the one task form with the task already in its fields, and Focus next starts the next open task without hunting for it.',
    'Every date section has its own +, Today has Add task, and each matrix quadrant has one that opens the form in that quadrant.',
  ] as const;
}
