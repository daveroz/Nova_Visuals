# Components

![Components](../previews/components.jpg)

All in [`tokens/nova.css`](../tokens/nova.css) and [`tokens/nova.js`](../tokens/nova.js).

## Buttons

- **`.btn`**: a pill, the floating action's shape (its ends 22 round), 44 high, on the ground (#1B1A17), no line,
  capitals 12/700. Held, #36332D.
- **`.btn.lit`**: the screen's main action, filled in burnt sienna with ecru words. One a screen.
- **`.btn.round`**: an icon in a 44 px disc on the ground. Pressed, a light runs once round its edge (760 ms).
- **`.pill`**: the floating action, burnt sienna with ecru words, over the tab bar. Once a page.
- **Always in capitals, and words or an icon, never both** ([chapter 3](03-type.md#a-button)).
- **`.tag`**: a small round-ended label on the ground (11/500 capitals).
- **`.tag.small`**: a small square label inside a row or a tile's name (Salary, Tracked, Estimate): 9/500 capitals on
  #36332D, which shows on a card where the ground would not.
- **Tags of facts** (Koma's genres, a Fuji recipe's film and settings) are plain words: 400, sentence case, never bold or in capitals.
  Where they fill rows they're a [group](05-shape-space.md): 28 high, 4 apart, the outer corners larger than the inner, none under 4.
- **The dial** (Fuji Remote's remote): a value among steps whose ends aren't known. A ruler of ticks turns under a mark that stays in the
  middle, a tick longer every third step, a − and a + at its ends for one step at a time. A few values share one dial: each is a cell of
  a group, and the chosen one is the dial's. A value the device sets by itself says so ("auto") and the dial dims.

## A section's total (`.tone-*`)

Add it to the block that holds an open section's total, never to a chart: the block takes the section's colour, with ecru
words. One a page. Its bar and rows stay on black under it, as on Budgetwise's Planner and Balance.

## Switches (`.seg`)

One track on the ground with 12 px corners (6 in a card, its piece 4), no line round it; behind the chosen word a warm grey piece (#4A463E, 8 px
corners), the word ecru and Demibold. Choosing another slides the piece to it in 320 ms, with no bounce, glint or
glow. 44 px tall, 14 px type, words written as sentences. Tap a word, or swipe across. A change ticks. A switch whose
words would wrap or not fit closes up (`.seg.tight`, set by `Nova.fit`).

`.seg.lead` is the page's leading switch, the one that changes what the whole page shows: its piece is burnt sienna. One
a page, and never beside a strip.

`Nova.init` (or `Nova.seg`) adds the piece, and it follows `aria-pressed` whoever sets it. Where a choice draws the page
afresh, the new switch's piece starts from where the old one stood, so it still slides.

```html
<div class="seg"><button aria-pressed="true">Whole trip</button><button>A person</button><button>A day</button></div>
```

## On or off (`.flip`)

At the end of its row, 48 × 28, 6 px corners and 4 on its piece, which slides over in 320 ms: #36332D off, burnt sienna on. The
whole row is what is tapped, and it ticks. It is only for on or off, and takes effect at once: a choice between things is a `.seg`,
one with more to set opens a dialog. What it does is the row's detail, so the row reads the same on and off.

The page only changes `aria-checked`; the piece and its colour follow.

```html
<button class="row" role="switch" aria-checked="true"><span class="words"><span class="name">Data saver</span></span><span class="flip"><i></i></span></button>
```

## A strip of choices (`.strip`)

For more than three (the trips, the years, the months): chips in a row on the same track as a switch, the
chosen one on a burnt sienna piece, its word ecru and Demibold. Choosing another slides the piece to it in 320 ms, taking the width of each
chip on the way. They share the width equally, a longer word taking just the room it needs when chosen, **so no other word moves**. Those that
don't fit stand closer, then in 12 px; more than fit even so scroll sideways, the chosen one brought into view.

`Nova.init` (or `Nova.strip`) adds the piece, and it follows `.on` whoever sets it, a strip drawn afresh included, as a switch's does.

```html
<div class="strip"><button class="chip on">All</button><button class="chip">Passwords</button><button class="chip">Cards</button><button class="chip">Notes</button><button class="chip">Documents</button></div>
```

What a switch or a strip chooses comes in under it ([chapter 9](09-motion.md#under-a-switch)). `node tools/check-still.js` finds a switch or a
strip whose words move, or whose piece doesn't stand behind the chosen one.

## Rows (`.card.list` > `.row`)

Name (16) and detail (14, soft) on the left, a value on the right, a chevron when it opens something. A leading icon
(22, soft), a monogram (`.mono`, 44, on #22201D) or a status dot (8, square: olive fine, sienna a look, #5C574E off) may
lead. Hairlines between rows.

A bill to tick off is led by a square (`.tick`, 22 px): empty on #36332D, filled #BDB6A9 with a black check once
paid, the row's words then struck through (`.row.paid`). One with nothing to pay yet is the same square
dimmed to 40%, never dashed.

## A group (`.group`)

Parts of one thing side by side, 4 px apart, read as one shape: its four outer corners are 12 round and every corner
inside is half of that, 6, never square ([chapter 5](05-shape-space.md)). Give it its columns; `Nova.init` works out the corners.

```html
<div class="group" style="grid-template-columns: repeat(3, 1fr)"><div class="part">…</div><div class="part">…</div><div class="part">…</div></div>
```

`.part` is a plain part on a card's ground. `.wide` takes the whole row.

## Tiles (`.tiles` > `.tile`)

Two to a row: a kicker, a figure, its steppers (round − and + buttons). `.tile.on` sits on #22201D. Holding a
stepper repeats it, ticking each step. The open one of a list of cards (a saved trip, a ticket) is shown the same
way: a lighter ground, never a frame. The last tile may add one (`.tile.add`): a plus and soft words on the
ground, lighter while held, never a dashed outline.

A count with its − and + is `.count`: the two discs are drawn 40 and tapped at 44, 4 apart, and go under the count where a
narrow tile has no room beside it.

## A settings card (`.sec-state` + `.card-note` + rows)

How a setting is shown (Budgetwise's Settings, the trip planner's Trips page):

1. **Its state beside the section's title**, quietly: "Backups · 17 min ago", "Payday · Mon 25 Jan", "Not
   connected". Nothing beside it where there is no state (a browser, where Google Drive can't run).
2. **One small line opening the card** (`.card-note`, 14, soft): what to know (its size, how far away, why the date
   moved). What went wrong takes this line, in sienna (`p.warn`). The card's one button, if it has one (Connect),
   sits under the line.
3. **Then rows**, each a tap: a name, what it is set to on the right, a chevron. One row opens one dialog with
   everything it sets (how often and on which network: two switches in one dialog). A choice with consequences
   asks where from in a dialog of its own (Restore: from Google Drive, from a file, or not).
4. **The page's one action** (back up now) is the round button at the page's head, never a second button in the card.
   Who is signed in, and Disconnect, sit as a plain line under the card.

## Inputs

- **`.field` > `.lbl` + `.well`**: a label in capitals over a box to type in: 50 px, #22201D, 12 px corners, 6 in a card. While
  typing, the box lightens to #36332D and its caret is clay; no line goes round it.
- **`.well.stepper`, `.well.pick`**: a box that is tapped, not typed in (a count with − and +, a choice that opens a
  list): no line.
- **`.result`**: a sentence and the figure it gives, on the ground.
- **`.well.money`**: an amount, its figure to the right in 22 px figures. No currency code in the box: the page says
  the currency once.
- **`.mgrid` > `.well.money.mcell`**: twelve months, three across (two on a phone under 360 px), one group: 4 px
  apart, its outer corners 12, those inside 6. Each
  box (64 px) holds its month and weeks in its corner (12, label; the weeks quieter) and its amount at its foot.
  Every amount is drawn at one size, the largest at which the longest shows whole (`Nova.fit`), so none is cut and
  none stands out. Above them, one amount for all twelve: a box with three round buttons, **=** puts it in every
  month, **−** and **+** take it away or add it, and an Undo line says what changed.

## A search and its filters (`.find` + `.filters`)

A 44 px bar: the glass, the box, and at its end the filters' button with how many are set (`b`). While typing, its
ground lightens and the glass turns clay. The button opens the filters under it (`aria-expanded`), one group: two to a row, each a small label over
what it is set to; the last alone takes the whole row, and one that is set (`.set`) is filled in warm grey.

```html
<form class="find"><i data-i="search"></i><input type="search" placeholder="Search trips" aria-label="Search trips">
  <button type="button" aria-expanded="true" aria-label="Filters, 1 set"><i data-i="filter"></i><b>1</b></button></form>
<div class="filters"><button class="set"><small>Status</small><b>Finished</b></button><button><small>Year</small><b>Any</b></button></div>
```

## A dialog (`.layer` > `.dialog`)

A #12110F card with 12 px corners, no line, on a 72% black dim. A 22 px title, a sentence, then `.actions`: the quiet choice first, the
lit one last. A list or a count inside it (`.card.inset`) is tapped, not typed in: #22201D with 6 px corners, a row
lightening to #36332D while held. After an action that can be taken back, what changed and its Undo (`.undo`) sit as
a plain line with their button, no box. See [chapter 14](14-dialogs.md).

## The tab bar (`.tabbar`)

72 px of the card's #12110F, no line. Each tab is an icon (22) over a capitals word (11). The rest are #9C958A; the open
tab is clay #C18B68, Demibold. Changing tab, a clay light glides along the top line from the old tab to the new one, a
sweep opens along the top of the page, and the page rises and assembles itself ([chapter 9](09-motion.md)).

## The rhythm (`.sec-head`, `--block`)

A section's title sits in `.sec-head` (32 px above, 12 below, none right under the head), in medium capitals; its sum
may sit opposite (`.sec-sum`, 16 px figures, the size of a row's, in every section, with a quiet word after them in
`small`). Where a card has a state rather than a sum (when the last backup went, the next payday), the state sits
opposite instead (`.sec-state`, 16 regular, soft), never as a big figure in the card. Blocks directly on a page are 16 px apart (`--block`); a `.hint` sits 12 px under its card. See
[chapter 5](05-shape-space.md).

## Velocity bars (`.ychart`, `Nova.ychart`)

A year, a column a month: [chapter 11](11-charts.md).

## The other charts (`tokens/charts.js`)

Single bars, rankings, above and below, areas, lines, step lines, split bars and rings: [chapter 11](11-charts.md).

