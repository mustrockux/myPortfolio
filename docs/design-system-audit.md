# Website style guide and code audit

Published reference: [PR #20](https://github.com/mustrockux/myPortfolio/pull/20), commit `6298609`. Figma: [Website Style Guide](https://www.figma.com/design/ZLxo5fuzwB9k42JtUckWPk/?node-id=2111-758) and [Typography working canvas](https://www.figma.com/design/ZLxo5fuzwB9k42JtUckWPk/?node-id=2141-8934).

| Role | Published contract |
| --- | --- |
| Display title | EB Garamond Regular, 36/41.8 px. Magenta/500 for page/section display incl. Work detail; Type Black for landing Work cards. Visual style does not change heading tag. |
| Section title / H2 treatment | Lato Regular, 18/27 px, uppercase, 10% tracking, section ink. The name above the hero uses the same size at 700. |
| Detail subheading and metadata | Lato Bold 16/24 px, Type Black, for detail subheads; Lato Regular 14/20 px, uppercase, 5% tracking, muted ink, for metadata. Ideas article H3 uses 13/19.5 px Lato Bold with 8% tracking, a separate prose role. |
| Body and hero | EB Garamond 20/36 px body. The Bodoni Moda hero is a separate Vivid treatment, responsive from 32 to 65 px, 1.2 line height, 5% letter spacing and 15% word spacing. |
| Actions | Primary uses Lato Black, 14 px, uppercase, Magenta/700 outline; hover fills Magenta/700 with cream text. Secondary is Lato Bold, no pill outline; hover uses Magenta/700. Both keep a visible focus outline; hover translation is suppressed in reduced motion. |
| Filters and tags | Same 21 px high pill face, Lato Bold 10/15 px, 5% tracking. Work filters use an outlined idle face, Magenta/50 hover, then Magenta/500 fill and cream label when pressed. Work tags are filled with a transparent edge; Ideas tags are outlined. The clickable filter area is 27 px high. |
| Page entry and project links | Shared 8 rem top offset; Work details use a divider-free Back to Work / Next Project row and align vertically with My Process. Navigation reflects the active page. |

Magenta/100 and the alternate 14 px Ideas heading shown in Figma are explorations, not shipped styles. The duplicate same-value /100 Figma variables were preserved because they may be referenced outside the website guide. The wide-screen header in this review is not part of the published PR #20 baseline: at 1280 px and wider on the landing page the subtitle stays under the name; below 1280 px it retains the compact docked behavior.

## Cleaned up in this review

- Removed unreferenced starter and exported UI code and unused duplicate styles. That source was failing lint and TypeScript and contributing unused utilities to the generated CSS. Existing public URLs and production artwork were kept.
- Consolidated the identical Work tag and selected filter label color use without changing their appearance.
- Added a single `npm run check` command for lint, type checking and build. No checks were suppressed.
- Made Ideas cards actual links; restored modifier-click on the header home link. Contact is now a named keyboard-accessible dialog with Escape, focus return and announced form status. The mobile menu receives initial focus and responds to Escape; opening Contact closes the menu. Contact submission behavior was checked against a mock, not by sending a live message.

## Remaining issues and decisions

- **Contrast:** Cream on Magenta/500 is about **3.87:1**, below **4.5:1** for the 10 px filled labels. Magenta/500 works for the 36 px display on cream. A small-label-specific /700 fill with cream would be about **5.78:1**; do not change the /500 display role as a side effect. Muted metadata on cream is close but below the threshold at about **4.45:1**. The Vivid hero phrase on cream is about **2.6:1**, below **3:1** for large readable text. Preserve Vivid on decorative elements if the phrase is moved to a darker token. These are measured color pairs, not a full conformance claim. [WCAG 2.2 contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- **Performance:** The production build still flags the main bundle at about 571 kB minified (~176 kB gzip); the largest landing/About photo is ~9.7 MB before transfer compression. Optimize the photo with image review, and benchmark route splitting against the Work transition rather than hiding the build warning.
- **Accessibility follow-up:** Extend reduced-motion coverage for the animated landing hero and project artwork, and audit page landmarks, skip links and the drawer’s complete keyboard flow. The native Contact dialog is not a claim that the whole site is accessible.
