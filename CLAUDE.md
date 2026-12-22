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
2. On scroll, the same dots rearrange into a product screen.
3. Then into one straight, flowing line.

The cursor gently pushes nearby dots away.

## The copy (use exactly)
- Top left: Juané Boonzaaier
- Scene 1, the h1: Write the vision.
- Scene 2, an h2: Make it plain. Paragraph: placeholder for now, real text still to come.
- Scene 3, an h2: Run with it. Paragraph: I build products, businesses and people who run.
- Scene 3 also holds the only link on the site: LinkedIn, https://www.linkedin.com/in/juane-boonzaaier/

## The address
- The site will live at https://www.juanebnzz.co.za (set as `site` in `astro.config.mjs`). The old portfolio is there until this one is deployed.

## Files
- `src/pages/index.astro`: the page. The name, the words for the three scenes and where they sit.
- `src/components/DotStory.astro`: the canvas and the script that moves the dots. It uses WebGL (the graphics card) because there are about 23,000 dots.
- `src/data/portrait-dots.json`: the portrait as dots. `cols` and `rows` are the grid size. Each dot is `[column, row, radius]`, with the radius as a fraction of one grid cell.
- `public/portrait.png`: the same portrait as a flat image. It is the fallback if JavaScript is off.
- `public/favicon.svg`: the browser tab icon, one black dot.
- `public/share.png`: the 1200 x 630 preview image for shared links. It needs `site` to be set in `astro.config.mjs`.
- `reference/hero-design.png`: the first, one-screen design. The dot story replaced it. Kept for reference only, do not show it on the site.

## Rules
- Do not redraw, slim or reshape the portrait.
- If the visitor has reduced motion switched on, nothing animates: the scenes switch with no movement in between.
- The font is installed as a package. Do not load it from Google.
