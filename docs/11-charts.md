# Charts

![Charts](../previews/charts.jpg)

A chart is a figure first, then its parts, on the near-black of a card (#12110F, or the app's own), never on ecru.

- **A whole** (`.split`, `Nova.split`): one bar, 24 high (16 in an app's lead card), its parts side by side with 2 px gaps, each in its
  own colour, lit from its left and ended by its line. Its key underneath: a swatch, name, value and share for each, or for the
  chosen one where the rest are listed as rows. Categories keep their order; other parts go biggest first.
- **Categories as rows** (`.bands`): rows in a card, each with its name, value and share, and a thin (3 px) track
  showing its share. The chosen row sits on a lighter ground (#22201D) and its track is in its colour; its name keeps
  its weight. Tap a row to choose it.
- **Velocity bars**, the stacked ones (`.ychart`, built by `Nova.ychart`): a year, a column a month.
  Each column's parts are stacked, each kind in its own colour, 2 px apart. 100% sits at 80% of
  the height and the track above it is a sienna zone (#C18B68), so a month past 100% shows how far. No line is drawn
  across the columns, at 100% or at 50: it would run into the thin lines that end their parts. An axis of ticks every 10%
  (longer at 0, 50 and 100, sienna above) and no figures, so the columns get the width and the chosen month's share, 11 px
  in the figures cut, is the one number on the plot. The months below are 11 px regular with a tick each; the
  chart's heading is a regular label.
- **Single bars** (`Nova.bars`): one amount a column, in one colour, navy unless told otherwise. No parts and no
  track; the chosen column's amount is over it.
- **A ranking** (`.rank`, `Nova.ranking`): the single bars lying down, a bar 20 high a row, its name before it and its value after.
- **Above and below** (`Nova.diverge`): values either side of zero, lit from the zero line; olive over it, rust under it.
- **An area** (`Nova.area`): one thing over time, a smooth line, the chosen point a dot. An amount that holds until it changes is a step line instead.
- **A stacked area** (`Nova.stackedArea`): a few things and their sum over time, each with its line, 1.5 px, and its name beside its end. A dashed line at the chosen month.
- **Lines** (`Nova.lines`): a few things compared over time, 2 px, each name at its end, a dashed line at the chosen month.
- **Step lines** (`Nova.lines` with `stepped`): amounts that hold until they change (a salary, a price). Each is level until
  the next, its corners eased by 4 px; the light under it follows every step. What's to come is dotted, in clay.
- **A ring** (`.ring-chart`, `Nova.ring`): the same whole, with its figure in the middle; four or five parts at most. Each part is lit as a bar is, clockwise from
  where it starts to its line. The gaps are straight, 2 px at the rim and inside alike.
- **A scale** (`.scale`, `Nova.scale`): how much of a limit is used (a shutter's rated life, a budget, storage). A ruler across
  the card: a tick 1.5 wide for every 2%, 16 high, 24 at every 10%. The ones used are lit in the app's accent, brightest at
  0; the rest are quiet. A light line, 2.5 wide and 4 over and under the ticks, marks the value. Under it only 0, the middle
  and the limit, in labels. The figure stands over it at 34 with the share beside it, in words that don't repeat the limit.
  One limit, one value: for parts, use a split bar.
- **A category's parts** (`.parts`, 6 high): steps of stone from 300 down, biggest first, with a key.
- **A figure above** (`.chart-total`) rolls in, digit by digit ([chapter 9](09-motion.md#numbers-that-roll)).

The columns are in [`tokens/nova.js`](../tokens/nova.js), the rest in [`tokens/charts.js`](../tokens/charts.js), loaded after it.

## The light

- **Bars are lit where they start** and go dark toward their value, where a thin line (1.5 px) of their own colour marks it.
  Each is one colour (`.lit-navy`, `.lit-olive`…): the family's chart colour where it starts, down to near black. Columns are
  lit from the foot, bars lying down from their left. Two colours never mix in a bar.
- **A sprayed grain lies in the light**, as on the silk ([chapter 19](19-silk.md)): it moves the light along the bar's own steps, so it is
  always the bar's colour, and only its brightest specks reach soft yellow. Never black specks, never white ones.
- **Bars hold still.** The light and its grain are painted once, at the bar's very size, and again only when its size or colour
  changes (`Nova.grain`; so are the lines' and the ring's). No silk moves in a bar: it was tried, and it drew the eye from the figures.
- **Under a line the light is at the line**, thickest there, and its grain scatters away below: ever fewer specks of the same colour, never
  a darker one, until only the card is left. It thins fast at first and then ever more slowly, so its end can't be told: 130 px down under one line, 66
  under each of several, and to the foot of its band in a stacked area, never past the axis. It stops at the next line under it, so two colours never mix, and where
  two lines cross one light turns into the other speck by speck, never at an edge.
- **Thin bars are flat**: 8 px in a card, 4 in a row, in the same colours, with no light and no grain.
- **The light belongs to the axis**, never to a bar's length: draw one gradient along the whole axis and let each bar show
  its own stretch of it, so the same height is the same colour in every bar. In stacked bars each kind has its own, from
  the lowest it starts to the highest it reaches. A split bar and a ring have no axis: each part has its own light, along its whole length.
- **Nothing chosen lights up in a bar chart**: its value over it and its name in Demibold are enough.
- **Under a line the light gathers at what's chosen**, the point or the dashed line: it is brightest there, in the same grain and the same
  colour, a little toward soft yellow, and quieter to either side.
- **Nothing outshines the words.** All of them have about the same brightness, and the figures are the lightest thing on them.
- **So: solid shapes are lit where they start; lines scatter their light below them.**

## Colour

A chart's colours are the families **halfway to vivid**: muted ones went grey beside the silk, and vivid ones outshone the figures
([the table](02-color.md#categories-and-parts)). Categories take the order in [chapter 2](02-color.md) and keep their colour everywhere. Parts are steps of stone. No bar or line is ecru. The accent is never a category. There's never
a second axis, a legend without a key, or colour without a word.

## Motion

**Every chart opens in its own colours**: it is whole a little past halfway, and rests. No flash: nothing is ever brighter than
it will be. Bars open from the left, part after part, columns from the ground, and a line
as it is drawn (`Motion.ignite`, `Motion.grow`). It happens once, as the chart comes into view: one below the fold waits
until it is scrolled to.

**And at the same speed, in every app**, counted from the touch:

| A chart that comes in | Starts | Lands |
|---|---|---|
| with its page | 380 | 1200 |
| with a section just picked | 160 | 900 |
| as it is scrolled to | 0 | 700 |

A bar's parts start at most 80 ms apart, all within the first half; thin bars down a page at most 40 apart, all within
360. However many there are, they land together (`Motion.lightBar`, `Motion.lightRows`). The figure beside them rolls in
from 300 on a page and from 100 in a section.

A scale's light line slides from 0 to its value, the ticks lighting as it passes, from 380 to 1200.

Velocity columns grow from the bottom from 300, 30 ms apart, all landing at 1200, the chosen share rising into place as they land; the key and the months
arrive one after another as the page assembles (`Motion.columns(chart)`).
