# Accessibility

## Contrast

On black (#000) / a card (#12110F):

| | On #000 | On #12110F | |
|---|---|---|---|
| ink #E9E0D0 | 16.0 | 14.4 | everything read |
| soft #BDB6A9 | 10.4 | 9.4 | details |
| label #9C958A | 7.1 | 6.4 | labels, hints: at least 12 px |
| tick #7F796F | 4.9 | 4.4 | only for what's disabled or decorative |
| clay #C18B68 | 7.2 | 6.4 | what runs short |
| olive #AAA58C | 8.5 | 7.6 |  |
| ring #5C574E | 2.9 | 2.6 | the bar at a typed box's foot: never words |

On Worldly's deep taupe:

| | page #050404 | card #130E0D | ground #181312 |
|---|---|---|---|
| ink | 15.6 | 14.6 | 14.1 |
| soft | 10.2 | 9.5 | 9.1 |
| label | 6.9 | 6.5 | 6.2 |
| clay | 7.0 | 6.5 | 6.3 |

On the trip planner's deep navy:

| | page #02040B | card #060B14 | ground #0E141E |
|---|---|---|---|
| ink | 15.6 | 15.0 | 14.1 |
| soft | 10.2 | 9.8 | 9.2 |
| label | 6.9 | 6.6 | 6.2 |
| ochre | 7.4 | 7.1 | 6.7 |

On Budgetwise's deep teal:

| | page #010505 | card #040D0D | ground #0B1717 |
|---|---|---|---|
| ink | 15.6 | 15.0 | 14.0 |
| soft | 10.2 | 9.8 | 9.1 |
| label | 6.9 | 6.6 | 6.2 |
| clay | 7.0 | 6.7 | 6.2 |

On LotoLab's deep violet:

| | page #040406 | card #100E15 | ground #15131A |
|---|---|---|---|
| ink | 15.6 | 14.6 | 14.1 |
| soft | 10.2 | 9.5 | 9.1 |
| label | 6.9 | 6.5 | 6.2 |
| sand #B5A18A | 8.2 | 7.7 | 7.4 |

Ecru on its sand 600 (#6F5D44) is 4.8:1.

On Fuji Remote's deep wine:

| | page #060404 | card #150D0D | ground #1B1212 |
|---|---|---|---|
| ink | 15.6 | 14.6 | 14.0 |
| soft | 10.1 | 9.4 | 9.1 |
| label | 6.9 | 6.5 | 6.2 |
| sage #A3A98C | 8.4 | 7.9 | 7.5 |

Ecru on its sage fill (#5C6248) is 4.9:1.

On SAB Monitor's black, in Black lake's spruce and chestnut:

| | page #000000 | card #0A0B0B | ground #141616 |
|---|---|---|---|
| ink #C6D9D7 | 14.3 | 13.4 | 12.4 |
| soft #A3B4B2 | 9.7 | 9.1 | 8.4 |
| label #869593 | 6.7 | 6.3 | 5.8 |
| chestnut 400 | 7.4 | 7.0 | 6.4 |

Spruce 100 on chestnut 600 is 5.4:1.

On the Deco launcher's neutral black, for a TV:

| | card #111214 | key #1C1D20 | chosen #303236 | focus #6B6963 |
|---|---|---|---|---|
| ink #EFE9DF | 15.5 | 14.0 | 10.6 | 4.5 |
| soft #C9C2B7 | 10.6 | 9.5 | 7.3 | |
| label #A9A297 | 7.4 | 6.7 | 5.1 | |

On the focus ground words are always ink.

On the grounds: ecru on burnt sienna is 4.7:1, ecru on a switch's chosen piece (#4A463E) 7.2:1, the label on the ground (#1B1A17) 5.9:1, ink on a box to
type in (#22201D) 12.4:1. A placeholder (tick) on a box to type in is 3.8:1: a hint, never the only label.

Ecru on a total: navy 9.8, olive 7.3, chestnut 6.6, stone 5.8, sand 7.6.

## Not colour alone

What's chosen is filled far lighter than the cells beside it, so it shows without colour; a box to
type in has its label over it, and while it has the focus a lighter ground and a clay caret. By keyboard, what has the focus has a line
round it, the one border there is. A status dot has its word. A chart's chosen category has its
name and share beside it.

## Touch

Targets are 44 px at least. Switches take a tap on a word or a swipe across. Steppers repeat when held.

## Motion and touch feedback

Reduce motion stops all of it ([chapter 9](09-motion.md)). Haptics follow the phone's touch-feedback setting.

## Readers

Switches are `aria-pressed` buttons, tabs `aria-selected`, icons inside a button have its word as the button's label;
an icon alone gets an `aria-label`. A figure is read whole, as what it will be, while its digits roll: their strips are hidden from readers. What is loading is `aria-busy`, its blocks hidden
from readers; a progress line is a `progressbar` with its number; what didn't load is said as it appears (`role="status"`).

## Text size

Layouts take the phone's text size up to 130%; the figure shrinks to fit its line rather than wrapping.
