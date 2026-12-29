/**
 * Every fact this site states about DeepWork, in one place.
 *
 * The rule this file exists to enforce: **nothing here is invented**. Each entry
 * was read out of the DeepWork repository at version 4.0.0 — the timer defaults
 * from `settings.model.ts`, the water and movement ranges from
 * `water.constants.ts` / `movement.constants.ts`, the alert answers from
 * `notification.service.ts`, the memory figures from `docs/memory-footprint.md`
 * and `docs/software-gc.md`, the security hardening from `docs/security-audit.md`
 * and `src-tauri/tauri.conf.json`, and the goal, breakdown, progress and voice
 * rules from specs 018–023. If a number on this site disagrees with the app, the
 * app is right and this file is the bug.
 *
 * There are deliberately no user counts, download figures, star counts, ratings
 * or testimonials anywhere in this file, because the project publishes none and
 * a marketing site is not the place to start.
 */

/** Where the product actually lives. Everything else on the site links here. */
export const SITE = {
  name: 'DeepWork',
  /** The line the hero is built around. */
  tagline: 'Focus better. Work deeper.',
  /**
   * Kept in step with `APP_VERSION` in the app repository. It appears on the
   * site as a fact about the build being described, and it is also in the
   * `SoftwareApplication` structured data in `index.html`.
   */
  version: '4.0.0',
  /** The browser build — the same app, with nothing to install. */
  webAppUrl: 'https://app.deepwork.rajatmalik.dev/',
  repoUrl: 'https://github.com/malikrajat/deepwork',
  releasesUrl: 'https://github.com/malikrajat/deepwork/releases',
  /** Always resolves to the newest release, so no link on this site can go stale. */
  latestReleaseUrl: 'https://github.com/malikrajat/deepwork/releases/latest',
  issuesUrl: 'https://github.com/malikrajat/deepwork/issues/new',
  /**
   * The author’s portfolio, and where every “built by” link goes.
   *
   * The app repository is not the author’s home page; the footer sends people
   * to the work, the writing and the newsletter instead of to the source tree.
   */
  authorUrl: 'https://rajatmalik.dev/',
  /** The author’s developer profiles and projects, linked from the footer. */
  npmUrl: 'https://www.npmjs.com/~rajatmalik',
  githubUrl: 'https://github.com/malikrajat',
  /** GitHub Sponsors — voluntary support for the app, the guides and this site. */
  sponsorUrl: 'https://github.com/sponsors/malikrajat',
  jsSandboxUrl: 'https://github.com/malikrajat/JsSandbox',
  mediumUrl: 'https://medium.com/@codewithrajat',
  devToUrl: 'https://dev.to/codewithrajat',
  linkedinUrl: 'https://www.linkedin.com/in/errajatmalik',
  newsletterUrl: 'https://www.linkedin.com/newsletters/the-angular-insider-7370329203935928320',
  /**
   * The two published addresses, and they are not interchangeable: `contact` is
   * for enquiries about the project and this site, `support` is for help
   * installing or using the app. Every `mailto:` on the page is built from these
   * two fields, so an address is corrected in one place.
   */
  contactEmail: 'contact@rajatmalik.dev',
  supportEmail: 'support@rajatmalik.dev',
  /**
   * The public address of this site, used for canonical and Open Graph tags.
   *
   * This is the GitHub Pages deployment on the custom domain, built and
   * published by `.github/workflows/deploy-pages.yml`. It is the only copy that
   * is published: a second live copy at another address would split the ranking
   * between them, which is why the Netlify deployment was retired rather than
   * left running beside this one. `src/index.html`, `public/sitemap.xml`,
   * `public/robots.txt`, `public/llms.txt` and the generated
   * `public/llms-full.txt` all repeat this value deliberately — changing it here
   * alone leaves the catalogues advertising a different home page, and
   * `npm run audit` fails rather than shipping that.
   */
  siteUrl: 'https://deepwork.rajatmalik.dev/',
  author: 'Rajat Malik',
} as const;

/**
 * Whether the repository declares a licence.
 *
 * It does: the application repository ships an **MIT** licence, so the site is
 * allowed to use the words "open source" and does. The wording across the site
 * follows this one constant — set it to `null` again if the licence file is ever
 * removed, and every mention downgrades itself rather than going stale.
 */
export const LICENSE_SPDX: string | null = 'MIT';

/** Where the licence text itself lives, for the structured data and the footer. */
export const LICENSE_URL = `${SITE.repoUrl}/blob/main/LICENSE`;

/** The wording the source section is allowed to use, decided by the line above. */
export const SOURCE_LABEL = LICENSE_SPDX === null ? 'Public source' : `${LICENSE_SPDX} licensed`;

/** General enquiries. Built here so no template hand-writes the address. */
export const CONTACT_URL = `mailto:${SITE.contactEmail}`;

/** Help with installing or using the app. */
export const SUPPORT_URL = `mailto:${SITE.supportEmail}`;

/**
 * The documents that sit beside the page, and where they live.
 *
 * The privacy policy, the terms and the contact page are static files in
 * `public/`: a legal notice has to be readable with JavaScript disabled, and a
 * notice behind a bundle is not a notice. The contact form is the one piece of
 * them that is interactive, so it is an Angular component mounted on the
 * static page (`src/app/contact/`) — while the document keeps a working
 * `mailto:` form for the visitor whose bundle never arrives.
 */
export const PRIVACY_URL = '/privacy/';
export const TERMS_URL = '/terms/';
export const CONTACT_PAGE_URL = '/contact/';

/**
 * The day the documents were last edited.
 *
 * Each one prints this date, and the audit asserts that the printed dates agree
 * with this constant — a privacy policy whose "last updated" line changes
 * without the policy changing is worse than no date at all.
 */
export const LEGAL_UPDATED = '2026-12-22';

/**
 * The day the contact page was last edited.
 *
 * It is a separate date on purpose. The page became an Angular route and its
 * form was rewritten on this day; the privacy policy did not change, because
 * what happens to a message did not change. A single shared date would make one
 * of the two pages claim an edit that never happened.
 */
export const CONTACT_UPDATED = '2026-12-20';

/**
 * The advertising that keeps the domain paid for.
 *
 * DeepWork itself has no advertising in it — this is the website only. The
 * guides carry Google AdSense because writing them takes days and the app is
 * free and MIT-licensed, so this is the one revenue line the project has.
 * Advertising never appears in the product and never on the three legal
 * documents.
 *
 * `ADSENSE_CLIENT` is the account id AdSense issues (`ca-pub-…`). It is repeated
 * in `public/ads.txt`, in the ad script on every page that shows one, and in the
 * `google-adsense-account` meta tag, because a static site has no includes —
 * `npm run audit` reads this constant and fails if any copy disagrees. Set it to
 * `null` to withdraw advertising: the audit then requires `ads.txt` and every ad
 * script to be gone as well.
 */
export const ADSENSE_CLIENT: string | null = 'ca-pub-4991682021863699';

/** The same account without the `ca-` prefix, which is the form `ads.txt` uses. */
export const ADSENSE_PUB_ID = ADSENSE_CLIENT?.replace(/^ca-/, '') ?? null;

/**
 * The written guides that sit beside the product page.
 *
 * They exist for a reason a product page cannot serve: somebody searching "how
 * long should a pomodoro be" has not heard of DeepWork yet, and a page that only
 * sells a timer answers nothing. Each guide is about the work, not the product;
 * the product appears at the end, named as one way to do what the guide
 * describes.
 *
 * `slug` is the directory under `/guides/`, and the page is a static file at
 * `public/guides/<slug>/index.html` — the same shape as the legal documents,
 * for the same reasons (no router, a 200 status, readable without JavaScript).
 */
export interface Guide {
  /** The directory name, which is also the last part of the URL. */
  slug: string;
  /** The `h1` of the page and the card's headline. */
  title: string;
  /** A one-word category, printed above the title. */
  tag: string;
  /** Two or three sentences: what the guide answers, in the card. */
  summary: string;
}

export const GUIDES_URL = '/guides/';
export const ABOUT_URL = '/about/';
export const COOKIES_URL = '/cookies/';

/**
 * The day every guide was published or last edited.
 *
 * They were written together, so they share a date; a guide revised on its own
 * gets its own `dateModified` in its structured data and its printed byline,
 * and this constant moves only when the set moves.
 */
export const GUIDES_UPDATED = '2026-11-17';

export const GUIDES: readonly Guide[] = [
  {
    slug: 'pomodoro-technique',
    title: 'The Pomodoro Technique, explained properly',
    tag: 'Method',
    summary:
      'What a Pomodoro is, the five steps that make it work, and the three habits that quietly turn it into a countdown nobody follows.',
  },
  {
    slug: 'pomodoro-length',
    title: 'How long should a Pomodoro be?',
    tag: 'Method',
    summary:
      'Twenty-five minutes is a starting point, not a rule. How to tell whether a session length fits the work, and how to change it without losing the shape.',
  },
  {
    slug: 'plan-your-day-in-focus-blocks',
    title: 'How to plan a day in focus blocks',
    tag: 'Planning',
    summary:
      'A task list is not a plan. A practical way to turn what you have to do into a day of sessions, with breaks and room for the day going wrong.',
  },
  {
    slug: 'time-blocking-vs-time-tracking',
    title: 'Time blocking vs time tracking',
    tag: 'Planning',
    summary:
      'One says what you intend, the other says what happened. Why the useful question is the gap between them — and how to review it in minutes.',
  },
  {
    slug: 'why-reminders-fail',
    title: 'Why reminders get ignored',
    tag: 'Attention',
    summary:
      'A notification that fades in four seconds is not a reminder. The three ways reminders fail, and what a reminder needs if it is going to survive a meeting.',
  },
  {
    slug: 'weekly-review',
    title: 'A weekly review you can do in twenty minutes',
    tag: 'Review',
    summary:
      'Not a productivity ritual and not a second job. Four questions, answered from your own week, that produce one change worth making.',
  },
  {
    slug: 'local-first-software',
    title: 'What local-first software means for your work',
    tag: 'Data',
    summary:
      'Where the file is, what happens offline, and who can read it. The questions worth asking before a tool holds the list of everything you have to do.',
  },
  {
    slug: 'choose-a-focus-timer',
    title: 'How to choose a focus timer app',
    tag: 'Choosing',
    summary:
      'Feature lists are easy to write and hard to compare. Seven questions that decide whether a timer will still be useful in six months.',
  },
];

export interface NavLink {
  /** The `id` of the section this link scrolls to. */
  id: string;
  label: string;
}

/**
 * The in-page navigation.
 *
 * Short on purpose: a marketing page with a fifteen-item menu is a page nobody
 * reads. The rest of the sections are reachable by scrolling, which is the
 * medium.
 */
export const NAV_LINKS: readonly NavLink[] = [
  { id: 'built-lean', label: 'Built lean' },
  { id: 'whats-new', label: "What's new" },
  { id: 'goals', label: 'Goals' },
  { id: 'progress', label: 'Progress' },
  { id: 'voice', label: 'Voice' },
  { id: 'focus', label: 'Focus' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'your-data', label: 'Private' },
  { id: 'compare', label: 'Compare' },
  { id: 'get-started', label: 'Get started' },
];

/**
 * The promise, as keywords first and then as the reasoning behind them.
 *
 * The short list sits in the hero; the full list and the cards drive the
 * promise section. They are one phrase each, all traceable to behaviour the
 * application repository implements or to a limit it states plainly.
 */
export const HERO_KEYWORDS: readonly string[] = [
  'Privacy first',
  'Local first',
  'No account needed',
  'No credit card',
  'No cloud',
  'No tracking of your work',
  'Your data, your machine',
  'Rust-powered core',
  'Fast & lean',
  'Free · MIT licensed',
];

export const PROMISE_KEYWORDS: readonly string[] = [
  ...HERO_KEYWORDS,
  'Completely private',
  'Completely offline',
  'No subscription',
  'No telemetry on the desktop',
  'No card',
  'Nothing to cancel',
  'No sync server',
  'SQLite on your disk',
  'Low memory',
  'Small on disk',
  'Battery-minded',
  'Hardware-ready',
  'Open source, yours to keep',
];

export interface PromiseCard {
  glyph: string;
  title: string;
  body: string;
}

export interface UspStat {
  /** The figure itself, set in the mono face. */
  value: string;
  /** What the figure measures, in plain words. */
  label: string;
}

/**
 * The four facts under the hero. They are the whole argument in one row:
 * no accounts or cards, one local file, a small Rust process, no telemetry.
 */
export const HERO_STATS: readonly UspStat[] = [
  { value: '0', label: 'accounts, cards or subscriptions' },
  { value: '1', label: 'SQLite file on your machine' },
  { value: '14.2 MB', label: 'Rust app process, measured on Windows 11' },
  { value: '0', label: 'telemetry scripts loaded by the desktop app' },
];

export const PROMISE_CARDS: readonly PromiseCard[] = [
  {
    glyph: '⛁',
    title: 'Your data, your machine',
    body: 'A local SQLite database on the desktop, or this browser’s own storage on the web. Every launch checks the database read-only and copies it and its write-ahead log into a backups folder before migrations run; the newest 20 backup groups are kept, and a damaged file stops startup instead of being replaced by an empty one. Export everything as one JSON file, or tasks as CSV — no server has to be up for your records to exist.',
  },
  {
    glyph: '⌀',
    title: 'No account needed. No credit card. Nothing to cancel.',
    body: 'No sign-up, no sign-in, no email address to hand over, no payment details, no trial, no subscription, no upsell and nothing to cancel. DeepWork is free and MIT-licensed — the whole application, not a cut-down tier.',
  },
  {
    glyph: '◈',
    title: 'Completely private, with no tracking of your work',
    body: 'The desktop app loads no Google tag or analytics script — its analytics bootstrap returns immediately under Tauri — and its pageview counter returns early too: no telemetry, no crash-reporting service, no font CDN, and nothing about your work leaves the machine. The “Offline AI” readings are deterministic rules and totals computed from your own rows, not a model. The hosted web app counts visits with GoatCounter (page metadata only, off with one switch, never a task or journal entry), and this website’s own analytics and advertising are disclosed in the privacy policy.',
  },
  {
    glyph: '⇣',
    title: 'Completely offline — voice, language and all',
    body: 'The desktop app works with the network off: fonts, alert tones, the SQLite database, the analysis, the bundled Whisper speech model and the English, German and French interface packs all travel with it. The embedded dictionary translator covers nine languages without a network call. The browser build registers a service worker so it keeps working after the first visit; field microphones in a browser tab use the browser’s own speech engine.',
  },
  {
    glyph: '⛨',
    title: 'Secure by subtraction — and hardened by construction',
    body: 'No DeepWork server, no account system, no cloud sync and no cloud model: there is no backend to breach and no password to leak. The desktop shell adds a strict Content Security Policy, an explicit capability allowlist, no web inspector in release builds, prototype freezing, an http/https/mailto link allowlist, single-instance locking, and installer downloads restricted to this project’s GitHub releases with byte-size and SHA-256 checks. Optional temporary voice cache files are encrypted with XChaCha20 + HMAC-SHA256 and pruned by TTL. The desktop makes only the public GitHub release check, an installer download you press, links you open — and, only if you deliberately send a message from its Contact page, Web3Forms and hCaptcha.',
  },
  {
    glyph: '⌘',
    title: 'Open source, yours to keep',
    body: 'The whole application is on GitHub under the MIT licence — read it, change it, ship your own version, including commercially. There is no lock-in, no licence server and no feature held back for a plan that does not exist. Your records are portable through a plain JSON backup or a 24-column CSV.',
  },
];

/**
 * The measured figures behind the "built lean" section, read from the
 * application repository at 4.0.0. The first two are the repo's own Windows 11
 * measurement (docs/memory-footprint.md) and the current built browser folder
 * (3.98 MB); the last two are behaviour the code enforces (an rAF-free app and
 * a six-hour update-check cache in update.service.ts).
 */
export const LEAN_STATS: readonly UspStat[] = [
  { value: '14.2 MB', label: 'Rust app process working set, measured on Windows 11' },
  { value: '3.98 MB', label: 'the app’s own built UI — every page, font, icon and screenshot' },
  { value: '0', label: 'requestAnimationFrame loops · no sync daemon' },
  { value: '6 h', label: 'update-check cache · one request, no polling' },
];

/**
 * The engineering facts under "Rust core. Lean by design." Every sentence is
 * grounded in the 4.0.0 repository: Cargo.toml's release profile, docs/memory-
 * footprint.md, docs/software-gc.md, timer.service.ts, update.service.ts and
 * tauri.conf.json. The honest caveats live beside them rather than in a
 * footnote nobody reads.
 */
export const LEAN_CARDS: readonly PromiseCard[] = [
  {
    glyph: '⌘',
    title: 'Rust core, compiled for size',
    body: 'The desktop shell is Tauri 2 with a Rust backend that owns the tray, windows, notifications, single-instance lock, autostart, SQLite guard and migrations, bounded logging, updater, link opener, localisation and the voice cache. The release profile is tuned for size: opt-level "s", link-time optimisation, one codegen unit, panic = "abort" and stripped symbols. The UI renders in the OS webview instead of bundling a second browser.',
  },
  {
    glyph: '⚡',
    title: 'Fast, because nothing waits on a network',
    body: 'Insights, goals, breakdowns, projections, progress advice and the 25-minute daily plan are deterministic arithmetic over records already on disk — no model, no API and no round trip. Every page route is lazy-loaded, Time by Task keeps only the visible rows in the DOM, and the nine-language dictionary translator is embedded data rather than a service.',
  },
  {
    glyph: '◈',
    title: 'Lean on memory, bounded on purpose',
    body: 'The repository’s Windows 11 measurement puts the Rust process at 14.2 MB working set (6.8 MB private). While the window is parked in the tray, WebView2 is asked for its LOW memory target. SoftwareGcService prunes bounded caches when the page is hidden, every five minutes or at 72% heap pressure; BoundedCache enforces entry, byte and TTL limits; DisposalScope releases timers, listeners, workers, media streams and audio contexts deterministically.',
  },
  {
    glyph: '◷',
    title: 'Battery-minded, not busy',
    body: 'No requestAnimationFrame loops exist in the app; motion is CSS and clocks are interval-driven. The one-second countdown interval is created when you start and cleared on pause, stop or reset. The release check is a single GET on startup, cached for six hours, with a 10-second timeout and at most one 90-second retry. There is no sync daemon, no telemetry and no polling loop.',
  },
  {
    glyph: '⇣',
    title: 'Small on disk — with one honest big file',
    body: 'The app’s own built web UI — every page, font, icon and screenshot — is 3.98 MB on the current build, and Inter and JetBrains Mono travel inside it. The multilingual Whisper Small q5_1 speech model is 181 MB (190,085,487 bytes): the one large file, bundled so dictation works offline with no download. Logs roll at 512 KB with five archives per file, and launch backups keep the newest 20 groups.',
  },
  {
    glyph: '◎',
    title: 'Hardware covered, no GPU driver required',
    body: 'Native installers ship for Windows x64 and x86, macOS Apple Silicon and Intel, and Linux x64 (.deb, .rpm, .AppImage). Speech recognition runs on whisper.cpp’s portable CPU backend with a quantized q5_1 model, so the same build works on a laptop without CUDA or a GPU driver. The interface uses the OS webview instead of bundling a browser, and lays out from 320px to ultrawide with reduced-motion, high-contrast and forced-colour support.',
  },
];

/** The honest limits beside the performance claims, stated in the section. */
export const LEAN_CAVEATS: readonly string[] = [
  'The whole window measured about 90 MB on Windows 11, and roughly six-sevenths of that is the Chromium WebView2 runtime the operating system provides — not app code. The app’s own Rust process was 14.2 MB, and the browser build’s runtime is the browser you already opened.',
  'The bundled 181 MB Whisper Small model is the price of offline dictation with no download; every other asset is small. The installers are unsigned, so Windows SmartScreen or macOS Gatekeeper may warn on first launch.',
];

export interface ReleaseNote {
  /** The release the change arrived in, named the way the changelog names it. */
  version: string;
  title: string;
  body: string;
}

/**
 * The changes since the site last described the app (3.0.0).
 *
 * Kept here rather than in the section component because these are claims about
 * the product, and every one of them is grounded in the application repository:
 * the 4.0.0 changelog entry (which consolidated the 7.x work), docs/software-gc.md,
 * docs/memory-footprint.md, docs/security-audit.md, and specs 018–023. The
 * headline features have their own sections; this is everything else that
 * changed a working day or how the app treats the machine it runs on.
 */
export const RELEASE_NOTES: readonly ReleaseNote[] = [
  {
    version: '4.0',
    title: 'Software GC, bounded caches and a LOW memory target',
    body: 'SoftwareGcService prunes bounded caches when the page is hidden, every five minutes or under heap pressure, and deterministically disposes timers, listeners, workers, media streams and audio contexts through DisposalScope; BoundedCache enforces entry, byte and TTL limits. Browser voice audio is capped at 128 clips / 64 MB with a TTL and desktop voice audio at 64 MB, logs roll at 512 KB with five archives per file, launch backups keep the newest 20 groups, and IPC payloads have hard caps. While the window is parked in the tray, WebView2 is asked to lower its memory target to LOW.',
  },
  {
    version: '4.0',
    title: 'A security hardening sweep across desktop and web',
    body: 'The Tauri config now carries a strict Content Security Policy with no Google origins, capabilities are explicitly allowlisted and release builds have no web inspector or devtools. The updater pins github.com/malikrajat/deepwork/releases and verifies asset byte size plus GitHub’s SHA-256 digest when present; journal HTML is sanitised with an inert DOMParser allowlist, CSV export neutralises formula triggers, spreadsheet archives reject zip bombs and XML entities, and external links follow an http/https/mailto allowlist. Temporary voice cache moves to XChaCha20 + HMAC-SHA256 (encrypt-then-MAC, DWVA2). Web analytics loads only outside Tauri with consent denied by default, and no GoatCounter API token ships in the bundle.',
  },
  {
    version: '4.0',
    title: 'Dictation that waits for the phrase',
    body: 'The desktop bundle ships the multilingual Whisper Small q5_1 model and always prefers it over an older model left by an upgrade, prefers the laptop’s built-in microphone array over communication headsets, captures 16 kHz audio with automatic gain control for quiet arm’s-length speech, trims silence and rejects steady noise and non-speech captions, and adds a manual Microphone selector on the Voice & language page. Each phrase is transcribed once when speech ends or Stop is pressed, so inference cannot interrupt capture, and the floating overlay closes itself shortly after a dictation completes.',
  },
  {
    version: '4.0',
    title: 'Goals, breakdown and schedule',
    body: 'Goals reads tasks, focus sessions, journal notes, habits, planned blocks and optional pasted logs on this machine, ranks the top three suggested goals by urgency, leverage, alignment and timeline risk, cites the evidence behind each one, and turns them into structured goals with dates, cadence, milestones, parent links and live timeline checks. Breakdown & schedule decomposes each goal into dated action blocks, multi-day blocks or milestones with finish-to-start dependencies, reserves one collision-free focus block per actionable item inside your planner window, and splits today into 25-minute steps with mandatory 5-minute breaks after 50 minutes of continuous focus. It calls no model and uploads nothing.',
  },
  {
    version: '4.0',
    title: 'Progress that notices a slipped week',
    body: 'Progress & adaptive rescheduling rolls up completion, planned and actual time, weekly velocity, projections, charts and bottlenecks across goals, milestones, tasks and subtasks. Log a disruption with its dates and capacity and it proposes shifted milestones, re-placed sessions and task deadline changes while preserving completed work — and changes nothing until you apply it. Proactive check-ins, a tailored routine, productivity tips and a feedback loop are computed locally by deterministic rules.',
  },
  {
    version: '4.0',
    title: 'Offline voice and three interface languages',
    body: 'The desktop app runs Whisper.cpp in-process against the bundled multilingual Whisper Small model — no sidecar, no model download, no cloud fallback and a portable CPU build that needs no GPU driver. Ctrl/Cmd+Shift+V opens a global overlay with waveform states, interim and translated previews and an On-device only badge; the Voice & language page adds a dictation pad, pipeline tester, custom vocabulary, spoken punctuation, hands-free task and goal creation, and an embedded nine-language dictionary translator. English (en-US), German (de-DE) and French (fr-FR) ship as bundled locale packs with reactive switching in Settings, OS-locale detection and Intl dates, times, numbers and calendar weeks; the window, tray and installer follow them too.',
  },
  {
    version: '3.6',
    title: 'An overview when every quadrant is folded',
    body: 'Folding all four matrix quadrants gives the board its own overview: a summary tile for each quadrant with its count, description and next two tasks, one click to reopen a quadrant and an Open all action. Focus moves into the quadrant you reopen, and the tiles stack into one column on a phone. Task tooltips now appear only over the title, and the collapsed navigation rail is wide enough for its group labels without a sideways scrollbar.',
  },
  {
    version: '3.4',
    title: 'Quick jump and fewer clicks everywhere',
    body: 'Every page shares the same header language, Ctrl/Cmd+K or Jump to anything searches destinations, actions and today’s open tasks from anywhere, and the sidebar is grouped into Overview, Plan, Review, Rituals and App. Tasks and Today gain Focus next, Calendar and Matrix gain Focus first, Habits gains Check in all and All / Still to do / At risk filters, Reminders gains one-tap times, Settings gains live search, Time by Task gains a share-of-focus bar, and Journal gains Write today.',
  },
  {
    version: '3.3',
    title: 'A dashboard built around the timer',
    body: 'The Dashboard was rebuilt as a focus workspace: a page header, a calmer glass timer card, a live activity rail of today’s sessions, a session-cycle card, an insight row, a full-width day timeline and a wellbeing row. Ctrl/Cmd+K opens a command palette on the Dashboard, ? opens a shortcut panel (Space start or pause, S skip, R reset, F fullscreen, N next task, E edit the linked task, M mini widget), and status, focus and accessibility treatments now cover reduced motion, contrast and forced colors.',
  },
  {
    version: '3.1',
    title: 'Start focus from wherever the task is',
    body: 'Today, Tasks, Matrix and Calendar carry the same Start focus control, offered for open work in the day’s active Eisenhower quadrant (Do First, then Schedule, Delegate and Eliminate) so finishing the last Do First task moves the button everywhere at once. Starting a task while a session is running asks first, and confirming records the running block as interrupted. Board cards on Today and future dates gain a right-click menu for Edit task, Start focus, Add to or Remove from Today, Move to quadrant and Status.',
  },
];

export interface TimeRange {
  label: string;
  note: string;
}

/** The Time by Task range switch, in the order the page offers it. */
export const TIME_RANGES: readonly TimeRange[] = [
  { label: 'Today', note: 'the hours since midnight' },
  { label: 'This week', note: 'since Monday' },
  { label: 'This month', note: 'the default view' },
  { label: 'This year', note: 'month by month' },
  { label: 'All time', note: 'everything recorded' },
  { label: 'Custom', note: 'any two dates, or one day twice' },
];

export interface TimeCadence {
  name: string;
  meaning: string;
  colour: string;
}

/**
 * What a bar’s colour means on Time by Task. The app uses one solid colour per
 * cadence and marks the current day/week/month with a ring rather than a second
 * fill, and the legend above the list names both.
 */
export const TIME_CADENCES: readonly TimeCadence[] = [
  { name: 'Repeating work', meaning: 'daily, weekly or monthly', colour: 'var(--focus)' },
  { name: 'One-off', meaning: 'a single piece of work', colour: 'var(--warning)' },
  { name: 'Multi-day', meaning: 'one task across several days', colour: 'var(--break-short)' },
  { name: 'Untasked', meaning: 'time recorded without a task', colour: 'var(--todo)' },
];

export interface ReminderRhythm {
  name: string;
  ladder: string;
  note: string;
}

/**
 * The three ladders, from `RHYTHM_LADDERS` in `reminder.constants.ts`.
 *
 * The last gap repeats for as long as the reminder stands; none of the rhythms
 * ever gives up, and the ladder is measured from the last actual ring so a
 * snooze cannot shorten it.
 */
export const REMINDER_RHYTHMS: readonly ReminderRhythm[] = [
  {
    name: 'Insistent',
    ladder: '3 · 5 · 10 · 15 · 20 · then every 30 min',
    note: 'A presentation, a class, a dose or a train.',
  },
  {
    name: 'Steady',
    ladder: '10 · 20 · 30 · 45 · 60 · then every 60 min',
    note: 'An ordinary appointment.',
  },
  {
    name: 'Gentle',
    ladder: '30 · 45 · 60 · 90 · 120 · then every 120 min',
    note: 'Something that can wait.',
  },
];

/** The three controls in the Focus & reminders panel, with their real options. */
export const QUIET_CONTROLS: readonly Strength[] = [
  {
    title: 'Focus mode',
    body: 'Hides the navigation and puts the timer on its own. Timer alerts still arrive, because a focus session is exactly when the completion alert matters.',
  },
  {
    title: 'Pause reminders',
    body: '30 minutes, 1 hour, 4 hours or until you resume. It stops the timer, the cards and the system notifications together, and restarts only a timer it stopped.',
  },
  {
    title: 'Reminder sound',
    body: '30 minutes, 1 hour or the rest of today. It mutes the tone only, so cards still arrive, and it expires by itself — even after a restart.',
  },
];

/** What the completion alert can be answered with, in the app’s current words. */
export const ALERT_ACTIONS: readonly Strength[] = [
  {
    title: 'Pause',
    body: 'Stops whatever is running when it is pressed, even if the alert has been in the notification centre for a while.',
  },
  {
    title: 'Skip current',
    body: 'Leaves the finished session behind and starts whatever comes next, so one press carries on instead of leaving the full clock waiting.',
  },
  {
    title: 'Start',
    body: 'Starts the waiting session — or continues a paused one from where it left off rather than restarting it.',
  },
  {
    title: 'Silent',
    body: 'Closes the alert and leaves the clock exactly as it was. Closing the alert is an answer; a system notification swiped away is not, and comes back after three minutes.',
  },
];

export interface Platform {
  id: string;
  name: string;
  /** What you actually get, in the release, named the way the release names it. */
  artifact: string;
  note: string;
  /** The glyph drawn beside the row. Text, not an image, so it costs nothing. */
  glyph: string;
}

/**
 * Where DeepWork runs.
 *
 * The desktop bundles are exactly the ones `ci.yml` produces — `.msi`/`.exe` on
 * Windows, `.dmg`/`.app` on macOS (Intel and Apple Silicon), `.deb`/`.rpm`/
 * `.AppImage` on Linux — and they are published as GitHub release assets, which
 * is why every row points at the releases page rather than at a file path that
 * would rot.
 *
 * There is no iOS or Android app, and this site does not imply one. What mobile
 * gets is the second row: the web app, in any modern browser.
 */
export const PLATFORMS: readonly Platform[] = [
  {
    id: 'web',
    name: 'Web app',
    artifact: 'Nothing to install',
    note: 'The same app in any modern browser — desktop or mobile.',
    glyph: '◎',
  },
  {
    id: 'windows',
    name: 'Windows',
    artifact: '.exe installer · .msi',
    note: '64-bit Windows 10 and later.',
    glyph: '⊞',
  },
  {
    id: 'macos',
    name: 'macOS',
    artifact: '.dmg · .app',
    note: 'Intel and Apple Silicon builds.',
    glyph: '',
  },
  {
    id: 'linux',
    name: 'Linux',
    artifact: '.AppImage · .deb · .rpm',
    note: 'Most distributions, built on Ubuntu.',
    glyph: '🐧',
  },
];

export interface DisplaySize {
  /** The width, in CSS pixels, at which the app changes shape. */
  range: string;
  /** The app's own name for that shape. */
  state: string;
  /** What actually changes there. */
  detail: string;
}

/**
 * How DeepWork is laid out at each width, largest to smallest.
 *
 * These are the breakpoints the application actually declares, not round
 * numbers chosen to sound tidy, and they were read from the code:
 *
 * - `1600px` / `1024px` / `640px` — `pages/dashboard/dashboard.component.ts`
 * - `1360px` — `pages/calendar/calendar.component.ts`
 * - `1100px` — `pages/analytics/analytics.component.ts`, `pages/tasks/tasks.component.ts`
 * - `960px` — `shared/components/task-board/task-board.component.ts`
 * - `900px` — the shell. `COMPACT_LAYOUT_QUERY` in `app/app.ts` has to repeat
 *   the same number the stylesheets use, because a custom property cannot be
 *   read inside a media query condition and JavaScript has to agree with the
 *   CSS about when the shell has changed shape.
 * - `560px` — `pages/matrix/matrix.component.ts`
 * - `380px` — `pages/calendar/calendar.component.ts`
 *
 * The sidebar's 240px is `shared/components/sidebar/sidebar.component.ts`, and
 * the 320px floor is the narrowest width the pages carry rules for at all. The
 * desktop window can be dragged to 800×600 — `minWidth`/`minHeight` in
 * `src-tauri/tauri.conf.json` — which lands inside the compact layout by
 * design, because at that size the width is worth more than a permanent menu.
 */
export const DISPLAY_SIZES: readonly DisplaySize[] = [
  {
    range: '1600px and wider',
    state: 'Room to spend',
    detail: 'The dashboard widens the clock card and opens up its spacing.',
  },
  {
    range: '1100px – 1600px',
    state: 'The desktop layout',
    detail: 'The sidebar is a 240px column, and the wide two-column pages stay two columns.',
  },
  {
    range: '900px – 1100px',
    state: 'One column at a time',
    detail: 'A two-column chart page gives up its right-hand column before the navigation moves.',
  },
  {
    range: '760px – 900px',
    state: 'The drawer',
    detail: 'The sidebar slides away and a top bar with a menu button takes its place.',
  },
  {
    range: '640px – 760px',
    state: 'One column',
    detail: 'The board scrolls sideways rather than squeezing three columns into the width.',
  },
  {
    range: '380px – 640px',
    state: 'The phone layout',
    detail:
      'Every multi-column grid stacks into one, controls grow to a thumb-sized target, and the fields stop iOS zooming the page in.',
  },
  {
    range: '320px – 380px',
    state: 'The narrowest',
    detail: 'Titles, subtitles and the calendar toolbar tighten to fit rather than overflow.',
  },
];

/** The two input methods the app is laid out for, and what it does about each. */
export const INPUT_NOTES = {
  touch: [
    'Buttons, select fields, task cards and the drag grip all take a 44px minimum target.',
    'On a coarse pointer — a phone or tablet, including a touchscreen laptop — the scrollbars slim to 8px and stop reserving a desktop track.',
    'Text fields go to 16px below 640px, which is the size below which iOS Safari zooms the whole page in on focus.',
    'The outer padding follows `env(safe-area-inset-*)`, so the navigation and content clear the notch, the rounded corners and the home indicator.',
  ],
  keyboard: [
    'Escape closes the topmost layer first — the voice overlay, quick jump or a dialog — and closes the navigation drawer too.',
    'Ctrl/Cmd+K opens quick jump on every page (and the richer command palette on the Dashboard); ? opens the shortcut panel there.',
    'Task cards move along the board with 1, 2, 3 and the arrow keys; matrix dividers resize with arrows, Home and End.',
    'Ctrl/Cmd+Shift+V starts or stops voice dictation, Ctrl+Shift+Q opens the quiet panel, and Ctrl+Shift+F toggles focus mode.',
    'Nothing depends on hover, so no action is unreachable without a pointer.',
  ],
} as const;

export interface Metric {
  label: string;
  /** The real chart or number the Analytics page renders under this heading. */
  detail: string;
}

/**
 * The Analytics page, chart by chart — read from
 * `pages/analytics/analytics.component.ts`.
 *
 * Every one of these is computed locally from the user's own sessions, tasks,
 * habits and journal. Nothing is uploaded. The written readings under "What the
 * numbers say" are produced on the machine from those rows, so the analysis is
 * useful without sending the day anywhere.
 */
export const METRICS: readonly Metric[] = [
  {
    label: 'Key figures with a trend',
    detail: 'Focus time, sessions and tasks, each with its change and a sparkline',
  },
  { label: 'What the numbers say', detail: 'Plain-language readings written from your own data' },
  {
    label: 'Focus consistency',
    detail: 'A 12-week heatmap — one square per day, darker for more focus',
  },
  { label: 'When you focus', detail: 'Focus by hour of day, with your peak window called out' },
  { label: 'Average focus by weekday', detail: 'Where the week actually goes' },
  { label: 'Task flow', detail: 'Created against closed, week by week, for 8 weeks' },
  { label: 'Where your work sits', detail: 'Completion by Eisenhower quadrant' },
  {
    label: 'Habit consistency',
    detail: '30 days of check-ins with completion rate, current and best streak',
  },
  {
    label: 'Journalling',
    detail: 'Days written, words, average entry, and how focus differs on days you wrote',
  },
  {
    label: 'Recent sessions',
    detail: 'Average session length and the share of sessions you interrupted',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

/** Questions a visitor actually asks before trying something. */
export const FAQ: readonly FaqItem[] = [
  {
    question: 'Is DeepWork really free?',
    answer:
      'Yes. There is no paid tier, no subscription and no account needed, and no credit card is asked for at any point. The web app and the desktop installers are free to download and use.',
  },
  {
    question: 'Is DeepWork fast and lightweight?',
    answer:
      'Yes — and the numbers are measured rather than promised. The desktop shell is Rust (Tauri 2) and the repository’s Windows 11 measurement puts its own process at 14.2 MB working set (6.8 MB private); the whole window measured about 90 MB because roughly six-sevenths is the Chromium WebView2 runtime the operating system supplies. The app’s own built web UI is 3.98 MB (every page, font, icon and screenshot), and the one deliberately large file is the bundled 181 MB Whisper Small speech model that makes offline dictation work. While the window is parked in the tray WebView2 is asked for its LOW memory target; SoftwareGcService prunes bounded caches when hidden, every five minutes or at 72% heap pressure. There are no requestAnimationFrame loops, the one-second countdown tick exists only while a session runs, and the update check is one request cached for six hours. The installers are unsigned, so Windows SmartScreen and macOS Gatekeeper may ask first.',
  },
  {
    question: 'Where is my data kept?',
    answer:
      'On your machine. The desktop app writes to a local SQLite database and the browser build keeps its data in your own browser storage — tasks, focus sessions, habits, journal entries, goals, plans, progress state, voice vocabulary and transcript history all stay local. There is no DeepWork server and no sync. The desktop makes only the public GitHub release check, an installer download you press, links you open, and — only if you deliberately send a message from its Contact page — Web3Forms and hCaptcha; the hosted web app also counts visits, and that is the one extra exception — see “Does the web app count my visit?”.',
  },
  {
    question: 'Does it work offline?',
    answer:
      'The desktop app works entirely offline: its fonts, sounds, database, analysis, bundled offline speech model and English, German and French interface packs are all local, and so are the nine-language dictionary translator and spoken commands. The browser build registers a service worker, so it keeps working after the first visit and can be installed to your home screen or desktop; field microphones in a browser tab use the browser’s own speech engine rather than the desktop’s bundled model.',
  },
  {
    question: 'Do I need an account?',
    answer:
      'No. There is no sign-up, no sign-in, no email address to hand over and no credit card to enter. Open the app and start working.',
  },
  {
    question: 'Does it sync across my devices?',
    answer:
      'No, and by design. Each installation keeps its own database, so nothing leaves the machine it was written on. A full JSON backup restores everything on another machine, and tasks can also be exported to CSV and imported back.',
  },
  {
    question: 'Which platforms can I use it on?',
    answer:
      'Windows, macOS and Linux as a desktop app, and any modern browser — including on a phone or tablet — as the web app. There is no native iOS or Android app.',
  },
  {
    question: 'Can I use it for a team?',
    answer:
      'Not currently. DeepWork is a single-person tool: it has no shared boards, no accounts and no collaboration features.',
  },
  {
    question: 'What is Time by Task?',
    answer:
      'A page that groups every focus session by the work’s title rather than by the task row. A daily Code review is a new task every morning, so counting rows would scatter the history; Time by Task shows one line with one all-time total, the sessions and active days, the first and last session, and whether the work repeats daily, weekly, monthly or is a one-off. It is at /time, and Ctrl+7 opens it.',
  },
  {
    question: 'What are Goals, Breakdown & schedule?',
    answer:
      'Goals turns the tasks, focus sessions, journal notes, habits, planned blocks and optional pasted task or activity logs on your machine into structured goals with dates, cadence, milestones, parent links, timeline validation and an evidence trail. Breakdown & schedule decomposes each goal into dated action blocks or milestones with finish-to-start dependencies, reserves one collision-free focus block per actionable item, and breaks today’s open work into 25-minute micro-tasks with mandatory 5-minute breaks. Everything is deterministic arithmetic over your own records — no model is called and nothing leaves the machine. They are at /goals and /breakdown.',
  },
  {
    question: 'How does Progress & adaptive rescheduling work?',
    answer:
      'Progress rolls up completion, planned and actual time, weekly velocity, future finish projections, charts and bottlenecks across goals, milestones, tasks and subtasks. When sickness, travel, a personal event or extra workload takes capacity out of the week, log the disruption with its dates and available capacity; Progress proposes new dates, re-places unfinished items and reserved sessions around it, preserves completed work, and shows every change before anything moves. Check-ins, a tailored routine, productivity tips and a feedback loop are computed by deterministic local rules, and applying a proposal records it so the same disruption is never double-counted. It is at /progress.',
  },
  {
    question: 'Does offline voice dictation really stay offline?',
    answer:
      'Yes on the desktop. Whisper.cpp runs inside the app against the bundled multilingual Whisper Small model, ggml-small-q5_1.bin — there is no sidecar process, no model download, no cloud speech service and no network fallback. It is compiled with whisper.cpp’s portable CPU backend, so it needs no GPU driver. Microphone audio stays in an in-memory ring buffer; optional temporary cache files are encrypted with XChaCha20 + HMAC-SHA256 (encrypt-then-MAC, constant-time tag check), bounded to 64 MB with a TTL, and pruned automatically. In a browser tab, field microphones use the browser’s own voice typing; the voice studio, dictionary translation, vocabulary, commands and pipeline tester work offline there too.',
  },
  {
    question: 'What languages does DeepWork speak?',
    answer:
      'The interface ships offline in English (en-US), German (de-DE) and French (fr-FR), follows your operating system language or can be switched in Settings, and formats dates, times, numbers and calendar weeks for the chosen locale; the desktop window, tray and installer follow it too. A missing language can be requested from the Language selector, which pre-fills the Contact page; the app’s language settings state that requested languages are added within two days. Separately, the embedded voice dictionary translator supports nine languages — English, Hindi, Spanish, French, German, Portuguese, Japanese, Chinese (Simplified) and Arabic — including script detection and right-to-left Arabic. No online translation API is called.',
  },
  {
    question: 'What is a standing reminder?',
    answer:
      'A reminder for the things a normal reminder is worst at — a presentation, a class, a dose, a train — where you may be standing in front of a room and cannot answer. It is stored rather than scheduled, so closing the laptop does not cancel it; it escalates rather than repeating on a stopwatch; and it keeps asking until you press Done, Snooze 10 min or Stop. There is no close cross and no timeout.',
  },
  {
    question: 'Will a standing reminder interrupt a presentation?',
    answer:
      'No. It posts a sticky desktop notification and an in-app card, and it never brings the window forward. The notification carries the same three answers as the card, so the question can be dealt with where it is, without the app covering the thing it is reminding you about.',
  },
  {
    question: 'What is the difference between pause, mute and focus mode?',
    answer:
      'A pause stops the timer, the cards and the system notifications together, and restarts only a timer it stopped. A mute changes the sound only — cards still arrive — and expires by itself, even after a restart. Focus mode hides the navigation and leaves every timer alert and reminder running, because a focus session is exactly when the completion alert matters.',
  },
  {
    question: 'Does the web app count my visit?',
    answer:
      'The hosted browser build counts visits with GoatCounter, so “is anybody using this?” has an answer without DeepWork running a server. It sends the page — path, title, referrer, screen width, language and time zone — never a task, a journal entry or an identifier, and GoatCounter stores no IP address for it. Count my visits is a switch in Settings, and with it off the script is never fetched. No GoatCounter API token ships in the bundle; the details popup accepts a read-only token you make yourself, kept only in that browser. The desktop build is never counted.',
  },
  {
    question: 'What happens if my database is damaged?',
    answer:
      'A database that is present but unreadable stops startup with a card naming the file and the reason, instead of being replaced by an empty one that looks the same. Every launch also copies the database and its write-ahead log into a backups folder beside it before migrations run; the newest 20 backup groups are kept and older ones are pruned automatically.',
  },
  {
    question: 'Does DeepWork use AI?',
    answer:
      'No. The plain-language readings, goal extraction, focus alignment, breakdowns, projections, routines and tips are deterministic rules and totals written into the app and computed on your machine from your own records. Same records, same reading, every time. The app’s “Offline AI” label refers to that local rule-based analysis — there is no model in the loop, no cloud AI and nothing sent anywhere to be analysed.',
  },
  {
    question: 'Is DeepWork secure?',
    answer:
      'Its security comes from subtraction: there is no DeepWork server, no account system, no cloud sync and no cloud model, so there is no backend holding your work and no password to leak. The desktop app is also hardened on purpose: a strict Content Security Policy with no Google origins, an explicit capability allowlist, no web inspector in release builds, prototype freezing, only http, https and mailto links opening in your real browser, a single running instance, and installer updates restricted to github.com/malikrajat/deepwork/releases that verify byte size and GitHub’s SHA-256 digest when supplied. Journal HTML is sanitised with an inert DOMParser allowlist, CSV exports neutralise formula triggers, spreadsheet imports cap archives and reject DTD/entity declarations, and temporary voice cache files use XChaCha20 + HMAC-SHA256. Its only network calls are the public GitHub release check, an installer download you choose, links you open, and — only when you press Send on its Contact page — Web3Forms and hCaptcha. The honest limits are stated too: installers are not code-signed, so Windows SmartScreen or macOS Gatekeeper may warn on first launch, and the repository’s security audit documents the rest.',
  },
  {
    question: 'Why do Windows and macOS warn about the installer?',
    answer:
      'The installers are unsigned, with no code-signing certificate or notarization ticket yet. On Windows, SmartScreen may say “Windows protected your PC” and UAC says Unknown publisher — choose More info → Run anyway only if you trust the source. On macOS 15 or later, try opening once, then use System Settings → Privacy & Security → Security → Open Anyway, or clear the quarantine flag with xattr -dr com.apple.quarantine /Applications/DeepWork.app. Updates installed from inside DeepWork come only from the project’s GitHub releases and are checked against the release asset’s byte size and SHA-256 digest when GitHub supplies one. If a release publishes a SHA-256 checksum, compare it before installing.',
  },
];

export interface Strength {
  title: string;
  body: string;
}

export interface ComparisonRow {
  /** The moment in a working day the row is about. */
  moment: string;
  /** What the common shape of a Pomodoro app does there. */
  typical: string;
  /** What DeepWork does instead. */
  deepwork: string;
}

/**
 * The honest comparison.
 *
 * “A typical Pomodoro app” is the common shape of the category, not one named
 * product: session counters, notifications that fade, a mute that stays muted
 * and data in an account. The page says so above the table. Every DeepWork cell
 * is something this repository implements; nothing is a promise.
 */
export const COMPARISON: readonly ComparisonRow[] = [
  {
    moment: 'A routine you do every day',
    typical: 'One task row per day; you add the rows up yourself',
    deepwork: 'One line, one all-time total, one rhythm — Time by Task',
  },
  {
    moment: 'A vague ambition on a note',
    typical: 'A goal field and a blank calendar',
    deepwork:
      'Goals + Breakdown turn records and logs into dated milestones and reserved focus blocks',
  },
  {
    moment: 'The plan meets a sick week',
    typical: 'Everything slips silently',
    deepwork:
      'Log the disruption; an approved proposal shifts unfinished work and preserves what is done',
  },
  {
    moment: 'A reminder lands while you are presenting',
    typical: 'A toast that fades in four seconds',
    deepwork: 'Keeps asking, on the card and the notification; never opens a window',
  },
  {
    moment: 'You swipe a notification away',
    typical: 'Gone',
    deepwork: 'Back in three minutes — crossing is not answering',
  },
  {
    moment: 'You close the laptop mid-reminder',
    typical: 'Lost',
    deepwork: 'Still standing, with the time it was due',
  },
  {
    moment: 'You pause for lunch',
    typical: 'The clock stops; reminders still fire',
    deepwork: 'The clock, cards and notifications are held together; the count is kept',
  },
  {
    moment: 'You want quiet',
    typical: 'Mute forever, or until you remember it is on',
    deepwork: '30 min · 1 h · 4 h · today, then it ends itself',
  },
  {
    moment: 'You want to know where the month went',
    typical: 'Minutes per day',
    deepwork: 'Hours per work, with consistency and the sessions behind the total',
  },
  {
    moment: 'You want to dictate a task',
    typical: 'A cloud speech API',
    deepwork:
      'Whisper.cpp inside the desktop app, bundled model, hands-free task creation — zero network',
  },
  {
    moment: 'Another language',
    typical: 'A cloud translation toggle',
    deepwork:
      'English, German and French interface packs offline; a 9-language dictionary translator',
  },
  {
    moment: 'Your data',
    typical: 'An account and a cloud',
    deepwork: 'A local database, JSON backup, no account, no card, no cloud',
  },
  {
    moment: 'Your laptop is on battery',
    typical: 'A bundled browser runtime, background sync and per-frame animation',
    deepwork:
      'Rust on the OS webview, no requestAnimationFrame loops, no sync daemon — and a LOW memory target while parked in the tray',
  },
  {
    moment: 'You ask what it sends home',
    typical: 'Usage analytics on by default',
    deepwork:
      'No telemetry in the desktop app; the web app’s visit count is switch-off-able and never includes your work',
  },
  {
    moment: 'Offline',
    typical: 'Partly',
    deepwork: 'The whole app — voice and language included',
  },
  {
    moment: 'Price',
    typical: 'A subscription',
    deepwork: 'Free, MIT, yours to keep; nothing to cancel',
  },
];

/** What DeepWork is genuinely good at — every claim traceable to the repository. */
export const STRENGTHS: readonly Strength[] = [
  {
    title: 'Free, with nothing held back',
    body: 'No tiers, no trial, no account needed, no credit card and no feature kept for a plan that does not exist.',
  },
  {
    title: 'Open source under MIT',
    body: 'The whole app is on GitHub under a permissive licence — read it, change it, ship your own version, including commercially.',
  },
  {
    title: 'Privacy first, local first',
    body: 'A SQLite file on your machine, no account, no cloud, no sync server to trust, and deterministic analysis computed from your own rows. Your data never leaves the machine.',
  },
  {
    title: 'No tracking of your work',
    body: 'The desktop app has no telemetry, no analytics script and no font CDN; the web app’s visit count is opt-out and page-only; this website’s own analytics and advertising are disclosed in the privacy policy.',
  },
  {
    title: 'Rust-powered core',
    body: 'Tauri 2 + Rust own the tray, windows, SQLite guard and migrations, logging, updater, link opener, localisation and voice cache. Release builds are size-optimised: opt-level "s", LTO, one codegen unit and stripped symbols.',
  },
  {
    title: 'Fast, lean and battery-minded',
    body: 'Deterministic local analysis with no network round trip, lazy-loaded routes, a virtualised Time by Task list, bounded caches, a documented 14.2 MB Rust process, a LOW WebView2 memory target in the tray, no per-frame loops and a six-hour update-check cache.',
  },
  {
    title: 'Hardened as well as private',
    body: 'Strict CSP, capability allowlist, no release inspector, prototype freezing, SHA-256 verified updates pinned to this project’s GitHub releases, XChaCha20 + HMAC-SHA256 voice cache, sanitised journal HTML, CSV formula guards and bounded spreadsheet imports.',
  },
  {
    title: 'Completely offline — not just the timer',
    body: 'Fonts, tones, database, analysis, the bundled speech model and three interface language packs all ship with the app; the embedded dictionary translator covers nine languages without a network call.',
  },
  {
    title: 'A goal-to-schedule loop',
    body: 'Goals extract structured objectives from your records, Breakdown & schedule reserves collision-free focus blocks and 25-minute daily steps, and Progress projects pace and adapts around disruptions.',
  },
  {
    title: 'Offline voice and language',
    body: 'Whisper.cpp runs inside the desktop app on a portable CPU backend, Ctrl+Shift+V dictates from any page, spoken commands create real tasks and goals, and English, German and French are bundled for the interface.',
  },
  {
    title: 'More than a timer',
    body: 'Focus sessions, a day planner, tasks, matrix, Time by Task, standing reminders, habits, journal, hydration and movement nudges, and analytics in one app.',
  },
  {
    title: 'Runs everywhere you work, on your hardware',
    body: 'Native installers for Windows x64 and x86, macOS Apple Silicon and Intel, Linux x64, plus a web app for everything else.',
  },
  {
    title: 'Honest about its behaviour',
    body: 'Reminders that wait for an answer, alerts that repeat until you deal with them, the ~90 MB Chromium webview and 181 MB offline model stated plainly, unsigned installers named before download — no dark patterns, no streak guilt, no artificial urgency and no upsell.',
  },
];

export interface Limit {
  title: string;
  body: string;
}

/**
 * What DeepWork deliberately is not. Beside the strengths rather than buried in
 * the FAQ, because a visitor deciding whether to trust a privacy claim is
 * looking for the boundaries of it.
 */
export const HONEST_LIMITS: readonly Limit[] = [
  {
    title: 'Not AI, not AI-assisted',
    body: 'The “Offline AI” readings are deterministic rules and totals computed from your own rows — no model, no cloud, the same records and the same reading every time.',
  },
  {
    title: 'Not a cloud app',
    body: 'No backend, no account, no sync. Each installation keeps its own SQLite database (or browser storage), and a JSON backup is how you move it.',
  },
  {
    title: 'Not a team product',
    body: 'One person, one database. No shared boards, assignment, comments or collaboration features.',
  },
  {
    title: 'Not code-signed yet',
    body: 'Installers carry no code-signing certificate, so Windows may say Unknown publisher and macOS may refuse the first open until you allow it.',
  },
  {
    title: 'Not a native mobile app',
    body: 'Windows, macOS, Linux and any modern browser — including phones and tablets as an installable PWA — but there is no iOS or Android app in the stores.',
  },
  {
    title: 'Not a featherweight download',
    body: 'The bundled 181 MB Whisper model is the largest file; the app’s own UI is 3.98 MB and the whole window’s memory (~90 MB measured on Windows 11) is mostly the OS webview.',
  },
];

/* --------------------------------------------------------------------------
   The person behind the app.
   --------------------------------------------------------------------------
   The only block on this page that is not about DeepWork, so the check changes
   with the subject. The product claims above are traced to the application
   repository; these are the author's own published biography, read from
   rajatmalik.dev — the portfolio the footer already links to — and checked
   against his public GitHub and npm profiles.

   Two absences are deliberate, and they are the same two as everywhere else
   here:

   1. **No availability badge.** Whether somebody is looking for work is
      something they say in a conversation, not a status light above a footer.
   2. **No percentage.** The portfolio quotes improvements from a day job —
      percentages and a Lighthouse score — and none of them can be reproduced
      from anything this repository can show you. What survives that test is the
      work and the years it took, which is what is written below.
   ------------------------------------------------------------------------ */

export interface AuthorFact {
  /** A one-word label, set in the mono face above the value. */
  label: string;
  value: string;
}

/** What the About section states as facts, in the order it states them. */
export const AUTHOR_FACTS: readonly AuthorFact[] = [
  { label: 'Role', value: 'Senior Lead Software Engineer at Siemens, since 2020' },
  { label: 'Before that', value: 'Siemens Energy and HCL' },
  { label: 'Based in', value: 'Gurgaon, India' },
  { label: 'Works in', value: 'Angular, React, TypeScript, micro-frontends' },
  { label: 'Writes', value: 'The Angular Insider, a LinkedIn newsletter' },
  { label: 'Studied', value: 'B.E. Computer Science, Ajmer Institute of Technology' },
];

/** The stack, as chips. Short on purpose: this is a summary, not a skills matrix. */
export const AUTHOR_STACK: readonly string[] = [
  'Angular',
  'React',
  'TypeScript',
  'RxJS & NgRx',
  'Micro-frontends',
  'Design systems',
  'Core Web Vitals',
  'WCAG 2.2',
];

export interface Practice {
  title: string;
  body: string;
}

/**
 * The three things the author actually does for a living.
 *
 * Each one is phrased as the work rather than as the skill, because "frontend
 * architecture" on a card means nothing to a reader and "two teams can ship in
 * the same week" does.
 */
export const PRACTICES: readonly Practice[] = [
  {
    title: 'Architecture you can hand over',
    body: 'Micro-frontend boundaries, module federation, backend-driven screens, and a design system with one owner. The diagram is the easy part; the test is whether two teams can ship in the same week without booking a meeting.',
  },
  {
    title: 'Performance and accessibility, as budgets',
    body: 'Core Web Vitals, rendering strategy, bundle and asset delivery, WCAG 2.2 and the keyboard path through a screen. Measured on the production build, on a slow connection — not on the laptop in the meeting.',
  },
  {
    title: 'Delivery a team can repeat',
    body: 'Mentoring and code review, Jest and Playwright where they pay for themselves, and a pipeline that has already said no to the things that break on a Friday. The goal is a release nobody has to think about.',
  },
];

export interface ShelfLink {
  label: string;
  href: string;
  /** External links open in a new tab and carry `rel="noopener"`. */
  external?: boolean;
}

export interface ShelfColumn {
  heading: string;
  body: string;
  links: readonly ShelfLink[];
}

/**
 * What the author does outside the day job: the part of the biography a
 * colleague would know and a stranger would not.
 *
 * The counts are deliberately vague where the portfolio is precise — "more than
 * a dozen npm packages" is true of the seventeen the npm registry returns for
 * this maintainer at the time of writing, and it stays true if a couple are
 * deprecated, which an exact number would not.
 */
export const SHELF: readonly ShelfColumn[] = [
  {
    heading: 'Open source',
    body: 'More than a dozen MIT-licensed npm packages — range sliders, a carousel, an image slider, a star rating, PDF export and PDF viewing, toasts, device detection, a structured logger — plus a handful of browser and editor extensions, and two desktop apps. Zero or few dependencies, typed, tree-shakable, SSR-safe.',
    links: [
      { label: 'npm libraries', href: SITE.npmUrl, external: true },
      { label: 'DeepWork source', href: SITE.repoUrl, external: true },
      { label: 'JsSandbox', href: SITE.jsSandboxUrl, external: true },
    ],
  },
  {
    heading: 'Written',
    body: 'The Angular Insider is a LinkedIn newsletter on Angular, performance and the craft of shipping — written for people who have to keep a large front end alive. Longer pieces go to Medium and DEV.',
    links: [
      { label: 'The Angular Insider', href: SITE.newsletterUrl, external: true },
      { label: 'Medium', href: SITE.mediumUrl, external: true },
      { label: 'DEV', href: SITE.devToUrl, external: true },
    ],
  },
  {
    heading: 'Spoken',
    body: 'Talks and workshops at meetups, conferences and internal engineering forums in Delhi and Gurgaon: web performance, scalable frontend architecture, and a full Angular performance workshop. The same material as the day job, minus the parts that are not his to share.',
    links: [{ label: 'Ask about a talk', href: CONTACT_URL }],
  },
];
