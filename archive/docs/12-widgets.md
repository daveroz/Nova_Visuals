# 12 · Widgets

![Widgets](../previews/widgets.jpg)

Six home-screen widgets, one family with the app: the same glass (84%, so the wallpaper shows faintly), the same
rims and glint, the same type and the same light.

| Idle | Playing (a violet cover) | The real widgets |
|---|---|---|
| ![](../previews/widgets.jpg) | ![](../previews/widgets-playing.jpg) | ![](../previews/worldly/widgets-idle.jpg) |

## What they share

- **Glass**: `.widget`, radius 28, 84% opaque. Widgets sit 16 apart.
- **Words start 19.6 down** on every widget, so a column of widgets reads on one line.
- **Text** is white or neutral grey with a faint lens fringe (a red edge on one side, a blue one on the other); no
  glow, no shadow. Big figures in polished silver.
- **Labels** say what a value is in Medium 8 muted ("Market", the days' names). No headers like "NOW PLAYING".
- **The light**: whatever plays lights the Sound wall, the Music play button and the Calendar's event bars. Nothing
  else on a widget takes it.

## The six

- **World clocks**: one to four clocks in a row, or six or eight in two even rows, each square cell its city's sky
  with the day, the time and the city in white. See [the skies](10-skies.md).
- **Rates**: currency rows on one card: flags, codes, an arrow, the market and Visa rates with their labels, and the
  market's mood (a laughing, crowned face when it's up on the day, a sad one in a chipped ring when it's down).
  Rows 16 in from the left, 14 from the right, flags 28. A tap opens the converter.
- **SBB clock**: the Swiss railway clock, dark face, no frame. The second hand laps in 58.5 s and waits at 12; the
  minute hand jumps with the elastic swing.
- **Calendar**: the day number in silver, the month and "Today, Wednesday · Week 49", a + disc; the week in seven
  40 dp columns with today on a raised grey tile (its name in the same weight as the others', only white); then the
  events on one card with hairlines, each with its day, a colour bar, the title and its time ("in 25 minutes").
- **Sound**: a wall of square lamps from edge to edge in the light, following the sound (bass left, treble right);
  an airstream crosses it when nothing plays. The title scrolls; the cover turns as a record.
- **Music**: previous, play/pause (lit), next, the times and a progress line you can tap to seek.

## Rules

- A widget is one card. Inner cards (the Calendar's events) are the same glass, inset on the widget's grid.
- Everything aligns on one grid: the Calendar's +, Saturday's tile and the events card end on one right edge.
- Widgets stop moving a second after another app covers the home screen.
- Empty states say what to do in a line: "Nothing playing · Play something to control it here".
