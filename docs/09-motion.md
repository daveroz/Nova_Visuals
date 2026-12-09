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
| `ease` | cubic-bezier(.2, .8, .2, 1) | moving things: the lit frame, a page rising |
| `land` | cubic-bezier(.5, 1, .89, 1) | things that arrive together: bars, the count. A quadratic ease-out whose end isn't drawn out, so pieces that end together are seen to end together |

## What moves

| | Duration | |
|---|---|---|
| The start-up | ends at 1200 | [chapter 8](08-display.md) |
| A page | rises 28 px as it fades in, 520; its blocks follow 45 apart | |
| The switch's lit frame | 460, `ease` | a glint runs through it, 760 |
| A round button | a light runs once round its ring, 760 | |
| Changing tab | the light glides along the tab bar, 900; a sweep opens along the page top, 720 | |
| A chart | count from 225, bar from 315 (+70 each), rows from 390 (+60 each): all land at 1200 | [chapter 11](11-charts.md) |

Nothing bounces, overshoots, spins (except a working pill's icon) or loops while idle.

## Reduce motion

With the phone's "reduce motion" (`prefers-reduced-motion`, Android's animator scale at 0) nothing moves: pages
appear, numbers show at once, the lit frame jumps.
