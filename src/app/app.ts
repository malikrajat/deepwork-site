import { afterNextRender, Component } from '@angular/core';

import { countPageview } from './core/analytics';
import { About } from './sections/about';
import { Beyond } from './sections/beyond';
import { BuiltLean } from './sections/built-lean';
import { Compare } from './sections/compare';
import { Desktop } from './sections/desktop';
import { Devices } from './sections/devices';
import { Faq } from './sections/faq';
import { Focus } from './sections/focus';
import { Footer } from './sections/footer';
import { GetStarted } from './sections/get-started';
import { Goals } from './sections/goals';
import { Guides } from './sections/guides';
import { Habits } from './sections/habits';
import { Hero } from './sections/hero';
import { HowItWorks } from './sections/how-it-works';
import { Hydration } from './sections/hydration';
import { Insights } from './sections/insights';
import { Learn } from './sections/learn';
import { Matrix } from './sections/matrix';
import { Nav } from './sections/nav';
import { Planner } from './sections/planner';
import { Privacy } from './sections/privacy';
import { Progress } from './sections/progress';
import { PromiseSection } from './sections/promise';
import { Quiet } from './sections/quiet';
import { Reminders } from './sections/reminders';
import { Showcase } from './sections/showcase';
import { Tasks } from './sections/tasks';
import { Time } from './sections/time';
import { Voice } from './sections/voice';
import { WhatsNew } from './sections/whats-new';
import { Why } from './sections/why';

/**
 * The page.
 *
 * One component per section, all of them rendered statically. There is no
 * router and no `@defer` block on purpose: this is a single page that a visitor
 * scrolls from top to bottom, so splitting the content into lazy chunks would
 * add a routing problem and a loading state without saving a byte that matters.
 * Every section is plain markup, which is what keeps the whole bundle small.
 *
 * The order below is the argument the page makes, in order: what it is, what
 * the window looks like, why it is not just a timer, then each capability in
 * the order a working day uses it — plan, focus, track, review — then the
 * person who made it, then what it costs, what it cannot do, and where to get
 * it.
 */
@Component({
  selector: 'app-root',
  imports: [
    Nav,
    Hero,
    Showcase,
    PromiseSection,
    BuiltLean,
    WhatsNew,
    Beyond,
    Focus,
    Planner,
    Tasks,
    Matrix,
    Time,
    Goals,
    Progress,
    Voice,
    Habits,
    Hydration,
    Insights,
    Reminders,
    Privacy,
    Desktop,
    Quiet,
    Devices,
    HowItWorks,
    Learn,
    Guides,
    About,
    Why,
    Compare,
    GetStarted,
    Faq,
    Footer,
  ],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    /*
     * One pageview, once the page has actually rendered. `afterNextRender`
     * never runs during a server render, which is the rule the whole file is
     * built on: turning prerendering on later must not send a pageview from the
     * build machine. `countPageview` checks the host as well, so a local build
     * or a preview deploy counts nothing.
     */
    afterNextRender(countPageview);
  }
}
