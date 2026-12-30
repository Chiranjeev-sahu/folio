The seven blocks in `public/assets/blocks/` are Blender renders (`pip install bpy`, Python 3.13). They are the seven Soma cube pieces, so every shape uses the same 27 cells.

- `solve.py` works out how the pieces fill each shape and writes `fig.json`.
- `blocks.py` draws them. Set `D` to this folder, `OUT` to an output folder and `JOBS` to a list such as `still:stairs`, `move:stairs:cube:12:3` or `drop:stairs:14:5`. `W` and `SPP` set size and quality.
- Animation frames go in `lo/`, large stills in `hi/`, the About close-up in `hi/close/`.
- `node scripts/blocks/convert.cjs <that folder>` turns them into the WebP files.

`zig2` is the pyramid and `tower2` the tower. `src/data/figures.ts` says which project each shape belongs to.
