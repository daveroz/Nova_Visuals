# Loading and scrolling

![Loading and scrolling](../previews/states.jpg)

## Loading

> **1. Under a second, nothing.** A quick answer needs no notice, and a flash of one is worse than none.
>
> **2. Longer, the page's shape.** Plain blocks the size of what's coming. Their room is kept from the first moment, so
> nothing jumps when it arrives.
>
> **3. A known amount is a line that fills**, with its number: a download, a backup, the pages of a chapter.
>
> **4. What's there stays** until the new arrives. Nothing is emptied to be loaded again; after a second it dims.
>
> **5. What didn't load says so in its place**, in a sentence, with "Try again" beside it.

- **The blocks** (`.blank`) are #22201D (#36332D in a card), with the corner of what they stand for: `.pic.blank` for a picture,
  `.card.blank` for a card, `.blank.line` for a line of words. They come up from half a second to one, then breathe
  (1.6 s each way, to 55%), so it's plain that something is still happening. With reduce motion on they are still.
- **Draw what is known.** A row's icon, a page's title and its switches are there at once; only what has to come is a
  block. Three or four rows are enough: as many as the screen shows.
- **The line** (`.progress`) is 3 px, clay on #3A3731: what it is on the left (14, soft), the number on the right (14, ink). It
  only goes forward, and goes away when it's done. An amount that isn't known is never drawn as a line.
- **No spinner.** The one thing that turns is the floating pill's icon, for work asked for with that button.
- **A button that is working** keeps its size and its words, and isn't tapped twice.

```js
Nova.busy(list, '<div class="pic blank"></div>'.repeat(6));   // what it shows stays; only an empty one takes the blocks
try { const items = await load(); Nova.ready(list); list.innerHTML = draw(items); }
catch (e) { Nova.failed(list, 'The catalog didn’t load.', again); }

el.innerHTML = Nova.progress('Backing up', 0);                 // 0 to 1
Nova.fill(el.firstChild, 0.42, '5 of 12');                     // the number, or your own words for it
```

## Scrolling

> **1. A page has the phone's own bar**, thin, only while it scrolls. It ends where the tab bar begins, never over it.
>
> **2. A row that goes sideways has none**: its last one is cut by the edge, which says there is more.
>
> **3. A long list in a dialog fades at its foot** while there is more under it.
>
> **4. One thing scrolls up and down at a time.** A dialog's list scrolls, not the dialog as well.
>
> **5. With a mouse, a thin bar in Nova's colours**, with no track behind it.
>
> **6. What goes up under the clock melts**: it stretches, runs together and sinks into the ground.

- **A sideways row** (`.rail`) reaches the page's edges and shows two and a bit (`--show: 2.4`). Never a whole number: a row
  that ends exactly at the edge looks finished.
- **A list in a dialog** (`.scrolls`) is at most 52% of the screen high; its last 48 px fade, and stop fading at its end. What acts
  on it (Cancel, Done) stays under it, in sight.
- **The bar runs only beside what it moves.** A tab bar, or anything else that stays put at the foot, isn't part of what
  scrolls, so the bar stops above it.
- **With a mouse** it is #5C574E. It is never hidden where nothing else says there is more.
- **What scrolls keeps its place**: coming back to a page, it is where you left it. A list that reaches its end doesn't
  start moving the page behind it (`overscroll-behavior: contain`).

### The melt

Where a page runs to the top edge, words would pass under the clock and be read through it. A plain dark band cuts them off; the melt
lets them go. It began in Budgetwise, on 30 December 2026.

- **A strip from the top edge to 22 px under the status bar**, no taller: what is being read is never touched.
- **Three things at once**: every line is drawn from further down the nearer it is to the edge (half the strip's height at the edge itself), so shapes
  stretch up; a blur grows from 0.7 to 14 px; and the ground comes over it, to 78% at the edge, so the clock stays plain to read.
- **Each eases in from nothing** at the strip's foot, on a curve flat at both ends. No line shows where it starts.
- **None at rest.** It comes with the finger, whole once the page is 56 px up, and goes the same way. Nothing plays by itself, so
  reduce motion leaves it as it is.
- **Always there over a map.** A map or a picture that is the page always runs under the clock, so its melt is always whole, under any
  card that stands on it (SAB Monitor).
- **One, at the top.** Not at a page's foot, not on a card, not in a dialog, whose list fades.

```js
Nova.melt();          // the page; once
Nova.melt(box);       // a box that scrolls by itself (its parent is positioned)
Nova.melt(map, { always: true }); // a map or a picture that always runs under the clock
```

It needs a filter behind an element (`backdrop-filter: url(#…)`, Chromium and Android's WebView); elsewhere the strip only dims. An Android app
that draws the page under the status bar gives its height as `--inset-top`.

In a native Android app it is [`Melt.java`](../reference/android/Melt.java): the graphics chip draws it over the page and the silk behind it on
Android 13 and later, and before that the strip only dims. Give it the view that holds both and an empty one over the strip, tell it the status
bar's height (`under`), and how far up the page is (`scrolled`). A TV has no clock over its page, so none there.

`node tools/check-scroll.js page.html` lists what scrolls inside something that scrolls the same way, a sideways row
that ends exactly at the edge, and a list whose foot doesn't fade.

On Android: `setVerticalFadingEdgeEnabled(true)` with a 48 dp `setFadingEdgeLength` on a dialog's list, `setHorizontalScrollBarEnabled(false)`
on a sideways row, and the system's own bars everywhere else. An app that is a page in a
`WebView` has its bar drawn by the phone, over the page's whole height: `webView.setPadding(0, 0, 0, tabBarHeight)` ends it above
the tab bar (the page itself ignores the padding).

## Where it comes from

Apple's [Loading](https://developer.apple.com/design/human-interface-guidelines/loading) asks to "show something as soon as possible", its
[Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) for a determinate one when possible and for one that keeps moving, and its
[Scroll views](https://developer.apple.com/design/human-interface-guidelines/scroll-views) to "make it apparent when content is scrollable" and to avoid one scroll view inside another of
the same orientation. The second, the blocks, the cut row, the fade and every size here are Nova's own choice.
