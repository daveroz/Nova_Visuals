# Designing an app

## The trip planner, worked through

Five tabs: **Plan**, **Summary**, **Expenses**, **Trips**, **Rates** (as of 25 December 2026).

- **Plan.** Kicker and title, a strip of the saved trips, the trip's total, the levers (people, nights), then a
  switch of its sections (flights, stays, food…), one section at a time, its costs in a card with their boxes to
  type in, and a note under it.
- **Summary.** The total for a person or a day, the categories as rows, what one more day or person would cost.
- **Expenses.** What was paid against what was budgeted, section by section.
- **Trips.** The saved trips as cards; the open one on a lighter ground, not framed.
- **Rates.** The currencies, the rate the app found, and a box to type the rate you actually got.

Each tab rises and assembles itself, timed from the tap on the tab, beside the light along the tab bar.

## Budgetwise

Four tabs: **Planner**, **Spending**, **Balance**, **Settings**. The planner's year is velocity bars
([chapter 11](11-charts.md)) over a switch of years, with each section's rows below; Spending has a strip of months
and the money free to use; Balance has the accounts, savings, funds and salary as a strip of sections. It's where the rules of 25 December 2026 were first set:
the borderless switch, the one rhythm, Futura 100 scaled to Jost, regular labels and the assembling motion; and
those of 26 December: Settings as settings cards (a state beside each section's title, one small line, then rows that
each open one dialog), the same backups section on the trip planner's Trips page, and the planner line's twelve
months three across with one amount for all twelve (=, −, +). The same day it set the colours of
[chapter 2](02-color.md), and is the first app to wear them.

## Carrying it to another app

1. **Find the figure.** What does the screen exist to show? Make that the display's figure, and pick up to four
   things it's read against as readouts.
2. **Find the switch.** What changes how the figure is read (a period, a person, a unit)? That's the `.seg` above it.
3. **Everything else is rows.** Lists of things are rows in cards, divided by hairlines. A setting's state sits
   beside its section's title, never as a second figure ([chapter 7](07-components.md), a settings card).
4. **One lit action.** The screen's main action is the lit button or the pill; everything else is quiet.
5. **Light it once.** The start-up runs when the screen first shows its figure, from the touch that asked for it.
6. **Tick.** Buttons, switches and steppers tick ([chapter 10](10-haptics.md)).

## The apps

| App | The figure | Readouts | Notes |
|---|---|---|---|
| **Trip planner** | a trip's total | a person, a day, nights | the reference for the lights; no frames since 25 December 2026 |
| **Budgetwise** | what's free to use this month | the year's capacity, a month's share | the reference for the rhythm, the type and the assembling; velocity bars; no frames since 26 December 2026 |
| **SAB Monitor** | rain or a river's level at the chosen station | the last hour, the trend, when it last reported, the alert level | stations are rows with a olive or sienna dot; the radar map darkened to near black, rain in sienna |
| **LotoLab** | the latest draw | its date, the jackpot, the next draw | balls are square cells with a 1 px frame, the bonus framed in sienna; statistics are charts |
| **Fuji Remote** | the camera's state (shots left, battery) | film simulation, ISO, shutter, aperture | the shutter is the lit round button; recipes are rows |
| **Worldly** | the time in the chosen city, or a rate | the date, the offset, sunrise and sunset | the clocks are displays; widgets as in [chapter 13](13-widgets.md) |
| **Deco Launcher** (TV) | the clock | the date, the weather | focus is the lit frame; D-pad moves it; sizes × 1.5 for the distance |

Worldly is up to date since 3.4 (26 December 2026): grounds instead of frames, Nova's own switch, pills and discs,
boxes with a bar along the foot, medium section titles, the converter's amount alone in its box. SAB Monitor is up to
date since 3.1 (26 December 2026): what floats over the map (the legend, the panels, the round buttons) sits on grounds
kept apart from the map by their shadow, never a line; the head assembles itself when a tab opens; Futura 100 in its
four web cuts, as Budgetwise's. LotoLab, Fuji Remote and the Deco launcher still draw Nova as it was before 25
December 2026 (frames, the lit frame, the glint); bring one up by following chapters 3 to 9 and
[`reference/android/`](../reference/android).

## Android

The Android apps draw the same pieces with their own Nova classes (cards, grounds, the switch, the tab bar, the
display), from the same tokens. Budgetwise and the trip planner are web apps in an Android shell, built by GitHub
Actions, with Futura 100 unlocked into the APK as it builds ([`fonts/`](../fonts)). The status bar is black and the navigation bar the card's #12110F, as the tab bar above it; the app draws edge to edge.
