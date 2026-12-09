# 4 · Materials

![Materials](../previews/materials.jpg)

Glass on black reads by the light it catches. Every Nova surface is one of these.

## The room

Pure black (#000). No gradient, no haze, no grain. Pages, the converter's dimmed backdrop and the widgets'
surroundings are all the same room.

## Glass (cards, tiles, dialogs, widgets)

From the back to the front (`Stage.java`, `.card` in `nova.css`):

1. **Fill**: #090B12 at the card's opacity (96% app, 84% widget, 98% picker, 97% converter), warming to the right
   into 9% of the light's `deep`.
2. **Key glow**: 3% of the key, a radial at the right edge (96%, 22%).
3. **Sheen**: white 5.9% fading over the top 44 dp.
4. **Frost**: ice 5.5% pooled at the top left (10%, 8%), and a fine grain (fractal noise at about 3%).
5. **Reflection**: a 3.5% band of the room's light, a parallelogram slanting across the top right
   (`Optics.reflection`: from 0.6 of the width, 0.18 wide, falling 0.62 of the height).
6. **Rim**: a 1 dp hairline of ice: 13% all round, rising to 50% at the top-left corner, fading over seven radii. A
   blurred slope 2.6 dp wide at 13% softens it.
7. **Bevel**: the glass's other face, a line 2.5 dp inside at 3.5%, brighter (16%) near the light.
8. **Glint** (`Optics.glint`): where the top-left bend faces the light, at 54° round the corner: a small white core,
   an icy halo (0.4 r), a streak along the tangent (±0.62 r), short rays, and a prism in the rim: cyan #7CD6FF just
   outside, amber #FFA860 just inside.

No drop shadows. Glass on black has nothing to cast on.

| Glass | Opacity | Radius | Note |
|---|---|---|---|
| App card | 96% | 22 | Lists, inputs. |
| Tile | 96% | 22 | Two to a row, 150 tall. |
| Lifted tile | | 22 | A lighter grey glass (#30353F → #22262E): the one that stands out in a row. |
| Dialog / picker | 98% | 22 | Over the dimmed screen (black 60%). |
| Widget | 84% | 28 | The home screen shows faintly through. |

## Rims on controls

Buttons, discs, rings and the tab bar draw a rim of their own (`Theme.glassEdge`): a 135° gradient in one colour, its
strength along the edge at {0, .2, .35, .5, .65, .8, 1}, with a bevel line inside at 35% of it.

| Rim | Colour | Strength |
|---|---|---|
| Dark | ice + 10% line | .27 .2 .06 .03 .06 .13 .15 |
| Lit | key → #FFF8EE 60% | .8 .66 .36 .28 .34 .5 .56 |
| Ring (the face's disc) | ice | .75 .55 .28 .2 .26 .42 .5 |
| Bar | ice | .55 .46 .3 .24 .28 .36 .4 |

## Solid parts

- **Discs**: #1E222A with a gradient and an ice 12% line. Icon discs (42), the face's disc (50), swap.
- **The segmented pill**: #2C313B → #22262E, its top edge ice 20% → 5%, a shadow 40% blurred 4 offset 1.5.
- **Wells**: #111520 → #080A10 with an ice 16% line; active, key 18% → 10% with a key 60% edge.
- **The light pill**: #EEF2F7, ink #0B0D12, elevation 10. One per page.

## The frosted bar

The tab bar is the one see-through surface in the app: the page blurs through it (22 dp), under #14171E at 74%, a
white 5% sheen in its top 60%, and a 0.8 dp hairline of ice 11% along its top. No grain.

## Lamps

The Sound widget's wall is made of square lamps in the light: a `hot` core, the `key` body, the `deep` shade
blooming into the gaps; unlit lamps stay faintly visible. A lamp is the only thing in Nova that glows.

## Chrome

Polished silver for big figures (see [typography](03-typography.md)). Metal is never used for surfaces.
