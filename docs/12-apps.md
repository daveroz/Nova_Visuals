# Designing an app

## The trip planner, worked through

Four tabs: **Plan**, **Summary**, **Trips**, **Rates**.

- **Plan.** Kicker "Europe · 14 nights", title "Plan", a round button to switch trips. A switch (Whole trip · A
  person · A day) changes what the display shows. The display: the trip's total in the home currency, readouts for a
  person, a day, the total in the trip's currency, the nights. Then the costs as rows in cards (flights, stays,
  food…), each opening its editor, and the floating pill to add a cost.
- **Summary.** The same switch; the chart: the total, one bar of categories, the categories as rows. Tap a row and
  the bar lights that category; the parts of it below.
- **Trips.** Rows of trips, each with its dates and total; the open one lit.
- **Rates.** A strip of currencies; the rate as the figure; a well to type the rate you actually got.

Each tab opens with its start-up, timed from the tap on the tab.

## Carrying it to another app

1. **Find the figure.** What does the screen exist to show? Make that the display's figure, and pick up to four
   things it's read against as readouts.
2. **Find the switch.** What changes how the figure is read (a period, a person, a unit)? That's the `.seg` above it.
3. **Everything else is rows.** Lists of things are rows in cards, divided by hairlines.
4. **One lit action.** The screen's main action is the lit button or the pill; everything else is quiet.
5. **Light it once.** The start-up runs when the screen first shows its figure, from the touch that asked for it.
6. **Tick.** Buttons, switches and steppers tick ([chapter 10](10-haptics.md)).

## The apps

| App | The figure | Readouts | Notes |
|---|---|---|---|
| **Trip planner** | a trip's total | a person, a day, another currency, nights | the reference |
| **SAB Monitor** | rain or a river's level at the chosen station | the last hour, the trend, when it last reported, the alert level | stations are rows with a sage or clay dot; the radar map darkened to greys, rain in clay |
| **LotoLab** | the latest draw | its date, the jackpot, the next draw | balls are square cells with a 1 px frame, the bonus framed in clay; statistics are charts |
| **Fuji Remote** | the camera's state (shots left, battery) | film simulation, ISO, shutter, aperture | the shutter is the lit round button; recipes are rows |
| **Worldly** | the time in the chosen city, or a rate | the date, the offset, sunrise and sunset | the clocks are displays; widgets as in [chapter 13](13-widgets.md) |
| **Deco Launcher** (TV) | the clock | the date, the weather | focus is the lit frame; D-pad moves it; sizes × 1.5 for the distance |

## Android

The Android apps draw the same pieces with their own Nova classes (cards, the lit frame, the switch, the tab bar, the
display), from the same tokens. Status and navigation bars are black; the app draws edge to edge.
