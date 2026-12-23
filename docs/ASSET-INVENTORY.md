# Asset inventory

Brand and PWA files in `assets/brand/` are sourced from the original Miracle of Mind editor in `cnsc-being/isha-ecity-offerings`: the separate print logo, digital keepsake logo, QR, app icons and Apple touch icon.

The original six handwriting font files are in `assets/fonts/`. Photo artwork is in `assets/frames/`:
- Monkey Mind
- BoooM Buddy, BoooM Buddy 2, BoooM Buddies, BoooM Buddy 3, BoooM Buddies 2
- Rameshwaram Cafe designs 1–3
- Sadhguru standee (retained but hidden from the current design picker, as in the original)

HEIC conversion support is in `assets/lib/`.

The Sadhguru standee is deliberately not listed in the picker. To expose it later, register its artwork in `src/designs/catalog.js` using a full-canvas photo window and include it in the design list.
