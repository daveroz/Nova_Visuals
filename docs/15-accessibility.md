# Accessibility

## Contrast

On black (#000) / a card (#111):

| | On #000 | On #111 | |
|---|---|---|---|
| ink #F2F2F2 | 18.8 | 16.9 | everything read |
| soft #B2B2B2 | 9.9 | 8.9 | details |
| label #8F8F8F | 6.5 | 5.8 | labels, hints: at least 12 px |
| tick #737373 | 4.4 | 4.0 | only for what's disabled or decorative |
| clay #C18B68 | 7.2 | 6.4 | chosen words |
| sage #AAA58C | 8.5 | 7.6 | |
| ring #4D4D4D | 2.5 | 2.2 | frames and rings: never words |

## Not colour alone

What's chosen is lit (a frame) and Bold, not only clay. A status dot has its word. A chart's chosen category has its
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
