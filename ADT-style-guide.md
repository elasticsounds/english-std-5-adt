# English Standard Five ADT style guide

This guide applies to export page groups 001–030. The shared styles live in [adt-post-production.css](assets/adt-post-production.css). The reader still provides navigation, read-aloud, sign-language video and the table of contents.

## Type and spacing

Use the locally bundled Atkinson Hyperlegible. Lesson text and controls start at 1.25 rem with 1.55 line height. The page title uses 1.75–2.5 rem with 1.17 line height, and section headings use 1.4 rem. Keep lesson prose around 65 characters wide on larger screens. Let headings wrap, retain the browser’s text-size controls, and allow the page to scroll as content expands.

Use page gutters of 0.875–2 rem, panel padding of 0.75–1.25 rem and gaps of 0.75–1.25 rem between controls and related groups. Keep images and word banks inside their groups. Move multi-column reading, image and answer layouts into one column on narrow screens.

## Colour

| Role | Colour | Pair to use |
| --- | --- | --- |
| Reader canvas | `#f4f7fa` | Page background around the white reading surface |
| Reading surface | `#ffffff` | Ink `#172637` on white, 15.34:1 |
| Lesson panel | `#edf5f8` | Ink `#172637` on the panel, 13.89:1 |
| Main action and link | `#135c75` | White and accent, 7.46:1. Underline links. |
| Field boundary | `#62788a` | Border against a white field, 4.59:1 |
| Focus indicator | `#723c00` | Outline against white, 8.89:1 |
| Correct and retry feedback | `#17583b` and `#9d2429` | Against white, 8.42:1 and 7.73:1. Write “Correct,” “Try again” or “Enter an answer” beside the field. |

## Templates

- **Front matter.** Use one clear page title, a readable text column and ordinary links for contents. Keep the original cover available with an image description.
- **Reading and unit introductions.** Use a page title, logical subheadings, paragraphs and panels for vocabulary, examples and supporting descriptions. Keep the book’s illustrations with their related text. Maintain IDs for existing narration and highlighting when the wording is retained.
- **Illustrated activities.** Keep each picture or group with its question. Provide the pictured information in written or described form when it is needed to answer. Describe relative size, position and observable details in terms that allow the pupil to reason through the same task.
- **Activity forms.** Put labels beside or above fields, use native inputs and selects, and position Check answers within the lesson. Keep focused controls above the dock and feedback visible near the relevant answer. Use supporting model responses and a pupil review check for open-ended work.
- **Word search.** Put the clue-mode control before the grid. Use one Tab stop for the grid, arrow keys for navigation, Enter or Space for endpoints and Escape to clear the current selection. Label each cell by letter, row and column, and announce progress and errors in a status region. Share found words and completion across both modes.

Use targets at least 44 CSS pixels tall for main actions. Letter cells use a compact 12-column grid with at least 24 CSS pixel controls at default text size and a large-target clue route. At high zoom the grid can scroll inside its own region while the lesson and clue route reflow.
