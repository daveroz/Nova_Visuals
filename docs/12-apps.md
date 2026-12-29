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
[chapter 2](02-color.md), and is the first app to wear them. Since
27 December its page is a colour of its own, now a deep teal, instead of black ([its grounds](02-color.md#an-apps-own-ground)).

## Carrying it to another app

1. **Find the figure.** What does the screen exist to show? Make that the page's one big figure, and pick a
   few things it's read against, small, under it.
2. **Find the switch.** What changes how the figure is read (a period, a person, a unit)? That's the `.seg` above it.
3. **Everything else is rows.** Lists of things are rows in cards, divided by hairlines. A setting's state sits
   beside its section's title, never as a second figure ([chapter 7](07-components.md), a settings card).
4. **One lit action.** The screen's main action is the lit button or the pill; everything else is quiet.
5. **Light it once.** The page puts itself together when it first shows, from the touch that asked for it.
6. **Tick.** Buttons, switches and steppers tick ([chapter 10](10-haptics.md)).

## The apps

| App | The figure | Read against | Notes |
|---|---|---|---|
| **Trip planner** | a trip's total | a person, a day, nights | the reference for the lights; no frames since 25 December 2026 |
| **Budgetwise** | what's free to use this month | the year's capacity, a month's share | the reference for the rhythm, the type and the assembling; velocity bars; no frames since 26 December 2026 |
| **SAB Monitor** | what the station nearest to you reads | the city's average, lowest and highest; a station's last six hours | since 5.1 in Black lake; the map is the page's picture, quiet enough for the stations to come first; the ranges are the switch between it and the solid foot; no coloured cards |
| **LotoLab** | the latest draw | its date, its audit, the next draw | since 4.0 in violet and sand, silk behind the lotteries' logos and the first card, the draws' switch on its edge; balls are tiles on the raised ground, the bonus on sand with its number in ecru; statistics are charts |
| **Fuji Remote** | the camera's state (shots left, battery) | film simulation, ISO, shutter, aperture | since 0.22 in wine and sage, silk behind the first card; the shutter count is a scale; the remote's four values share one dial, a ruler that turns under a fixed mark; the shutter is a switch piece in sage; a recipe's tags are plain words; recipes keep their own film colors |
| **Worldly** | the time in the chosen city, or a rate | the date, the offset, sunrise and sunset | widgets as in [chapter 13](13-widgets.md) |
| **Deco Launcher** (TV) | the app in the middle | its neighbours, the clock, what's playing | since 6.0 on neutral black, all colour in the light behind ([on a TV](#on-a-tv)); focus is a light grey ground; no titles, no hints |

All seven are up to date as of 26 December 2026: grounds instead of frames, the colors of [chapter 2](02-color.md), ecru
only for words and figures, burnt sienna for the one button that matters, clay for the open tab, the tab bar on the
card's #12110F. From LotoLab 3.6, Fuji Remote 0.21.0, Worldly 3.6, the Deco launcher 5.10 and SAB Monitor 3.2.
Since then each has taken [a ground of its own](02-color.md#an-apps-own-ground), told in its row.

What isn't Nova's keeps its own colors: the apps' brands on the TV, a film recipe's swatches, the rain radar's
picture in SAB Monitor, Worldly's city scenes and the SBB clock.

**Marks on a map** (SAB Monitor's stations, since 3.3.1) are Nova's: the IDIGER's triangles and ranges, each lit at its
foot, darker toward its point, with a thin edge of its own colour. At 18 px neighbours have to differ at a glance, so they
are a little deeper than the families, still muted. Rain, from none to very high: dark stone, navy #54799F, sage #9DB07A, rust
#B5622F, plum #8F5C93. What floats over the map (the legend, the panels, the
round buttons) sits on grounds kept apart from the map by their shadow, never a line.

## On a TV

The Deco launcher is Nova from three metres away:

- **Shapes × 1.33**: a card 16 dp round, whatever its size, the carousel's small ones too; a key 12 at its card's corners and 8 inside; a tile 10.
  The rule for a corner inside another holds: a picture or a group of buttons 12 dp in from a card's edge is 8, and 4 between its buttons.
- **Spaces as they are on a phone**, not larger: 4 dp in a group and between a name and its detail, 12 between things (two tiles, two cards of the
  carousel, the date and the time), 16 between blocks, over a card's buttons and from a card's edge to its words, 24 from the screen's edge. No others.
- **One weight, one case**: everything in Text Medium and in sentences, numbers and buttons too; size and colour give the order.
- **Four sizes of type**: 24 sp for the name in the middle, 20 for the clock and a panel's name, 14 for what you press, read or choose, 12 for
  the quiet rest. Keys are 32 dp high in a group of 40, icons 16. Larger only makes a TV look crowded.
- **The clock is one line**: the date, then the time, level with the tabs. A photo's album and day are one line close
  under it, with a dot between them (“Switzerland · 30 Sept 2025”), so the two lines are one block; a long name ends 24 dp before the tabs.
- **Keys in groups**: the background's switch, the player, the pages with the store and the settings. Each is a card with its keys 4 dp from its edge
  and from each other, and the chosen ground glides from one to the next.
- **Three grounds tell three things**: a key (#1C1D20), the chosen one (#303236), where the remote is (#6B6963). Only an app's tile has a light edge
  when it's in focus, as its own colour fills it.
- **A switch moves with left and right**, and at its end the same key goes on to what's beside it. OK opens what its choice has to offer, if it has something.
- **The background is the picture**: silk over the whole screen, its folds falling slowly, under film grain. While
  something plays the folds lift where the sound is. Behind words and behind a page of tiles it's darker, never covered by a panel.
- **Grain is film's, in the picture's own colours**: never black or grey specks over it. Each grain gives or takes a little light, the same amount in
  red, green and blue and as often one as the other, so in the red a bright one is nearer orange and a dark one a deeper red. About 9 of 255 on screen (standard
  deviation) in the middle tones, none in black or white. It's sharp, about a pixel and a half wide on a TV (two look coarse there, a single one is gone from a sofa), without
  blotches, and new in every frame. On average the light, its contrast and its range are the same with it as without.
- **It's cheap**: small pictures blown up, thirty times a second, as a TV stick has little to spare.

## Android

The Android apps draw the same pieces with their own Nova classes (cards, grounds, the switch, the tab bar, the
display), from the same tokens. Budgetwise and the trip planner are web apps in an Android shell, built by GitHub
Actions, with Futura 100 unlocked into the APK as it builds ([`fonts/`](../fonts)). The status bar is black and the navigation bar the card's #12110F, as the tab bar above it; the app draws edge to edge.
