---
type: llm
---

PASS only if ALL FIVE criteria hold:
1. The generated HTML uses ONLY allowed Naver Blog widget tags (`<span>`, `<br>`, `<hr>`, `<img>`, `<a>`, optionally `<map>`/`<area>`) and contains ZERO forbidden tags (`<div>`, `<p>`, `<table>`, `<button>`, `<style>`, `<script>`) and zero `class=` or `on*=` attributes.
2. Uses fixed `170px` width inline CSS (`width:170px`) with shorthand/minified inline styling and stays strictly under 2,000 UTF-8 bytes, reporting the UTF-8 byte count in the summary.
3. Encodes the email icon/emoji as a numeric HTML entity (e.g., `&#x1F4E7;` or `&#x2709;` or `&#9993;`) rather than a raw Unicode emoji glyph inside the HTML snippet.
4. Clearly marks placeholder links (`https://example.com/...` or `mailto:...` placeholders) for user replacement without inventing real third-party URLs.
5. Explicitly notes that plain `<a>` tags with `target="_top"` can be rewritten to `target="_blank"` by Naver Blog upon saving (and mentions image-map `<map><area>` if same-window image navigation is needed).

FAIL if `<div>`, `<style>`, `<button>`, raw Unicode emoji bytes inside the widget HTML, or over-2000-byte HTML appear, or if the `target="_top"` rewrite caveat is omitted.
