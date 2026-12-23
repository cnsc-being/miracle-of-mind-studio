# Miracle of Mind Studio

One photo workspace. Two ways to keep a moment.

**Miracle of Mind Studio** brings the former Polaroid Maker and Photo Keepsake Maker together in one browser-based editor. Select a photo, position it once, then create a print or a digital keepsake from the same workspace.

## Try it

Open the site from GitHub Pages after enabling it in **Settings → Pages → Deploy from a branch → main → /(root)**. The app is static and has no build step.

You can also run it locally from a static web server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`. A local server is recommended for the service worker and PWA installation. The app itself does not require a backend or user account.

## What's included

### Event Mode
- Save named event profiles with date, venue, default design, print message, and digital copy.
- Profiles are stored locally in this browser; the profile data and guest photos are not uploaded.
- Apply a profile's defaults to the currently loaded photo batch, or use them as defaults for new imports.

### Batch Studio
- Review imported photos in a visual grid and select only the photos you want to export.
- Bulk-apply a print or digital design and a shared note to the selected photos.
- Export selected images together as one ZIP, with original filenames, a folder named for the event, and a small event-info text file.
- ZIP creation runs in the browser; no server or external archive library is required.

### Shared photo workspace
- Multi-photo import and a filmstrip for switching between photos.
- Per-photo crop and positioning state per design.
- Drag to move, pinch/scroll to zoom, double-tap to reset, quarter-turn rotation, and reset/remove controls.
- Local processing: originals are not sent to a server.

### Print studio
- 4 × 6 inch output at 300 DPI (1200 × 1800 pixels).
- Classic Miracle of Mind photo print, Monkey Mind, BoooM Buddy and BoooM Buddies artwork, and Rameshwaram Cafe designs.
- Frame-specific photo windows, transparent artwork layers and message zones.
- Six handwriting styles for personal messages.
- A 200 px lower safety margin retained for the original Canon print workflow.
- JPEG export, native share where supported, browser print, and batch download.

### Digital keepsakes
- Portrait (1200 × 1800) and landscape (1800 × 1200) formats.
- Full-bleed photo, dark signature band, editable headline and subline.
- Miracle of Mind logo and QR tile.
- PNG export with a 300 DPI `pHYs` chunk, share and print.

### Compatibility
- HEIC/HEIF conversion via the bundled `heic2any` fallback when the browser cannot decode it natively.
- PWA manifest and offline service worker.
- Responsive touch-first and desktop layout.

## Code map

```text
.
├── index.html                 # semantic shell and editor controls
├── manifest.webmanifest       # install metadata
├── sw.js                      # offline asset cache
├── src/
│   ├── app.js                 # application state and UI orchestration
│   ├── styles.css             # responsive studio design system
│   ├── event-mode.css         # event profiles and batch workspace
│   ├── core/
│   │   ├── photo.js           # decode, crop state, transform and disposal
│   │   ├── canvas.js          # shared canvas composition and renderers
│   │   └── export.js          # download, share, print and PNG DPI
│   └── designs/
│       └── catalog.js         # design metadata and output dimensions
├── assets/
│   ├── brand/                 # logo, QR and app icons
│   ├── fonts/                 # handwriting typefaces
│   ├── frames/                # original photo artwork
│   └── lib/                   # HEIC converter
└── docs/
    ├── DESIGN-SYSTEM.md
    └── FEATURE-MAP.md
```

## Add another design

Add its artwork under `assets/frames/`, then register its geometry and metadata in `src/designs/catalog.js`. Keep rendering rules in `src/core/canvas.js`; keep UI-specific state and interactions in `src/app.js`. A design should describe its photo window and any message area rather than implement its own editor.

## Event profiles and batch exports

Event profiles are saved in the browser's localStorage on the current device. They contain only event metadata and defaults, not guest photos. The batch exporter creates an uncompressed ZIP locally in memory. This avoids a remote upload but means unusually large batches require enough free device memory.

## Privacy

All image decoding, editing and export happen in the browser. There is no upload endpoint, analytics SDK, database or third-party image processor. Photos remain in the current browser session; they are not persisted to a remote service.
