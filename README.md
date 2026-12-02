# Nova: Worldly's visual language

![Nova](previews/cover.jpg)

**Nova** is the visual language of [Worldly](https://github.com/daveroz/Widget-App), the Android app of world clocks,
rates, a calendar, the SBB clock and a sound light show. A black room. Cards of smoky navy glass you see by their
edges: an icy hairline rim lit at the top left, a bevel inside it, one glint. One colour of light, from whatever is
playing (Worldly's ice when nothing plays). Futura 100 in spaced capitals where it acts and sentences where you read.
And a face, a desk robot's two white eyes, that answers what you do.

This bundle is taken from Worldly 2.59 as it is: its tokens, a web kit that rebuilds its screens, its icons, its
face, its skies and its reference code. It's enough to design anything else in the same language.

## Five rules

1. **Black room, navy glass.** #000 behind everything. Cards #090B12 (96% in the app, 84% on widgets), warming a
   breath towards the light.
2. **One light.** The playing song's colour, every shade (hot, deep, line, quiet) by one rule. Ice #8FCBFF at rest.
   Amber means "needs a look", green "fine"; nothing else has colour.
3. **Rims, not borders.** A 1 px ice hairline, 13% all round and 50% at the top left; a bevel 2.5 inside; one glint.
4. **Capitals act, sentences read.** Futura 100 Bold in spaced capitals for titles, headings, buttons, tabs and
   choices; Text Medium in sentence case for everything else. Big figures in polished silver.
5. **The face answers.** A wink for a new tab, glee for a new city, awe at a million, a sad look down when refused.

## What's inside

| Folder | What |
|---|---|
| [`docs/`](docs) | The guide, chapter by chapter (below) |
| [`tokens/`](tokens) | `nova.tokens.json` (every value), `nova.css` + `nova.js` (the web kit), `light.js` (the light rule), `Nova.kt` (Compose), `android/values/` (colours and dimens) |
| [`icons/`](icons) | 23 line icons, outlined and filled: `icons.js` (inline) and `svg/` (files), with the exporter |
| [`face/`](face) | The robot's 23 expressions (`eyes.json`, `eyes.js`) and the animated face (`face.js`) |
| [`skies/`](skies) | The world clocks' sky palette (`sky.js`, OKLab) |
| [`specimens/`](specimens) | HTML for every sheet and screen in `previews/`, and `render.js` to re-render them |
| [`previews/`](previews) | The rendered sheets and screens; `previews/worldly/` the real app, rendered from its code |
| [`reference/android/`](reference/android) | Worldly's own classes for the glass, light, controls, icons and face |
| [`fonts/`](fonts) | Where Futura 100 goes (it isn't included: see `fonts/README.md`) |

## The guide

1. [Principles](docs/01-principles.md): what Nova is and isn't
2. [Colour](docs/02-color.md): the room, the glass, the neutrals, signals and the light
3. [Typography](docs/03-typography.md): Futura 100 and the scale
4. [Materials](docs/04-materials.md): glass, rims, bevel, glint, the frosted bar, lamps, chrome
5. [Shape and space](docs/05-shape-space.md): corners, the page, lists, tiles
6. [Icons](docs/06-icons.md): the 23 line icons, outlined and filled
7. [Components](docs/07-components.md): the kit, piece by piece
8. [Motion](docs/08-motion.md): timing, curves, what's always going
9. [The face](docs/09-face.md): the eyes, how they move, what they say
10. [The skies](docs/10-skies.md): six lights blended by the sun's height
11. [Designing an app](docs/11-apps.md): Worldly's four tabs as the worked example
12. [Widgets](docs/12-widgets.md): the six, and what they share
13. [Pickers and dialogs](docs/13-dialogs.md): the converter, pickers, asking for access
14. [Accessibility](docs/14-accessibility.md): contrast, the light, motion, readers
15. [Do and don't](docs/15-do-dont.md)

## Previews

| | |
|---|---|
| ![Colour](previews/palette.jpg) | ![Type](previews/type.jpg) |
| ![Materials](previews/materials.jpg) | ![Components](previews/components.jpg) |
| ![Icons](previews/icons.jpg) | ![The face](previews/face.jpg) |
| ![Skies](previews/skies.jpg) | ![Motion](previews/motion.jpg) |

### Worldly, built from the kit

| Clocks | Rates | Widgets | Status | Converter |
|---|---|---|---|---|
| ![](previews/app-clocks.jpg) | ![](previews/app-rates.jpg) | ![](previews/app-widgets.jpg) | ![](previews/app-status.jpg) | ![](previews/converter.jpg) |

| Widgets, idle | Widgets, playing |
|---|---|
| ![](previews/widgets.jpg) | ![](previews/widgets-playing.jpg) |

### The real app, for comparison

| Clocks | Rates | Widgets | Status | Converter |
|---|---|---|---|---|
| ![](previews/worldly/app-clocks.jpg) | ![](previews/worldly/app-rates.jpg) | ![](previews/worldly/app-widgets.jpg) | ![](previews/worldly/app-status.jpg) | ![](previews/worldly/converter.jpg) |

## Using the web kit

```html
<link rel="stylesheet" href="tokens/nova.css">
<script src="tokens/light.js"></script>
<script src="icons/icons.js"></script>
<script src="face/eyes.js"></script>
<script src="face/face.js"></script>
<script src="tokens/nova.js"></script>

<main class="page room">
  <div class="head">
    <div class="face-disc"><div class="disc"></div><div class="face"></div><span class="rim rim-ring"></span></div>
    <div><h1 class="title">Clocks</h1><p class="sub">The cities on your World clocks widget</p></div>
  </div>
  <h2 class="section">Sky motion</h2>
  <div class="seg"><span class="seg-pill"></span><button aria-pressed="true">Animated</button><button>Still</button></div>
</main>
<script>
  NovaLight.apply(document.body, NovaLight.of('#8B5CF6'));   // light it in a violet cover's colour
  Nova.init();
</script>
```

To re-render the previews: put Futura 100 in `fonts/`, `npm i playwright`, then `node specimens/render.js`.

## History

Nova began as an amber, "light in fog" language for Fuji Remote, an app for Fujifilm cameras. Since this version it
documents Worldly, where the language grew up; the earlier bundle is in the git history.
