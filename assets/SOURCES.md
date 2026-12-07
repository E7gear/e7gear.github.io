# Epic Seven UI artwork sources

This bundle contains unchanged PNG files from [Fribbels Epic 7 Optimizer](https://github.com/fribbels/Fribbels-Epic-7-Optimizer), pinned to commit [`4e2f6a04041ee20dcc2b534be6ff19d3d4876065`](https://github.com/fribbels/Fribbels-Epic-7-Optimizer/tree/4e2f6a04041ee20dcc2b534be6ff19d3d4876065).

- Hero icons use the original 112 × 112 `data/cachedimages/{hero code}_s.png` from the [pinned optimizer image directory](https://github.com/RexQian/Fribbels-Epic-7-Optimizer/tree/4e2f6a04041ee20dcc2b534be6ff19d3d4876065/data/cachedimages). The two released registry additions use Smilegate's square icons. Korean and English names resolve to the same hero code.
- Equipment slots and set icons: `app/assets/gear*.png` and `app/assets/set*.png`.
- Stat icons on a dark background: Fribbels `app/assets/stat*_dt.png` (local `stats/`).
- Stat icons on a light background: Fribbels `app/assets/stat*dark.png` (local `stats_on_light/`).
- Original icon mapping: [app/js/lib/assets.js](https://github.com/fribbels/Fribbels-Epic-7-Optimizer/blob/4e2f6a04041ee20dcc2b534be6ff19d3d4876065/app/js/lib/assets.js).

`manifest.json` records every source URL, SHA256 hash, byte count, and image size. `analysis/import_ui_assets.py --fetch` downloads missing pinned files; running the script without `--fetch` verifies local images and regenerates the manifest.

At this commit the repository does not contain a root license file or an explicit game artwork redistribution license. `data/py/LICENSE`, `app/main.prod.js.LICENSE.txt`, and the bundled font licenses apply to their separate components; they have not been treated as permission for this artwork. Epic Seven game artwork belongs to its respective game rights holders, including Smilegate / Super Creative. Public availability of the repository alone does not establish permission to redistribute the game artwork.

The current manifest includes 393 square hero icons, 24 set icons, 6 equipment slot icons, and 11 stat icons in each of two color variants.

## Earlier banner import (2026-10-23)

`analysis/optimizer-portrait-sources.json` records the original landscape banner import for 391 codes. The current square icons and their hashes are recorded in `manifest.json`.
