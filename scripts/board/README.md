The patch board pictures in `public/assets/board/` are Blender renders (`pip install bpy`, Python 3.13).

- `patch.py` draws the board and each project's cables. `SETS` picks projects, `LAST=1` draws only the finished still, `W`, `H` and `SPP` set size and quality.
- `your_stack.py`, `loose.py` and `detail.py` draw the contact, 404 and About close-ups.
- Every script reads `D` (a folder holding `common.py` and `mona.ttf`, Mona Sans at weight 600) and writes to `OUT`. Stills go in `hi2/`, the ten-frame sequences (`N=10`) in `lo2/`.
- `node scripts/board/convert.cjs <that folder>` turns them into the WebP files.

The cable colour is `col` near the top of each file. The cable paths in `src/data/patches.ts` come from the `.json` files `patch.py` writes.
