# Juané Boonzaaier, personal brand site

## How to work with me
- Go one step at a time and explain why each thing is done in plain words.
- Build at most 2 to 3 features per round, then stop so I can look.
- Order: skeleton first, then interactivity, then polish.
- Never use em dashes in copy.
- Commit straight to `main`. No feature branches.

## The look
- White background (#ffffff), near-black (#0a0a0a). No other colours.
- Font: Hanken Grotesk, weights 400 and 500.
- Minimal, serious, still soft. Not girly, not trendy, not sci-fi.
- A scroll story, the "dot story". The stage stays fixed on screen while one set of dots changes shape through three scenes. No menu, no extra sections.
- Each scene has one large heading split in two, with the dots between the two halves. Scenes 2 and 3 add a short paragraph on the right.

## The three scenes
1. The dots gather from noise into my portrait.
2. On scroll, the same dots rearrange into a product screen: the weekly roster from the Shift planning case study, drawn simply.
3. Then into one straight, flowing line.

The cursor gently pushes nearby dots away.

## The work pages
- Three products, each a case study told in the same three beats as the home page: Write the vision (the problem and insight), Make it plain (the design and decisions), Run with it (results and learnings).
- Same look as the home page. Dots are used as small marks: in the index, beside each beat, in the flow, and as stand-ins where a design is still to come.
- The three products are contract work, shown with permission. Their words are in `src/data/projects.ts` and their screens in `public/work/`.
- `/work` ends with a "How I work" section and a "Who I am" section. Who I am does not name my employer.
- My email address is on `/work` and at the end of each case study. It is set once, in `src/data/projects.ts`.
- The work pages move a little, always with dots: a band of dots on `/work` that moves away from the cursor, the "How I work" lines and dots that draw in on scroll, and the flow in each case study that draws in one step at a time.
- Wide screenshots open at full size when clicked or tapped, so they can be read on a phone.
- The home page links to the work pages from scene 2.

## The copy (use exactly)
- Top left: Juané Boonzaaier
- Scene 1, the h1: Write the vision.
- Scene 2, an h2: Make it plain. Paragraph: Three products. What was messy, and what I made of it. Then a link, See the work, to /work.
- Scene 3, an h2: Run with it. Paragraph: I build products, businesses and people who run.
- Scene 3 also holds the LinkedIn link: https://www.linkedin.com/in/juane-boonzaaier/
- Scene 3 repeats the See the work link in the same spot, so the page does not end on a link that leaves the site.
- These two links are the only ones on the home page. Still no menu.

## The address
- The site will live at https://www.juanebnzz.co.za (set as `site` in `astro.config.mjs`). The old portfolio is there until this one is deployed.

## Files
- `src/pages/index.astro`: the page. The name, the words for the three scenes and where they sit.
- `src/components/DotStory.astro`: the canvas and the script that moves the dots. It uses WebGL (the graphics card) because there are about 23,000 dots.
- `src/data/projects.ts`: all the words for the work pages. Three products. Edit this file to change a case study.
- `src/pages/work/index.astro`: the list of products, at /work.
- `src/pages/work/[slug].astro`: the case study template. One page per ready product, at /work/<slug>.
- `src/layouts/WorkLayout.astro`: the shared frame and type styles for the work pages. Also the full-size screenshot viewer and the script that draws things in on scroll.
- `src/components/DotBand.astro`: the band of dots on `/work`.
- `src/data/portrait-dots.json`: the portrait as dots. `cols` and `rows` are the grid size. Each dot is `[column, row, radius]`, with the radius as a fraction of one grid cell.
- `public/portrait.png`: the same portrait as a flat image. It is the fallback if JavaScript is off.
- `public/favicon.svg`: the browser tab icon, one black dot.
- `public/share.png`: the 1200 x 630 preview image for shared links. It needs `site` to be set in `astro.config.mjs`.
- `reference/hero-design.png`: the first, one-screen design. The dot story replaced it. Kept for reference only, do not show it on the site.

## Rules
- CONTRACT WORK. This repo is public. The case studies may be shown, but never name the company, its real product names or its clients, in copy, file names, screens or commit messages. Only use screens with made-up names and figures.
- A product with `ready: false` is a draft: it shows only with `npm run dev`, marked "Draft, not public".
- Never guess a result number. Use a real one, or say it is too early.
- Do not redraw, slim or reshape the portrait.
- If the visitor has reduced motion switched on, nothing animates: the scenes switch with no movement in between.
- The font is installed as a package. Do not load it from Google.
