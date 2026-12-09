# Charts

![Charts](../previews/charts.jpg)

A chart is a figure first, then its parts.

- **A whole**: one bar, 24 high, its categories side by side with 2 px gaps, biggest first. Only the chosen category
  is in its colour; the others are steps of grey (#5A5A5A, #4D4D4D, #404040…). Its key underneath: the chosen
  category's swatch, name, value and share.
- **Categories as rows** (`.bands`): rows stepping black to grey, each with its name, value and share, and a thin
  (3 px) track showing its share. The chosen row's track is in its colour and its name Bold; the lit frame (`.lens`)
  slides to it. Tap a row to choose it.
- **A category's parts** (`.parts`, 6 high): greys from ink down, biggest first, with a key.
- **A figure above** (`.chart-total`) counts up.

## Colour

Categories take the order in [chapter 2](02-color.md) and keep their colour everywhere. Parts are greys. There's never
a second axis, a legend without a key, or colour without a word.

## Motion

From the touch: the figure counts from 225 ms; the bar's segments light from 315, 70 ms apart; the rows' tracks fill
from 390, 60 ms apart; all land together at 1200 (`Motion.chart(root, format)`).
