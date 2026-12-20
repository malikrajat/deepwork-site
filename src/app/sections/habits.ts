import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * Habits and the journal — the two surfaces that answer "is this working?"
 * rather than "what am I doing?".
 *
 * The habit numbers are real fields (`currentStreak`, `bestStreak`,
 * `completionPercent`, `totalCompletions`, a 30-day strip), and the journal
 * numbers are the ones `journal.component.ts` actually computes: days written,
 * words all-time, average per entry, current and best streak, 30-day
 * consistency. The prompts quoted below are verbatim from that component.
 */
@Component({
  selector: 'dw-habits',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './habits.html',
})
export class Habits {
  readonly habitsShot = {
    src: 'screenshots/habits-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Habits page: Check in all, All / Still to do / At risk filters, and habit cards with a check-in button, current and best streaks, a completion percentage and a 30-day check-in strip.',
  };

  readonly journalShot = {
    src: 'screenshots/journal-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Journal page: a dated entry editor with Write today and Voice typing beside writing statistics — days written, words all-time, average per entry and streaks.',
  };

  readonly habitPoints = [
    'Add a habit with a name and an icon — nothing else is asked for.',
    'Check in with one press, or press Check in all; the streak, the best run and the all-time count follow you.',
    'A 30-day strip shows exactly which days you missed, not just the percentage.',
    'All / Still to do / At risk filters make a long list manageable, and a habit below 40% is marked as slipping in the app’s own words.',
    'Insights turns the same check-ins into a 30-day consistency chart.',
  ] as const;

  readonly journalPoints = [
    'One entry per day, dated, saved as you type — with Ctrl+S when you want to be sure, and Write today to jump straight to the page.',
    'Writing prompts if the blank page is the problem.',
    'Voice typing from the field microphone in a browser tab, or the local offline engine in the desktop app.',
    'Days written, words all-time, average entry and the current and best streak.',
    'Journal-wide consistency for the last 30 days, and how your focus differs on the days you wrote.',
  ] as const;

  readonly prompt = 'What went well today?\nWhat could be improved?\nWhat are you grateful for?';
}
