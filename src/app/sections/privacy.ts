import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * Your data — the local-first and privacy promise.
 *
 * This is the section that has to be true rather than persuasive, so it makes
 * the smallest defensible claim: the app keeps everything in a local SQLite
 * file, and the network requests it makes are enumerated rather than waved at.
 * The desktop app's calls are the GitHub release check in `update.service.ts`
 * (reads a public list and reports nothing back, cached for six hours), the
 * installer downloads that only happen when the visitor presses Update, and
 * links the visitor opens. Voice stays local (spec 022), the three interface
 * locales are bundled (spec 023), and the analysis is deterministic rules.
 *
 * The light-theme screenshot sits here on purpose: it is also how the site
 * shows that the app has two fully-designed themes rather than an inverted one.
 */
@Component({
  selector: 'dw-privacy',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './privacy.html',
})
export class Privacy {
  readonly shot = {
    src: 'screenshots/dashboard-light.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork dashboard in its light theme: the same focus clock, daily focus goal, session cycle, live activity rail and current focus cards, drawn on light surfaces.',
  };

  readonly promises = [
    {
      glyph: '⛁',
      title: 'One SQLite file, copied before it is touched',
      body: 'Tasks, sessions, habits, journal entries, reminders, water and movement records, goals, plans, daily breakdowns, progress state, voice vocabulary and settings live in one local database. Every launch copies it and its write-ahead log into a backups folder before migrations run, and a database that is there but unreadable stops startup with its path instead of being replaced by an empty one.',
    },
    {
      glyph: '⌀',
      title: 'No account, no card, nothing to cancel',
      body: 'Nothing to sign up for, nothing to sign in to, no email address collected, no payment details asked for and no subscription to cancel — there is no mechanism to collect or charge for any of them. DeepWork is free and MIT-licensed.',
    },
    {
      glyph: '⇅',
      title: 'A short list of calls you can name',
      body: 'The update check reads the public GitHub release list for the app you are running. An installer is downloaded only when you press Update. Links open in your own browser. If you deliberately press Send on the app’s Contact page, Web3Forms relays the message and hCaptcha protects the form; that is the complete list for the desktop app — analysis, voice, vocabulary and translations make no network calls at all. The hosted web app has one more, below.',
    },
    {
      glyph: '⇣',
      title: 'Completely offline, voice included',
      body: 'Fonts, alert tones, the database, the deterministic rules and the English, German and French interface packs all ship with the desktop app. The multilingual Whisper Small speech model is bundled inside the installer and runs in the app process through Whisper.cpp, and the nine-language dictionary translator is embedded too — no model download and no cloud fallback.',
    },
    {
      glyph: '⇪',
      title: 'A real exit',
      body: 'One JSON file exports sessions, tasks, habits, journal, water, goals, plans, progress, voice preferences, vocabulary and text-only history; importing it restores them after a confirmation. Voice audio payloads and the cache key are never exported. The task list also exports to a 24-column CSV you can open in Excel — not a format only this app reads.',
    },
    {
      glyph: '⛨',
      title: 'Secure by subtraction',
      body: 'There is no DeepWork backend, no account system, no cloud sync and no cloud model to breach. Release builds have no web inspector, only http, https and mailto links can open, and one instance runs at a time. The installers are unsigned, so Windows SmartScreen and macOS Gatekeeper may ask first; the repository’s security posture documents that limit and the rest.',
    },
  ] as const;

  readonly counter = [
    'It is GoatCounter, on the hosted web app — never the desktop build.',
    'It sends the page — path, title, referrer, screen width, language and time zone — never a task, a journal entry or an identifier.',
    'GoatCounter stores no IP address and sets no cookie of its own for this.',
    'Count my visits is a switch in Settings → Visitor Counter → Details. With it off the script is never fetched at all.',
    'The desktop build is never counted: it has no web address to report, and its Settings row says so.',
  ] as const;

  readonly backup = [
    'The file is checked read-only before anything opens it, so the check cannot itself be the thing that loses the data.',
    'A truncated file, or one whose committed changes are still in its write-ahead log, is treated as data to protect rather than as an empty file to replace.',
    'Backups are kept rather than rotated: a rolling series is the only thing that helps after a bad upgrade.',
    'Every migration this app has shipped adds to the schema; none drops a table, a column or a row.',
  ] as const;

  readonly voice = [
    'Desktop dictation runs Whisper.cpp inside the app against the bundled multilingual Whisper Small q5_1 model — no sidecar process, no download and no cloud speech service.',
    'Microphone frames stay in an in-memory ring buffer; optional temporary cache files are encrypted with XChaCha20 under a device-local 256-bit key and pruned by TTL (five minutes by default).',
    'Transcript history is optional, capped at 50 entries, and stored as text only; backup and restore never include audio payloads or the cache key, and Clear all data clears them.',
    'In a browser tab or installed PWA, field microphones use the browser’s own speech engine; the voice studio, translation, vocabulary and commands still work offline there.',
  ] as const;

  readonly logs = [
    'deepwork.log — everything, in order',
    'system.log — app, window, tray and OS events',
    'flow.log — pages, timer, imports and exports',
    'crash.log — panics, unhandled errors and app crashes',
    'network.log — failed requests, going offline and back',
  ] as const;

  readonly themes = ['Dark, light, or follow the system'] as const;
}
