# Shape and space

## Shape

Corners are curved, and follow two rules:

> **1. One curve.** Every shape that stands on its own is 16 px round, whatever its size: a card, a filter and a switch
> alike. The same coin fits every corner on a page.
>
> **2. Inside another, a corner = the outer corner − the gap between them**, and never less than 4 px (`--least`), so it
> gets tighter with the gap but never turns sharp.

Never more than half the shape's short side, and always in px, never %, which would curve a wide shape and a small one
differently.

| Its own corner | |
|---|---|
| `--r`, 16 px | A card, a tile, a dialog, the display, a chart's panel, a box to type in, a search, the filters, a switch's or strip's track, a result, a list inside a dialog |
| Half its height | A button, a pill, a tag |
| `--least`, 4 px | A picture or a block of colour (`.pic`) |
| 0 | Small marks: a bar in a chart, a bill's tick, a status dot, a monogram, a small tag in a row |

There is no other size. Inside something round, what holds a shape decides its corner, so both curves share one centre
and the space between them is even all the way round:

| The gap to the corner | The corner |
|---|---|
| 0, it touches | 16, that of what holds it |
| 1 to 12 | 16 less the gap: 12 for a switch's chosen piece, 4 in; 8 for a box 8 in |
| 13 to 15 | 4, the smallest |
| 16 or more | the shape's own, from the table above: the curves are too far apart to clash |

Nearer than 16, this wins over the shape's own corner: a box at 16 round, 8 px in, would leave more room at the corner
than along the sides. Only buttons stay pills wherever they stand.

Where the gaps on the two sides of a corner differ, the bigger one counts.

- **Touching**: nothing to do. Every container cuts what reaches its corners (`overflow: clip`), so a chosen row, a
  picture or a block of colour there can't be sharp.
- **Any other gap**: `.nest` on what holds the shapes, with the gap:
  `<div class="card nest" style="--gap: 8px">` gives its children 8, and at 16 their own. Never write the number by hand.
- **A group**: parts of one thing (twelve months, a search's filters, a few facts under a text) stand 4 px apart as one
  shape. Only the group's four outer corners curve, 16; **every corner inside is straight**. `.group` does it for any
  grid; the months and the filters are groups already. The last row is always full, its last part taking the room
  left, or a corner would be missing. Things that stand on their own (tiles, cards down a page) aren't a group: 12 to
  16 px apart, each with all its corners.
- **Checking**: `node tools/check-corners.js page.html` measures every painted shape on a page against what holds it
  and lists each corner that breaks the rule, with what it should be, and each curve that is neither 16, a pill's nor
  worked out by the rule.

On Android, `Theme.nested(outer, gap, own)` is the same rule, and `Theme.cut(view)` has a card cut what's in it; `Theme.group(view)`
makes a group of what a layout holds.

Buttons are round:

- **Icon buttons**, 44 px, a disc on the ground (#1B1A17, no ring); held, it lightens, and a light runs once round
  its edge.
- **Buttons with words** are pills, the floating action's shape: their ends half their height round (22 at 44).
  Only the shape: each keeps its own ground or ink and its type.
- **Pills**: the floating action (once a page, over the tab bar) and small tags.

## Space

| | |
|---|---|
| Page margin | 16 px on a phone, up to 24 |
| Column | at most 440 px, centred |
| The head to the first block | 20 px |
| Between any two blocks down a page (a switch, a card, a chart) | 16 px (`--block`) |
| A section's title | 32 px under what's above it (none right under the head), 12 px over its block |
| A note under its card | 12 px |
| Inside a block (tiles, buttons, fields) | 12 px (`--gap`) |
| Touch target | 44 px at least |
| Every switch and strip | 44 px tall, 14 px type |
| A search | 44 px tall, its filters 8 px under it, one group |
| Row | 56 px at least, padded 12 × 16 |
| Tab bar | 72 px, plus the phone's inset |

The same gap means the same thing everywhere: check every tab against it, not by eye.

## Switch and strip cells

The cells stand in a track, 4 px inside it. A switch's share its width equally, so the chosen piece slides without
changing size; in a strip a longer word takes just the room it needs (`flex: 1 1 0; min-width: max-content;
padding: 0 12px`) and more cells than fit scroll sideways. A switch whose words would wrap or not fit closes up
(`.seg.tight`). No switch is shorter or taller than another, whether it
holds years, months or currencies.

A screen reads top to bottom: kicker and title, the switch that changes what's shown, the figure, then the rows that
make it up. Keep to one column; on a tablet, centre it.
