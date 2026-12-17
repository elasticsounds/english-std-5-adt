# English Standard Five ADT bundle reference

This guide adapts the structure of the supplied Studio export reference to this Tanzania Institute of Education book. The activity post-production scope is export groups 001–030, covering 42 screens and ending at printed page 24. The visual style continues through reader screen 59, `pg043_sec001.html`.

## Bundle layout

| Path | Purpose |
| --- | --- |
| `index.html`, `pgNNN_secNNN.html` | The cover and individual reader screens at the repository root |
| `content/pages.json` | Reading order, section IDs and printed page numbers |
| `content/toc.json` | Hierarchy and destinations for the reader’s table of contents |
| `content/i18n/en-GB/` | Display text, glossary, narration mappings, timecodes, image descriptions and sign-language video |
| `images/` | Images referenced by the screens |
| `assets/config.json` | Language and reader feature configuration |
| `assets/base.bundle.local.js` | The Studio reader runtime |
| `assets/offline-preloader.js` | Generated offline copies of reader content and configuration |
| `assets/adt-post-production.css`, `assets/adt-practice.js` | Scoped post-production styles and custom activity behaviour |
| `imsmanifest.xml` | SCORM launch file and packaged resources |

The bundle uses British English (`en-GB`). The repository root is the runnable web app. The cover entry is `index.html`, whose section ID is `pg001_sec001`.

## Editing screens

Keep the `title-id`, `page-section-id`, section ID and href aligned with the existing reading order. Keep IDs such as `pg001_n0002` on the exact text they identify. Image IDs such as `pg001_im001` link to descriptions and read-aloud assets. When authored wording changes, check its HTML fallback, translated text, offline copy, narration and timing together. New learner-visible text can use ordinary HTML when it has no corresponding media asset.

Use the original export and [style guide](ADT-style-guide.md) as the visual references. Preserve the book’s colours in illustrations, badges and accents. Use the shared panel treatments for practice, support and reflection. Give each screen one primary title and keep the page background continuous across the viewport.

Use the Studio activity template that fits the task and its floating Submit and Next actions. Supply the expected item IDs, options, answers and feedback in the page. If an activity needs a custom interaction, register its validator through the Studio custom-activity hook so the same dock can submit it. Use native links, buttons and form controls. Keep per-step controls, such as checking a single word-search clue, within the interaction.

Prefer page markup and the post-production CSS or JS for changes. The compiled Tailwind stylesheet and vendored assets are generated or third-party files. Keep reader-runtime changes small and scoped, and verify the shared reader when an integration repair requires one.

## Verification

Serve the repository root with a local HTTP server. Check the rendered pages after the reader loads, test Submit, retry, Next and reload, and verify links against the reading order. Review keyboard and touch operation, screen-reader names and status messages, colour contrast, 320 CSS pixel reflow and 200% text resize. List new runtime resources in the SCORM manifest. Use the [activity register](ADT-activity-register.md) and [review report](ADT-review.md) to record the scope, expected answers and checks.
