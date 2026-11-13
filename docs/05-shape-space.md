# 5 · Shape and space

## Squircles

Nova's corners are **squircles**: continuous curves like iOS's, not circular arcs. A circular
corner jumps straight from a flat edge to a constant curve, and you can see the kink. A squircle
eases out of the edge, turns through a short arc and eases back in.

The recipe is Figma's corner smoothing at **60%**. Each corner takes 1.6 × its radius along both
edges, made of a cubic Bézier, a 36° arc and a cubic Bézier:

```
p        = (1 + s) · r                        s = 0.6
arc      = 90° · (1 − s)
arcLen   = sin(arc / 2) · r · √2
c        = r · tan((90° − arc) / 4) · cos(45° · s)
d        = c · tan(45° · s)
b        = (p − arcLen − c − d) / 3
a        = 2b
corner   = cubic (a,0) (a+b,0) (a+b+c,d) → arc r to (arcLen, arcLen) → cubic (d,c) (d,b+c) (d,a+b+c)
```

Implementations: `squirclePath()` in [`reference/android/Glass.kt`](../reference/android/Glass.kt)
and [`reference/web/squircle.js`](../reference/web/squircle.js) (an SVG path for `clip-path`).
In CSS, `corner-shape: squircle` with a border radius of about 1.6 × r is close enough.

**Capsules and circles stay round**: pills, chips, the tab bar, switches and bubbles.

## Radii

| Element | Radius (dp) |
|---|---|
| Card, panel | 16 (squircle) |
| Tile, small card | 14 |
| App icon (launcher) | 18 |
| Icon square (settings rows) | 9 |
| Picture inside glass | 10 |
| Sheet (bottom) | 26 |
| Pill, chip, tab bar, switch | capsule |
| Bubble | circle |

Inner radius = outer radius − margin, so a picture inside a card with a 6 dp margin is 10.

## Space

- A **4 dp** grid. Page margin **20**, card padding **16**, gap between cards **12**, gaps inside
  a card **8–14**.
- **Touch targets** are at least **44 dp**. Bubbles are 40–56 and pills 52 tall.
- The **floating tab bar** is 70 dp tall, 14 dp from the screen's edges (plus the system bar
  inset). Pages leave **104 dp** at their foot so their last line can scroll clear of it.
- **Values breathe**: at least 12 dp between a value and the next control.

## Depth

Nova has three layers. Content (cards) sits over the stage, floating things (tab bar, dock,
sheets, notices, menus) sit over content, and a dimmer (night at 55%) sits between content and a
dialog or menu. Shadows are soft and low (black 60%, 18–40 dp blur, offset down), there to lift
glass, not to outline it.
