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
| `land` | cubic-bezier(.5, 1, .89, 1) | things that arrive together: bars, the count, a title wiping in, rows arriving. A quadratic ease-out whose end isn't drawn out, so pieces that end together are seen to end together |
| CSS `ease` | | a choice changing: the word's colour (480), the ground (360) |

## What moves

| | Duration | |
|---|---|---|
| The start-up | ends at 1200 | [chapter 8](08-display.md) |
| A page | rises 28 px as it fades in, 520; its blocks follow 45 apart | switches and strips have no motion of their own: they rise with the page, as the cards do |
| On or off | the piece slides over, 320, the same curve; what is beside or under a choice never moves because of it |
| A switch's or strip's choice | a switch's piece slides to it, 320 (`cubic-bezier(0.3, 0.8, 0.3, 1)`, no overshoot); a strip's chip fills in sienna, 320; the word fades to ecru, 320 | no bounce, no glint, no glow; at once with reduced motion |
| A round button | a light runs once round its edge, 760 | |
| Changing tab | a clay light glides along the tab bar, 900; a sweep opens along the page top, 720 | both one colour, fading at the ends |
| A chart | with its page from 380 to 1200, its count from 300; in a section just picked 160 to 900; scrolled to, 700 | [chapter 11](11-charts.md) |
| Velocity columns | grow from the bottom from 300, 30 apart, all landing at 1200; the chosen share rises as they land | `Motion.columns(chart)` |

Nothing bounces, overshoots, spins (except a working pill's icon) or loops while idle. What is loading breathes, slowly, until it is there
([chapter 18](18-loading-scrolling.md)).

## A screen assembling itself

The second language, beside the lights and never instead of them: as a page opens, it puts itself together. Each
piece is timed from the touch and done by 1.2 s; only what's in view (above the tab bar) moves.

| Piece | From | Lasts | How |
|---|---|---|---|
| The title wipes in (`Motion.wipe`) | 60 | 640 | behind a soft edge, from 30% to full, `land` |
| The kicker and sub light up (`Motion.light`) | 140, 90 apart | 380 | 0 → 40% → full |
| Section titles and labels light up | 200, 50 apart | 380 | |
| Figures come into focus (`Motion.focus`) | 300 | 560 | from a 6 px blur and 25%, as they count |
| Rows and tiles arrive (`Motion.cascade`) | 380, at most 55 apart, all within 320 | 420 | 10 px up as they fade in, `land` |
| A dialog | title 40 / 520; its body 90, at most 50 apart / 380; its main button, a pill, grows from a dot at its centre 320 / 420 (`Motion.spread`, no radius) | | |
| The floating button | grows from its centre as it appears, 260 / 480 | | |
| A figure that changed where it stands | rolls from what it showed to what it shows, 600 (`Motion.countUp(…, was)`) | | not while a dialog is open |

`Motion.assemble(page, inView)` does the kit's set; an app picks its own pieces with the same calls.

## On Android: keep the main thread free while things move

On the web, a transform or a fade runs off the main thread, so building the next page doesn't touch it. On Android an
animator runs on the main thread: build a page or redraw the widgets while a switch's piece slides over and the slide
stops dead, then jumps to its end, so it's barely seen. Work like that waits until the motion a control started has played
(`Theme.whenStill`, in [`reference/android/`](../reference/android)), and drawing that needn't be on the main thread
(the widgets' pictures) moves off it.

## Reduce motion

With the phone's "reduce motion" (`prefers-reduced-motion`, Android's animator scale at 0) nothing moves: pages
appear, numbers show at once, a choice changes at once.
