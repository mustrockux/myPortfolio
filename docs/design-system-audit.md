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

Magenta/100 and the alternate 14 px Ideas heading shown in Figma are explorations, not shipped styles. The duplicate same-value /100 Figma variables were preserved because they may be referenced outside the website guide. The wide-screen header was introduced on the landing page in PR #21. The shared header now uses that same treatment on every route: at 1280 px and wider the subtitle sits under the name. Below 1280 px, docked and detail-page headers stay compact; the undocked landing behavior is unchanged.

## Cleaned up in this review

- Removed unreferenced starter and exported UI code and unused duplicate styles. That source was failing lint and TypeScript and contributing unused utilities to the generated CSS. Existing public URLs and production artwork were kept.
- Consolidated the identical Work tag and selected filter label color use without changing their appearance.
- Added a single `npm run check` command for lint, type checking and build. No checks were suppressed.
- Made Ideas cards actual links; restored modifier-click on the header home link. Contact is now a named keyboard-accessible dialog with Escape, focus return and announced form status. The mobile menu receives initial focus and responds to Escape; opening Contact closes the menu. Contact submission behavior was checked against a mock, not by sending a live message.

## Remaining issues and decisions

- **Contrast:** Cream on Magenta/500 is about **3.87:1**, below **4.5:1** for the 10 px filled labels. Magenta/500 works for the 36 px display on cream. A small-label-specific /700 fill with cream would be about **5.78:1**; do not change the /500 display role as a side effect. Muted metadata on cream is close but below the threshold at about **4.45:1**. The Vivid hero phrase on cream is about **2.6:1**, below **3:1** for large readable text. Preserve Vivid on decorative elements if the phrase is moved to a darker token. These are measured color pairs, not a full conformance claim. [WCAG 2.2 contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- **Further asset work:** Other About/detail photos remain large; the next-largest emitted image is about 4.7 MB. This pass only replaces the 9.7 MB workshop photo.
- **Further accessibility work:** This is a targeted keyboard and motion pass, not an accessibility conformance claim. The contrast items above are unchanged. Consider a universal pause control for continuously moving decoration and assistive-technology checks on additional devices.

## Performance and accessibility follow-up in PR #21

The workshop photo uses 480w and 960w WebP variants (64 kB and 273 kB, down from a 9.72 MB PNG). Compared the original and both output variants side by side at the site's 448 × 560 crop, checked that the browser picked the responsive asset, and kept the original crop and alt text. The original is preserved in Git history.

About Me, My Process, Résumé, the Ideas list and article pages load separate route chunks, with an announced loading state and a reload action if a chunk fails. Landing and Work detail code remain eager.

| Vite production artifact | Before | After |
| --- | ---: | ---: |
| Largest JavaScript chunk, minified | 570.75 kB | 298.74 kB |
| Total JavaScript fetched on initial landing, minified | 570.75 kB | 478.87 kB including the eager shared chunk |
| Total initial JavaScript, gzip | 175.61 kB | 146.66 kB |

The unchanged Vite chunk threshold produced no size warning after splitting. Work transition benchmark: alternating the equivalent built pages in Chromium, HTTP cache disabled, 85 ms simulated RTT and 285 kB/s download, image/media requests suppressed to isolate navigation. Three clicks per build and width from the settled Work grid to Distributed Tracing; median time from click to title at 99% opacity was 212 → 209 ms at 390 px and 209 → 208 ms at 1440 px. Neither build fetched JavaScript on the Work click. Neither showed an outgoing-grid jump in these runs. These are controlled browser checks, not production field metrics.

All routes share a main landmark and first-tab skip link; the document footer is outside the landmark. The mobile menu is a native dialog with forward/reverse focus containment, a visible Close button, Escape, focus return and background scroll lock. Links move focus to main; switching to desktop closes the drawer. Reduced-motion mode suppresses hero rocking/pulsing, Work parallax and hover movement, and the Work SVG animation loops. Changing the OS preference while on a project also updates the artwork. Normal-motion styling and the Work fade are retained. Browser-tested the skip link, landmarks, drawer interactions, preference changes, and that Contact still opens and closes with keyboard focus restored.
