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
| BudgetWise | a wallet, its snap a coin | navy, with sienna |
| Trip planner | a travel case, the line of the plan's total across it | amber |
| SAB Monitor | a weather radar and its sweep | teal |
| LotoLab | a lab's flask with a lottery ball inside: the draws, studied | purple |
| Fuji Remote | a rangefinder camera, its viewfinder solid | green |
| Worldly | three widget tiles, the fourth turned and solid | red |
| Deco Launcher | a television, the chosen tile's line on its screen | steel |

## Making one

[`tools/app_icon.py`](../tools/app_icon.py) draws every icon from rectangles, rings, discs, polygons and outlines (closed
lines with sharp corners, for slanted sides) on the 108 dp grid:

```sh
python3 tools/app_icon.py sab res app/src/main/res        # adaptive layers, legacy icons, the themed silhouette
python3 tools/app_icon.py tv banner banner.png 320 180 "Deco"   # an Android TV banner
python3 tools/app_icon.py sheet icons/apps                 # all of them at 512
```

A new app's mark goes in `MARKS`, its line shapes and its solid shape, and its five colors in `GROUNDS`.
