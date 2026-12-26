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

On the grounds: ecru on burnt sienna is 4.7:1, black on ecru 16.0:1, the label on the ground (#1B1A17) 5.9:1, ink on a box to
type in (#22201D) 12.4:1. A placeholder (tick) on a box to type in is 3.8:1: a hint, never the only label.

On ecru: ink #12110F 14.4, soft #4A463E 7.2, label #5F5A50 5.2, burnt sienna #8B5333 4.7.

Ecru on a total: navy 9.8, olive 7.3, chestnut 6.6, stone 5.8.

## Not colour alone

What's chosen is filled far lighter than the cells beside it, so it shows without colour; a box to type in has its
bar, so it shows without its focus. A status dot has its word. A chart's chosen category has its
name and share beside it.

## Touch

Targets are 44 px at least. Switches take a tap on a word or a swipe across. Steppers repeat when held.

## Motion and touch feedback

Reduce motion stops all of it ([chapter 9](09-motion.md)). Haptics follow the phone's touch-feedback setting.

## Readers

Switches are `aria-pressed` buttons, tabs `aria-selected`, icons inside a button have its word as the button's label;
an icon alone gets an `aria-label`. The figure is read once it lands, not as it counts.

## Text size

Layouts take the phone's text size up to 130%; the figure shrinks to fit its line rather than wrapping.
