# App icons

![App icons](../previews/app-icons.jpg)

One family, since 28 December 2026 (until then a white line on a coloured light):

1. **The app's own page**, one flat near black in [its ground's colour](02-color.md#an-apps-own-ground), a little lighter than in the app so it shows on
   a black home screen.
2. **Its picture's lines**, faint, growing thicker toward the bottom. Not inside the mark: a small part cut out of it is plain dark.
3. **One solid mark**, thick, no line drawing, with the app's own light across it: palest at the upper right, its accent, then
   its cool colour at the lower left.
4. **Centred by eye.** What sticks out (a strap, a handle) is long but weighs little, so the mark stands between its box's
   middle and its weight's.
5. **Nothing else**: the object, not a scene; no glow or shine on the mark.
6. Inside the adaptive icon's **66 dp safe circle**; it reads at 40 px.

| App | Its object | Its page | Its light |
|---|---|---|---|
| BudgetWise | a wallet, a bill in it | teal #0A1E1E | #F4C79C, #C9713F, #55858C |
| Deco Launcher | a television, the music's wave of squares on its screen | olive #12130B | #F3F3EE, #B4B8B4, #747A62 |
| Fuji Remote | a lens's aperture, six blades round their opening | wine #1A0D12 | #F0EFE0, #A3A98C, #8F5F66 |
| LotoLab | a four-leaf clover, leaning a little, for luck | violet #12101D | #F6E9D2, #BFA278, #7468A8 |
| SAB Monitor | a weather radar, its beam solid from the middle to the rim | black #0B0D0D | #F0D3CD, #B5766F, #5F8C8A |
| Trip planner | a carry-on, crossed by the curve of the earth | navy #0B1424 | #F6E6BC, #C89A45, #4F8794 |
| Worldly | its widgets: three tiles, the fourth turned | taupe #1B1411 | #F4C79C, #C9713F, #55858C |

Each draws its own with `tools/icon.py` in its repository (`scripts/icon.py` in SAB Monitor's and LotoLab's, `assets/make_icon.py` in Fuji Remote's and the Deco launcher's); start a new one from any of them.

## Making one

[`tools/app_icon.py`](../tools/app_icon.py) is the Deco launcher's, to start a new one from: change its colours and `mark()`, on the 108 dp grid.

```sh
python3 tools/app_icon.py path/to/project                      # adaptive layers, the themed silhouette, a 512 px picture in docs/
python3 tools/app_icon.py path/to/project banner <font file>   # an Android TV banner: the mark, and the name beside it
python3 tools/app_icon.py icon.png                             # one 512 px picture
```

A TV banner is the same page and mark with the app's name beside it, in sentence case.
