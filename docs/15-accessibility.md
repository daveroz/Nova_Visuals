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
| ring #4D4D4D | 2.5 | 2.2 | the bar at a typed box's foot: never words |

On the grounds: clay on the chosen cell (#2C2C2C) is 4.8:1, the label grey on the ground (#171717) 5.5:1, ink on a
box to type in (#1C1C1C) 15.2:1. A placeholder (tick) on a box to type in is 3.6:1: a hint, never the only label.

## Not colour alone

What's chosen sits on a lighter ground as well as being clay, so it shows without colour; a box to type in has its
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
