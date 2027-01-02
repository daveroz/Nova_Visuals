# Shape and space

## Shape

Corners are curved, and follow two rules:

> **1. One curve.** Every shape that stands on its own is 12 px round, whatever its size: a card, a filter and a switch
> alike. The same coin fits every corner on a page.
>
> **2. Inside another, a corner = the outer corner − the gap between them, and at most it halves**: 12, inside it 6,
> inside that 4, the least there is. What's inside is always less round than what holds it, and never sharp.

Never more than half the shape's short side, and always in px, never %, which would curve a wide shape and a small one
differently.

| Its own corner | |
|---|---|
| `--r`, 12 px | A card, a tile, a dialog, a chart's panel, a box to type in, a search, the filters, a switch's or strip's track, a result, a picture (`.pic`) |
| Half its height | A button, a pill, a tag |
| 0 | Small marks: a bar in a chart, a bill's tick, a status dot, a monogram, a small tag in a row |

There is no other size. Inside something round, what holds a shape decides its corner:

| The gap to the corner | In a card (12) | In a box in a card (6) |
|---|---|---|
| 0, it touches | 12, the card's | 6, the box's |
| 4 | 8 | 4 |
| 6 or more | 6, half the card's | 4, the least |

Up to half the corner, both curves share one centre and the space between them is even all the way round. Further in,
the curves no longer meet, but the inside one still has to be the tighter of the two: the same curve in both, a box at
12 in a card at 12, makes the space swell at the corners. So a switch is 12 on the page and 6 in a card, its chosen
piece 8 and 4. Only buttons stay pills wherever they stand.

Where the gaps on the two sides of a corner differ, the bigger one counts.

Where it comes from:

- **The formula** is the web's own: in W3C's [CSS Backgrounds and Borders](https://www.w3.org/TR/css-backgrounds-3/)
  the inner radius is the outer one minus the border between them, and zero when that is negative. Apple's
  [concentric corners](https://developer.apple.com/documentation/swiftui/concentricrectangle) are the container's
  radius minus the distance between the corners.
- **A least corner** is allowed by it: Apple's `concentric(minimum:)` takes one, for a shape so far in that the sum
  comes to zero. **Half the outer corner is Nova's own choice of it**; no standard names a number.
- **12 on its own, less inside** is what Apple calls a concentric shape with a fallback radius, and a pill is its
  capsule.
- **A group's inside corners** are the same half: they stand far from the outer corner, so they take the second rule's
  least. Nova's choice too.

- **Touching**: nothing to do. Every container cuts what reaches its corners (`overflow: clip`), so a chosen row, a
  picture or a block of colour there can't be sharp.
- **In a card**: a box, a switch, a list, a group or a picture has half the card's by itself. Nearer than that,
  `.nest` on what holds the shapes, with the gap: `<div class="card nest" style="--gap: 4px">` gives its children 8.
  Never write the number by hand.
- **A group**: parts of one thing (twelve months, a search's filters, a few facts under a text) stand 4 px apart as one
  shape. Its four outer corners are its own, 12; **every corner inside is half of that, 6** (6
  and 4 for a group in a card), so nothing in it is ever square. `.group` does it for any
  grid; the months and the filters are groups already. The last row is always full, its last part taking the room
  left, or a corner would be missing. Things that stand on their own (tiles, cards down a page) aren't a group: 12 to
  16 px apart, each with all its corners.
- **Checking**: `node tools/check-corners.js page.html` measures every painted shape on a page against what holds it
  and lists each corner that breaks the rule, with what it should be, and each curve that is neither 12, a pill's nor
  worked out by the rule.

On Android, `Theme.nested(outer, gap)` is the same rule, `Theme.INSIDE` (6) a box's corner in a card, and `Theme.cut(view)` has a card cut what's in it; `Theme.group(view)`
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

### Text in a card

One edge, and three gaps:

| | |
|---|---|
| **The edge**: text to the sides of its card, box, filter or tile | 16 px (`--pad`), further in than the corner is round, so the curve never crowds it |
| The same, where three or more stand side by side (a month, a fact of four) | 12 px (`--pad-s`, `.group.close`) |
| A name and its detail, a label and its value | 4 px (`--near`) |
| Two things in one card | 12 px (`--gap`) |
| A card's buttons, under what they're about | 16 px (`--pad`) |

What's closer belongs together, so the space inside a group is always smaller than the space round it. What matters
most stands first, at the top left. A card grows with its words rather than cut them; three lines or more are set at
1.5. Inside a card, set parts apart with space or a hairline before another box.

`node tools/check-text.js page.html` lists text under 11 px, text nearer than 12 to the edge of what holds it, and text that is
cut off.

This follows Apple's guidelines for [layout](https://developer.apple.com/design/human-interface-guidelines/layout) (group
with space, align, most important first), [type](https://developer.apple.com/design/human-interface-guidelines/typography) (11 at
least on a phone, no tight lines from three on) and [widgets](https://developer.apple.com/design/human-interface-guidelines/widgets)
(16 at the sides). That and the 4 and 12 are Nova's own.

The same gap means the same thing everywhere: check every tab against it, not by eye.

## Switch and strip cells

The cells stand in a track, 4 px inside it. A switch's share its width equally, so the chosen piece slides without
changing size; in a strip a longer word takes just the room it needs when it is chosen, in Demibold (`flex: 1 1 0;
padding: 0 12px`, its least width measured by `Nova.fit`), so no other word moves as the choice does; its piece takes each cell's width on the way.
Cells that don't fit stand closer (`.strip.close`, 6 px a side), then in 12 px (`.strip.tight`); more than fit even so scroll sideways. A switch whose words would wrap or not fit closes up
(`.seg.tight`). No switch is shorter or taller than another, whether it
holds years, months or currencies.

A screen reads top to bottom: kicker and title, the switch that changes what's shown, the figure, then the rows that
make it up. Keep to one column; on a tablet, centre it.
