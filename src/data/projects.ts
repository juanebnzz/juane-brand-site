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

const samples: Project[] = [
  // SAMPLE CONTENT. This text comes from the old portfolio and only shows how a full case
  // study looks. Replace all three blocks with the real products.
  {
    slug: 'contractor-hub',
    name: 'Contractor Hub',
    kind: 'SaaS, B2B, 2024',
    line: 'Matching homeowners with the right contractor, by fixing the question they were asking, not the search they were doing.',
    ready: true,
    part: {
      mine: 'Sole product designer. I ran the interviews, drew the flows, designed the interface and tested it.',
    },
    facts: [
      ['Timeline', '8 weeks'],
      ['Platform', 'Web app'],
      ['Research', '6 interviews in 3 days'],
    ],
    vision: {
      statement: 'The brief masked the real issue.',
      text: [
        'The platform had been redesigned twice in 18 months. More than 60% of people still dropped off at the contractor search. The team assumed the search screen was confusing. A few interviews showed something else.',
      ],
      points: [
        'People could not finish a search because they did not know what type of contractor they needed.',
        'The search was built around trade names like plumber, electrician and roofer, not around problems people could recognise.',
        'Admin staff took calls every day from people who had asked for the wrong contractor type.',
        'Contractors replied less, because jobs were reaching the wrong specialists.',
      ],
      quote: {
        text: 'Nobody says "I need a plumber". They say "my ceiling is leaking".',
        source: 'From 6 informal interviews over 3 days. Not one person used a trade word unprompted.',
      },
      close: 'The product was built for a user who does not exist. It was solving the wrong problem.',
    },
    plain: {
      statement: 'Let people describe the problem in their own words. Let the system find the trade.',
      flow: [
        'Describe problem',
        'System categorises',
        'Submit request',
        'Admin review',
        'Matched to contractor',
        'Contractor responds',
        'Job confirmed',
      ],
      decisions: [
        {
          decision: 'A problem form in place of a trade search',
          why: 'Every interview confirmed that people think in outcomes, not trades. Searching by trade was the root of the drop-off.',
          cost: 'People who do know their contractor type take one extra step.',
        },
        {
          decision: 'Matching by an admin, not by the system',
          why: 'There was not enough data to trust automatic matching yet. An admin let us test the categories first.',
          cost: 'Slower matching, and a bottleneck as the product grows.',
        },
        {
          decision: 'Email to contractors, no in-app messaging',
          why: 'Less to build, and it tests whether contractors respond at all before investing in messaging.',
          cost: 'No message threads. Responses were tracked by hand.',
        },
        {
          decision: 'Three statuses only: Submitted, Matched, Responded',
          why: 'Homeowners were most anxious during silence. Three states ended the silence without over-building.',
          cost: 'No detail. "Matched" could mean an hour ago or three days ago.',
        },
      ],
      versions: [
        {
          name: 'V1',
          title: 'Free-text symptom search',
          text: 'A search box with suggestions. Testing showed the suggestions still used trade words: people typed "leaking" and were offered "Plumbing, leak repair".',
        },
        {
          name: 'V2',
          title: 'Guided symptom selector',
          text: 'Three steps: where in the home, what kind of symptom, how severe. Every trade word was removed from the interface.',
        },
        {
          name: 'V3',
          title: 'Final, with the admin view',
          text: 'A queue of unmatched jobs, each with the symptom description and one dropdown to assign a contractor type. Nothing else.',
        },
      ],
      screens: [
        { title: 'Problem intake', caption: 'Plain language throughout. Location, symptom, severity.' },
        { title: 'Homeowner status', caption: 'Three states, so people know something is happening.' },
        { title: 'Admin matching queue', caption: 'Only what is needed to make a matching decision.' },
        { title: 'Contractor notification', caption: 'Email first, describing the symptom, not the trade.' },
      ],
    },
    run: {
      statement: 'What changed.',
      results: [
        {
          number: '40%',
          label: 'fewer jobs had to be reassigned by admin.',
          method: 'How it was measured: the V2 prototype against the old search, in admin testing.',
        },
      ],
      learnings: [
        {
          title: 'The brief is rarely the real problem.',
          text: 'Three redesigns had failed because every brief asked for a better search. The real problem was the categories. Now I research before accepting a brief about one screen.',
        },
        {
          title: 'The admin step is a product layer, not a workaround.',
          text: 'I first saw it as a temporary compromise. It became the most valuable data we had: every admin decision was an example for the automatic matching to come.',
        },
        {
          title: 'Three statuses were enough. I almost added seven.',
          text: 'People understood Submitted, Matched, Responded at once, and found the extra states confusing. Simplicity won.',
        },
      ],
    },
  },
  {
    slug: 'product-two',
    name: 'Product two',
    kind: '',
    line: 'Waiting for the real product.',
    ready: false,
  },
  {
    slug: 'product-three',
    name: 'Product three',
    kind: '',
    line: 'Waiting for the real product.',
    ready: false,
  },
];

// The real case studies are drafts from contract work, kept in projects.private.ts, a file
// that Git ignores. import.meta.glob looks for that file and simply finds nothing when it is
// not there (for example on GitHub), so the site still builds, using the samples above.
const found = import.meta.glob<{ privateProjects: Project[] }>('./projects.private.ts', { eager: true });
const privateProjects = Object.values(found)[0]?.privateProjects;

export const projects: Project[] = privateProjects ?? samples;

// A product gets its own page when it is ready. While you work locally with `npm run dev`
// (import.meta.env.DEV is true), drafts get pages too, so you can read them before they go public.
export const hasPage = (p: Project) => p.ready || import.meta.env.DEV;
