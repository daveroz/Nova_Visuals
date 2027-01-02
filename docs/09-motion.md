# Motion

![Motion](../previews/motion.jpg)

## The rule: settled 1.2 s after the touch

Every animation a tap starts has ended **1.2 s after the finger touched the screen**: not after the click, not after
the page was drawn. On a slow phone the page takes longer to build; that time comes out of the animation, so it still
ends on time. Test it on the real phone, from a screen recording, counting from the frame where the finger lands.

[`tokens/motion.js`](../tokens/motion.js) does this with `Motion.at(t, fn)`: everything `fn` starts is timed from
`t`, the touch's `timeStamp` (take it from `pointerdown`, in the capture phase). Animations use the Web Animations
API, so a redraw never cuts one short, and none leaves anything applied when it ends.

## Curves

| | | |
|---|---|---|
| `ease` | cubic-bezier(.2, .8, .2, 1) | moving things: a page rising |
| `land` | cubic-bezier(.5, 1, .89, 1) | things that arrive together: bars, a title wiping in, rows arriving. A quadratic ease-out whose end isn't drawn out, so pieces that end together are seen to end together |
| the roll | 1 − (1 − t)^3.5 | a figure's digits: quick at first, slow to settle |
| CSS `ease` | | a choice changing: the word's colour (480), the ground (360) |

## What moves

| | Duration | |
|---|---|---|
| A page | rises 28 px as it fades in, 520; its blocks follow 45 apart | switches and strips have no motion of their own: they rise with the page, as the cards do |
| On or off | the piece slides over, 320, the same curve; what is beside or under a choice never moves because of it |
| A switch's or strip's choice | the piece slides to it, 320 (`cubic-bezier(0.3, 0.8, 0.3, 1)`, no overshoot), a strip's taking each chip's width on the way; the word fades to ecru, 320 | no other word moves; no bounce, no glint, no glow; at once with reduced motion |
| What it chose | rises 28 px as it fades in, 560, while the piece slides; its rows follow | `Motion.panelIn`, [below](#under-a-switch) |
| A round button | a light runs once round its edge, 760 | |
| Changing tab | a clay light glides along the tab bar, 900; a sweep opens along the page top, 720 | both one colour, fading at the ends |
| A chart | with its page from 380 to 1200, its figure from 300; in a section just picked 160 to 900; scrolled to, 700 | [chapter 11](11-charts.md) |
| Velocity columns | grow from the bottom from 300, 30 apart, all landing at 1200; the chosen share rises as they land | `Motion.columns(chart)` |

Nothing bounces, overshoots, spins or loops while idle. What is loading breathes, slowly, until it is there
([chapter 18](18-loading-scrolling.md)).

## A screen assembling itself

The second language, beside the lights and never instead of them: as a page opens, it puts itself together. Each
piece is timed from the touch and done by 1.2 s; only what's in view (above the tab bar) moves.

| Piece | From | Lasts | How |
|---|---|---|---|
| The title wipes in (`Motion.wipe`) | 60 | 640 | behind a soft edge, from 30% to full, `land` |
| The kicker and sub light up (`Motion.light`) | 140, 90 apart | 380 | 0 → 40% → full |
| Section titles and labels light up | 200, 50 apart | 380 | |
| Figures roll in (`Motion.digits`) | 300 | 860 | digit by digit, [below](#numbers-that-roll); words in a figure's place ("No rain") come into focus from a 6 px blur and 25%, 560 (`Motion.focus`) |
| Rows and tiles arrive (`Motion.cascade`) | 380, at most 55 apart, all within 320 | 420 | 10 px up as they fade in, `land` |
| A dialog | title 40 / 520; its body 90, at most 50 apart / 380; its main button, a pill, grows from a dot at its centre 320 / 420 (`Motion.spread`, no radius) | | |
| The floating button | grows from its centre as it appears, 260 / 480 | | |

`Motion.assemble(page, inView)` does the kit's set; an app picks its own pieces with the same calls.

## Numbers that roll

A figure changes as a car's speed does: in each place the old digit leaves upwards and the ones before the new one
switch by, quick at first and slow to settle. It never counts through amounts that aren't its own.

- **Each place on its own.** A digit that stays the same stays still. The last place starts first, each one 26 ms after the one
  to its right, all within 160, and all have settled by the end.
- **Few digits pass**: at most four in the last place, three in the next, two in the rest, always the last ones before the new digit, and at 40%, so no amount
  is ever read that isn't one.
- **Up when it rises, down when it falls.**
- **Soft at the edges.** Digits come and go through a soft edge just over and under the line, never cut by a hard one.
- **Nothing around it moves.** It has its new width from the start; a longer or shorter amount slides its places across, and the currency right
  beside it goes along.

| When | Starts | Lasts |
|---|---|---|
| It changes where it stands (another month, a new reading, a converter's result) | at once | 600 |
| Its page opens: it comes in from nothing | 300 | 860, a chart's total 900 |
| It changes while it is still coming in | as it was | it lands on the new amount when it was going to |
| A finger runs along a chart, a box is being typed in | | no roll: the value shows at once; the chart's rolls back as the finger lifts |
| A dialog is open over it | | no roll |

Only figures: the amounts a page is about and those read beside them. Rows, axes, tables and dates show at once, and words come into focus.

On the web `Motion.digits(el, to, was, delay, duration, up)` rolls an element's text; `Motion.countUp(el, format, delay, duration, was)` does it from
`data-n`. While it rolls the element holds the digits' strips, so keep what it says yourself: don't read it back from the page.
On Android it's [`Rolling`](../reference/android/Rolling.java): `figure.rolling().hold(was, to, up)`, then `start(wait, lasts)`.
Widgets don't roll.

## Under a switch

A switch or a strip that changes what is under it stays put, and what it chose comes in as a page does, sooner: from the touch, done by 900.
Koma's and Enigma's do.

| Piece | From | Lasts | How |
|---|---|---|---|
| The switch's piece slides | 0 | 320 | |
| The blocks under it rise, together | 0 | 560 | 28 px up as they fade in, `ease` |
| Titles and labels light up | 40, 60 apart | 380 | |
| Figures roll in | 100 | 760 | |
| Rows and tiles arrive | 140, at most 50 apart, all within 300 | 380 | |
| Its chart | 160 | to 900 | `lightBar` and `lightRows` with `'panel'` |

```js
seg.addEventListener('pick', (e) => Motion.at(down, () => {
  const part = show(e.detail);          // draw what was chosen: an element, or several; never the switch
  Motion.panelIn(part, Nova.inView);
}));
```

Everything the choice draws takes part, a hint and "Nothing here yet" included: what shows at once beside what rises looks left behind.
What holds rows that rise mustn't cut them at its edge; give the first and the last the corners instead. In a native app, set it going only once what was
drawn has its place on the screen, which can be a frame later than the tap's own: started before, it is skipped and everything just appears.

## On Android: keep the main thread free while things move

On the web, a transform or a fade runs off the main thread, so building the next page doesn't touch it. On Android an
animator runs on the main thread: build a page or redraw the widgets while a switch's piece slides over and the slide
stops dead, then jumps to its end, so it's barely seen. Work like that waits until the motion a control started has played
(`Theme.whenStill`, in [`reference/android/`](../reference/android)), and drawing that needn't be on the main thread
(the widgets' pictures) moves off it.

## Reduce motion

With the phone's "reduce motion" (`prefers-reduced-motion`, Android's animator scale at 0) nothing moves: pages
appear, figures show at once without rolling, a choice changes at once.
