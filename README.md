# Fluent Image Toolkit

An Obsidian desktop plugin for fast clipboard image operations, on-demand note image organization, and lightbox/pin previewing.

## Overview

Fluent Image Toolkit adds direct hover-based image copy, cut, and deletion without replacing Obsidian's native image click behavior, pairs with an explicit command to normalize image widths and multi-column row layouts in Markdown notes, and includes a zoom/rotate/invert preview overlay.

## Features

### 1. Clipboard & Embed Actions

- **Hover image copy**: Copies the underlying image bitmap directly to the system clipboard when hovering over an image in editing or reading view, without copying raw Markdown syntax.
- **Hover image cut**: Copies the image bitmap to the clipboard and removes its exact Markdown embed token from the note, preserving editor undo history.
- **Hover image delete**: Removes the hovered image embed token from the note without modifying the system clipboard.
- **Same-line & adjacent embed isolation**: Matches only the targeted image embed token when multiple images share a single line or appear on consecutive lines.
- **High-resolution SVG export**: Rasterizes `.svg` and inline `data:image/svg+xml` images at 2.5x scale (at least 2400px) before writing to the clipboard.
- **Dual clipboard pipeline**: Writes both native Electron clipboard image data and `image/png` Web Clipboard blobs.

### 2. Note Image Organizer & Layout

- **On-demand image width normalization**: Applies a configurable default display width (`325px` by default) to un-sized image embeds (and optionally overwrites existing `|width` suffixes) across the active selection or entire note while skipping YAML frontmatter, code blocks, callouts, tables, headings, and prose lines.
- **Multi-column row grouping**: Groups consecutive pure-image lines into rows of `1–6` images (`2` per row by default), wrapping overflow images onto subsequent lines and clamping multi-image row widths to fit the readable column.
- **Viewport position preservation**: Applies edits in a single atomic editor transaction (`scrollIntoView: false`) and anchors the top visible line in both Live Preview and Reading View so scrolling does not jump.
- **Stale inline style cleanup**: Clears leftover inline `style.width`/`style.height` attributes on image elements so updated Markdown `|width` attributes render immediately without restarting Obsidian.
- **Static spacing & centering**: Applies configurable horizontal/vertical image margins (`12px` default) and optional centering on pure-image lines without altering block line flow.

### 3. Lightbox & Pin Preview

- **Floating zoom trigger**: Displays a compact zoom-in button in the top-right corner on image hover to open the preview overlay.
- **Lightbox & Pin modes**: Supports full-screen normal preview (`FIT`, `FILL`, `STRETCH` modes) and floating pinned image windows (`1–5` max, optional overwrite mode).
- **Image inspection tools**: Provides zoom, keyboard/mouse panning, 90-degree rotation, horizontal/vertical flipping, color inversion, and an optional bottom gallery thumbnail navbar.

## Installation

### Community Plugins

1. Open Obsidian Settings > Community plugins.
2. Turn on Community plugins, select Browse, and search for `Fluent Image Toolkit`.
3. Install and enable the plugin.

### Manual Installation

1. Download `main.js`, `manifest.json`, and `styles.css` from the latest GitHub release.
2. Place the files inside `<vault>/.obsidian/plugins/fluent-image-toolkit/`.
3. Reload Obsidian and enable `Fluent Image Toolkit` in Settings > Community plugins.

## Commands

Assign custom hotkeys in Obsidian Settings > Hotkeys:

| Command ID | Command Name | Description |
| :--- | :--- | :--- |
| `fluent-image-toolkit:organize-note-images` | Organize note images (size & row layout) | Formats pure-image blocks in the current selection or note using the configured default width and images-per-row settings. |

## Configuration

Settings are available under Obsidian Settings > Fluent Image Toolkit:

| Setting | Default | Description |
| :--- | :--- | :--- |
| Choose a mode to view images | Normal | Switch between Normal lightbox overlay and Pin mode. |
| Default image width (px) | `325` | Display width applied to un-sized images (range `120–700`). |
| Images per row | `2` | Maximum consecutive images placed on a single line (range `1–6`). |
| Image spacing (px) | `12` | Horizontal and vertical gap between adjacent images (range `0–40`). |
| Center pure-image lines | On | Horizontally center lines containing only images. |
| Overwrite existing image widths | On | Unify images that already have a manual `|width` suffix when organizing. |
| View trigger | Editor / CPB / Links / Other | Control where the floating zoom trigger is active and optional modifier key. |
| Pin mode | Max `3`, Cover On | Configure maximum pinned images and cover behavior. |
| View details | Speed `10`, Fit, Zoom tip On | Configure keyboard pan speed, full-screen fit mode, zoom percentage tip, and background color. |
| Image border | Off | Highlight clicked images with a configurable border after closing the preview. |
| Gallery navbar | On | Show document image thumbnails at the bottom of the normal preview overlay. |

## License

MIT License. Copyright (c) 2026 Jeff1024.
