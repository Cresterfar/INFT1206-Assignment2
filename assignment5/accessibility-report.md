# INFT1206 — Assignment 5: Accessibility troubleshooting

**Student:** Obinna Iweanoge  
**Date:** 18 December 2026

## 1. Color contrast

The original body text color was #2A2A2A and the article background was green (#008000). Using the WCAG relative-luminance contrast formula, this gives **2.79:1**, below the 4.5:1 AA requirement for normal text. The original navigation background declaration also lacked the leading # and was invalid.

The final article has dark text (#2A2A2A) on white (#FFFFFF), with a contrast ratio of **14.35:1**. Body text on the light blue alternating table row (#DDEEFF) has a ratio of **12.13:1**. Links are underlined so they are distinguishable without relying only on color.

## 2. Semantic HTML and assistive technology

A Chromium accessibility-tree inspection of the original page found no heading or navigation landmark, unnamed images and a table without a caption or semantic column/row headers. These issues make it difficult to move by heading, identify landmarks, or understand images and table relationships using a screen reader.

In the revised page, the browser exposes the H1, article and section headings, a named navigation landmark, named images, a captioned table with six column headers and two row headers, and a native Show comments button. Paragraphs replace manual line breaks, and HTML landmarks replace generic containers where appropriate.

**Personal screen-reader check (complete on Windows before submission):**
- Application used: [Narrator or NVDA]
- Starter observation: [Describe what you actually hear when trying headings, images and navigation.]
- Final observation: [Describe what you actually hear for headings, images, search and the comments control.]

The browser accessibility tree is an automated inspection, not a substitute for an actual screen-reader session. Do not claim to have used Narrator unless you have done the check.

## 3. Images

Both supplied bear photographs have descriptive alt attributes. The first describes a brown bear standing in shallow water; the second describes a bear behind metal enclosure bars in a black-and-white photograph.

## 4. Audio

The transcript is available in an expandable details/summary section immediately below the audio player. Its text comes from MDN's reference transcript for this exact clip. The player has MP3 and Ogg sources, a fallback link for browsers without an audio player, and a separate MP3 download link.

## 5. Forms

The search box has an accessible name via aria-label without adding a visible label. The comment inputs have visible labels associated with their input IDs using for/id. Both are required; empty or whitespace-only comments are rejected. Comments are inserted as text, and a live status message confirms success.

## 6. Comment control

The generic show/hide div was replaced with a native button, which can receive Tab focus and be activated by Enter or Space. aria-controls points to the controlled panel, and aria-expanded changes to match the true visibility of the panel.

## 7. Table

A caption describes the contents of the table. Column headers use th with scope="col", and row headers use th with scope="row". Table data can be scrolled horizontally inside a labeled, keyboard-focusable region on narrow screens.

## 8. Two further improvements

1. A skip link and a visible focus outline help keyboard users reach the main content and identify the focused control.
2. Flexible widths and responsive layouts ensure that the page reflows on smaller screens without horizontal page scrolling; the table can scroll within its own region.

## Verification

- Nu HTML Checker: final index.html and style.css, zero errors and warnings (exit code 0).
- JavaScript syntax: Node.js --check passed.
- Chromium: both images loaded, the audio metadata loaded (about 6.23 seconds), the skip link worked, both Enter and Space toggled comments, the form submitted successfully, the status message appeared, the transcript expanded with Enter, and no JavaScript runtime errors were detected.
- axe-core: zero detected WCAG 2.0/2.1 A or AA violations on desktop and mobile during the automated check (28 desktop checks passed; link distinction was reviewed visually because the links are underlined).
- Reflow: no horizontal overflow of the entire page at 320, 375, 768 and 1024 CSS pixels.

The MDN site is a fictional tutorial. Its related-article destinations and site search are demonstration placeholders; implementing a search service or additional article pages is not part of this accessibility exercise. Comments are retained only while the page remains open. Automated checks do not establish full accessibility conformance.

## Sources

- MDN contributors. [Challenge: Accessibility troubleshooting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/Accessibility_troubleshooting)
- [Original tutorial ZIP](https://raw.githubusercontent.com/mdn/learning-area/main/accessibility/assessment-start/assessment-files.zip)
- [MDN reference transcript](https://github.com/mdn/learning-area/blob/main/accessibility/assessment-finished/transcript.html)
- [MDN learning-area repository license](https://github.com/mdn/learning-area/blob/main/LICENSE)
