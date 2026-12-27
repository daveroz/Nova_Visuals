# Corner to corner

A page needn't be cards with gaps between them. Its picture and its colour can take the whole screen, and be the layout.

> **1. The ground reaches the edges; words and buttons don't.** A picture, a color, a row and a line run to the sides of
> the screen, under the clock and behind the tabs. Text and what is tapped stay 16 px in, clear of the phone's own bars.
>
> **2. One stage a page, at the top, four tenths of the screen at most.** What the page is about fills it: its
> picture, and its name on it. What comes next has to show under it without scrolling. With no picture it is **low**: a few words and one button.
>
> **3. The rest is on a sheet that slides over it**, from side to side and down to the foot, 12 px round at its two upper
> corners. The stage goes on 12 px or more behind them, so the curve is seen.
>
> **4. What is partly hidden is cut the same on both sides.** One card in the middle, its neighbors as wide to the left
> as to the right. A row that starts at the left is cut by the right edge.
>
> **5. Words over a picture stand on a shade**, dark enough for any picture. Buttons over it bring their own ground.
>
> **6. One thing may stand on the seam**: the page's main button, half on the stage and half on the sheet.
>
> **7. Scrolled, the stage stands still and the sheet goes up over it.** What is on the stage fades just before the sheet
> gets to it; its picture drifts up a fifth as far as the finger goes. One thing fades after another from the bottom, so nothing is ever cut through or read under something else.

- **A sheet is a page, not a card.** It touches both sides of the screen, so what stands on it stands alone and keeps
  its 12 ([chapter 5](05-shape-space.md)); it isn't halved as in a card. Cards on it are a step lighter than it is.
- **Under the clock** the page may be seen, but not read: once it is scrolled, what goes under the clock fades out there.
- **The finger moves it, not a clock.** How far the sheet is up decides how much has faded; scroll back and it all comes
  back the same way. Each thing takes its last 16 px to go; the picture dims slowly to a quarter.
- **The stage's own buttons** (back, a star) go with it, as the phone's own back always works. Where a page has no other
  way back, that one button stays.
- **With reduce motion on** the stage scrolls away with the rest, and nothing fades.
- **The ground behind a card on the stage** is the app's own, the same on every tab ([chapter 20](20-layouts.md)). It doesn't change with the card.
- **Still no borders** and no lines round the stage: the change of ground is the edge.
- **A long name** is 34 on two lines, else 22, and is cut after three. Only a name of three lines may push the sheet further, never past half the screen.

All of it is in [`tokens/layout.css`](../tokens/layout.css); the heart of it:

```css
.wide-out { margin-inline: calc(50% - 50vw); }                      /* from a centered column to the sides of the screen */
.stage { position: sticky; top: calc(var(--inset-top) + 20px); min-height: 268px; }   /* where it stands anyway: it never moves */
.stage .art { position: absolute; z-index: -1; inset: calc(0px - var(--inset-top) - 20px) calc(50% - 50vw) -56px; }
.stage .art::after { content: ''; position: absolute; inset: 0;     /* the clock's shade, and the words' */
  background: linear-gradient(rgb(0 0 0 / .5), transparent 28%), linear-gradient(transparent 16%, rgb(0 0 0 / .66) 56%, rgb(0 0 0 / .74)); }
.lift  { position: relative; z-index: 1; margin: 44px calc(50% - 50vw) 0; padding: 20px calc(50vw - 50%); border-radius: var(--r) var(--r) 0 0; }
.lift > .main { margin-top: calc(-20px - var(--tap) / 2); }        /* half on each */
@supports (animation-timeline: scroll()) {                          /* the drift; without it the picture stands still */
  .page { scroll-timeline: --page y; }
  .stage .art img { animation: drift linear both; animation-timeline: --page; animation-range: 0 500px; }
}
@keyframes drift { to { transform: translateY(-100px); } }
@media (prefers-reduced-motion: reduce) { .stage { position: relative; } .stage .art img { animation: none; } }
.reel  { --one: calc(100vw - 72px); display: flex; gap: 12px; padding: 0 calc((100% - var(--one)) / 2); overflow-x: auto; scroll-snap-type: x mandatory; }
.reel > * { flex: 0 0 var(--one); scroll-snap-align: center; }      /* 24 px of each neighbor */
```

```js
page.addEventListener('scroll', () => {                              // only opacity: the sheet itself is the phone's own scrolling
  const edge = main.getBoundingClientRect().top;
  for (const e of stage.querySelectorAll('.words > *')) e.style.opacity = Math.max(0, Math.min(1, (edge - e.getBoundingClientRect().bottom) / 16));
}, { passive: true });
```

A page in an Android WebView gets the room under the bars from the app: draw behind both, and hand the page their heights
as `--inset-top` and `--inset-bottom`.

Where it comes from:

- **1**: Apple, [Layout](https://developer.apple.com/design/human-interface-guidelines/layout): full-screen background
  content goes on underneath toolbars and tab bars, while controls respect the safe area. Android,
  [Edge-to-edge](https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge): backgrounds and
  divider lines run to the edge, text and buttons are inset.
- **4**: Apple, Layout: partly hidden content keeps the same width on each side of the screen.
- **5**: Apple, [Materials](https://developer.apple.com/design/human-interface-guidelines/materials): a dark layer of 35%
  under controls on bright content. Nova goes darker, as it sets words on it, not only symbols.
- **The clock's fade**: both ask for a gradient there rather than a solid bar.
- **7**: Android's [collapsing toolbar](https://developer.android.com/reference/com/google/android/material/appbar/CollapsingToolbarLayout)
  names three ways for what is on top: *pinned* (stands still), *parallax* (moves slower) and scrolled away. Nova pins the words and gives the picture
  a little parallax.
  Its large title fades out as it collapses.
- **Reduce motion**: W3C, [Animation from interactions](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions):
  a background moving at another pace than what is before it can make people ill, and must be possible to turn off.
- **2, 3 and 6**, the order things fade in, and every number not named above, are Nova's own.
