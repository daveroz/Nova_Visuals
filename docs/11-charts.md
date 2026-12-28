# Charts

![Charts](../previews/charts.jpg)

A chart is a figure first, then its parts, on the near-black of a card (#12110F, or the app's own), never on ecru.

- **A whole**: one bar, 24 high, its categories side by side with 2 px gaps, biggest first. Only the chosen category
  is in its colour; the others are quiet warm greys (#6B655A, #5C574E, #4A463E…). Its key underneath: the chosen
  category's swatch, name, value and share.
- **Categories as rows** (`.bands`): rows in a card, each with its name, value and share, and a thin (3 px) track
  showing its share. The chosen row sits on a lighter ground (#22201D) and its track is in its colour; its name keeps
  its weight. Tap a row to choose it.
- **Velocity bars**, the stacked ones (`.ychart`, built by `Nova.ychart`): a year, a column a month.
  Each column's parts are stacked, each kind in its own colour, 2 px apart. 100% sits at 80% of
  the height and the track above it is a sienna zone (#C18B68), so a month past 100% shows how far. No line is drawn
  across the columns, at 100% or at 50: it would run into the thin lines that end their parts. An axis of ticks every 10%
  (longer at 0, 50 and 100, sienna above) and no figures, so the columns get the width and the chosen month's share, 11 px
  in the figures cut, is the one number on the plot. The months below are 11 px regular capitals with a tick each; the
  chart's heading is a regular label.
- **Single bars** (`Nova.bars`): one amount a column, in one colour, navy unless told otherwise. No parts and no
  track; the chosen column's amount is over it.
- **A ranking** (`.rank`, `Nova.ranking`): the single bars lying down, a bar 20 high a row, its name before it and its value after.
- **Above and below** (`Nova.diverge`): values either side of zero, lit from the zero line; olive over it, rust under it.
- **An area** (`Nova.area`): one thing over time, a smooth line. An amount that holds until it changes is a step line instead.
- **A stacked area** (`Nova.stackedArea`): a few things and their sum over time, each name beside its end.
- **Lines** (`Nova.lines`): a few things compared over time, 2 px, a soft glow of its own colour under each, each name at its end.
- **Step lines** (`Nova.lines` with `stepped`): amounts that hold until they change (a salary, a price). Each is level until
  the next, its corners eased by 4 px; the glow under it follows every step. What's to come is dotted, in clay.
- **A split bar** (`.split`, `Nova.split`): a whole in its parts, side by side, 24 high, with a key.
- **A ring** (`.ring-chart`, `Nova.ring`): the same whole, with its figure in the middle; four or five parts at most.
- **A scale** (`.scale`, `Nova.scale`): how much of a limit is used (a shutter's rated life, a budget, storage). A ruler across
  the card: a tick 1.5 wide for every 2%, 16 high, 24 at every 10%. The ones used are lit in the app's accent, brightest at
  0; the rest are quiet. A light line, 2.5 wide and 4 over and under the ticks, marks the value. Under it only 0, the middle
  and the limit, in labels. The figure stands over it at 34 with the share beside it, in words that don't repeat the limit.
  One limit, one value: for parts, use a split bar.
- **A category's parts** (`.parts`, 6 high): steps of stone from 300 down, biggest first, with a key.
- **A figure above** (`.chart-total`) counts up.

The columns are in [`tokens/nova.js`](../tokens/nova.js), the rest in [`tokens/charts.js`](../tokens/charts.js), loaded after it.

## The light

- **Bars are lit where they start** and go dark toward their value, where a thin line (1.5 px) of their own colour marks it.
  Each is one colour (`.lit-navy`, `.lit-olive`…): from a muted middle tone at the foot, never a pale one, to near black.
  Two colours never mix in a bar.
- **The light belongs to the axis**, never to a bar's length: draw one gradient along the whole axis and let each bar show
  its own stretch of it, so the same height is the same colour in every bar. In stacked bars each kind has its own, from
  the lowest it starts to the highest it reaches. A split bar and a ring have no axis: each part has its own light.
- **Nothing chosen lights up in a bar chart**: its value over it and its name in bold are enough.
- **Areas are dark, lit only at what's chosen**: a soft glow where the point or the month is, and nowhere else.
- **Nothing outshines the words.** All of them have about the same brightness, and the figures are the lightest thing on them.

## Colour

Categories take the order in [chapter 2](02-color.md) and keep their colour everywhere. Parts are steps of stone. No bar or line is ecru. The accent is never a category. There's never
a second axis, a legend without a key, or colour without a word.

## Motion

**Every chart starts with a flash**: it draws in at 2.05 times its brightness, is whole a little past
halfway, and settles to its own colours. Bars light up from the left, part after part, columns from the ground, and a line
as it is drawn (`Motion.ignite`, `Motion.grow`). It happens once, as the chart comes into view: one below the fold waits
until it is scrolled to.

**And at the same speed, in every app**, counted from the touch:

| A chart that comes in | Starts | Lands |
|---|---|---|
| with its page | 380 | 1200 |
| with a section just picked | 160 | 900 |
| as it is scrolled to | 0 | 700 |

A bar's parts start at most 80 ms apart, all within the first half; thin bars down a page at most 40 apart, all within
360. However many there are, they land together (`Motion.lightBar`, `Motion.lightRows`). The figure beside them counts
from 300 on a page and from 100 in a section.

A scale's light line slides from 0 to its value, the ticks lighting as it passes, from 380 to 1200.

Velocity columns grow from the bottom from 300, 30 ms apart, all landing at 1200, the chosen share rising into place as they land; the key and the months
arrive one after another as the page assembles (`Motion.columns(chart)`).
