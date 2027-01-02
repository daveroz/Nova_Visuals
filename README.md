# Nova

![Nova](previews/cover.jpg)

**Nova** is the visual language of daveroz's apps: the trip planner, Budgetwise,
[Worldly](https://github.com/daveroz/widget-app), SAB Monitor, LotoLab, Fuji Remote and the Deco launcher. Black, curved at its corners and quiet: one big figure on a screen, warm
blacks that step forward for what can be tapped, ecru for what's read, one burnt sienna accent, and no frames. When a page opens it puts itself
together (its title wipes in, its type lights up, its figures roll in digit by digit) while a light runs along the tab
bar. Everything has settled 1.2 seconds after your finger touches the glass, and buttons and switches answer with a
light tick.

This bundle is taken from the trip planner, where the design was first built, and Budgetwise, where its rhythm, type
and assembling motion were set: their tokens, a web kit that rebuilds their screens, the icons, the app icon family,
and the guide. It's enough to design anything else in the same language.

## Five rules

1. **60 black, 30 ecru, 10 sienna.** #000 behind everything, always; cards #12110F, what can be tapped #1B1A17, a box to
   type in #22201D, warm steps up from black. Ecru #E9E0D0 is for words and figures only, never a fill; the tab bar is a card's black.
   Grounds, not lines round things; never navy, never glass, no shadows, no glow.
2. **One accent.** Burnt sienna #8B5333 for a strip's chosen cell, the floating action, the line under a figure and what
   runs short. Olive #AAA58C means fine. Only charts have more colours, from twelve muted, earthy families, warm and cool mixed.
3. **Curved and grounded.** One curve, 12 px, for a card, a box, a filter and a switch alike, and a shape inside takes the outer corner less the gap between them, at most halved (12, 6, 4);
   a group of small cards has it at its four outer corners and half of it at those inside, never a square one.
   What's chosen is filled, its word ecru at the same weight: in a switch a warm grey piece that slides to the next choice, in a
   strip a sienna one, and no other word moves for it. No borders: nothing is grouped or picked out by a line round it; lines are only guides (between rows, along an axis). A box being typed in is a step lighter. Every switch and strip is 44 px in 14 px type; blocks are 16 px apart, a section's title 32 above and 12 below. Buttons are round: an icon's a
   44 px disc, one with words a pill, the floating action's shape.
4. **Capitals name, figures speak.** Seven sizes of type and no others: 44, 34, 22, 16, 14, 12, 11. Futura 100 in five cuts, scaled to Jost's capital height so either face fits:
   capitals for the few words that name the app's own parts and for every button, sentences for all that's read; Demibold for titles, sections,
   what's chosen and a sum of rows, Bold for buttons alone; big figures in its display cut, Medium. Numbers are tabular. A button is words or an icon, never both.
5. **Settled in 1.2 s, felt not heard.** Lights that run, and a page that assembles itself (a wipe, a light, a roll,
   a cascade); every animation ends 1.2 s after the touch, counted from the finger going down. A button ticks, a
   switch ticks as its choice moves, a held stepper ticks as it repeats.

## What's inside

| Folder | What |
|---|---|
| [`docs/`](docs) | The guide, chapter by chapter (below) |
| [`tokens/`](tokens) | `nova.tokens.json` (every value), `nova.css` + `nova.js` (the web kit, velocity and single bars included), `charts.js` (the other nine charts), `motion.js` (the lights, figures that roll digit by digit, the charts' landing, and a screen assembling itself), `android/values/` (colours and sizes for Android) |
| [`icons/`](icons) | 73 line icons on a 24 grid with square ends: `icons.js` (inline), `svg/` and `svg/on/` (files), the exporter; `apps/` the app icons |
| [`reference/android/`](reference/android) | The apps' own Android classes for Nova 2: colours, grounds, type, cards, boxes to type in, the switch, the tab bar, the tick; `Nova.kt` for Kotlin |
| [`tools/`](tools) | `app_icon.js`, which draws an app's icon and TV banner into an Android project; `check-corners.js`, `check-text.js`, `check-lines.js` and `check-scroll.js`, which find corners, text, borders and scrolling that break the rules |
| [`specimens/`](specimens) | HTML for every sheet in `previews/`, and `render.js` to re-render them |
| [`previews/`](previews) | The rendered sheets; `silk.jpg` is the apps' own pictures |
| [`fonts/`](fonts) | Jost, the open stand-in; where Futura 100's five cuts go, and how an app ships them locked with one key (they aren't included: see `fonts/README.md`) |
| [`archive/`](archive) | Nova 1, the navy-glass language of Worldly 2.59, as it was |

## The guide

- 1 · [Principles](docs/01-principles.md): what Nova is and isn't
- 2 · [Colour](docs/02-color.md): 60 / 30 / 10, ecru, sienna, twelve families, combinations
- 3 · [Type](docs/03-type.md): Futura 100's five cuts, its scaling, and the scale
- 4 · [Surfaces and lines](docs/04-surfaces.md): cards, grounds, what's chosen, boxes to type in, hairlines
- 5 · [Shape and space](docs/05-shape-space.md): the corner rule, text in a card, the rhythm, switches, rows, taps
- 6 · [Icons](docs/06-icons.md): the 73, and how to draw one more
- 7 · [Components](docs/07-components.md): the kit, piece by piece
- 9 · [Motion](docs/09-motion.md): 1.2 s from the touch; the lights and a screen assembling itself
- 10 · [Haptics](docs/10-haptics.md): the tick under the finger
- 11 · [Charts](docs/11-charts.md): eleven charts in one family, their light and their colours
- 12 · [Designing an app](docs/12-apps.md): the trip planner and Budgetwise, and the other apps
- 13 · [Widgets](docs/13-widgets.md): on the home screen
- 14 · [Pickers and dialogs](docs/14-dialogs.md)
- 15 · [Accessibility](docs/15-accessibility.md): contrast, motion, touch, readers
- 16 · [App icons](docs/16-app-icons.md): one family
- 17 · [Do and don't](docs/17-do-dont.md)
- 18 · [Loading and scrolling](docs/18-loading-scrolling.md): what shows while it comes, where a bar belongs, and what melts under the clock
- 19 · [Silk](docs/19-silk.md): the picture behind a page's top, its two colours and its grain

## Previews

| | |
|---|---|
| ![Colour](previews/palette.jpg) | ![Type](previews/type.jpg) |
| ![Combinations](previews/combinations.jpg) | ![Loading and scrolling](previews/states.jpg) |
| ![Components](previews/components.jpg) | ![Charts](previews/charts.jpg) |
| ![Icons](previews/icons.jpg) | ![Motion](previews/motion.jpg) |
| ![App icons](previews/app-icons.jpg) | ![Silk](previews/silk.jpg) |

## Using the web kit

```html
<link rel="stylesheet" href="tokens/nova.css">
<script src="icons/icons.js"></script>
<script src="tokens/motion.js"></script>
<script src="tokens/nova.js"></script>
<script src="tokens/charts.js"></script>

<main class="page">
  <div class="head"><div><div class="kicker">Europe · 14 nights</div><h1 class="title">Plan</h1></div></div>
  <div class="seg"><button aria-pressed="true">Whole trip</button><button>A person</button><button>A day</button></div>
  <div class="card pad">
    <span class="lbl">Trip total</span>
    <div><span class="fig big" data-n="60875039">60,875,039</span> <span class="unit">COP</span></div>
  </div>
</main>
<script>
  Nova.init();
  // time what a tap starts from the finger going down, not from the click that follows it
  let down = 0;
  addEventListener('pointerdown', (e) => { down = e.timeStamp; }, true);
  openButton.onclick = () => Motion.at(down, () => {
    showPlan();                                                          // build the page
    Motion.assemble(document.querySelector('.page'), Nova.inView);      // it puts itself together
  });
</script>
```

On Android, start from [`reference/android/`](reference/android): copy the classes into your app's package, put
Futura 100 in `assets/fonts/`, set `Theme.touchedAt` in your activity's `dispatchTouchEvent`, and draw with
`Theme`, `Segmented` and `GlassBar`. For XML layouts, add `tokens/android/values/` to `res/values/`.

To re-render the previews: put Futura 100's five cuts in `fonts/` (or let Jost stand in), `npm i playwright`, then
`node specimens/render.js`. To draw an app's icon: `node tools/app_icon.js path/to/project`.

## History

Nova began as an amber "light in fog" language for Fuji Remote, then grew up in Worldly as navy glass with a robot's
face (Nova 1, in [`archive/`](archive)). Nova 2 was drawn after a car's driver display, first built for the trip planner in December
2026 and carried to every app from there.

On 25 December 2026 Budgetwise set the rules this bundle now follows, and the trip planner took them the same day: a
switch that fades instead of sliding a lit frame with a glint, a white light with no colour in its middle, every switch
44 px in 12 px type, one spacing rhythm, Futura 100 in four cuts scaled to Jost and locked in the apps with one key,
regular labels, velocity bars, and a screen that assembles itself beside the lights. The trip planner then dropped its
frames (grounds for what can be tapped and what's chosen, a bar under a box to type in), and on 26 December Budgetwise
did the same, bringing the small square tag, the tick square, the tile that adds one, lists inside a dialog and the
plain undo line. The same day both apps took two more rules: a section's title is medium, not bold, and a section's
sum beside its title is 16 px, the size of a row's figure, in every section. Then every button with words became a
pill, the floating action's shape, keeping its own colours.

Still on 26 December, Budgetwise set new colours and Nova took them: 60 / 30 / 10 on a black page, ecru for the words,
the tab bar and one lead card, burnt sienna for clay, six families matched in lightness for charts, and combinations
after Sanzo Wada ([chapter 2](docs/02-color.md)). Budgetwise wore them first; the same day every other
app and the app icons followed, and ecru was kept for words and figures alone. Only the classes in
`reference/android/` are still in clay and neutral greys.

Later that day the families went back to the owner's own muted, earthy colours (the first set was too bright), and a
section's total took the colour of its kind.

On 26 December 2026 six more families joined them (stone, ochre, moss, spruce, heather, plum), the order of a chart's
categories was drawn again from the twelve, and the trip planner took all of it.

Later on 26 December 2026 the ecru came off everything but words: the tab bar, the lead card, a switch's chosen cell and the
main button lost it, `.lead` was dropped, and the running lights turned clay.

Then charts became one family of ten (`tokens/charts.js`): bars lit where they start and dark toward a thin line at their
value, by a light fixed to the axis; areas dark, lit only at what's chosen; nothing lit for being chosen in a bar chart.
On 28 December an eleventh joined them, the scale, from Fuji Remote's shutter count.

On 27 December 2026 Nova's corners, its switch and its boxes changed: cards 16 px round (12 since the same evening, when the last borders went),
one curve for cards, boxes, filters and switches, and one rule for a corner inside another; a switch whose chosen piece slides instead of fading, in sentences rather than capitals; a box
to type in with no bar at its foot and a thin line round it while you type; and a search with its filters under it. The
colours stayed as they were. A toggle for on and off came last, at the end of a settings row.

Later that day the driver display itself (one figure with four readouts round it, and its start-up) was taken out, and Nova stopped being
described after a car: the trip planner and Budgetwise had already stopped showing it. Chapter 8 was its
chapter; the others keep their numbers.

The same evening Budgetwise's page became a deep taupe, and the rule that a page is always black became: black, or one
near-black family for the whole app ([chapter 2](docs/02-color.md#an-apps-own-ground)).

On 28 December 2026 numbers stopped being bold: a main total is Medium in the figures cut, told by its size, and a row's value is
regular as its name is, as Budgetwise, the trip planner and Worldly already drew them ([chapter 3](docs/03-type.md)).

The same day LotoLab left black too, for a deep violet with sand ([its ground](docs/02-color.md#an-apps-own-ground)), and its icon
became a four-leaf clover ([chapter 16](docs/16-app-icons.md)).

Fuji Remote followed on the same day, in a deep wine with sage ([its ground](docs/02-color.md#an-apps-own-ground)), its icon a lens's
aperture.

The Deco launcher came last, on 29 December 2026: neutral black, with all its colour in a light behind that follows the app in the middle or the
album cover ([chapter 2](docs/02-color.md#colour-that-follows-the-content)), Nova's shapes at a TV's distance
([chapter 12](docs/12-apps.md#on-a-tv)), and a television with the music's wave for its icon. With it every app has a ground and an icon of its own.

On 2 January 2027 a strip took a switch's motion, from Enigma: its sienna piece slides to the next word instead of fading over, no
other word moves for it, and what is chosen rises in underneath ([chapter 9](docs/09-motion.md#under-a-switch)).

On 30 December 2026 the bars changed, first in Budgetwise and then in the trip planner: colours halfway from the families to vivid, a
light where each bar starts with the silk's sprayed grain in it, no movement, and no flash as a chart opens ([chapter 11](docs/11-charts.md)).
The kit's areas, lines and rings took the colours too.

The same day the other charts followed, after Budgetwise's salary: under a line, straight, stepped or an area's, the light is at the line, brightest at what's chosen, and its
grain scatters away below it; what stands above and below zero and a ring's parts are lit as bars are, the ring's gaps straight; and a whole
shows every category in its colour.

And the app icons were drawn again, Budgetwise's first: a white mark on the app's own ground, one part in its accent, see-through parts
behind and a soft shade ([chapter 16](docs/16-app-icons.md)).

Later that day what goes up under the clock began to melt, in Budgetwise: it stretches, runs together and sinks into the ground
([chapter 18](docs/18-loading-scrolling.md#the-melt)). By that night every app but the Deco launcher had it, SAB Monitor's map all the time, and the silk
swayed at the pace of the small swirls ([chapter 19](docs/19-silk.md#its-folds)). Then type got its rules for bold, for capitals and for buttons, after what Apple, Google and
typographers advise ([chapter 3](docs/03-type.md#a-weight-a-job)); Budgetwise was the first to follow them. That
evening each weight got one job, seen in Futura 100 itself: its Bold, heavier than Jost's, stayed on buttons alone, and Demibold took the names, what's chosen and the sums.
