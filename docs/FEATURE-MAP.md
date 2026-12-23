# Feature map

| Capability | Location |
|---|---|
| App shell, format tabs, controls | `index.html` |
| Responsive styling and design tokens | `src/styles.css` |
| UI state, photo filmstrip, gestures, actions | `src/app.js` |
| Event profiles and local defaults | `src/core/event-profiles.js` |
| ZIP creation for selected photo batches | `src/core/zip.js` |
| Event profile and Batch Studio layout | `src/event-mode.css` |
| Image decode, HEIC fallback, crop and rotation | `src/core/photo.js` |
| Frame loading, Polaroid and keepsake rendering | `src/core/canvas.js` |
| Download, share, print and PNG DPI metadata | `src/core/export.js` |
| Print and keepsake definitions | `src/designs/catalog.js` |
| Offline support and app installability | `sw.js`, `manifest.webmanifest` |
| Original frames, fonts and brand assets | `assets/` |

## Event workflow

- Event profiles store name, date, venue, preferred design, default print note, and digital headline/subline locally in the browser.
- Profiles can be applied to the current loaded photo set or used as defaults for photos imported afterward.
- Batch Studio supports selection, bulk design/message changes, individual edits, and ZIP download.
- Each ZIP contains selected JPG/PNG exports under an event-named folder, plus an event-info.txt file.

## Output features

### Photo prints
- 10 visible print designs: Classic, Monkey Mind, four Buddy/Buddies variations plus Buddy Message, and three Rameshwaram Cafe designs.
- Custom crop geometry for every artwork.
- Optional handwritten message where the artwork contains a message area.
- Six built-in handwriting styles.
- 4 × 6 inch, 300 DPI JPEG.

### Digital keepsake
- Portrait and landscape layouts.
- Full-bleed background photo with touch-friendly crop.
- Editable headline and occasion/date line.
- Miracle of Mind logo and QR.
- 300 DPI PNG.

## State rules

Crop views live on each photo, keyed by design and orientation. Changing design does not discard the earlier crop. Photo source processing is local to the current browser session. The filmstrip holds small generated previews, not full-resolution duplicate canvases.
