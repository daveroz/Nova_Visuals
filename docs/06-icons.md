# 6 · Icons

![Icons](../previews/icons.jpg)

## Drawing an icon

- **Grid**: 24 × 24 with a 2-unit margin, so the live area is 20 × 20.
- **Stroke**: 1.6 units, round caps and joins. No fills and no second weight. The one exception is
  chevrons on bubbles, drawn bolder (about 2.4) because they're the thumb's target.
- **Shapes**: geometric. Circles for lenses, lamps and dials, rectangles with 1–2 unit corners,
  straight lines. One idea per icon, with no detail that disappears at 18 dp.
- **Style**: like an engraving on a camera body, not a pictogram. Draw the camera as its
  outline and lens, not a cartoon.

## Using icons

- **Colour**: amber light `#F0AE6A` on glass; dim `#6E727B` when inactive (tabs not chosen);
  LED white on amber (lit bubbles); ink on the key.
- **Sizes**: 18 in buttons and rows, 22 in tabs and bubbles, 26–28 in tiles and cards.
- **Glow**: only for the chosen tab's icon and lit states (a soft amber drop shadow). Resting icons
  don't glow.
- **With text**: icon first, 8–10 dp gap, then the label in spaced capitals.

## The set (60)

`aperture archive battery bell bluetooth calendar camera check chip clock close cloud download
edit film flash focus gauge gear globe grid home iso lab left library link lock log macro message
minus more music next pause phone photos pin play plus power prev refresh remote right search
share shots signal sliders star sun timer trash tv upload user volume wifi`

Files: [`icons/svg/`](../icons/svg) (each uses `currentColor`) and
[`icons/icons.js`](../icons/icons.js) (`novaIcons()` replaces every `<i data-i="name"></i>`).
To add one, add its path data to `icons.js` and run `node icons/export-svg.js`.
