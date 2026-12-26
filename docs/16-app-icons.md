# App icons

![App icons](../previews/app-icons.jpg)

The marks keep the clay of before 26 December 2026 until they are redrawn in burnt sienna.

One family, drawn the way the display is drawn:

1. **Black**, never a gradient. The object, not a scene.
2. **One line**: #F2F2F2, 3.2 dp, square ends, square corners. Circles where the object is round.
3. **One clay part** (#C18B68): the line under a figure, a lit window, a sweep.
4. **Nothing else**: no glow, no shine, no highlight. (Until December 2026 each mark had a small white point of light
   on a corner or a rim; it read as a speck on the phone, so it's gone.)
5. Inside the adaptive icon's **66 dp safe circle**; it reads at 40 px.

| App | Its object |
|---|---|
| Trip planner | a travel case, the clay line of the plan's total across it |
| SAB Monitor | a weather radar, its sweep in clay |
| LotoLab | a lab's flask with a lottery ball in clay inside: the draws, studied |
| Fuji Remote | a rangefinder camera, its viewfinder in clay |
| Worldly | three widget tiles, the fourth turned and in clay |
| Deco Launcher | a television, the chosen tile's line in clay |

## Making one

[`tools/app_icon.py`](../tools/app_icon.py) draws every icon from rectangles, rings, discs, polygons and outlines (closed
lines with sharp corners, for slanted sides) on the 108 dp grid:

```sh
python3 tools/app_icon.py sab res app/src/main/res        # adaptive layers, legacy icons, the themed silhouette
python3 tools/app_icon.py tv banner banner.png 320 180 "Deco"   # an Android TV banner
python3 tools/app_icon.py sheet icons/apps                 # all of them at 512
```

A new app's mark goes in `MARKS`: its line shapes and its clay shape.
