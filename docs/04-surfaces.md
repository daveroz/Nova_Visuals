# Surfaces and lines

There are no materials in Nova, only black, flat greys and 1 px lines.

- **The page** is #000.
- **A card** is #111, square, with no line round it. Rows inside it are divided by #262626 hairlines that stop 16 px
  short of each side.
- **A well** (an input) is #0A0A0A with a #333 line; focused, its line turns clay.
- **A frame** is a 1 px #4D4D4D line round a readout. The start-up traces it ([chapter 8](08-display.md)).
- **The lit frame** marks what's chosen: #B2B2B2, 1 px, over a 6% white fill. In a switch it slides to the choice; in
  a strip it moves to the chip; in a chart's rows it slides to the chosen row.
- **Cells** step from black to grey (#141414 → #1F1F1F) across a switch or a strip.
- **Pressed**, a card or row goes to #181818; a button's fill dims.

No shadows, no blur, no gradients except the running light; the one shadow is the floating pill's, a soft black that
lifts it off what scrolls under it. Nothing is translucent except the lit fill and a dialog's dim (black at 72%).
