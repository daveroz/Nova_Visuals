# App icons

![App icons](../previews/app-icons.jpg)

One family, drawn the way the display is drawn:

1. **Black**, never a gradient. The object, not a scene.
2. **One line**: #F2F2F2, 3.2 dp, square ends, square corners. Circles where the object is round.
3. **One clay part** (#C18B68): the line under a figure, a lit window, a sweep.
4. **One white point** with a small glow, on a corner or a rim, where a running light would be.
5. Inside the adaptive icon's **66 dp safe circle**; it reads at 40 px.

| App | Its object |
|---|---|
| Trip planner | a travel case, the clay line of the plan's total across it |
| SAB Monitor | a weather radar, its sweep in clay, the point a rain cell just found |
| LotoLab | a lottery ball, its seven underlined in clay as balls underline numbers |
| Fuji Remote | a rangefinder camera, its viewfinder lit |
| Worldly | three widget tiles, the fourth turned and lit |
| Deco Launcher | a television, the chosen tile's line lit |

## Making one

[`tools/app_icon.py`](../tools/app_icon.py) draws every icon from rectangles, rings and polygons on the 108 dp grid:

```sh
python3 tools/app_icon.py sab res app/src/main/res        # adaptive layers, legacy icons, the themed silhouette
python3 tools/app_icon.py tv banner banner.png 320 180 "Deco"   # an Android TV banner
python3 tools/app_icon.py sheet icons/apps                 # all of them at 512
```

A new app's mark goes in `MARKS`: its line shapes, its clay shape and where the point is.
