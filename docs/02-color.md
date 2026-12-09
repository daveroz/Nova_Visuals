# Colour

![Colour](../previews/palette.jpg)

## The greys

| Token | Hex | Use |
|---|---|---|
| `bg` | #000000 | The page, the tab bar, the display's surround |
| `sunk` | #0A0A0A | A well (an input), a sunk area |
| `card` | #111111 | Cards, the display, a dialog |
| `press` | #181818 | A card or row while pressed |
| `div` | #262626 | Hairlines between rows |
| `edge` | #333333 | A card's or button's 1 px line where one is needed; the tab bar's top line |
| `ring` | #4D4D4D | Readout frames, a round button's ring, an off dot |
| `tick` | #737373 | Axis ticks, a disabled word, a quiet icon |
| `label` | #8F8F8F | Kickers, labels, hints |
| `soft` | #B2B2B2 | Details, section names, icons; the lit frame |
| `ink` | #F2F2F2 | Names, values, titles, figures |

Steps of grey say how far forward a thing is. Cells in a switch or a strip step from #141414 to #1F1F1F (or further,
#121212 to #262626 for six) from the first to the last, so a row of choices reads as one piece.

## The accent

**Clay #C18B68.** It marks what's chosen (a switch's word, a strip's chip, a tab's light), draws the line under the
display's figure, and is the first category in a chart. It's warm and quiet against the greys; used in one place on a
screen it's enough.

The lit fill is white at 6% (#FFFFFF0F) under the lit frame.

## Signals

| Token | Hex | Means |
|---|---|---|
| `ok` | #AAA58C (sage) | Fine: a station reporting, a rate that's fresh |
| `warn` | #C18B68 (clay) | Needs a look: always with an icon and a word |

There's no red and no green. A signal is never colour alone: a dot is followed by its word ("Reporting", "Needs a
look"), an alert by an icon.

## Categories and parts

A chart colours only what's chosen; the rest are greys. When categories need their own colours (a legend, a key):

| | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Categories | #C18B68 | #718096 | #AAA58C | #D6C3A5 | #A96C49 | #847773 |
| Parts (of one category) | #F2F2F2 | #B2B2B2 | #737373 | #5A5A5A | | |

Assign categories in this order and keep a category's colour wherever it appears. A seventh folds into "Other"
(#404040). A category's parts are greys, biggest first.

## The light

When light runs (the tab bar's glide, the page's sweep, a round button's ring) it's white fading in, clay at the
middle, white fading out. It's the only gradient in Nova, and it's always moving.
