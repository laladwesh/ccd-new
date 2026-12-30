# 7. Two Visual Directions

Both directions use the same placeholder design tokens from the brief (navy `#0B2545`/`#13315C`, muted gold `#B8860B` accent, Source Serif 4 headings, Source Sans 3 body, 4px corner radius, restrained shadows) and the same real assets (official IITG logo, campus hero photo) — only the layout, density, and typographic treatment differ. Swap the token values for the official IITG brand colors/fonts once confirmed; nothing else about either direction depends on them being placeholders.

Mockups are real, standalone HTML/CSS files (not the final build) at `planning/mockups/{A,B}_{home,documents}.html`. Screenshots at `screenshots/mockup_{A,B}_{home,documents}.png`.

## Direction A — "Classic Institutional"

**Screenshots:** `mockup_A_home.png`, `mockup_A_documents.png`

A navy utility bar (contact details, portal logins) sits above a white header — a familiar pattern from established university and government sites, signaling formality immediately. The hero is a dark navy-overlaid photo with a centered, left-aligned text block and two clearly bounded buttons (solid gold primary, outlined secondary). The "Why Recruit" section and the Documents page both use **bordered cards** with a thin gold top-accent — a traditional, slightly denser, clearly-boxed visual language. Filters on the Documents page are pill-shaped tabs with a solid navy active state.

**Rationale:** this direction reads as closest to what a visitor expects from an IIT's official placement cell — authoritative, slightly formal, information clearly boxed and separated. It's the lower-risk choice: nothing about it will look "unofficial" or informal to a traditional institutional audience (senior faculty, recruiters from established companies, parents). The tradeoff is it's also the more conventional of the two — it won't feel distinctive next to other IIT department sites that use similar card-grid patterns.

## Direction B — "Modern Minimal Editorial"

**Screenshots:** `mockup_B_home.png`, `mockup_B_documents.png`

No utility bar; a single quiet header with a two-line brand lockup. The hero uses a large asymmetric two-column layout — big serif display type on the left (sized far larger than Direction A's), the campus photo bleeding to the right with no overlay/no darkening, letting the actual photo read clearly rather than as a backdrop. The gold accent is used **only** as a small uppercase "kicker" label, a thin underline on the secondary link, and (sparingly) a numbered marker — not as a button fill or card border. The "Why Recruit" section drops boxed cards entirely in favor of a thin-hairline four-column list with small serif numerals (01–04). The Documents page is a plain, dense data table with hairline row dividers instead of a card grid — closer to an editorial index than a file browser.

**Rationale:** this direction reads as more contemporary and confident — closer to how a top-tier research university or a design-forward institution presents itself today, with more whitespace and a stronger typographic hierarchy doing the work that borders and card-shadows do in Direction A. It's a better fit if CCD wants the redesign to feel like a deliberate upgrade, not just "the same site with new colors." The tradeoff: it's a bigger visual departure from both the old site and from typical IIT-department conventions, so it depends more on execution quality (type-scale discipline, spacing rhythm) to still read as formal rather than sparse.

## What's identical between them (so the choice is really about tone, not information)

- Same content, same information architecture (`planning/06-new-sitemap.md`), same navigation items
- Same logo usage, same photo, same CTAs ("For Recruiters" / "For Students")
- Same accessibility baseline to be built regardless of direction (WCAG AA, focus states, skip link, semantic landmarks — none of that is direction-specific)

## Process note

Per your instruction, I'm stopping here. No frontend or backend code is being written. Please pick **A**, **B**, a hybrid, or ask for changes to either — and separately confirm or amend the sitemap in `planning/06-new-sitemap.md` before I go further.
