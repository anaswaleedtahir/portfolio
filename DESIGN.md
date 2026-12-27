# Design

One black page with a benchmark scoreboard at the top. There is no light theme.
Tokens live in `@theme` in `app/globals.css`. Tailwind's default colours, fonts, text sizes,
breakpoints and radii are switched off, so only these tokens work in markup.

## Colour

| Token | Value | For |
| --- | --- | --- |
| `ground` | `#090a0b` | Page background, and text on green or on `ink` |
| `surface` | `#171a1c` | Selected question, timeline tracks, other organizations' records |
| `line` | `#272a2e` | Dividers |
| `mark` | `#5f666d` | Neutral shapes in the board and figures. Never text |
| `muted` | `#a0a6ac` | Secondary text |
| `ink` | `#f1f3f4` | Text, logo, failed trials, focus rings, selected outline |
| `gain` | `#3dd598` | What the work improved |
| `gain-range` | `#296e55` | The uncertain part of an improvement |

**Green marks only what the work improved.** Never use it for decoration, links, hover or focus.

`app/identity/identity.ts` repeats `ground`, `ink` and `muted` for the browser theme colour and the
generated images, which cannot read CSS variables. Change both together.

## Type

- **Oxanium** (`font-head`): headings and scores at 600, the selected question at 500.
- **Sofia Sans** (`font-body`): everything else at 400, the disclosure label at 500, the name at 600.

| Token | Size | For |
| --- | --- | --- |
| `display` | 34 to 64px | Page headline |
| `section` | 30 to 50px | Section headings |
| `closing` | 28 to 46px | Footer heading |
| `subject` | 23 to 31px | Solved problems |
| `question` | 21 to 28px | Selected question, run totals |
| `item` | 24px | Projects and jobs |
| `lead`, `body`, `note`, `label` | 18, 17, 16, 15px | Intro, text, notes and figures, small labels |

Use sentence case and no wide tracking. Scores use tabular numerals.

## Layout

- `shell` centres content at 1200px with a `gutter` of 18 to 56px. Sections are `section` apart.
- `xs` (481px) shows the name in the header, `sm` (641px) puts the board on one row, `md` (700px)
  sets work and projects side by side, `lg` (900px) does the same for the intro and question.
- Buttons are 44px high. Links in text are underlined, and the underline thickens on hover.

## Logo

- `brand/step.svg` is the master. `app/identity/logo.tsx` holds the same geometry.
- One flat colour, `ink` on `ground`. No gradient, outline or effect. 32px in the header.
- `app/icon.svg` uses the `brand/step-16.svg` geometry, made for small sizes. It sits on its own
  `ground` tile so it reads on light and dark browser tabs.

## Scoreboard

- A column is one question: three trials alone above three with the tool. Phones show two banks of 12.
- Trials are bars, 14px high on phones and 13 to 22px above that. The first has a 9px top-right
  corner (`rounded-tr-cell`), the last a 9px bottom-left corner (`rounded-bl-cell`).
- Passed is a `mark` fill. Fixed is a `gain` fill. Failed is a square-cornered `ink` outline with a
  cross (`mark-failed`), so it does not rely on colour.
- Totals, fixed marks and result sentences come from the data in `app/benchmark/benchmark.ts`.
- The cells sweep in once on load, and not at all with reduced motion.

## Figures

- Flat shapes with no shadows. Bars, boxes and buttons use a 14px corner (`rounded-*-bar`). The
  current job's bar has a square end because it has not finished.
- Other organizations' records are outlined, so they differ from filled ones by shape too.
- Each figure has a text alternative, and its legend is real text. The timeline is hidden from
  screen readers because each job states its dates.
- Text inside a drawing scales with it, so it is set larger below `lg` to stay above 13px.
