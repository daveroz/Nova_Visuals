# 5 · Shape and space

## Corners

| Part | Radius |
|---|---|
| Card, tile, dialog | 22 |
| Widget | 28 |
| Converter's amount and results | 16 |
| Segmented track / pill | 14 / 11.6 |
| Control (button, input), today tile | 12 |
| Pills (Refresh, ALLOW) | capsule |
| Discs, the face, flags | circle |

Corners are plain rounded rectangles. A card's inner parts sit at the card's radius minus their inset.

## The page

A phone page (411 × 900 dp as drawn in the specimens):

- **Margins**: 18 at the sides. 18 below the status bar.
- **Head**: the face's disc (50) with 14 to the title; 22 below the head.
- **Sections**: 30 above a section heading, 12 below it, the heading 4 in from the card's edge.
- **Hints**: 10 below their group, 4 in.
- **Foot**: the tab bar (70 + the gesture inset) and 92 more, so the last card clears the floating pill.
- **Shades**: the top 20 below the status bar fades the page out under it; the bottom fades into the tab bar.

## Lists

- A row: 14 above and below, 18 in at the start, 16 at the end; icon 22 with 14 to the words; flags 32.
- Hairlines between rows: ice 7%, 0.7 thick, 18 in from each side. No hairline above the first row or below the last.
- Ends of rows: a value (then 6), a chevron (18), a check (20), or a small pill.

## Tiles

Two columns, 10 apart, 150 tall (a wide tile 128). Padding 18 (16 for widget tiles). Words at the top, the figure at
the bottom.

## Controls

- Segmented: 42 tall, 4 padding, the pill 4 in from the track.
- Tab bar: 70 tall, icons 26, 6 between icon and label.
- Touch targets at least 42 × 42 (segments), 44 for round buttons; rows are full width.

## Widgets

Widgets sit 16 apart on the home screen, their words starting 19.6 down, their corners 28. A widget's parts share
one grid: the Calendar's +, Saturday's tile and the events card end on one right edge, with equal 10 gaps between.
