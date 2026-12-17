# English Standard Five ADT style guide

This guide applies to reader screens 1–59, from the cover through `pg043_sec001.html`. The shared styles live in [adt-post-production.css](assets/adt-post-production.css). The reader provides navigation, read-aloud, sign-language video and the table of contents.

## Type and spacing

Use the locally bundled Atkinson Hyperlegible. Lesson text and controls start at 1.25 rem with 1.55 line height. The page title uses 1.75–2.5 rem with 1.17 line height, and section headings use 1.4 rem. Keep lesson prose around 65 characters wide on larger screens. Let headings wrap, retain the browser’s text-size controls, and allow the page to scroll as content expands.

Use page gutters of 0.875–2 rem, panel padding of 0.75–1.25 rem and gaps of 0.75–1.25 rem between controls and related groups. Keep images and word banks inside their groups. Move multi-column reading, image and answer layouts into one column on narrow screens.

## Colour

Use a continuous white canvas, graphite page titles and teal section headings. The original cover art, certificate, illustrations and diagram colours stay in their source assets. Use a small teal and gold badge for unit openings and a muted teal tag for activity labels.

| Surface | Treatment | Use |
| --- | --- | --- |
| Page canvas | White `#ffffff` | Front matter, reading text and ordinary instructions |
| Practice surface | Pale grey-green `#f6f8f7` | Answer groups, dialogues, picture pairs and the word-search frame |
| Support surface | Pale mint `#edf6f2` with a teal edge | Unit introductions, word banks, “Did you know?” notes and review guides |
| Reflection cue | Same support surface with a narrow gold edge | “Think about” prompts with the original illustration |

Use a common 0.75 rem panel radius and 0.875–1.5 rem inset. Keep related content together in one panel. Separate dialogue turns with a subtle rule and retain the written speaker labels.

### Controls and feedback

| Role | Colour | Pair to use |
| --- | --- | --- |
| Main action and activity labels | `#0e625e` | White on teal, 7.17:1. Gold `#ffe18a` on teal, 5.60:1. |
| Field boundary | `#687d78` | Border against a white field, 4.38:1 |
| Focus indicator | `#723c00` | Outline against white, 8.89:1 |
| Correct and retry feedback | `#17583b` and `#9d2429` | Against white, 8.42:1 and 7.73:1. Write “Correct,” “Try again” or “Enter an answer” beside the field. |

## Templates

- **Front matter.** Use one clear page title, a readable text column and ordinary links for contents. Keep the original cover available with an image description.
- **Reading and unit introductions.** Use a page title, logical subheadings, paragraphs and panels for vocabulary, examples and supporting descriptions. Keep the book’s illustrations with their related text. Maintain IDs for existing narration and highlighting when the wording is retained.
- **Illustrated activities.** Keep each picture or group with its question. Provide the pictured information in written or described form when it is needed to answer. Describe relative size, position and observable details in terms that allow the pupil to reason through the same task.
- **Reference tables.** Use one table across screen widths. Place it on the mint support surface, retain semantic headers and allow cell text to wrap.
- **Activity forms.** Put labels beside or above fields. Use the Studio activity template or register a custom validator with the floating Submit and Next controls. Keep feedback visible near the answer. Use supporting model responses and a pupil review check for open-ended work.
- **Word search.** Put the clue-mode control before the grid and changing feedback after it. Use one Tab stop for the grid, arrow keys for navigation, Enter or Space for endpoints and Escape to clear the selection. Label each cell by letter, row and column. Share found words and completion across modes. Check one clue at a time and use the floating Submit for the completed activity.

Use targets at least 44 CSS pixels tall for main actions. Letter cells use a compact 12-column grid with at least 24 CSS pixel controls at default text size and a large-target clue route. At high zoom the grid can scroll inside its own region while the lesson and clue route reflow.
