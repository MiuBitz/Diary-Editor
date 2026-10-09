# Journal Editor — Klecks workspace

A Windows desktop diary tool built with Tauri 2, Rust, and plain web UI code. The drawing workspace now uses a modified copy of the actual [Klecks engine](https://github.com/bitbof/klecks), the open-source project behind Kleki. No browser tab, local server, or browser folder permission is needed for the executable.

## Use

Open `dist/JournalEditor.exe`, or double-click `Open Journal Editor.cmd`.

The diary is preconfigured as `F:\Other projects\Diary\Miu Diary`. **Journal → Diary folder → Change folder** is only needed if you move the project. The new location is remembered.

The workspace keeps Klecks' dark surround, color controls, first pen brush, optional pressure sensitivity (off by default), a 2.5 px pen, stabilizer, eraser, pan/zoom, and undo/redo. New canvases default to 969 × 969 pixels and fit on screen. Existing drafts keep their dimensions. The app starts maximized, with drawing tools on the left, the canvas in the middle, and journal details always visible on the right. Use the drawing tool dropdown for selection tools.

- **Layers:** click the stacked-layers tab to add, rename, duplicate, reorder, hide, adjust opacity, or merge layers.
- **Import:** use the folder icon or File tab. Choose **As Layer** to put an image onto the current drawing and position/scale it in the import dialog. You can also crop the source before importing. Dragging image files onto the workspace is supported.
- **Crop and transform:** use the Edit tab (sliders icon). It includes Crop/Extend, Flip, Perspective, Resize, Rotate, and Transform. Crop/Extend changes the whole page; Transform works on the selected layer or selection.
- **Journal:** use the always-visible panel on the right. Set a date, search and select tags from the dropdown or enter custom tags with Enter, and add optional notes/links. Only selected tags appear below the field. Date-like import filenames (`YYYY_MM_DD…`) set the journal date automatically from the first selected/dropped file.
- **Save:** review your tags, notes, and links in the right panel, then click **Add to diary**. The app composites visible layers onto white, converts the drawing to WebP, writes it into the correct `img/YYYY/MM` folder, and inserts the entry into `entries.js`. An Entry saved popup offers Start new (a blank 969 × 969 canvas) or Keep editing (preserves the drawing, layers, and journal details). Saving again adds another diary entry. Publish to GitHub through your usual workflow.
- **Show diary:** click **Show diary** in the right panel to open the configured diary's `index.html` in your default browser.
- **VS Code:** click **Open diary in VS Code** in the right panel to open the configured diary folder for editing or publishing through GitHub.
- **Export:** the blue export icon and journal panel's Export drawing as PNG button use a native Windows save dialog.

Drafts save to disk after drawing or metadata changes and when closing the app. Drafts preserve separate layer images, names, visibility, opacity, blend modes, and clipping; on launch, choose Load last edited to restore them or Start new for a blank 969 × 969 canvas dated today. Old drafts from the basic editor are migrated as a single layer. Drafts do not restore the undo stack or unfinished modal operations. Finish editing dialogs before closing or saving.

Saved diary entries are flattened WebP images. PNG exports contain only the visible drawing. The active draft is cleared after a successful diary save. Keep editing resumes autosaving the retained layers and details; Start new opens a blank page.

Configuration and draft storage normally live in `%APPDATA%\com.miu.diaryeditor`. Saved entries use unquoted property names, compact tag/link arrays, and four-space indentation; the existing entries are formatted before saving. No `.journal-backups` files are created. Writes use temporary-file replacement, a per-save lock, and an external-change check. After a crash, close editor instances and remove a stale `.journal-save.lock` to resume.

## Sources and build

- `vendor/klecks/src/diary.ts`: diary/native bridge, layer-preserving drafts, and integration.
- `vendor/klecks/src/miu.scss`: diary panel and compact toolbar styles.
- `vendor/klecks/src/app`: the modified upstream drawing code.
- `src/main.rs`: native configuration, draft storage, file transactions, and export dialogs.
- `ui`: compiled assets embedded in the executable.
- `legacy`: previous basic editor frontend and its old bridge check, retained for reference.

Run `build_windows.bat` to rebuild the frontend and release executable. It needs Node/npm, Rust, Microsoft C++ Build Tools, and WebView2. Initial frontend setup runs npm ci; subsequent builds reuse installed packages. Run `node build-frontend.cjs` to rebuild only the UI. No npm dependencies are required to use the compiled executable.

Klecks is MIT licensed © bitbof. The program remains branded Journal Editor. See `notices/Klecks-MIT.txt` and `notices/UPSTREAM.md` for the license, pinned upstream revision, and fork changes. The Kleki brand is separate from the Klecks source license.

## Validation

`cargo test --locked` checks Unicode/escaped entries, preservation of real diary content, image numbering, absence of backups, locks, invalid dates, and atomic file replacement in temporary fixtures.

`node tests/frontend.cjs` checks bundled asset references and the configured brush subset and WebView requirements.

`node tests/workspace.cjs` uses Playwright and Edge with a simulated native bridge. It checks a real pen stroke, image import as a layer, new layers, layer-preserving recovery, canvas crop, layer transform, metadata, WebP payload, and the saved popup, continued editing and autosave, and the default canvas size. Install Playwright as a development dependency or set `MIU_PLAYWRIGHT_MODULE` to an existing Playwright installation. `MIU_TEST_BROWSER` can select a browser executable. These tests do not write to the actual diary.

For native integration checks, `MIU_DIARY_EDITOR_DATA_DIR` can point to an isolated app-data folder containing a test config. Ordinary launches do not require this variable.

Pen pressure and your tablet's hardware behavior still need a hands-on check. Automated pen drawing uses mouse input. Desktop screenshot capture was unavailable on this computer; the bundled drawing interface was verified in a headless browser, and native startup, controls, and layered draft persistence were checked separately.

Current validation: the real drawing-interface test passed a mouse-driven pen stroke, dated image import, creation of additional layers, exact layer image recovery, a 100-pixel canvas crop, a 15-degree layer rotation, Unicode notes/custom tags, WebP submission through the simulated native bridge, and fresh-page reset. No browser runtime errors occurred. Native startup exposed the expected controls and persisted a version-2 layered draft to the isolated on-disk test directory. The actual diary was not used as the destination for these tests.









