import {
  Component,
  computed,
  DOCUMENT,
  type ElementRef,
  effect,
  inject,
  viewChild,
} from '@angular/core';

import {
  ABOUT_URL,
  CONTACT_PAGE_URL,
  COOKIES_URL,
  GUIDES_URL,
  LICENSE_SPDX,
  PRIVACY_URL,
  SITE,
  SOURCE_LABEL,
  SUPPORT_URL,
  TERMS_URL,
} from '../core/site';
import { VisitorStats } from '../core/visitor-stats';

interface FooterLink {
  label: string;
  href: string;
  /** External links open in a new tab and carry `rel="noopener"`. */
  external?: boolean;
}

interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
}

/**
 * The footer.
 *
 * The product links are the ones a visitor uses to get back into the page. The
 * author card sends people to the portfolio and the newsletter rather than to
 * the source tree: the app is the thing being described, and the person behind
 * it is the thing a visitor may want next.
 *
 * It carries no availability badge. The card points at the About section, where
 * the work is described — which is the argument, and does not go stale the way a
 * status does.
 */
@Component({
  selector: 'dw-footer',
  templateUrl: './footer.html',
})
export class Footer {
  private readonly document = inject(DOCUMENT);
  private readonly statsToggle = viewChild<ElementRef<HTMLButtonElement>>('statsToggle');
  private readonly statsDialog = viewChild<ElementRef<HTMLDialogElement>>('statsDialog');
  private readonly counts = new Intl.NumberFormat();

  /** The panel's data, and whether it is open. Shared with the trigger below. */
  readonly stats = inject(VisitorStats);

  readonly site = SITE;
  readonly sourceLabel = SOURCE_LABEL;
  readonly hasLicense = LICENSE_SPDX !== null;
  readonly year = new Date().getFullYear();

  /**
   * The four breakdown lists, in the order the panel draws them.
   *
   * Built as one list rather than four copies of the same markup: the blocks
   * differ only in title, source signal and the sentence shown when empty.
   */
  readonly blocks = computed(() => [
    {
      title: 'Where visitors come from',
      rows: this.stats.referrers(),
      empty: 'No referrers this month.',
      note: 'Search engines, other sites, campaigns and links typed in — as GoatCounter records them.',
    },
    {
      title: 'Visitor locations',
      rows: this.stats.locations(),
      empty: 'No locations this month.',
      note: '',
    },
    {
      title: 'Browsers',
      rows: this.stats.browsers(),
      empty: 'No browsers this month.',
      note: '',
    },
    {
      title: 'Top pages',
      rows: this.stats.pages(),
      empty: 'No page views this month.',
      note: '',
    },
  ]);

  private lastFocused: HTMLElement | null = null;

  constructor() {
    /*
     * The panel is a native `<dialog>` opened with `showModal()`, so the platform
     * owns the focus trap, Escape, the backdrop and making the page behind it
     * inert. This only keeps the signal and the element's open state in step, and
     * holds the page still while it is open — a modal dialog does not stop the
     * body scrolling on its own.
     */
    effect((onCleanup) => {
      const open = this.stats.isOpen();
      this.document.body.classList.toggle('stats-open', open);
      onCleanup(() => this.document.body.classList.remove('stats-open'));

      const dialog = this.statsDialog()?.nativeElement;
      if (!dialog) return;

      if (open && !dialog.open) dialog.showModal();
      else if (!open && dialog.open) dialog.close();
    });
  }

  openStats(): void {
    this.lastFocused = this.document.activeElement as HTMLElement | null;
    this.stats.open();
  }

  /**
   * Closes the panel, however it was closed.
   *
   * `close` fires for the close button, Escape and a click outside, so the signal
   * follows the element rather than the other way round. Focus is returned by the
   * platform to whatever opened the dialog; the fallback below covers the case
   * where it does not.
   */
  closeStats(): void {
    if (this.stats.isOpen()) this.stats.close();

    if (this.document.activeElement === this.document.body) {
      (this.lastFocused ?? this.statsToggle()?.nativeElement)?.focus();
    }
  }

  /** Numbers in the visitor's own grouping, or an em dash before they arrive. */
  formatCount(value: number | null | undefined): string {
    return value == null ? '—' : this.counts.format(value);
  }

  /**
   * The one control that changes a cookie decision.
   *
   * Where Google's consent platform is loaded, its own revocation screen is
   * opened — that is the surface that actually remembers the choice. Where it is
   * not, the visitor is sent to the cookies page, which names the same switches.
   * The control works in both cases; a button that silently does nothing is
   * worse than no button.
   */
  openCookieSettings(): void {
    const googlefc = (
      globalThis as typeof globalThis & {
        googlefc?: { showRevocationMessage?: () => void };
      }
    ).googlefc;

    if (typeof googlefc?.showRevocationMessage === 'function') {
      googlefc.showRevocationMessage();
      return;
    }

    this.document.location.assign(`${COOKIES_URL}#choices`);
  }

  readonly role = 'Senior Lead Software Engineer at Siemens · Frontend architect';

  /**
   * The documents beside the page.
   *
   * They are static files rather than sections inside it — the reasoning is in
   * `core/site.ts` — so these are real URLs and every link is a page load, not
   * an anchor jump. The footer is the one place that lists them: the navigation
   * already runs to nine section links and adding six more would shorten the
   * labels it has.
   */
  readonly legal: readonly FooterLink[] = [
    { label: 'Privacy', href: PRIVACY_URL },
    { label: 'Cookies', href: COOKIES_URL },
    { label: 'Terms', href: TERMS_URL },
    { label: 'Contact', href: CONTACT_PAGE_URL },
    { label: 'About this site', href: ABOUT_URL },
  ];

  readonly newsletter = {
    name: 'The Angular Insider',
    url: SITE.newsletterUrl,
    blurb: 'Angular, performance and the craft of shipping — in your inbox.',
  } as const;

  readonly columns: readonly FooterColumn[] = [
    {
      heading: 'Product',
      links: [
        { label: "What's new in 4.0", href: '#whats-new' },
        { label: 'The DeepWork promise', href: '#promise' },
        { label: 'Built lean: Rust, fast, light', href: '#built-lean' },
        { label: 'Focus sessions', href: '#focus' },
        { label: 'Day planner', href: '#planner' },
        { label: 'Tasks & matrix', href: '#tasks' },
        { label: 'Time by Task', href: '#time' },
        { label: 'Goals, breakdown & schedule', href: '#goals' },
        { label: 'Progress & adaptive rescheduling', href: '#progress' },
        { label: 'Offline voice & language', href: '#voice' },
        { label: 'Standing reminders', href: '#reminders' },
        { label: 'Quiet controls', href: '#quiet' },
        { label: 'Habits & journal', href: '#habits' },
        { label: 'Hydration & movement', href: '#hydration' },
        { label: 'Insights', href: '#insights' },
        { label: 'How it compares', href: '#compare' },
        { label: 'Desktop app', href: '#desktop' },
        { label: 'What a Pomodoro is', href: '#learn' },
        { label: 'Guides', href: GUIDES_URL },
      ],
    },
    {
      heading: 'Get started',
      links: [
        { label: 'Open the web app', href: SITE.webAppUrl, external: true },
        { label: 'Download for desktop', href: SITE.latestReleaseUrl, external: true },
        { label: 'Common questions', href: '#faq' },
        { label: 'Private & offline', href: '#your-data' },
        { label: 'Report an issue', href: SITE.issuesUrl, external: true },
        { label: 'Support', href: SUPPORT_URL },
        { label: 'Contact', href: CONTACT_PAGE_URL },
      ],
    },
    {
      heading: 'Elsewhere',
      links: [
        { label: 'Portfolio — rajatmalik.dev', href: SITE.authorUrl, external: true },
        { label: 'npm libraries', href: SITE.npmUrl, external: true },
        { label: 'JsSandbox', href: SITE.jsSandboxUrl, external: true },
        { label: 'Medium articles', href: SITE.mediumUrl, external: true },
        { label: 'DEV articles', href: SITE.devToUrl, external: true },
        { label: 'LinkedIn', href: SITE.linkedinUrl, external: true },
      ],
    },
  ];
}
