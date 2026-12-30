---
name: item-identification-from-photos
description: Turn a seller's photos and visible markings of a second-hand item into a ranked list of identification candidates, each tied to the visible feature behind it, with what the photos cannot confirm (exact model, authenticity, condition, working order, value) and a short list of extra photos to ask for. Use when someone preparing a resale listing describes or shows photos and asks what the item is. Not for pricing or valuation, authenticating an item, grading condition, or writing the listing copy.
metadata:
  tier: open
  level: L1
  domain: commerce
  install: optional
  keywords: [resale, second-hand, item identification, model number, listing, marketplace, markings]
  verified-runtimes: [claude-code, codex-cli]
---

# Item identification from photos

A photo supports candidates, not certainty. A listing that names the wrong model, or calls an
item genuine on a guess, misleads a buyer. This skill says what is seen, what it fits, and what
would settle it.

## Steps

1. Separate what is seen from what is assumed. List the visible facts only: item type, shape,
   colours, materials, logos, text, numbers and where each sits. Mark every marking as clear,
   partial or unreadable. Quote partial markings with the gaps shown, for example `XA_` for a
   cut-off character.
2. Give two or more candidates, most likely first, each as its own numbered entry. When a partial
   marking fits several variants of one family, list each variant as a separate candidate (for
   example the family name with each possible suffix) rather than one family entry; use a family
   entry only when the facts cannot separate variants. Each candidate has a name as specific as the
   facts support, the visible features that support it, and the feature that does not fit or is
   missing. Do not give one confident answer from a partial marking.
3. Ask for the photos that settle it, in order of how much each narrows the candidates: always
   request at least the underside or back model/type plate, the serial or batch number, and a
   clear close-up of the readable lens or body markings (plus the maker's mark on a flat clear
   surface and any included accessories when relevant). Say explicitly what each requested photo
   would show or settle.
4. State plainly what photos cannot confirm: that the item is genuine rather than a copy or a
   re-badged unit, that it works, its condition beneath the surface, its completeness, its year,
   and its value. Do not call anything genuine, authentic, rare or vintage as a fact; the seller
   may describe it as "appears to be" a named candidate only after a marking is confirmed.
5. No price claims. Do not give a price, range, "worth", "sells for" or a comparison to sold
   listings; say price needs the confirmed model, condition and the seller's own research of
   sold listings. If asked for a price, decline that part and continue with the rest.
6. Offer neutral listing wording that states only the visible item type, the exact legible text
   and gaps (for example `"...MPUS"` and `"XA_"`), and that the exact model, authenticity,
   condition, and working order are unconfirmed, for the seller to check against the object in
   hand. Omit extra surface or condition adjectives (such as engraved, rare, mint, or vintage)
   from the suggested listing copy until the seller verifies them directly.

## Output

Seen facts with marking clarity, ranked candidates with supporting and conflicting features,
the photos to request, the list of what cannot be confirmed, and the neutral wording.
