# Components

![Components](../previews/components.jpg)

All in [`tokens/nova.css`](../tokens/nova.css) and [`tokens/nova.js`](../tokens/nova.js).

## Buttons

- **`.btn`**: square, 44 high, a 1 px #333 line, capitals 12/700. Pressed, #181818.
- **`.btn.lit`**: the screen's main action, filled in ink (#F2F2F2) with black words. One a screen.
- **`.btn.round`**: an icon in a 44 px circle with a 1 px ring. Pressed, a light runs once round the ring (760 ms).
- **`.pill`**: the floating action, ink with black words, over the tab bar. Once a page. `.working` turns its icon.
- **`.tag`**: a small round-ended label (11/500 capitals).

## Switches (`.seg`)

After a car's mode selector: two or three cells stepping black to grey, the lit frame sliding to the choice (460 ms)
with a glint running through it, its word in clay and Bold. Tap a word, or swipe across. A change ticks.

```html
<div class="seg" style="--n:3"><button aria-pressed="true">Whole trip</button><button>A person</button><button>A day</button></div>
```

## A strip of choices (`.strip`)

For more than three: chips in a row that scrolls, cells stepping darker to lighter, the lit frame (`.strip-frame`)
moving to the chosen chip, its word in clay.

## Rows (`.card.list` > `.row`)

Name (16) and detail (13, soft) on the left, a value on the right, a chevron when it opens something. A leading icon
(22, soft), a monogram (`.mono`, 44, framed) or a status dot (8, square: sage fine, clay a look, #4D4D4D off) may
lead. Hairlines between rows.

## Tiles (`.tiles` > `.tile`)

Two to a row: a kicker, a figure, its steppers (round − and + buttons). `.tile.on` has the lit frame. Holding a
stepper repeats it, ticking each step.

## Inputs

- **`.field` > `.lbl` + `.well`**: a label in capitals over a sunk well; focused, the well's line goes clay.
- **`.result`**: a sunk line with a sentence and the figure it gives.

## A dialog (`.layer` > `.dialog`)

A #111 square with a #333 line on a 72% black dim. A 22 px title, a sentence, then `.actions`: the quiet choice
first, the lit one last. See [chapter 14](14-dialogs.md).

## The tab bar (`.tabbar`)

72 px of black under a #333 line. Each tab is an icon (22) over a capitals word (10). The open tab is ink and Bold,
its icon chosen. Changing tab, a light glides along the top line from the old tab to the new one, a sweep opens
along the top of the page, and the page rises.

## The display

The figure with its readouts: [chapter 8](08-display.md).
