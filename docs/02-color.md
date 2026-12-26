# Colour

![Colour](../previews/palette.jpg)

## The greys

| Token | Hex | Use |
|---|---|---|
| `bg` | #000000 | The page, the tab bar, the display's surround |
| `sunk` | #0A0A0A | Below a card: what shows round a dialog's card through the dim |
| `card` | #111111 | Cards, the display, a dialog |
| `ground` | #171717 | What can be tapped: a switch's or strip's cells, a button, a round button's disc, a result, a tag, the add tile |
| `press` | #181818 | A card or row while pressed |
| `raised` | #1C1C1C | A box to type in, a monogram, the open one of a list of cards (a saved trip), a chosen band, a list in a dialog |
| `chosen` | #2C2C2C | What's chosen in a switch or strip, a button while held, a small tag in a row, an empty tick (a box being typed in: #242424) |
| `div` | #262626 | Hairlines between rows |
| `edge` | #333333 | The tab bar's top line; the display's readout frames |
| `ring` | #4D4D4D | The 2 px bar along the foot of a box to type in, an off dot |
| `tick` | #737373 | Axis ticks, a disabled word, a quiet icon |
| `label` | #8F8F8F | Kickers, labels, hints |
| `soft` | #B2B2B2 | Details, section names, icons |
| `ink` | #F2F2F2 | Names, values, titles, figures |

Steps of grey say how far forward a thing is: the page, a card on it, the ground of what can be tapped on the card, a
box to type in a step lighter, and what's chosen lighter still. Nothing is framed. Every cell of a switch or a strip is
on the same ground, so a row of choices reads as one piece, and only the chosen one stands out.

## The accent

**Clay #C18B68.** It marks what's chosen (a switch's word, a strip's chip), the bar of a box being typed in, draws
the line under the display's figure, and is the first category in a chart. It's warm and quiet against the greys;
used in one place on a screen it's enough. A chosen word changes colour, never weight.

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

When light runs (the tab bar's glide, the page's sweep) it's white, fading in and out, with no colour in its middle;
a round button's ring keeps clay at its middle. Those, and a velocity chart's graded columns ([chapter 11](11-charts.md)),
are the only gradients in Nova; the light is always moving.
