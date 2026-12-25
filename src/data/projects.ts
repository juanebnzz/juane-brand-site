// All the words for the work pages live here. To change a case study, edit this file only.
//
// Each product is one block in the `projects` list below. The order in the list is the order
// on the site. A product with `ready: false` shows in the index as "Case study to come" and
// gets no page of its own yet.
//
// Every case study is told in the same three beats as the home page:
//   vision = "Write the vision."  what was really wrong, and the insight that named it
//   plain  = "Make it plain."     what was designed, and the decisions behind it
//   run    = "Run with it."       what changed, and what was learned
//
// Most parts are optional. If a product has no flow, no quote or no number, leave that part
// out and the page simply skips it.

// The one outside link used across the site.
export const linkedin = 'https://www.linkedin.com/in/juane-boonzaaier/';

// My email address, shown on the work pages.
export const email = 'juanebnz@gmail.com';

export interface Project {
  slug: string; // the page address: /work/<slug>
  name: string;
  kind: string; // a short label, for example "SaaS, B2B, 2024"
  line: string; // one sentence for the index and the top of the case study
  ready: boolean;

  // The wide picture under the title. A file in public/, for example "/work/my-product/cover.png".
  // Leave it out and a band of dots stands in.
  cover?: string;

  // PROOF. These are what make a case study believable. Fill in as many as are true.
  // Where the product can be seen. Use `url` for a live product, or leave `url` out and
  // write a `label` such as "Private product, not public" when it cannot be shown.
  live?: { label: string; url?: string };
  // What you personally did, and who else worked on it.
  part?: { mine: string; team?: string };

  facts?: [label: string, value: string][];

  vision?: {
    statement: string; // the big sentence
    text: string[]; // paragraphs
    points?: string[]; // a short list, shown between thin lines
    quote?: { text: string; source: string };
    close?: string; // one last sentence after the quote
  };

  plain?: {
    statement: string;
    flow?: string[]; // steps, drawn as dots on a line
    decisions?: { decision: string; why: string; cost: string }[];
    // `image` is optional: a sketch, a research note or a rejected version, as evidence.
    versions?: { name: string; title: string; text: string; image?: string }[];
    // `image` is a file in public/, for example "/work/my-product/intake.png".
    // Leave it out and a field of dots stands in for the screenshot.
    // `phone: true` marks a phone screenshot, which is shown narrow and not stretched full width.
    screens?: { title: string; caption: string; image?: string; phone?: boolean }[];
  };

  run?: {
    statement: string;
    // Each number is set very large, so it must be able to stand up to a doubtful reader.
    // `method` says how it was measured: against what, over how long, with how many people.
    results?: { number: string; label: string; method?: string }[];
    // Someone else vouching for the work. Only use a real quote, with permission to name them.
    testimonial?: { quote: string; name: string; role: string; url?: string };
    learnings?: { title: string; text: string }[];
  };
}

export const projects: Project[] = [
  // Contract work, shown with permission on one condition: the company is never named.
  // Names, places and figures on the screens are made up.
  {
    slug: 'shift-planning',
    name: 'Shift planning',
    kind: 'Restaurants, web app, 2026',
    line: 'Showing restaurant managers what a week of shifts will cost while they can still change it.',
    ready: true,
    cover: '/work/shift-planning/cover.webp',
    part: {
      mine: 'I was handed a proof of concept and led everything after it: the planning and timelines, the redesign, the build, onboarding the clients, and the support and new features since.',
      team: 'Just me, so far.',
    },
    facts: [
      ['Timeline', 'April 2026 to now'],
      ['Platform', 'Web app, phone first'],
      ['Tools', 'Claude, Claude Code, Lovable, Supabase'],
    ],
    vision: {
      statement: 'The cost was only visible after it was spent.',
      text: [
        'A restaurant group was losing money to overtime every month. Managers built the roster in a spreadsheet that could not show its cost. By the time payroll closed, the hours were already worked.',
        'So the plan was simple: put the cost next to the shift. Then I checked four months of old rosters, and the problem moved.',
      ],
      points: [
        'Closing times were wrong on the busiest nights',
        'Sunday hours were counted twice',
        'Breaks were handled differently from week to week',
      ],
      quote: {
        text: 'Much of the overtime was not overtime. It was the spreadsheet counting wrong.',
        source: 'What four months of rosters showed',
      },
      close: 'Before I could help anyone spend less, the numbers had to be true.',
    },
    plain: {
      statement: 'One roster, one main button, one version of the hours.',
      flow: ['Fill the week', 'See gaps and cost', 'Publish once', 'Staff check in', 'Hours match payroll'],
      decisions: [
        {
          decision: 'Replace the AI roster with plain rules',
          why: 'The rosters the AI suggested were not believable. The new builder copies what each person usually works, takes out leave, and warns when a day is short.',
          cost: 'It needs four weeks of history, so a new site cannot use it on day one.',
        },
        {
          decision: 'Hide pay from staff and supervisors in the database, not only on the screen',
          why: 'Hiding a number on a screen does not protect it. The person must not be able to fetch it at all.',
          cost: 'Every screen that shows money needs a second version without it.',
        },
        {
          decision: 'Let managers edit at any time and publish when ready',
          why: 'The first version locked a published month. Tapping a shift gave an error for a normal task.',
          cost: 'Changes can sit unpublished, so the screen always shows how many are waiting.',
        },
      ],
      versions: [
        {
          name: 'V1',
          title: 'Everything on one screen',
          text: 'Three views of the same roster, up to nine controls in the header, and about ten parts in the form for one shift.',
        },
        {
          name: 'V2',
          title: 'One roster',
          text: 'Week first, month as a zoom out, one Publish button, and words beside every colour.',
        },
      ],
      screens: [
        {
          title: 'The week',
          caption: 'Labour cost, gaps and people near their limit sit above the roster, so the manager sees the problem before publishing.',
          image: '/work/shift-planning/week.webp',
        },
        {
          title: 'One day on a phone',
          caption: 'It says the kitchen is one person short and gives one button to fix it.',
          image: '/work/shift-planning/day.webp',
          phone: true,
        },
        {
          title: 'What staff see',
          caption: 'Their next shift and one button. No pay, no costs.',
          image: '/work/shift-planning/today.webp',
          phone: true,
        },
      ],
    },
    run: {
      statement: 'One restaurant first, then the next two.',
      results: [
        {
          number: '250+',
          label: 'people use it every day, with the new roster design live.',
          method: 'Counted as people actively using it every day. I onboarded and trained them. As of December 2026.',
        },
      ],
      learnings: [
        {
          title: 'Check the problem before solving it',
          text: 'I was asked to cut overtime. The old rosters showed that part of it was never there.',
        },
        {
          title: 'AI is not always the better answer',
          text: 'A clear set of rules was easier to trust, easier to test and easier to explain to a manager.',
        },
        {
          title: 'The second site is the real test',
          text: 'I set up new restaurants by hand and settings were missed. Setting up a site should have been a feature from the start.',
        },
      ],
    },
  },
  {
    slug: 'time-and-pay',
    name: 'Time and pay',
    kind: 'Engineering, web app, 2026',
    line: 'Hours, leave and travel from site crews to payroll, without the manual timesheet.',
    ready: true,
    cover: '/work/time-and-pay/cover.webp',
    part: {
      mine: 'I was handed a proof of concept and led everything after it: the planning and timelines, the redesign, the build, onboarding the clients, and the support and new features since.',
      team: 'Just me, so far.',
    },
    facts: [
      ['Timeline', 'April 2026 to now'],
      ['Platform', 'Web app, phone and desktop'],
      ['Tools', 'Claude, Claude Code, Lovable, Supabase'],
    ],
    vision: {
      statement: 'Two groups of people, one set of hours.',
      text: [
        'Site crews log their hours on mid-range phones, outside, often with no signal. The office checks hundreds of those entries on a laptop at month end, with a payroll date that does not move.',
        'A tool that only suits the office gets bad hours from the site. A tool that only suits the site leaves the office to find every mistake by hand.',
      ],
      points: [
        'Hours booked where there is no signal',
        'Pay rules that differ by site, shift and day',
        'A few real problems hidden between many good entries',
      ],
      quote: {
        text: 'Show what needs doing, not everything.',
        source: 'The first rule in the design system',
      },
      close: 'Most entries are fine. The work is in finding the few that are not.',
    },
    plain: {
      statement: 'Clean entries go through together. The rest get a closer look.',
      flow: ['Clock in on site', 'Send when there is signal', 'Supervisor approves', 'Office clears the exceptions', 'Payroll'],
      decisions: [
        {
          decision: 'Split approvals into clean and needs a look',
          why: 'A supervisor should not read hundreds of normal days to find the few strange ones.',
          cost: 'The rules for clean must be right, because people stop checking what the screen calls clean.',
        },
        {
          decision: 'Save on the phone first, send later',
          why: 'Crews work where the signal drops. Losing one day of hours costs their trust.',
          cost: 'Sending twice must never create two entries, so this took more building and testing than the screen shows.',
        },
        {
          decision: 'Agree what to cut before the deadline, not on it',
          why: 'Payroll had a fixed date. We wrote down what could slip, in order, and three things that could not.',
          cost: 'Some useful work waited until after go-live.',
        },
      ],
      versions: [
        {
          name: 'V1',
          title: 'Every entry, every time',
          text: 'Long lists that opened on everything, with see-through panels behind the numbers.',
        },
        {
          name: 'V2',
          title: 'The exceptions first',
          text: 'Lists open on what needs you today. Numbers sit on a solid surface, and approve buttons state the real count.',
        },
      ],
      screens: [
        {
          title: 'Approvals',
          caption: 'Clean entries on the left go through in one step. People with a problem are on the right, with the reason.',
          image: '/work/time-and-pay/approvals.webp',
        },
        {
          title: 'The team week',
          caption: 'Missing and long days stand out, so the gap is found on Friday and not at month end.',
          image: '/work/time-and-pay/team-week.webp',
        },
        {
          title: 'Clocked in',
          caption: 'One large button, and a clear line that says the hours are safe without signal.',
          image: '/work/time-and-pay/clock.webp',
          phone: true,
        },
      ],
    },
    run: {
      statement: 'Released in small parts, around a payroll date that could not move.',
      results: [
        {
          number: '100+',
          label: 'people use it every day, since the full switch from manual timesheets on 26 October 2026.',
          method: 'Counted as people actively using it every day. I onboarded and trained them. As of December 2026.',
        },
      ],
      learnings: [
        {
          title: 'Write acceptance in the words of the client',
          text: 'The final checklist listed what each person had asked for, not what we had built. It was easier to test and easier to sign off.',
        },
        {
          title: 'The order of a release matters',
          text: 'Once, the app went out before its database change and saving failed for about an hour. Database first is now a written rule.',
        },
      ],
    },
  },
  {
    slug: 'interview-to-report',
    name: 'Interview to report',
    kind: 'Legal and health, AI, 2026',
    line: 'Turning a two-hour interview into a report that a person can stand behind in court.',
    ready: true,
    cover: '/work/interview-to-report/cover.webp',
    part: {
      mine: 'I was handed a proof of concept and led everything after it: the planning and timelines, the redesign, the build, onboarding the clients, and the support and new features since.',
      team: 'Just me, so far.',
    },
    facts: [
      ['Timeline', 'July 2026 to now'],
      ['Platform', 'Web app, phone and desktop'],
      ['Tools', 'Claude, Claude Code, Lovable, Supabase'],
    ],
    vision: {
      statement: 'The report goes to court with a person\'s name on it.',
      text: [
        'A specialist interviews an injured person for about two hours, writes the answers by hand, and then has them typed up again before the report can start.',
        'AI can listen and type. That was never the hard part. The hard part is that an expert has to defend every sentence.',
      ],
      points: [
        'Hours of writing the same answers twice',
        'Experts in the same case who disagree with each other',
        'Private information that must not travel further than it needs to',
      ],
      quote: {
        text: 'The AI may suggest. Only a person may confirm.',
        source: 'The rule the whole product is built on',
      },
      close: 'So I did not design for speed first. I designed for trust.',
    },
    plain: {
      statement: 'Every answer shows where it came from and who agreed to it.',
      flow: ['Consent', 'Interview', 'AI suggests answers', 'Expert confirms', 'Expert signs off', 'Draft report'],
      decisions: [
        {
          decision: 'A suggestion never looks like a confirmed answer',
          why: 'Each has its own icon, word and colour. A tired reader must not mix them up.',
          cost: 'The screen is busier than one clean form would be.',
        },
        {
          decision: 'No draft until the expert has signed off the answers',
          why: 'The rule sits in the database, so no button or shortcut can skip it.',
          cost: 'The expert has to stop and check before seeing any draft, even in a hurry.',
        },
        {
          decision: 'Keep ID, claim and phone numbers out of every AI request',
          why: 'The AI does not need them to do the work.',
          cost: 'More code and more tests, for something nobody will ever see.',
        },
      ],
      versions: [
        {
          name: 'V1',
          title: 'Frosted glass',
          text: 'Soft, see-through panels. It looked modern, but it did not look like something you would sign.',
        },
        {
          name: 'V2',
          title: 'A calm document',
          text: 'Solid surfaces, a serif for evidence, and sources beside the text, the way a lawyer marks up a page.',
        },
      ],
      screens: [
        {
          title: 'One case',
          caption: 'It opens on the next action, then shows what evidence is in and what still disagrees.',
          image: '/work/interview-to-report/case.webp',
          phone: true,
        },
        {
          title: 'All cases',
          caption: 'What is due soon sits at the top, so nothing waits for someone to remember it.',
          image: '/work/interview-to-report/cases.webp',
          phone: true,
        },
        {
          title: 'A new case',
          caption: 'Choosing minor brings up the guardian consent step before any recording can start.',
          image: '/work/interview-to-report/new-case.webp',
          phone: true,
        },
      ],
    },
    run: {
      statement: 'The first user found it easy, and it saved them hours of work on reports.',
      results: [{ number: '9', label: 'report sections drafted from start to finish in the first live test, on a made-up case' }],
      learnings: [
        {
          title: 'Test the plain things too',
          text: 'The hard AI parts worked. The upload button did not, and gave no message. Someone using it would have met that first.',
        },
        {
          title: 'Trust is a set of refusals',
          text: 'What the product will not do matters as much here as what it does.',
        },
      ],
    },
  },
];

// A product gets its own page when it is ready. While you work locally with `npm run dev`
// (import.meta.env.DEV is true), drafts get pages too, so you can read them before they go public.
export const hasPage = (p: Project) => p.ready || import.meta.env.DEV;
