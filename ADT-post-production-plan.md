# ADT post-production plan

English Pupil’s Book, Standard Five · Draft for review

## Scope

Use export page groups **001–030**, including the cover at `index.html` and every section in those groups. The reader index lists **42 screens**, of which **28 are marked as activities**. The export has no screens for groups 004 and 021. The last in-scope screen is `pg030_sec001.html`, which the reader labels printed page 24. Printed page 30 ends at `pg036_sec002.html`, so using printed numbering would change the boundary. [Reader index](content/pages.json)

This draft is based on a source review of the export. Browser, device and assistive technology checks are part of the implementation and review stages. Implementation begins after plan approval.

## What the source review found

| Example | Finding and proposed fix |
| --- | --- |
| [Page 17 word puzzle](pg017_sec001.html) | The 12 × 12 word search has 144 checkbox cells. The generic open-response handler checks text fields and does not evaluate the selected letter cells or the page’s answer key. All ten keyed words are present in the grid. Validate whole words, remove the cell-by-cell tab sequence and offer a clue-based route. The white “Word puzzle” badge text on its amber background is approximately 3.2:1 based on the exported styles. |
| [Page 23 image comparisons](pg023_sec001.html) | Some single-answer keys include leading or trailing spaces. The fill-in validator trims learner input but does not trim single-answer keys, so the intended responses to those blanks can be rejected. Correct the keys and verify the images, prompts and all accepted answer forms together. [Exported runtime](assets/base.bundle.local.js) |
| [Page 12 synonyms](pg012_sec001.html) and [page 29 position words](pg029_sec001.html) | Single keyed answers are used for prompts that may allow several valid forms. Use the existing pipe-separated alternatives where suitable. Specify exactly where spelling, grammar or punctuation is part of the skill being assessed. |
| [Page 16 writing practice](pg016_sec003.html) and [page 27 collection activity](pg027_sec001.html) | The page 16 antonym rewrite and the page 27 comparison activity give directions without an on-page response for those tasks. Add an appropriate learner response, a model or criteria, and an in-book practice route for the comparison. |

## 1. Create the style guide and templates

Ship a style guide with palette values and measured contrast pairs, type and spacing scales, reusable components and their interaction states. Use the locally bundled Atkinson Hyperlegible for the reader. Start at **20 px equivalent for reading and activity text**, set in relative units, with roughly **1.5 line height** and a readable line length around **65 characters**. Use dark text on light surfaces and one accent for actions. Give focus, selection, correctness and errors visible text or shape cues alongside colour. Aim for 44 × 44 CSS pixel targets on primary controls.

| Template | Use |
| --- | --- |
| Front matter | Cover, title and credits, contents and introduction. Give the contents clear link hierarchy and sensible wrapping. |
| Reading and unit openings | Use a shared heading, text and illustration layout for stories, poems, unit introductions and vocabulary callouts. |
| Illustrated activities | Keep images, labels and related questions together. Use two columns only where both columns remain readable. Stack them in reading order at narrow widths. |
| Activities | Standardise instructions, field labels, answer and feedback states, and Check, Try again and Next actions. Use consistent variants for choice, fill-in, matching, tables, word puzzles and extended responses. |

Prototype one reading page, one illustrated activity and the word puzzle before applying the patterns across the range. Fit shorter screens without unnecessary scrolling by reducing excess padding and improving layout. On dense pages, use vertical scrolling and group questions with their source material. Keep focus, navigation and media controls clear of the content at enlarged text sizes and on small screens.

## 2. Repair the activities and keys

Create a register of every prompt and subtask, including mixed pages. For each item, record the learning objective, response method, accepted answers or review criteria, feedback, and how the learner retries or continues. Verify the answers against the passage, image, dialogue or word bank. Check all parts of a source activity even when only one part currently has a control.

- **Objective items.** Retain short typed answers where recall or spelling matters. Accept verified synonyms and equivalent forms, such as a numeral or its written form when the task assesses quantity. Check case, spaces, punctuation and multi-part answers according to the exercise. Use buttons, radio groups or matching selects where the existing prompt already offers choices or the input method gets in the learner’s way. Provide actionable feedback for blank, incorrect and partly correct work. Keep correct work when the learner retries.
- **Writing, speaking/signing and exploratory tasks.** Keep meaningful production tasks answerable with an editable response or a completion check and a clear model or criteria for review. For example, page 25’s party shopping list should still let a pupil formulate comparisons. Give observation and collection activities an in-book practice option for pupils who cannot do the field task. Review picture-based judgements, such as which house is “more beautiful,” so any single marked answer follows an explicitly stated premise. Otherwise use criteria that accept a pupil’s reasoned comparison.
- **Reader integration.** Retain the export’s page routes, page IDs and media bindings where possible. Update prompts, read-aloud text, highlighting, transcripts and sign-language support together when an activity changes. Compare the two activity routes for equivalent feedback and completion. Scope new styling and behaviour to the selected screens and check the page 30-to-31 handoff.

### Page 17 interaction for review

Keep the ten target words and rename the main activity **Word search**. Learners can select the first and last letters with two taps or clicks. Keyboard users enter the grid once, move with arrows, and choose endpoints with Enter or Space. Validate the contiguous word in either selection direction, list found words with a progress count, and announce found, duplicate and invalid selections.

Put a **Solve with clues** option before the grid. It uses the same words, with a clue and a labelled whole-word answer for each, and shares progress and credit with the grid. Retain pronunciation or signing practice. Follow with synonym and antonym questions only where the target word has a defensible word relationship. Remove forced “opposites” for words such as “eggs” and “poultry.”

## 3. Verify accessibility and function

Use **WCAG 2.2 AA** as the review target. Check text contrast at 4.5:1 for normal text and 3:1 for large text, and 3:1 for applicable control indicators and meaningful graphics. Include focus, selected and feedback states. Check keyboard access and visible, unobscured focus, heading and landmark structure, labels, accessible names, meaningful image descriptions, and feedback announcements. For picture questions, provide the evidence needed to reason through the task. Check captions, transcripts and audio description where applicable, existing sign-language video, read-aloud highlighting, and their controls. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

- Run automated accessibility and layout checks on all 42 screens with the reader loaded, including activity feedback and open menus. Manually review each screen and exercise the shared controls and activity patterns with keyboard, touch and a screen reader. Check mobile and desktop layouts, 200% text resize and 320 CSS pixel reflow, including sticky controls, images, tables and long answers.
- Run the activity register through correct, alternate, incorrect, empty and mixed responses as applicable. Check edits, retry, completion, reload/return and navigation. On page 17 include reversed selection, overlaps, duplicates and switching into and out of the clue activity. Verify existing offline and media playback behaviour and spot-check shared reader features beyond the scope boundary for regressions.
- Resolve every WCAG 2.2 AA violation found and every blocking activity defect in the scoped screens before sign-off. Record the checks run, results and any verification limits. Automated checks are one part of the evidence. [W3C accessibility evaluation guidance](https://www.w3.org/WAI/test-evaluate/)

## Review checkpoints

1. **Plan review.** Confirm the export-numbered boundary and the page 17 grid-plus-clues design.
2. **Implementation preview.** Review the style guide and representative reading, illustrated activity and word-search screens, then apply the templates and fixes across the range.
3. **Final review.** Deliver the updated ADT, style guide, activity and answer register, and per-screen results. Walk through all template types and the repaired activity flows with the reviewer.
