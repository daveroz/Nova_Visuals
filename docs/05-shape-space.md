# Shape and space

## Shape

Corners are square: cards, boxes, switches, strips, tiles, dialogs, bars. Buttons are round:

- **Icon buttons**, 44 px, a disc on the ground (#171717, no ring); held, it lightens, and a light runs once round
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
| Every switch and strip | 44 px tall, 12 px type |
| Row | 56 px at least, padded 12 × 16 |
| Tab bar | 72 px, plus the phone's inset |

The same gap means the same thing everywhere: check every tab against it, not by eye.

## Switch and strip cells

Every cell shares the width equally, and a longer word takes just the room it needs
(`flex: 1 1 0; min-width: max-content; padding: 0 8px`). More cells than fit scroll sideways. A switch whose words
would wrap or not fit closes up its letters (`.seg.tight`). No switch is shorter or taller than another, whether it
holds years, months or currencies.

A screen reads top to bottom: kicker and title, the switch that changes what's shown, the figure, then the rows that
make it up. Keep to one column; on a tablet, centre it.
