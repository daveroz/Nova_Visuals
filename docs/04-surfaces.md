# Surfaces and lines

There are no materials in Nova, only black, flat warm steps up from it, and one colour for an open section's total. A thing is told apart by the ground it
sits on.

> **No borders.** Nothing is grouped, chosen or picked out by a line round it, whole or dashed: not a card, a readout, a tag, a
> picture, a box being typed in, or a place for something new. To group, give the things one ground or stand them 4 px
> apart (`.group`); to pick one out, fill it or lighten it.
>
> **Lines are guides.** A line runs one way and leads the eye: the hairline between rows, a chart's axis and levels, the
> sienna lines beside a unit, a progress line. If it closes into a box, it is a border.
>
> One exception, for access: whoever moves by keyboard sees a line round what has the focus. Touch never shows it.

`node tools/check-lines.js page.html` lists every shape with a line round it.

- **The page** is #000.
- **A card** is #12110F, its corners 12 px round, with no line round it. Rows inside it are divided by #2A2824 hairlines that stop 16 px
  short of each side.
- **The ground** (#1B1A17) is under whatever can be tapped: a button, the track of a switch or a strip, a round button's disc, a result, a tag, the tile that adds one. Held, it lightens to #36332D.
- **Chosen** is filled: in a switch by a warm grey piece (#4A463E; burnt sienna in a page's leading switch) that slides
  to the next choice, in a strip by burnt sienna (#8B5333) that fades over, the word ecru at the same weight. Both take 320 ms.
- **The page's total** sits on a card as any other; an open section's wears its colour (`.tone-*`). The tab bar is the
  card's #12110F.
- **#36332D** is the ground of a button while held. A small square tag in a row and a bill's
  empty tick sit on it too, as a card's #12110F hides the ground. The open one of a list of cards (a saved trip), a
  chosen chart row and a list inside a dialog sit on #22201D .
- **A box to type in** (`.well`) is #22201D, a step lighter than a button, its corners 12 px round, 6 in a card. While typing, the
  box lightens to #36332D and its caret is clay, so that ground always means "you are typing here". A box
  that is only tapped (a count with − and +, a picker that opens a list) stays as it is.
- **A search** (`.find`) and the filters under it (`.filters`) sit on the page, so they are a card's #12110F; a filter
  that is set is filled in warm grey. Being typed in, the search lightens to #36332D too and its glass turns clay.
- **The display's readouts** sit on the ground (#1B1A17). The start-up's light still runs round them once, and fades ([chapter 8](08-display.md)).
- **Pressed**, a card or row goes to #1B1A17; a button's ground lightens to #36332D.

No shadows, no blur, no glow (a card has no coloured corner), and no gradients except the running light and a
chart's own light; the one shadow is the floating pill's, a soft black that lifts it off what scrolls under it.
Nothing is translucent except a dialog's dim (black at 72%).
