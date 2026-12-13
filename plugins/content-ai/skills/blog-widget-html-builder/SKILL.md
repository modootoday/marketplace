---
name: blog-widget-html-builder
description: Generate compact inline-CSS HTML widgets, profile cards, link directories, and post lists built for strict blog editors and fixed-width sidebars (such as Naver Blog's 170px / 2,000-byte SPAN-only subset) without forbidden tags, external stylesheets, scripts, or oversized payloads. Use when building paste-ready sidebar widgets, blog profile banners, or constrained inline HTML cards. Not for general web app components or Next.js React UI.
metadata:
  tier: open
  level: L2
  domain: content-writing
  install: optional
  keywords: [Naver blog widget, 170px sidebar, inline HTML, constrained HTML, UTF-8 byte budget, HTML entities]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Blog widget HTML builder

Build lean, paste-ready inline HTML components for strict blog editors that strip `<style>`, `<script>`, external CSS, classes, and block HTML tags.

Korean constraint tables and examples are in `references/widget-constraints.ko.md`.

## Select the target mode

1. **Constrained blog strict mode (Naver Blog default when Naver widget/profile is requested)**:
   - **Allowed tag whitelist ONLY**: `<span>`, `<br>`, `<hr>`, `<img>`, `<a>`, `<map>`, `<area>`.
   - **Forbidden elements**: `<div>`, `<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>`, `<li>`, `<table>`, `<tr>`, `<td>`, `<style>`, `<script>`, `<link>`, `<iframe>`, `class="..."`, CSS variables, and all inline JS event handlers (`onclick`, `onload`, `javascript:`).
   - Replace structural layout elements (`div`, headings, lists, grids) with `<span style="...">` (`display:block`, `display:inline-block`, `display:flex`, `display:grid`).
   - Encode every decorative emoji or special symbol as a numeric HTML entity (e.g., `&#x1F4E7;`, `&#x2709;`) rather than raw UTF-8 emoji bytes.
2. **Sidebar widget vs. profile / body snippet**:
   - **Sidebar widget (Naver 170px fixed-width)**: `width:170px` (`box-sizing:border-box`), `max-height <= 600px`, strictly **`<= 2,000` UTF-8 bytes** total.
   - **Profile / category / post list snippet**: fluid `width:auto;max-width:960px` using inline `<span>` containers while keeping CSS clean and inline.

## Link navigation and platform rewrite disclosure

- Plain `<a href="..." target="_top">` is often normalized to `target="_blank"` by Naver Blog widget validation upon saving.
- Whenever generating links for Naver Blog (especially when the user asks for `target="_top"` or same-window navigation), ALWAYS include **both** disclosures in the summary below the code block:
  1. Explicitly warn that Naver Blog often rewrites plain `<a href="..." target="_top">` to `target="_blank"` upon saving.
  2. Explicitly provide the `<img usemap="#...">` + `<map><area shape="rect" coords="..." href="..." target="_top">` image-map option as the documented platform workaround when true same-window (`_top`) navigation is required on a banner image.
- Never omit placeholder hints (`https://example.com/...` clearly marked for the user to replace) or fabricate a live asset URL not supplied by the user.

## Byte optimization rules (for 170px / <= 2,000-byte budget)

- Minify non-breaking whitespace in final paste output and omit HTML comments inside the paste block.
- Compress CSS declarations: hex shorthand (`#ffffff` -> `#fff`), zero without units (`0px` -> `0`), combined shorthand properties (`margin:8px 0;padding:10px 8px`), and no trailing semicolons before `"`.
- Count the exact UTF-8 byte length of the generated snippet mentally or explicitly verify character/byte margin so it stays comfortably **under 2,000 UTF-8 bytes** (target <= 1,600 bytes for comfortable headroom), and report the byte count and constraints check below the code block.

## Output

1. **Ready-to-paste HTML code block** (` ```html ` — clean markdown, no proprietary wrapper tags).
2. **Constraint & byte-budget summary**: rendered width/height bounds, allowed-tag compliance, numeric HTML entities used, link `target` rewrite note, and exact/estimated UTF-8 byte count vs. the `2,000`-byte ceiling.
3. **Customization fields**: list placeholder URLs/colors to swap before pasting.
