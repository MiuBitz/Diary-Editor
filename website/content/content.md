# Journal Editor

> Draw it, tag it, add it to your diary.

A free, open-source Windows desktop app for making visual diary entries. Draw or import an image, add a date, tags, notes, and links, then save it straight into your diary folder.

(This file is a plain-text copy of the site's wording. The page itself is built from `app/page.js` and `config/site.js`.)

---

# What it is

A visual diary is a timeline of square images with short notes, tags, and links. Journal Editor puts drawing and journaling in one window: drawing tools on the left, the canvas in the middle, journal details on the right. **Add to diary** saves the entry in the right place, in the right format.

Every entry gets a square drawing (WebP), a date, tags, optional notes, and optional links.

# How it works

1. **Draw or import.** Sketch on a 969 × 969 canvas, or import a photo or screenshot as a layer.
2. **Add the details.** Date, tags, notes, links.
3. **Add to diary.** The drawing is flattened to WebP, saved under `img/YYYY/MM`, and added to `entries.js`.
4. **Look back or publish.** Show diary opens it in the browser; Open diary in VS Code gets it ready to push to GitHub.

# Features

- Klecks drawing workspace: pen, eraser, stabilizer, optional pen pressure, pan/zoom, undo/redo
- Layers with opacity and blend modes
- Image import as a layer, with cropping and dates read from `YYYY_MM_DD…` filenames
- Crop/extend, flip, rotate, resize, perspective, and transform
- Autosaved drafts that keep layers
- Safe saving: lock, safe file replacement, outside-change check
- PNG export
- Show diary and Open diary in VS Code shortcuts
- Runs offline, uploads nothing

# Your diary stays plain files

Entries are WebP images in dated folders plus a readable `entries.js`. Keep it private or host it on GitHub Pages.

Journal Editor grew out of [Cookie Jar Diaries](https://cookiejardiaries.github.io). Live diary: https://themiu.github.io/Miu-Diary

# Get started

- Windows 10 or 11 with Microsoft Edge WebView2.
- Run `JournalEditor.exe`, then set your diary with **Journal → Diary folder → Change folder**.
- To build from source: Node.js/npm, Rust, Microsoft C++ Build Tools, WebView2, then run `build_windows.bat`.

# Credits

The drawing workspace is a modified copy of [Klecks](https://github.com/bitbof/klecks) (MIT © bitbof). Journal Editor is not Kleki.
