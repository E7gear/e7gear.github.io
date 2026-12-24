# Epic Seven artwork sources

Epic Seven game artwork belongs to Smilegate / Super Creative. This site is an unofficial fan site; its footer says so.

## From Smilegate's official Epic Seven sites (since 2026-12-09)

- **Hero icons** (`heroes/`, 394 files, 112 × 112): `https://static-pubcomm.onstove.com/event/live/epic7/guide/images/hero/{hero code}_s.png`, the icons used by the official hero record and guide pages. Korean and English names resolve to the same hero code.
- **Set icons shown on screen** (`sets/`, 24 files, 113 × 119): `https://static-pubcomm.onstove.com/event/live/epic7/guide/wearingStatus/images/sets/`, from the official wearing-status guide. The local file names map to official names in `analysis/import_ui_assets.py` (`OFFICIAL_SETS`).
- **Artifact images** (`artifacts/`): official wearing-status guide; see `artifacts/SOURCES.md`.
- **Element, class and grade-star filter icons** (`filter-icons/`): official hero record site; see `filter-icons/SOURCES.md`.

## Kept from the Fribbels Epic 7 Optimizer (director's decision, 2026-12-09)

No official web page publishes stat or equipment-slot icons, and the equipment-overview recognition compares game screenshots against in-game art. These files stay unchanged from [Fribbels Epic 7 Optimizer](https://github.com/fribbels/Fribbels-Epic-7-Optimizer) commit `4e2f6a04041ee20dcc2b534be6ff19d3d4876065`:

- Equipment slot icons (`slots/`), stat icons on dark (`stats/`) and light (`stats_on_light/`) backgrounds.
- `ocr_sets/`: the in-game set badges, used only as recognition templates and never shown. The official set icons above differ in frame and colour from the in-game badges, so recognition of some sets (for example Destruction) fails with them.

That repository has no root license or explicit artwork redistribution license; its availability does not establish permission to redistribute the art.

## Rebuilding

`manifest.json` records every file's source URL, SHA256 hash, byte count and size. `python analysis/import_ui_assets.py` validates the local images and regenerates it; add `--fetch` (and `--refresh heroes sets` to replace existing files) to download. `python analysis/import_official_filter_icons.py --fetch` rebuilds the filter icons. The previous Fribbels hero, set and filter icons are kept in `output/backup-2026-12-09-fribbels-assets/`.
