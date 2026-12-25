import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';

/**
 * Offline voice, language and the privacy boundary around both.
 *
 * Every fact here is grounded in spec 022 (voice), spec 023 (i18n) and the
 * 4.0.0 changelog and security audit: the bundled Whisper Small q5_1 model,
 * the in-process whisper.cpp runtime on its portable CPU backend, the bounded
 * XChaCha20 + HMAC-SHA256 encrypted TTL cache, the nine-language dictionary
 * translator, spoken commands, the overlay shortcut, and the three bundled
 * interface locales. The browser boundary is stated rather than glossed over.
 */
@Component({
  selector: 'dw-voice',
  imports: [NgOptimizedImage, Reveal],
  templateUrl: './voice.html',
})
export class Voice {
  readonly shot = {
    src: 'screenshots/voice-dark.webp',
    width: 1440,
    height: 900,
    alt: 'The DeepWork Voice & language page: zero network calls, the Whisper.cpp local engine and latency budget, Listening / Processing / Completed / Error states, runtime status, and tabs for dictation, pipeline tester, translation, vocabulary, engine and DSP, privacy and cache, and accessibility.',
  };

  readonly studioPoints = [
    {
      title: 'One shortcut from any page.',
      body: 'Ctrl/Cmd+Shift+V opens the floating overlay with a 24-bar waveform, Listening / Processing / Completed / Error states, interim and translated previews, the detected and target languages, latency and an On-device only badge. Stop, Copy, Open voice studio or Dismiss while it is up; it closes itself shortly after a dictation completes, and Esc dismisses it.',
    },
    {
      title: 'A studio, not a single box.',
      body: 'The Voice & language page covers runtime status and local model folders, a live dictation pad, an offline pipeline tester, the translation workbench, custom vocabulary, engine/quantization/accelerator and DSP controls, latency budget, privacy and encrypted-cache controls, transcript history, haptics and accessibility settings, and a command cheat sheet.',
    },
    {
      title: 'Your vocabulary, your words.',
      body: 'Built-in DeepWork terms — DeepWork, Pomodoro, Eisenhower matrix, do first, schedule, delegate, eliminate, breakdown, milestone, reschedule, focus session — sit beside your own terms, project names and technical jargon. Each has a weight from 1 to 10, a language, a kind and optional mis-recognition variants; Learn from workspace pulls recurring terms from your task titles and goals, and deterministic corrections run after transcription.',
    },
    {
      title: 'Spoken punctuation and hands-free work.',
      body: 'Say “comma”, “question mark”, “new paragraph”, “delete that” or “capitalize next” in any of the nine supported languages. “New task finish the report by tomorrow high priority #work” creates a real task with title cleanup, priority, quadrant, deadline and tags; “new goal …” creates a structured goal. Start focus, switch language, translate to another language and stop listening are commands too.',
    },
  ] as const;

  readonly languages = [
    'English',
    'Hindi',
    'Spanish',
    'French',
    'German',
    'Portuguese',
    'Japanese',
    'Chinese (Simplified)',
    'Arabic',
  ] as const;

  readonly cards = [
    {
      glyph: '⛨',
      title: 'Zero network, by construction',
      body: 'The desktop app runs whisper.cpp inside the app process through whisper-rs against the bundled multilingual Whisper Small q5_1 model, ggml-small-q5_1.bin — no sidecar executable, no model download, no cloud fallback. It is compiled with whisper.cpp’s portable CPU backend, so the same build runs without a GPU driver or CUDA runtime, and optional custom models in the app-data voice/models folder override the bundled one. The voice pipeline reports zero network requests and keeps telemetry off.',
    },
    {
      glyph: '◉',
      title: 'Audio keeps its own counsel',
      body: 'Microphone frames live in an in-memory ring buffer. Temporary caching, if enabled, encrypts files with XChaCha20 + HMAC-SHA256 (encrypt-then-MAC, constant-time tag check, DWVA2 format) under a locally generated 256-bit device key. Both caches are bounded — 64 MB on desktop; 128 clips / 64 MB in a browser — pruned by TTL (five minutes by default), and clearable at any time. Backup and restore include preferences, vocabulary and text-only history — never audio payloads or the cache key; Clear all data clears them.',
    },
    {
      glyph: '⇄',
      title: 'A translator that never phones home',
      body: 'The embedded dictionary translator covers nine languages any-to-any through canonical phrase ids: longest-phrase-first lookup, word-by-word fallback for unknown phrases, punctuation and proper-noun preservation, numbers, sentence-case rules, script detection and RTL/CJK handling, with coverage and confidence reporting. Dictionary caches live in local SQLite or a compact DWF1 binary codec; no translation API is called.',
    },
    {
      glyph: '⌘',
      title: 'Three interface languages, bundled offline',
      body: 'The interface ships in English (en-US), German (de-DE) and French (fr-FR) as pre-bundled ICU catalogues with full key parity. It follows your operating system language at launch or takes a manual switch in Settings, formats dates, times, numbers, percentages and calendar weeks for the locale, and localises the desktop window, tray menu and installer strings. Unsupported locales fall back to en-US; no online translation service is used. If your language is missing, the Language selector offers a request option that pre-fills the Contact page, and the app’s language settings state that requested languages are added within two days.',
    },
    {
      glyph: '🎙',
      title: 'The desktop microphone, handled properly',
      body: 'The desktop build prefers the laptop’s built-in microphone array over communication headsets and virtual devices, adds a manual Microphone selector on the Voice & language page, captures 16 kHz audio with automatic gain control for quiet arm’s-length speech, trims silence and rejects steady noise, hum and non-speech captions. Each phrase is transcribed once when speech ends or Stop is pressed, so inference cannot interrupt capture, and the overlay closes itself shortly after a dictation completes.',
    },
    {
      glyph: '◎',
      title: 'An honest browser boundary',
      body: 'In a browser tab or installed PWA, field microphones use the browser’s own speech engine, and a refused permission is explained rather than failing silently. The voice studio, pipeline tester, dictionary translation, vocabulary, spoken commands and command cheat sheet work offline there too. The packaged desktop app is the one that runs the local Whisper.cpp model with no cloud fallback.',
    },
  ] as const;
}
