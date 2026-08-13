# Mural interactivo — Carlos Cortéz

Interactive touch interface for the Carlos Cortéz mural: a horizontally
scrollable, high-resolution reproduction with 18 numbered points (and their
sub-points), a bilingual ES / EN description panel, and a zoom-to-hotspot
camera.

Built as a museum display for an **iPad Air 13" in landscape**, running
Safari on iPadOS.

- Plain HTML, CSS and JavaScript. No framework, no dependencies, no build
  step, no backend.
- Every asset path is relative, so the site works from a repository
  subpath such as `https://<user>.github.io/<repo>/`.
- Total weight: ~3.6 MB, dominated by `assets/mural.jpg` (2.6 MB) and the
  Inter font files.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Entry point. Static structure of the interface. |
| `styles.css` | All styling, transcribed from the approved design. |
| `app.js` | Content data, hotspot coordinates, camera and interactions. |
| `assets/mural.jpg` | The mural, 5087 × 1862 px. |
| `assets/mural-low.jpg` | Low-resolution placeholder shown while the mural loads. |
| `assets/Inter.ttf`, `assets/Inter-Italic.ttf` | Variable-weight Inter. |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is. |
| `.github/workflows/deploy-pages.yml` | Optional, manual-only Pages workflow (see below). |

Commit **all** of the above. Nothing else is required, and `.gitignore`
keeps local noise (`.DS_Store`, editor folders, `node_modules/`) out.

## Deploying to GitHub Pages

No build step and no workflow are needed: Pages serves the repository
contents directly.

**1. Create the repository on GitHub** (empty, no README, no `.gitignore`).

**2. Push this folder to it:**

```bash
git remote add origin https://github.com/<user>/<repo>.git && git push -u origin main
```

**3. Enable Pages:** repository **Settings → Pages**.

**4. Choose the source:** *Deploy from a branch* → branch **`main`** →
folder **`/ (root)`** → **Save**.

**5. Workflow:** none required. The included
`.github/workflows/deploy-pages.yml` is manual-only and is needed *only* if
you prefer to set the Pages source to *GitHub Actions* instead of a branch;
in that case run it once from the **Actions** tab.

**6. Final URL:**

```
https://<user>.github.io/<repo>/
```

The first build takes a minute or two. Afterwards, every push to `main`
republishes automatically.

### Using it on the iPad

Open the Pages URL in Safari, then **Share → Add to Home Screen**. Launched
from the home screen the page runs full-screen with no browser chrome, which
is the intended kiosk presentation. Guided Access (Settings →
Accessibility) keeps visitors inside the app.

## Notes for whoever maintains this

- **Content and coordinates live in `app.js`**, in the `DATA` array (`x` and
  `y` are percentages of the mural image, so they stay anchored at every
  zoom level) and in `T` (the ES / EN interface strings). Hotspot numbering,
  hotspot positions and all copy are approved content — do not change them
  without sign-off.
- **Experience settings** are the `PROPS` object at the top of `app.js`:
  starting language, hotspot zoom factor, accent colour, and whether
  visited hotspots are dimmed.
- **Hidden calibration tool.** Five quick taps on the ES/EN pill (or the
  `C` key) opens a panel that lets you drag hotspots and copy the resulting
  JSON coordinates. It is a curator tool; it changes nothing until someone
  drags a marker, and nothing is persisted.
- **Why the mural is laid out rather than transform-scaled at rest:** see
  the comment above `paint()` in `app.js`. In short, a mural this large
  must never be rasterized at a size bigger than the state it is animating
  towards, or the browser drops the raster and paints it black. Keep that
  constraint in mind before changing the zoom code.
- **Replacing the mural image** is safe only with an image of the *same
  aspect ratio* (5087 : 1862); anything else shifts every hotspot. Update
  the `MURAL_AR` fallback in `app.js` if the ratio ever changes.
