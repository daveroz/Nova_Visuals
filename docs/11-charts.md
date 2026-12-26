# Charts

![Charts](../previews/charts.jpg)

A chart is a figure first, then its parts, on the subtle black of a card (#12110F), never on ecru.

- **A whole**: one bar, 24 high, its categories side by side with 2 px gaps, biggest first. Only the chosen category
  is in its colour; the others are quiet warm greys (#6B655A, #5C574E, #4A463E…). Its key underneath: the chosen
  category's swatch, name, value and share.
- **Categories as rows** (`.bands`): rows in a card, each with its name, value and share, and a thin (3 px) track
  showing its share. The chosen row sits on a lighter ground (#22201D) and its track is in its colour; its name keeps
  its weight. Tap a row to choose it.
- **Velocity bars** (`.ychart`, built by `Nova.ychart`): a year, a column a month, after a car's velocity bar.
  Each column's parts are stacked and each is graded from its colour at the top to dark at the bottom
  (`linear-gradient(to top, dark, colour)`), 2 px apart. The line at 100% sits at 80% of the height; the track above
  it is a sienna zone (#C18B68), so a month past 100% shows how far. An axis of ticks every 10% (longer at 0, 50 and
  100, sienna above) and no figures, so the columns get the width and the chosen month's share, 10 px in the figures
  cut, is the one number on the plot. The columns are dim (45%); the chosen one, or one held, is bright. The months
  below are 10 px regular capitals with a tick each; the chart's heading is a regular label.
- **A category's parts** (`.parts`, 6 high): steps of stone from 300 down, biggest first, with a key.
- **A figure above** (`.chart-total`) counts up.

## Colour

Categories take the order in [chapter 2](02-color.md) and keep their colour everywhere. Parts are steps of stone. No bar or line is ecru. The accent is never a category. There's never
a second axis, a legend without a key, or colour without a word.

## Motion

From the touch: the figure counts from 225 ms; the bar's segments light from 315, 70 ms apart; the rows' tracks fill
from 390, 60 ms apart; all land together at 1200 (`Motion.chart(root, format)`). Velocity columns grow from the bottom
from 300, 30 ms apart, all landing at 1200, the chosen share rising into place as they land; the key and the months
arrive one after another as the page assembles (`Motion.columns(chart)`).
