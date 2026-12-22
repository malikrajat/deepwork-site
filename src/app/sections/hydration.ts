import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * The two body reminders: water and stand-and-walk.
 *
 * Every range below is the real fixed list from `water.constants.ts` and
 * `movement.constants.ts`, and the defaults are those files' defaults: both
 * reminders are off by default and offered rather than imposed; a drink counts
 * as 50 ml by default; the movement walk is two minutes with Snooze 10 min.
 * There are no health claims anywhere in this component on purpose — the app
 * itself says these are habit nudges, not medical advice, and the site repeats
 * that rather than improving on it.
 */
@Component({
  selector: 'dw-hydration',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './hydration.html',
})
export class Hydration {
  readonly shot = {
    src: 'screenshots/water-card.webp',
    width: 376,
    height: 216,
    alt: 'The DeepWork water card: 50% of a 2 L goal, 1 L today, a progress bar, 4 drinks, last drink at 15:25, “Paused — back at 09:00”, a +50 ml button, Undo and a Reminder settings link.',
  };

  readonly settings = [
    {
      label: 'Remind me every',
      value: '15 · 20 · 25 · 30 · 45 · 60 · 90 · 120 · 180 min',
      def: '60 min (when on)',
    },
    {
      label: 'One drink counts as',
      value: '30 · 50 · 70 · 90 · 100 · 150 · 200 · 250 · 300 · 400 · 500 · 750 · 1000 ml',
      def: '50 ml',
    },
    { label: 'Daily target', value: '1.5 · 2 · 2.5 · 3 L', def: '2 L' },
    {
      label: 'Working hours',
      value: 'A from and a to time — reminders fire between them',
      def: '09:00 – 18:00',
    },
    {
      label: 'Initial state',
      value: 'Off, with a one-click Set up offer every two hours',
      def: 'off',
    },
  ] as const;

  readonly behaviour = [
    {
      title: 'Off by default, offered not imposed',
      body: 'Water reminders start off. While they stay off, a sticky prompt arrives every two hours in your working window with Set up and Stop asking — one click turns the reminder on or off from the Dashboard, and Stop asking ends the offers for good.',
    },
    {
      title: 'One drink is 50 ml by default',
      body: 'The default is 50 ml — a comfortable mouthful rather than a guess at half a litre — and the list runs from a 30 ml sip to a 1000 ml bottle. The day is measured against a 2 L target unless you pick 1.5, 2.5 or 3 L.',
    },
    {
      title: 'It asks, it does not announce',
      body: 'A card appears with the glass, the day so far and two answers: “Yes, I drank …” logs it, “Not now” closes it. Nothing else dismisses it — not a timer, not a click elsewhere — so a reminder cannot be lost by standing up for a minute.',
    },
    {
      title: 'It can be answered on the notification',
      body: 'When the reminder arrives as a desktop notification, Yes, drank logs the glass and Not now closes it. Either answer takes the notification down again.',
    },
    {
      title: 'It never stacks',
      body: 'An unanswered question holds the cadence, and the next one starts counting from your answer. “Yes” at 14:00 means the next is a full interval later, not one that was already overdue.',
    },
    {
      title: 'Quiet when it should be',
      body: 'Outside your working hours it says nothing, and the dashboard tells you when it resumes. A machine that only slept gets one reminder when it wakes, never a queue of the ones it slept through.',
    },
    {
      title: 'Minimised means busy',
      body: 'Shrinking DeepWork into the mini widget is you saying you are working elsewhere. The reminder rings, counts the glass and leaves your window alone — unless you turn that off.',
    },
    {
      title: 'Undo, because you will double-tap',
      body: 'Each drink is a row of its own, so today’s total is a sum rather than a counter that only goes up — and the last one can be taken back. The tally starts again at local midnight, not UTC midnight.',
    },
  ] as const;

  readonly movementSettings = [
    {
      label: 'Remind me every',
      value: '20 · 30 · 45 · 60 · 90 · 120 min',
      def: '45 min (when on)',
    },
    { label: 'The walk is', value: 'Two minutes — not a setting', def: '2 min' },
    { label: 'Snooze moves it on', value: 'A real deferral, not a dismissal', def: '10 min' },
    {
      label: 'Working hours',
      value: 'A from and a to time — reminders fire between them',
      def: '09:00 – 18:00',
    },
    {
      label: 'Initial state',
      value: 'Off, with a one-click Set up offer every two hours',
      def: 'off',
    },
  ] as const;

  readonly movementCards = [
    {
      title: 'Two minutes is the whole ask',
      body: 'A stand-and-walk reminder does not turn the walk into a form field. It asks you to stand up and walk for two minutes, with I’m up and Snooze 10 min as the only two answers — no timeout and no close cross.',
    },
    {
      title: 'Same manners as the water nudge',
      body: 'Off by default, offered with Set up and Stop asking in the working window, and switchable in one click from the Dashboard or Settings. The bell repeats until you answer, the card holds the next reminder until then, and the clock only counts while the app is running.',
    },
    {
      title: 'It respects quiet and pause',
      body: 'Outside the working hours it stays silent, a pause holds it together with the timer and every other reminder, and a minimised window is left alone when the desktop notification can carry the two answers. Each ring rotates through a deck of written lines, one per ring.',
    },
  ] as const;

  readonly quote = 'Focus is easier when you are not quietly dehydrated.';
  readonly movementQuote = 'A two-minute walk is the smallest break that changes the day.';
}
