# 6 · Icons

![Icons](../previews/icons.jpg)

23 line icons drawn as Worldly draws them (`Glyph.java`): a 24-unit grid, round ends and joins, one colour
(`currentColor`).

`globe clock rates widgets status refresh sparkle image wave stopwatch chevron plus pin calendar battery note
levels check play pause prev next swap`

## Outlined and filled

At rest an icon is outlined. When it's chosen (the open tab) it's filled, with its inner lines cut out of the fill
so they read as gaps. Tab icons switch to filled as their tab opens; nothing else fills.

## Sizes and weights

| Where | Size | Stroke |
|---|---|---|
| Tab | 26 | 1.7 (filled when open) |
| Row | 22 | 1.6 |
| Icon disc | 22 in a 42 disc | 1.6 |
| Segment | 19 | 1.6 |
| On the Refresh pill | 19 | 2 |
| Chevron | 18 | 1.8 |
| Check (allowed) | 20 | 2, green |

## Colour

Icons take their text's colour: `text-soft` in rows, `on`/`off` in tabs and segments, `off` for chevrons and +,
`amber` for access that isn't allowed yet, `green` for a check, `ink` on the light pill.

## Using them

```html
<script src="icons/icons.js"></script>
<i data-i="calendar" data-w="1.6"></i>            <!-- outlined -->
<i data-i="clock" data-filled></i>                <!-- filled, inner lines cut -->
<script>NovaIcons.render(document);</script>
```

`NovaIcons.svg(name, { filled, weight, size, id })` returns the markup. `icons/svg/*.svg` and
`icons/svg/filled/*.svg` are the same icons as files (`node icons/export-svg.js` writes them).

## Drawing new ones

- Stay on the 24 grid with a 2-unit margin; strokes 1.7 at 24.
- Circles and rounded rectangles over freehand curves; round ends always.
- Give a filled version: the body becomes solid, inner lines are cut out (`inner`), lines that read on their own
  stay strokes (`lines`), and small solid dots stay solid (`solid`).
- One metaphor per icon, no text, no perspective.
