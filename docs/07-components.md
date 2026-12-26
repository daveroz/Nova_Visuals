# Components

![Components](../previews/components.jpg)

All in [`tokens/nova.css`](../tokens/nova.css) and [`tokens/nova.js`](../tokens/nova.js).

## Buttons

- **`.btn`**: a pill, the floating action's shape (its ends 22 round), 44 high, on the ground (#171717), no line,
  capitals 12/700. Held, #2C2C2C.
- **`.btn.lit`**: the screen's main action, filled in ink (#F2F2F2) with black words. One a screen.
- **`.btn.round`**: an icon in a 44 px disc on the ground. Pressed, a light runs once round its edge (760 ms).
- **`.pill`**: the floating action, ink with black words, over the tab bar. Once a page. `.working` turns its icon.
- **`.tag`**: a small round-ended label on the ground (11/500 capitals).
- **`.tag.small`**: a small square label inside a row or a tile's name (Salary, Tracked, Estimate): 9/500 capitals on
  #2C2C2C, which shows on a card where the ground would not.

## Switches (`.seg`)

After a car's mode selector: cells on the ground, no line round them; the chosen one lighter (#2C2C2C) with its word
in clay at the same weight. A change fades over, the word in 480 ms and the ground in 360 ms; nothing slides, there's
no glint and no glow. 44 px tall, 12 px type. Tap a word, or swipe across. A change ticks. A switch whose words would
wrap or not fit closes up its letters (`.seg.tight`, set by `Nova.fit`).

```html
<div class="seg"><button aria-pressed="true">Whole trip</button><button>A person</button><button>A day</button></div>
```

## A strip of choices (`.strip`)

For more than three (the trips, the years, the months): chips in a row, on the same ground as a switch's cells, the
chosen one lighter with its word in clay. They share the width equally, a longer word taking just the room it needs;
more than fit scroll sideways, the chosen one brought into view.

## Rows (`.card.list` > `.row`)

Name (16) and detail (13, soft) on the left, a value on the right, a chevron when it opens something. A leading icon
(22, soft), a monogram (`.mono`, 44, on #1C1C1C) or a status dot (8, square: sage fine, clay a look, #4D4D4D off) may
lead. Hairlines between rows.

A bill to tick off is led by a square (`.tick`, 22 px): empty on #2C2C2C, filled #B2B2B2 with a black check once
paid, the row's words then struck through in grey (`.row.paid`). One with nothing to pay yet is the same square
dimmed to 40%, never dashed.

## Tiles (`.tiles` > `.tile`)

Two to a row: a kicker, a figure, its steppers (round − and + buttons). `.tile.on` sits on #1C1C1C. Holding a
stepper repeats it, ticking each step. The open one of a list of cards (a saved trip, a ticket) is shown the same
way: a lighter ground, never a frame. The last tile may add one (`.tile.add`): a plus and soft words on the
ground, lighter while held, never a dashed outline.

## Inputs

- **`.field` > `.lbl` + `.well`**: a label in capitals over a box to type in: #1C1C1C with a 2 px #4D4D4D bar along
  its foot. While typing, the box lightens to #242424 and the bar turns clay.
- **`.well.stepper`, `.well.pick`**: a box that is tapped, not typed in (a count with − and +, a choice that opens a
  list): no bar.
- **`.result`**: a sentence and the figure it gives, on the ground.

## A dialog (`.layer` > `.dialog`)

A #111 square, no line, on a 72% black dim. A 22 px title, a sentence, then `.actions`: the quiet choice first, the
lit one last. A list or a count inside it (`.card.inset`) is tapped, not typed in: #1C1C1C with no bar, a row
lightening to #2C2C2C while held. After an action that can be taken back, what changed and its Undo (`.undo`) sit as
a plain line with their button, no box. See [chapter 14](14-dialogs.md).

## The tab bar (`.tabbar`)

72 px of black under a #333 line. Each tab is an icon (22) over a capitals word (10). The open tab is ink at the same
weight, its icon chosen. Changing tab, a white light glides along the top line from the old tab to the new one, a
sweep opens along the top of the page, and the page rises and assembles itself ([chapter 9](09-motion.md)).

## The rhythm (`.sec-head`, `--block`)

A section's title sits in `.sec-head` (32 px above, 12 below, none right under the head), in medium capitals; its sum
may sit opposite (`.sec-sum`, 16 px figures, the size of a row's, in every section, with a quiet word after them in
`small`). Blocks directly on a page are 16 px apart (`--block`); a `.hint` sits 12 px under its card. See
[chapter 5](05-shape-space.md).

## Velocity bars (`.ychart`, `Nova.ychart`)

A year, a column a month, after a car's velocity bar: [chapter 11](11-charts.md).

## The display

The figure with its readouts: [chapter 8](08-display.md).
