# Icons

![Icons](../previews/icons.jpg)

73 icons drawn as the display draws: thin lines on a 24-unit grid, **square ends, sharp (mitre) corners**, one
colour (`currentColor`). Circles stay round where the thing is round (a clock, a globe, a ball, a lens); everything
else is drawn in straight runs.

| | |
|---|---|
| Grid | 24 × 24, drawn inside 2.5 – 21.5 |
| Line | 1.5 units; chosen, 2 |
| Ends and joins | square caps, mitre joins |
| Chosen | heavier, and solid parts fill in (play's triangle, a battery's charge) |

The groups: **places and time** (globe, clock, stopwatch, calendar, history, sun, moon, pin, map), **money and
trips** (rates, swap, card, cash, plan, case, person, group, summary), **charts and signals** (chart, levels, wave,
status, sparkle, bell, alert, info, battery, ball, rain, drop, radar, thermo), **media** (play, pause, prev, next,
note, mic, volume, image, camera, tv) and **things to do** (plus, minus, equal, close, check, chevron, back, arrow, refresh,
pencil, copy, trash, download, upload, share, link, search, settings, filter, list, more, widgets, apps, home, lock,
eye, power, bolt, wifi, bluetooth, star). See [`icons/icons.js`](../icons/icons.js) for the full list.

## Using them

```html
<i data-i="clock"></i>                  <!-- 1.5 -->
<i data-i="clock" data-on></i>          <!-- chosen -->
<script>NovaIcons.render();</script>
```

Or as files: [`icons/svg/`](../icons/svg) and [`icons/svg/on/`](../icons/svg/on) (re-export with
`node icons/export-svg.js`). On Android, import the SVGs as vector drawables; keep the stroke caps square.

## Drawing one more

Draw on the 24 grid with whole or half units, square caps, mitre joins, 1.5 line. Give it `d` (lines), and if it has
a part that fills when chosen, `solid`; a point that's always filled is a `dot`. One idea an icon: a thing, not a
scene. If it needs a second colour, it's not an icon.
