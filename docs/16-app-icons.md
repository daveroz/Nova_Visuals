# App icons

![App icons](../previews/app-icons.jpg)

Redrawn on 26 December 2026: a white line on a colored light, where it was ecru and burnt sienna on black.

One family:

1. **The cards' light**, one shape in every icon: a dark corner at the upper left, the light coming in from the upper
   right with a soft edge, a lower light under it. Only the colors change, one set for each app (`GROUNDS`).
2. **One line**: white (#FFFFFF), 3.2 dp, square ends, square corners. Circles where the object is round.
3. **One solid part**, white too: a coin, a ball, a lit window.
4. **Nothing else**: the object, not a scene; no glow or shine on the mark. (Until December 2026 each mark had a small white point of light
   on a corner or a rim; it read as a speck on the phone, so it's gone.)
5. **Icons alone** may be a little richer than [chapter 2](02-color.md)'s palette and use white: they stand among other
   apps' icons, not on a Nova page. Cards, charts and text keep to the palette, and text stays ecru.
6. Inside the adaptive icon's **66 dp safe circle**; it reads at 40 px.

| App | Its object | Its light |
|---|---|---|
| Deco Launcher | a television, the chosen tile's line on its screen | steel |

## An app with a ground of its own

Since 28 December 2026 an app that has left black for [its own ground](02-color.md#an-apps-own-ground) wears it on its
icon too, instead of the family's light and white line:

1. **Its page**, one flat near black, a little lighter than in the app so it shows on a black home screen.
2. **Its picture's lines**, faint, growing thicker toward the bottom.
3. **One solid mark**, thick, no line drawing, with the app's own light across it: palest at the upper right, its accent, then
   its cool colour at the lower left.
4. **Centred by eye.** What sticks out (a strap, a handle) is long but weighs little, so the mark stands between its box's
   middle and its weight's.
5. Rules 4 and 6 above hold: the object alone, in the safe circle, clear at 40 px.

| App | Its object | Its page | Its light |
|---|---|---|---|
| BudgetWise | a wallet, a bill in it | teal #0A1E1E | #F4C79C, #C9713F, #55858C |
| Fuji Remote | a lens's aperture, six blades round their opening | wine #1A0D12 | #F0EFE0, #A3A98C, #8F5F66 |
| LotoLab | a four-leaf clover, leaning a little, for luck | violet #12101D | #F6E9D2, #BFA278, #7468A8 |
| SAB Monitor | a weather radar, its beam solid from the middle to the rim | black #0B0D0D | #F0D3CD, #B5766F, #5F8C8A |
| Trip planner | a carry-on, crossed by the curve of the earth | navy #0B1424 | #F6E6BC, #C89A45, #4F8794 |
| Worldly | its widgets: three tiles, the fourth turned | taupe #1B1411 | #F4C79C, #C9713F, #55858C |

Each draws its own with `tools/icon.py` in its repository (`scripts/icon.py` in SAB Monitor's and LotoLab's, `assets/make_icon.py` in Fuji Remote's); start a new one from any of them.

## Making one

[`tools/app_icon.py`](../tools/app_icon.py) draws the family's icons from rectangles, rings, discs, polygons and outlines (closed
lines with sharp corners, for slanted sides) on the 108 dp grid:

```sh
python3 tools/app_icon.py tv res app/src/main/res         # adaptive layers, legacy icons, the themed silhouette
python3 tools/app_icon.py tv banner banner.png 320 180 "Deco"   # an Android TV banner
python3 tools/app_icon.py sheet icons/apps                 # the family at 512
```

A new app's mark goes in `MARKS`, its line shapes and its solid shape, and its five colors in `GROUNDS`.
