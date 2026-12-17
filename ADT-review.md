# ADT post-production review

The reviewed range is export page groups 001–030, from [the cover](index.html) through [the final position-words activity](pg030_sec001.html). It includes 42 screens and 28 activity screens. The page 30 Next control was verified through the handoff to [export page 31](pg031_sec001.html).

| Check | Result |
| --- | --- |
| Responsive layout | All 42 screens fit the page width at a 320 CSS pixel viewport and at 200% root text size in a 640 CSS pixel viewport. Dense lessons scroll vertically, and the word-search grid also has its own scroll region when enlarged. |
| Automated accessibility and contrast | Headless Chrome and axe reported zero violations for the configured WCAG 2.2 AA rules in the scoped screen scan and enlarged-text scan. The checks also covered activity feedback, clue mode, contents, glossary, language and settings menus, read-aloud controls and the sign-language player. |
| Activities | Browser checks passed for all 28 activity screens. The checks exercised blank and incorrect responses, accepted alternatives, self-review for open responses, corrections, saved answers and the scope handoff. The [activity register](ADT-activity-register.md) records answer matching and review criteria by screen. |
| Page 17 word search | Checked one Tab stop, directional keys, first and last letter selection by keyboard and touch, reverse selection, Escape, duplicate and invalid selections, clue mode, shared progress, word meanings and recovery after reload. Inspected Chromium’s accessibility tree for the grid, named letter buttons and status messages. |
| Reader and packaging | Verified the sign-language video loaded in Chrome and that its position control responds to the keyboard. The existing media and page routes were retained, and both new runtime assets are listed in the SCORM manifest. |

## Follow-up after review

The 28 activities use the floating Studio Submit and Next control. The cover and unit openings use a single composite title, the contents page has 26 working links, and the white canvas runs across the viewport. The restored book colours passed the automated contrast scan after local adjustments to some blue, green and gold combinations. Export page 18 uses Studio multiple choice for five vocabulary-in-context questions, with the original sentence-making skill available as an optional writing or signing extension.

The follow-up checks ran through the local web server. They covered all scoped activities using the floating control, the original handoff to page 31, and the 320 CSS pixel and enlarged-text scans. The word-search grid kept the same viewport position during visible keyboard and touch selections. Clue progress and selected words were tested across both modes and after reload.

## Visual consistency pass

Export groups 001–020 contain 29 screens. They now share a white canvas, pale practice panels, mint support panels and a small set of book-colour accents. The contents and introduction use the same white canvas as the lessons. Related writing exercises and dialogues use the same panel treatment, and the original cover, illustrations and diagrams retain their colours.

Reviewed before-and-after browser captures and ran 87 checks across desktop, 320 CSS pixel and enlarged-text layouts. The opening screens had no page-level horizontal overflow or visible decorative gradients. Axe reported zero violations in those scans. Rechecked contents navigation, floating Submit, the sentence activity, the word search and the fill-in/rewrite flow after the visual changes.

The same treatments now cover reader screens 30–59, from [Comparisons on a walk](pg022_sec001.html) through [Possessive pronouns](pg043_sec001.html). Unit openings, writing activities, picture groups, dialogues, and the possessive-adjectives table follow the updated [style guide](ADT-style-guide.md). Original illustrations, answer keys, and activity scripts were preserved.

Across 90 desktop, 320 CSS pixel, and enlarged-text renders, the second batch showed no page-level horizontal overflow or visible decorative gradients. Axe reported zero violations in those scans. All 25 activities in the batch reached Next through the existing Studio Submit flow, including the handoff from [screen 58](pg042_sec001.html) to screen 59.

## Verification limits

The accessibility-tree and keyboard checks were performed in Chromium. Direct testing with VoiceOver or NVDA and an import into a SCORM LMS remain unverified. The revised instructions and review guides are available as accessible HTML. Existing sign-language video and recorded narration accompany the original lesson material.

[Style guide](ADT-style-guide.md) · [Approved plan](ADT-post-production-plan.md) · [W3C accessibility evaluation guidance](https://www.w3.org/WAI/test-evaluate/)
