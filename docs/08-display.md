# The driver display

> The trip planner and Budgetwise no longer show the display: their figures sit on cards and come into focus as the
> page assembles itself ([chapter 9](09-motion.md)). The display stays in the kit for a screen whose one figure is read
> against others.

![The display](../previews/display.jpg)

A screen's one big figure, read like a car's display.

## Anatomy

```
┌──────────────┐                    ┌──────────────┐
│ A PERSON     │                    │        A DAY │   readouts: on the ground, 11 capitals over 16
│ 20,291,680   │                    │    4,058,336 │
└──────────────┘     TRIP TOTAL     └──────────────┘   the label: 12, capitals
               60,875,039                              the figure: Bold 44, shrinks to fit
        ──────────── COP ────────────                  the sienna lines, drawn out from the unit
┌──────────────┐                    ┌──────────────┐
│ IN EUR       │                    │       NIGHTS │
│ 13,804       │                    │           14 │
└──────────────┘                    └──────────────┘
```

- **The panel** is #12110F, 262 high, its corners 12 px round like a card's.
- **Four readouts** at the corners, each on the ground (#1B1A17), its corners 6 round, half the panel's, no line round it: what the figure is read against (a person, a day, another currency, the nights;
  a station's last hour, its trend; a draw's date, its jackpot). Fewer is fine; never more than four.
- **The figure** is alone in the middle, the only Bold thing on the panel.
- **The unit** sits between two sienna lines that run out towards the readouts.

```js
Nova.readout('A person', '20,291,680', 'l')   // a readout, its inner side on the left ('l') or right ('r')
```

## The start-up

When a display first appears (the app opens, the page is chosen, the figure is asked for again), it starts up like a
car's display, all of it timed from the touch:

| ms | |
|---|---|
| 0 – 200 | the page rises |
| 200 – 320 | a small bright point appears at each readout's inner side |
| 320 – 670 | it runs along its top and bottom, a thin line behind it; the sienna lines draw out from the middle |
| 670 – 840 | it closes on the outer side; the line fades as the readout's ground comes up, gone by 1120 |
| 560 – 950 | names and readings fade in |
| 495 – 1200 | the figure counts up from zero and lands |

```js
Motion.at(touchTime, () => Motion.boot(displayEl, format));
```

When only the number changes (another switch position), the readouts stay and the figure counts up again, landing
1.2 s after the touch.
