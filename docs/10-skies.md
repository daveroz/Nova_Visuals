# 10 · The skies

![Skies](../previews/skies.jpg)

Every world clock stands on its city's sky, worked out for the sun's height there and the weather, with the city's
own buildings in front (419 places baked from OpenStreetMap and Overture Maps). The skies are Nova's one place for
many colours, and they follow a rule, not a table.

## Six lights

| Light | Top · middle · horizon | Weight (sun at e degrees) |
|---|---|---|
| Night | #04103A · #051B50 · #0A245E | 1 − smooth(−15, −9) |
| Blue hour | #22186A · #3A2380 · #7A3A7E | bell(−8, 2.8) |
| Dusk | #4A2580 · #9C3074 · #CF6149 | bell(−1.5, 2.6) |
| Golden | #C5434F · #D5533F · #E68A4C | bell(5, 3) |
| Between | #6C7DC2 · #AF98AB · #D5917F | bell(11, 3) |
| Day | #2681D2 · #5AA4DE · #C2D0E2 | smooth(12, 22) |

`bell(at, w) = exp(−((e − at) / w)²)`. The weights are normalised and the lights blended in **OKLab**, so the day
glides from one to the next with no step and no muddy midpoints. Since 2.54 the morning is drawn as the evening.

```js
NovaSky.sky(-1.5)         // dusk: top, middle, horizon
NovaSky.gradient(30)      // a CSS gradient for a high sun
NovaSky.weights(5)        // how much of each light
```

## The city

Buildings are never painted for an hour. Their colours come from the sky in eight roles (far, lit, near, shade,
street, front, edge, rim), each a fixed step from the sky in OKLCH, so the city follows every light. At night the
windows (#F8C08E) light up, fewer as the evening goes on; street lamps (#FFD6A6) make warm pools; far lights
(#E8E2FF) mark the distant city and the plane.

## Weather

Bad weather casts the sky towards a cool grey-violet (hue 263°): rain 55%, snow 70%, fog 75%, heavy cloud up to 75%
as the cover passes 60%. Clouds are as many as the city's cloud cover, lit by the same light: a lit edge a little
lighter than the sky, a cool steel white by day.

## Life

Stars on a clear night (small, behind the moon), clouds drifting, trees swaying with the wind, now and then a plane
far away; fireworks on New Year, lightning in storms, Christmas lights in season. About 8 frames a second, only while
the home screen shows.

## Rules

- The skies are the clocks' alone. Don't use the sky palette for UI.
- Text over a sky is white with the widgets' faint lens fringe (a red edge on one side of the letters, a blue one on
  the other), never a shadow, a glow or the sky's colours.
- One sky per clock, corner to corner; the clocks at the widget's corners carry its round corners.
