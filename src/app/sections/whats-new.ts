import { Component } from '@angular/core';

import { Reveal } from '../core/reveal';
import { RELEASE_NOTES } from '../core/site';

/**
 * What's new since the site last described the app.
 *
 * The page last described 3.0.0. This section is the honest bridge from there
 * to 7.1.1: the new feature areas that earned their own sections link to those
 * sections, and everything else is a release-by-release list of the changes
 * that alter a working day. Every line is grounded in the application's
 * CHANGELOG and specs; the list is in `RELEASE_NOTES` so it can be checked in
 * one place.
 */
@Component({
  selector: 'dw-whats-new',
  imports: [Reveal],
  templateUrl: './whats-new.html',
})
export class WhatsNew {
  readonly notes = RELEASE_NOTES;

  readonly headlines = [
    {
      href: '#goals',
      chip: 'New pages · /goals · /breakdown',
      title: 'Goals, Breakdown & schedule',
      body: 'Turn the tasks, sessions, notes, habits and logs already on your machine into structured goals with dates, milestones and evidence — then decompose each goal into dated action blocks, collision-free focus blocks and today’s 25-minute steps.',
    },
    {
      href: '#progress',
      chip: 'New page · /progress',
      title: 'Progress that adapts',
      body: 'Roll up completion and velocity across goals, tasks and subtasks, project finish dates, and log a disruption such as sickness or travel. A reschedule proposal shifts unfinished work around it and changes nothing until you apply it.',
    },
    {
      href: '#voice',
      chip: 'New page · /voice',
      title: 'Offline voice & three languages',
      body: 'Whisper.cpp runs inside the desktop app against a bundled model, Ctrl/Cmd+Shift+V dictates from any page, spoken commands create real tasks and goals, a nine-language dictionary translator runs offline, and the interface ships in English, German and French.',
    },
  ] as const;
}
