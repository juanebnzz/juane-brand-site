# Juané Boonzaaier, personal brand site

## How to work with me
- Go one step at a time and explain why each thing is done in plain words.
- Build at most 2 to 3 features per round, then stop so I can look.
- Order: skeleton first, then interactivity, then polish.
- Never use em dashes in copy.

## The look
- White background (#ffffff), near-black (#0a0a0a). No other colours.
- Font: Hanken Grotesk, weights 400 and 500.
- Minimal, serious, still soft. Not girly, not trendy, not sci-fi.
- One screen: my portrait in the centre, thin 1px lines running to the text on both sides. No menu, no extra sections.
- Match `reference/hero-design.png`.

## The copy (use exactly)
- Top left: Juané Boonzaaier
- Left, as the h1: Write the vision. / Make it plain. / Run with it.
- Right: I build products, businesses and people who run.

## Files
- `src/data/portrait-dots.json`: the portrait as dots, for the interactive version. `cols` and `rows` are the grid size. Each dot is `[column, row, radius]`, with the radius as a fraction of one grid cell. Draw them on one `<canvas>`.
- `public/portrait.png`: the same portrait as a flat image. Use it as the fallback if JavaScript is off.
- `reference/hero-design.png`: the design to match. Do not show it on the site.

## Rules
- Do not redraw, slim or reshape the portrait.
- If the visitor has reduced motion switched on, show the still portrait with no animation.
