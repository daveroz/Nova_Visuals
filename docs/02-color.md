# 2 · Colour

![Colour](../previews/palette.jpg)

## The room and the glass

| Token | Value | Use |
|---|---|---|
| `room` | #000000 | Behind every page. Pure black, no haze. |
| `glass` | #090B12 | A card's black: the crystal's deep navy. 96% in the app, 84% on widgets, 98% for pickers, 97% for the converter. |
| `ice` | #E2EEFF | The light glass catches: rims, bevels, hairlines, the pill's top edge. Fixed: it never takes the song's colour. |
| `track` | #10131A | A segmented control's recessed track; the converter's results. |
| `pill` | #2C313B → #22262E | The chosen segment's raised pill; the Calendar's today tile (#30353F → #22262E). |
| `disc` | #1E222A | Icon discs: the face, the widget tiles' icons, swap, the Calendar's +. |
| `well` | #111520 → #080A10 | Inputs. |
| `allow` | #2A2F39 (#363C48 pressed) | Small dark pills inside a row (ALLOW). |
| `light pill` | #EEF2F7, ink #0B0D12 | The floating Refresh pill: the one light button on a page. |

## Text, choices and signals

| Token | Value | Use |
|---|---|---|
| `text` | #EEF4F8 | Titles, row titles, values. |
| `text-soft` | #C9D4DD | Secondary values (a rate at the end of a row). |
| `muted` | #8FA0B3 | Page lines, details, section headings. |
| `dim` | #6F8091 | Hints under a group, placeholders. |
| `on` | #F4F7FA | Chosen: the open tab, the chosen segment, ALLOW's text. |
| `off` | #7D8899 | Not chosen: other tabs and segments, chevrons, the tile's +. |
| `green` | #34D399 | Fine: a status dot, a check. |
| `amber` | #EB9438 | Needs a look: a status dot, an access icon not yet allowed. Never decoration. |
| `eyes` | #F5F4FA | The face's eyes and the Rates widget's mood faces. |

The neutrals are cool and slightly blue, the same family as the glass. Nothing is warm grey.

## The light

The one colour of light is what's playing: the album cover's primary colour, or the playing app's own. While nothing
plays it's Worldly's ice. Every shade comes from that key by one rule (`reference/android/Scene.java`,
`tokens/light.js`, `NovaLight` in `tokens/Nova.kt`):

| Shade | Rule | Ice |
|---|---|---|
| `key` | The cover's primary, HSV saturation held to 0.55–0.85 and value at least 0.92. Grey, black or white covers give a cool white #D2DEEA. | #8FCBFF |
| `hot` | The key overexposed: gain ×1.6 per channel, then 33% towards white. A lamp's core. | #E9F6FF |
| `deep` | Each channel 0.93 · 255 · (c/255)^1.25. Richer and darker: the light in the haze. | #2F7FE8 |
| `led` | 88% towards white: an LED's near-white core. | |
| `line` | 30% towards #F4EFE6, lifted to luminance 0.42. Structure on widgets: rules, ticks, small labels. | #ADD6F8 |
| `quiet` | 62% towards text-soft, lifted to luminance 0.5. Secondary words in the light. | #B3D1EA |

What takes the light:

- **Lit buttons** (Play, Save): filled with the key, rim 60% towards #FFF8EE, text #0B0A12 if the key is bright
  (luminance > 0.3), white if not.
- **Dark buttons**: #141823 with 4% of the key, rim ice with 10% of the line.
- **The card's warmth**: 9% of `deep` towards the right, and a 3% glow of the key at the right edge.
- **Active wells**: key 18% → 10% with a key 60% edge.
- **The Sound wall**: hot cores, key bodies, deep blooms.

What never takes the light: text, rims (always ice), the segmented pill, the tab bar, signals.

```js
const l = NovaLight.of('#8B5CF6');   // a violet cover
NovaLight.apply(document.body, l);   // sets --light-key, --light-hot, ... and their -rgb
```

## The clocks' sky

The world clocks have a palette of their own: six lights, each a top, middle and horizon, blended in OKLab by the
sun's height. See [the skies](10-skies.md).

## Contrast

| Pair | Ratio |
|---|---|
| text on glass | 17.7 : 1 |
| text-soft on glass | 13.1 : 1 |
| muted on glass | 7.3 : 1 |
| dim on glass | 4.8 : 1 |
| off on track | 5.2 : 1 |
| ink on the light pill | 17.3 : 1 |

Hints in `dim` are the floor. Don't put anything darker than `dim` on glass.
