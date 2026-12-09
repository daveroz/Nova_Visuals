# Nova: the driver display

![Nova](previews/cover.jpg)

**Nova** is the visual language of daveroz's apps: the trip planner, [Worldly](https://github.com/daveroz/widget-app),
SAB Monitor, LotoLab, Fuji Remote and the Deco launcher. Since version 2 it's drawn after a car's driver display.
Black, square and quiet. One big figure on a screen, thin grey frames round what it's read against, a single clay line
under it. When something starts, a small bright point runs along each frame and leaves its line behind. Everything has
settled 1.2 seconds after your finger touches the glass, and buttons and switches answer with a light tick.

This bundle is taken from the trip planner, where the design was first built: its tokens, a web kit that rebuilds its
screens, the icons, the app icon family, and the guide. It's enough to design anything else in the same language.

## Five rules

1. **Black, then greys.** #000 behind everything, cards #111, hairlines #262626, frames #4D4D4D. Steps of grey, never
   navy, never glass, no shadows.
2. **One accent.** Clay #C18B68 for what's chosen and the line under a figure. Sage #AAA58C means fine; clay at full
   strength, with an icon and a word, needs a look. Nothing else has colour except a chart's chosen category.
3. **Square, framed, lit.** Square corners. What's chosen gets a lit frame (#B2B2B2 over a 6% white fill) and its word
   in clay. Only icon buttons (44 px, a 1 px ring) and pills are round.
4. **Capitals label, figures speak.** Futura 100: spaced capitals for labels, buttons, switches and tabs, big figures
   in Bold, sentences in Text Medium. Numbers are tabular.
5. **Settled in 1.2 s, felt not heard.** Every animation ends 1.2 s after the touch, counted from the finger going
   down. A button ticks, a switch ticks as its choice moves, a held stepper ticks as it repeats.

## What's inside

| Folder | What |
|---|---|
| [`docs/`](docs) | The guide, chapter by chapter (below) |
| [`tokens/`](tokens) | `nova.tokens.json` (every value), `nova.css` + `nova.js` (the web kit), `motion.js` (the start-up, the count, the charts' landing), `android/values/` (colours and sizes for Android) |
| [`icons/`](icons) | 72 line icons on a 24 grid with square ends: `icons.js` (inline), `svg/` and `svg/on/` (files), the exporter; `apps/` the app icons |
| [`reference/android/`](reference/android) | The apps' own Android classes for Nova 2: colours, type, cards, the switch, the tab bar, the tick; `Nova.kt` for Kotlin |
| [`tools/`](tools) | `app_icon.py`, which draws the app icon family into an Android project |
| [`specimens/`](specimens) | HTML for every sheet in `previews/`, and `render.js` to re-render them |
| [`previews/`](previews) | The rendered sheets |
| [`fonts/`](fonts) | Jost, the open stand-in; where Futura 100 goes (it isn't included: see `fonts/README.md`) |
| [`archive/`](archive) | Nova 1, the navy-glass language of Worldly 2.59, as it was |

## The guide

1. [Principles](docs/01-principles.md): what Nova is and isn't
2. [Colour](docs/02-color.md): black, the greys, clay, signals, categories
3. [Type](docs/03-type.md): Futura 100 and the scale
4. [Surfaces and lines](docs/04-surfaces.md): cards, hairlines, frames, the lit frame, cells
5. [Shape and space](docs/05-shape-space.md): square corners, the page, rows, taps
6. [Icons](docs/06-icons.md): the 72, and how to draw one more
7. [Components](docs/07-components.md): the kit, piece by piece
8. [The driver display](docs/08-display.md): the figure, its readouts, the start-up
9. [Motion](docs/09-motion.md): 1.2 s from the touch
10. [Haptics](docs/10-haptics.md): the tick under the finger
11. [Charts](docs/11-charts.md): a whole, its parts, the chosen one
12. [Designing an app](docs/12-apps.md): the trip planner worked through, and the other apps
13. [Widgets](docs/13-widgets.md): on the home screen
14. [Pickers and dialogs](docs/14-dialogs.md)
15. [Accessibility](docs/15-accessibility.md): contrast, motion, touch, readers
16. [App icons](docs/16-app-icons.md): one family
17. [Do and don't](docs/17-do-dont.md)

## Previews

| | |
|---|---|
| ![Colour](previews/palette.jpg) | ![Type](previews/type.jpg) |
| ![Components](previews/components.jpg) | ![The driver display](previews/display.jpg) |
| ![Charts](previews/charts.jpg) | ![Icons](previews/icons.jpg) |
| ![Motion](previews/motion.jpg) | ![App icons](previews/app-icons.jpg) |

## Using the web kit

```html
<link rel="stylesheet" href="tokens/nova.css">
<script src="icons/icons.js"></script>
<script src="tokens/motion.js"></script>
<script src="tokens/nova.js"></script>

<main class="page">
  <div class="head"><div><div class="kicker">Europe · 14 nights</div><h1 class="title">Plan</h1></div></div>
  <div class="seg" style="--n:3"><button aria-pressed="true">Whole trip</button><button>A person</button><button>A day</button></div>
  <div class="display">
    <div class="ro-row top"><!-- Nova.readout('A person', '20,291,680', 'l') … --></div>
    <div class="display-lbl">Trip total</div>
    <div class="display-total" data-n="60875039">60,875,039</div>
    <div class="display-unit"><span class="line a"></span><span class="unit">COP</span><span class="line b"></span></div>
  </div>
</main>
<script>
  Nova.init();
  // time what a tap starts from the finger going down, not from the click that follows it
  let down = 0;
  addEventListener('pointerdown', (e) => { down = e.timeStamp; }, true);
  openButton.onclick = () => Motion.at(down, () => {
    showPlan();                                                          // build the page
    Motion.boot(document.querySelector('.display'), (n) => Math.round(n).toLocaleString());   // its start-up
  });
</script>
```

On Android, start from [`reference/android/`](reference/android): copy the classes into your app's package, put
Futura 100 in `assets/fonts/`, set `Theme.touchedAt` in your activity's `dispatchTouchEvent`, and draw with
`Theme`, `Segmented` and `GlassBar`. For XML layouts, add `tokens/android/values/` to `res/values/`.

To re-render the previews: put Futura 100 in `fonts/` (or let Jost stand in), `npm i playwright`, then
`node specimens/render.js`. To draw an app's icon: `python3 tools/app_icon.py <app> res path/to/res`.

## History

Nova began as an amber "light in fog" language for Fuji Remote, then grew up in Worldly as navy glass with a robot's
face (Nova 1, in [`archive/`](archive)). Nova 2 is the driver display, first built for the trip planner in December
2026 and carried to every app from there.
