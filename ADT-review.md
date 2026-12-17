# ADT post-production review

The reviewed range is export page groups 001–030, from [the cover](index.html) through [the final position-words activity](pg030_sec001.html). It includes 42 screens and 28 activity screens. The page 30 Next control was verified through the handoff to [export page 31](pg031_sec001.html).

| Check | Result |
| --- | --- |
| Responsive layout | All 42 screens fit the page width at a 320 CSS pixel viewport and at 200% root text size in a 640 CSS pixel viewport. Dense lessons scroll vertically, and the word-search grid also has its own scroll region when enlarged. |
| Automated accessibility and contrast | Headless Chrome and axe reported zero violations for the configured WCAG 2.2 AA rules in the scoped screen scan and enlarged-text scan. The checks also covered activity feedback, clue mode, contents, glossary, language and settings menus, read-aloud controls and the sign-language player. |
| Activities | Browser checks passed for all 28 activity screens. The checks exercised blank and incorrect responses, accepted alternatives, self-review for open responses, corrections, saved answers and the scope handoff. The [activity register](ADT-activity-register.md) records answer matching and review criteria by screen. |
| Page 17 word search | Checked one Tab stop, directional keys, first and last letter selection by keyboard and touch, reverse selection, Escape, duplicate and invalid selections, clue mode, shared progress, word meanings and recovery after reload. Inspected Chromium’s accessibility tree for the grid, named letter buttons and status messages. |
| Reader and packaging | Verified the sign-language video loaded in Chrome and that its position control responds to the keyboard. The existing media and page routes were retained, and both new runtime assets are listed in the SCORM manifest. |

## Verification limits

The accessibility-tree and keyboard checks were performed in Chromium. Direct testing with VoiceOver or NVDA and an import into a SCORM LMS remain unverified. The revised instructions and review guides are available as accessible HTML. Existing sign-language video and recorded narration accompany the original lesson material.

[Style guide](ADT-style-guide.md) · [Approved plan](ADT-post-production-plan.md) · [W3C accessibility evaluation guidance](https://www.w3.org/WAI/test-evaluate/)
