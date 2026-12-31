# Design

A near-black portfolio homepage and one article about a benchmark. The homepage says who I am first,
then shows selected work, projects and experience. The benchmark and its scoreboard sit inside the
project they measure.
There is no light theme.
Tokens live in `@theme` in `app/globals.css`. Tailwind's default colours, fonts, text sizes,
breakpoints and radii are switched off, so only these tokens work in markup.

## Colour

| Token | Value | For |
| --- | --- | --- |
| `ground` | `#101113` | Page background, and text on green or on `ink` |
| `surface` | `#171a1c` | Selected question, timeline track, other organizations' records, hover on a button, the empty part of a bar |
| `line` | `#272a2e` | Dividers, fill of a switch that is on |
| `mark` | `#5f666d` | Neutral shapes in the board and figures, button borders, link underlines at rest. Never text |
| `muted` | `#b2b7bc` | Secondary text, hovered question |
| `ink` | `#d2d5d9` | Text, logo, failed trials, focus rings, selected outline |
| `heading` | `#dce0e3` | Section headings and below |
| `title` | `#e1e4e7` | Page headline |
| `gain` | `#3dd598` | What the work improved |
| `gain-range` | `#296e55` | The uncertain part of an improvement |

No text is pure white. Light text on this ground glares, so size and spacing carry the hierarchy.

**Green marks only what the work improved.** Never use it for decoration, links, hover or focus.

`app/identity/identity.ts` repeats `ground`, `ink` and `muted` for the browser theme colour and the
generated images, which cannot read CSS variables. Change both together.

## Type

- **Oxanium** (`font-head`): the page headline at 550, headings and questions at 500, scores at 600.
- **Sofia Sans** (`font-body`): everything else at 400. The role, the introduction links and the
  disclosure label at 500, the name in the header at 600.
- Font smoothing is on, because macOS draws light text on dark too heavy without it.

| Token | Size | For |
| --- | --- | --- |
| `display` | 32 to 48px | Page headline |
| `section` | 32px | Section headings, footer heading |
| `subject` | 23 to 31px | Article headings |
| `item` | 24px | Role, solved problems, projects and jobs |
| `question` | 19 to 21px | Benchmark result, selected question, run totals, quoted question |
| `lead`, `body`, `note`, `label` | 18, 17, 16, 15px | Intro, text, notes and figures, small labels |

Nothing inside a project is larger than the project's name. Paragraphs have a line height of 1.65.
Use sentence case and no wide tracking. Scores use tabular numerals.

## Layout

- `shell` centres content at 1200px with a `gutter` of 18 to 56px. Sections are `section` apart.
- `xs` (481px) sets the header links at full size, `sm` (656px) puts the header and the board on one
  row, `md` (700px) sets work, projects and jobs in columns, `lg` (900px) does the same for the intro,
  result and question.
- The introduction holds the name, role, a short description, the current job and the résumé, email
  and GitHub links. At `lg` its two columns end on the same line.
- `app/layout.tsx` puts the same header and footer on every page. Header links to homepage sections
  start with `/#`, so they work from any page. Below `sm` they have their own row under the name, and
  below `xs` they use `label`, so five fit at 320px.
- The search tool is the lead project, with its own value in `app/content.ts`. It holds the benchmark.
  The other projects and the jobs are compact rows with a `line` divider.
- `app/button.tsx` is the only button style. Buttons are 44px high with a `mark` border, and fill with
  `surface` on hover. A switch that is on has an `ink` border and a `line` fill.
- Links in text have a `mark` underline that takes the text colour on hover.
- The footer shows the email address as text, with a Copy button that says if copying failed.

## Motion

- Text reveals once, in layers, as it scrolls into view. Figures draw what they mean. Only the
  PgBouncer figure loops.
- `data-reveal="text"` marks a group of related text. Its direct children are the layers: the first
  rises 12px, the second 8px, the rest 6px, 70 and 120ms behind. A group plays once its top is 64px up
  the screen, and any group above it that was skipped plays too.
- `data-reveal="figure"` marks a drawing. It plays once all of it is on screen, or when its top reaches
  the middle of the screen. Labels, legends and controls never wait. A figure gets no fade as well.
- The introduction plays on load as one sequence across both columns.
- `app/scroll-reveal.tsx` sets the state and `app/globals.css` holds the motion. The server sends the
  finished page, so it is complete without JavaScript, in print and with reduced motion. Focus shows a
  waiting group or figure at once.
- A loop runs only while it is on screen, and selecting the drawing pauses it.
- Animate transform, opacity, clip-path, colour or stroke offset, never layout.
- Every animation and transition is `motion-safe`, its duration too. With reduced motion each state is
  reached at once.
- Totals never count up or change, because that would show false scores.

## Logo

- `brand/step.svg` is the master. `app/identity/logo.tsx` holds the same geometry, and the puzzle on
  the 404 page cuts its tiles from it.
- One flat colour, `ink` on `ground`. No gradient, outline or effect. 32px in the header.
- `app/icon.svg` uses the `brand/step-16.svg` geometry, made for small sizes. It sits on its own
  `#090a0b` tile, a little darker than `ground`, so it reads on light and dark browser tabs.

## Scoreboard

- A column is one question: three trials alone above three with the tool. Phones show two banks of 12.
- Trials are bars, 14px high on phones and 13 to 22px above that. The first has a 9px top-right
  corner (`rounded-tr-cell`), the last a 9px bottom-left corner (`rounded-bl-cell`).
- Passed is a `mark` fill. Passed only with the tool is a `gain` fill. Failed is a square-cornered `ink` outline with a
  cross (`mark-failed`), so it does not rely on colour.
- Totals, fixed marks and result sentences come from the data in `app/benchmark/benchmark.ts`.
- Each kind of question is one group. Groups share a column width, with a 6px gap between them.
- From `sm` the selected question has an outline round each of its two stacks, so it never crosses
  the run totals. On phones one outline holds both stacks and shows they are a pair.
- Previous and Next sit above the question, so they stay still when its length changes.
- The result is a small heading above the board. The setup and the article link sit beside it, quieter.
- A hovered question has a `muted` outline and the selected one an `ink` outline. The focus outline is
  thicker.
- When the board is seen, the ordinary results sweep in once, then the fixed ones land one by one and turn from `ink`
  to `gain`. It ends within 0.9 seconds. The server sends the final board.
- "Show the 4 that changed" dims the other questions. Previous, Next and the keys then step only
  through the changed ones. Picking a dimmed question shows the whole board again.
- Keyboard selection is instant.

## Article

- The title uses `display`, with the answer in one `lead` sentence directly below it.
- Each section is a row with a `line` divider: heading on the left and text on the right from `lg`,
  stacked below that. Text is at most 66 characters wide.
- Totals, counts, costs and the run date come from `app/benchmark/benchmark.ts`.

## Generated images

- Each page has a `share.png` route that draws its headline with `app/og/share-image.tsx`. Keep the
  `.png` in the route, because Vercel sends a file without an extension as a download.
- `app/apple-icon.png` is a 180px render of the logo on the same `#090a0b`.
- The homepage carries the same facts as JSON-LD, for search engines and agents. It is built from
  `app/content.ts` and `app/identity/identity.ts`, so it cannot disagree with the page.

## Figures

- Flat shapes with no shadows. Bars, boxes and buttons use a 14px corner (`rounded-*-bar`).
- Label a shape directly when the label fits. Use a legend only when it does not.
- Say on the page when a figure is an illustration.
- The login bars are a race. Length is time, so both draw at one speed and the faster login finishes
  first. The records in an answer turn green one by one. The timeline draws from the oldest job to now.
- The PgBouncer figure plays by itself. Instances start and stop in a loop, and each running one sends
  a dash down its route at every step. Its one button switches PgBouncer. Off, connections are `ink`
  lines straight into PostgreSQL. Instances that are not running are `line` outlines. With reduced
  motion it stays at the peak.
- All jobs share one 14px timeline track, oldest on the left. Two jobs that share a month get half of
  it each. The current job has a square end because it has not finished. Company names sit above it
  from `lg`.
- The article's figure has no green, because the change it shows was not kept. The version I kept is
  a `mark` fill and the one I tried is an `ink` outline.
- Other organizations' records are outlined, so they differ from filled ones by shape too.
- Each figure has a text alternative, and its legend is real text. A switch announces its change, a
  loop never does. The timeline is hidden from screen readers because each job states its dates.
- Text inside a drawing scales with it, so it is set larger below `lg` to stay above 13px.

## Logo puzzle

- The logo is a 4 by 4 map with one free cell, so it plays as a 15-puzzle. It is only on the 404 page,
  in the middle of the screen, with the heading and the link home below it.
- It opens in one fixed shuffled state, so the server and the browser draw the same puzzle.
- The rules are in `app/puzzle/puzzle.ts`. The opening is eight legal moves away from whole. After
  twice that many moves without solving it, a "Solve it" button appears.
- Tile borders fade when the logo is whole.
