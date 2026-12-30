# Screenshot Verification: `example.com` Dead-Link Removal (reports.html, policies.html)

You were right not to let "invisible" stand as an assumption. Here's what I actually found, including a mistake in my first attempt.

## Method
- "Before" = the untouched original in `public_html/` (never modified). "After" = the fixed file in `CCD-new/`.
- Captured with headless Microsoft Edge, desktop (1440×1000) and mobile (390×844) viewports.
- Screenshots: `screenshots/reports_BEFORE_desktop.png`, `reports_AFTER_desktop.png`, and the same for `policies` and `_mobile`.

## First attempt — invalid comparison, caught and corrected
My first before/after desktop comparison showed a real pixel difference (1,396 px for reports, 689 px for policies). Opening both images side by side, the difference was **the footer** (stale "© 2023 … Designed & developed by prakhar P" vs. the new auto-year, credit-removed footer) and the unwrapped "and" link — i.e., it was showing the *other*, unrelated fixes also present in the "after" file, not the `example.com` removal. That comparison wasn't isolated to one variable, so it couldn't answer the question you asked.

## Second attempt — isolated, correct comparison
The dead `example.com` buttons live inside a CSS class (`.file_manager .file .hover`) that is `display: none` by default and only becomes visible on `:hover`. A plain screenshot (no mouse hover) can't show them either way — so I made two throwaway copies (in scratch, not touching real files) with `.hover { display: block !important; }` forced on, to actually render the normally-hidden button state, holding every other change constant between the two copies.

**Result, card-grid area only (excluding the footer, which has unrelated changes):**
- `reports.html`: 1,973 differing pixels out of ~240,000 in that region
- `policies.html`: 1,944 differing pixels, same pattern

A diff-map of exactly where those pixels are (`screenshots/reports_diffmap.png`) shows they trace **only the rounded border outline of the external-link pill button** — not its icon glyph, not its fill, not its position. That is the signature of anti-aliasing/sub-pixel rendering jitter between two separate browser renders of a `border-radius` shape, not a structural content change. If the dead button had actually added a second, visible, offset button, the diff would show a second icon shape or a shifted/doubled outline — it doesn't.

**Mobile**: both pages are byte-for-byte pixel-identical before/after (0 differing pixels, full resolution) — though note the mobile screenshot's single viewport doesn't reach the footer on that layout, so this isn't an independent footer check, just independent confirmation for the visible card area.

## Conclusion
The original audit's claim — that the dead `example.com` buttons were exactly stacked behind a working button at the same position and invisible to a user — **holds up under actual visual testing**, not just an assumption from reading the markup. The only real visual changes between before/after are the other, separately-logged fixes (footer credit/year, unwrapped "and" link), not this one.
