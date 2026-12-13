# Fonts for generated social cards

TTF copies of the site's web fonts, used only by the `/og/*` image routes.
`next/og` (Satori) cannot read WOFF2, so these are converted from the
`../plus-jakarta-sans` source with fontTools (instanced at the two weights the
cards use). Bricolage Grotesque Medium is the static TTF Google Fonts serves.

- **Bricolage Grotesque** — Mathieu Triay, SIL Open Font License 1.1
  (see `../bricolage-grotesque/LICENSE`). Static Medium (500) instance from
  `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@96,500`.
- **Plus Jakarta Sans** — Tokotype, SIL Open Font License 1.1.
  https://github.com/tokotype/PlusJakartaSans

Regenerate (requires `pip install "fonttools[woff]" brotli`):

```py
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

pj = "src/fonts/plus-jakarta-sans/PlusJakartaSans-Latin.woff2"
for weight, name in [(400, "Regular"), (600, "SemiBold")]:
    instantiateVariableFont(TTFont(pj), {"wght": weight}).save(
        f"src/fonts/social-cards/PlusJakartaSans-{name}.ttf")
```
