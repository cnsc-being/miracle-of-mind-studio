# Design system

## Product model

Print and digital keepsake are not separate applications. They are output formats in one studio:

- **One photo workspace** owns upload, selected photo, crop, rotation and editing gestures.
- **Design metadata** declares how an image is framed and which controls apply.
- **Canvas renderers** own output-specific layout and high-resolution export.
- **Export utilities** own browser download, share, print and metadata.

The UI uses a warm editorial visual language: ivory paper, charcoal typography, restrained vermilion accents, soft cards, small caps labels and a large live preview.

## Layout

- Intro and output-format switch explain the product in plain language.
- The preview column is the visual anchor.
- The editor panel groups work into four steps: photo, design, fine-tune, export.
- A photo strip appears only when there is more than one image.
- The editor is single-column on tablets and phones; the preview stays above the controls.

## Tokens

| Token | Value |
|---|---|
| Paper | `#f8f4ef` |
| White | `#ffffff` |
| Ink | `#292522` |
| Muted text | `#827a72` |
| Hairline | `#e9e1d9` |
| Accent | `#e92b36` |
| Accent soft | `#fff0ef` |

## Canvas contracts

- Print master: 1200 × 1800 px.
- Digital portrait: 1200 × 1800 px.
- Digital landscape: 1800 × 1200 px.
- Export resolution: 300 DPI.
- The bottom 200 px of the print layout remain intentionally clear of essential content for the original printer's no-print area.

## Adding designs

A new print design should include:
1. An artwork file in `assets/frames/`.
2. A unique id, name, category, and thumbnail in `src/designs/catalog.js`.
3. A photo-window rectangle (`hole`) measured against its artwork image.
4. Optional `message` and `msgArea` data for handwritten copy.
5. A service-worker entry if the artwork should be included in the first offline cache.

The canvas renderer computes artwork placement and maps the source photo into the declared photo window. Avoid implementing separate upload, crop or export flows for a new design.
