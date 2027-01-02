# Type

![Type](../previews/type.jpg)

Nova is set in **Futura 100**, in five cuts: **Text Bold** (700) for buttons alone; **Text Demibold** (600) for titles, sections, what's chosen and sums;
**Text Medium** (500) for tabs, tags and what is typed in; **Text Book** (400) for everything read; and **Medium** (500, the display cut, as
`Futura 100 Figures`) for figures, the biggest too. Without a licence, **Jost** stands in (see [`fonts/`](../fonts)).

Futura 100 draws larger than Jost at the same size: its capitals are 7.7% taller and its words up to 10% wider. So it
is scaled to Jost's capital height (`size-adjust: 92.8%`), and every size below reads the same in either face: a
layout made with one fits the other. It loads with `font-display: block`, so a page never shows one face and then
jumps to the other. Its stylistic set 01 (`ss01`) is never turned on.

## The scale

Seven sizes, and no others. A step is always big enough to see, so size alone says which of two things comes first:

| Size | What it is for |
|---|---|
| **44** | The page's one main total (500, figures) |
| **34** | A page's title (Demibold); a card's main total (500, figures) |
| **22** | A dialog's title (Demibold); a subtotal or a typed amount that stands on its own (500, figures) |
| **16** | What is read first: a row's name and its value, a section's sum, a list's total, a long description |
| **14** | What explains it: a label, a detail under a name, a hint, a switch's words |
| **12** | Section titles and buttons, in capitals; a chart's key |
| **11** | The least: tabs, a chart's months, small tags |

And three rules:

1. **A sum is the size of what it adds up**: 16, beside a section's title or closing a list. Only a total that stands on
   its own is bigger: 22, then 34 as a card's main one.
2. **One 44 a page**, so there is no doubt which number the page is about.
3. **Within a size, colour gives the order**: ink for names and values, soft for details, label for labels. Weight
   tells the few things in [A weight, a job](#a-weight-a-job); a big number stands out by its size.

Apple and Google both work from a fixed list like this one, each role with its size (Apple's
[text styles](https://developer.apple.com/design/human-interface-guidelines/typography): 34, 28, 22, 20, 17, 16, 15, 13, 12, 11;
Google's [Material 3](https://developer.android.com/develop/ui/compose/designsystems/material3): 57 down to 22, 16, 14, 12, 11), and Apple
too asks for size, weight and colour together. Neither names a size for a total or a subtotal: those are Nova's own choice.
Figures that shrink to fit may stand between two sizes, and so may a monogram; a picture made of type (a cover's name,
THE END) is a drawing, outside the list. `node tools/check-text.js page.html` lists any other size.

| Style | Size | Weight | Tracking | Case | Colour |
|---|---|---|---|---|---|
| Title | 34 (22 in a dialog) | 600 | +0.02em (0.04) | capitals | ink |
| Kicker, label | 14 | 400 | 0 | sentence | label |
| Section | 12 | 600 | +0.1em | capitals | soft |
| A section's sum, a list's total | 16, a row's size, in every section | 600 | −0.01em | | ink |
| Figure | 44, shrinks to fit | 500, figures cut | −0.02em | | ink |
| Card's total | 34 | 500, figures cut | −0.02em | | ink |
| Subtotal | 22 | 500, figures cut | −0.01em | | ink |
| Long description | 16 / 1.5 | 400 | 0 | sentence | soft |
| Button | 12 | 700 | +0.1em | capitals | ink |
| Switch, strip | 14 (12 closed up) | 400, chosen 600 | 0 | sentence | label, chosen ink |
| Tab | 11 | 500, chosen 600 | +0.06em | capitals | label, chosen ink |
| Chart months | 11 | 400, chosen 600 | 0 | sentence | label, chosen ink |
| Chart share | 11 | 500, figures cut | 0 | | ink |
| Row name, its value | 16 | 400 | 0 | sentence | ink |
| Detail | 14 / 1.4 | 400 | 0 | sentence | soft |
| Hint | 14 / 1.5 | 400 | 0 | sentence | label |

## A weight, a job

| Weight | What it is for |
|---|---|
| **Book** (400) | What you read: labels, sentences, rows, the choices not picked |
| **Medium** (500) | The main amounts (in the figures cut), what is typed in, a tag, a tab that isn't open |
| **Demibold** (600) | A name (a page's title, a section's), what's chosen (a switch's word, a strip's, a tab, a chart's month), a sum of rows |
| **Bold** (700) | A button's words, nothing else |

- **The bigger the words, the lighter they may be.** A figure of 22 or more is Medium: its size already says it matters.
- **Weight never says it alone.** Demibold and Bold are a step apart, so a button has its colour and its capitals too, and what's chosen its piece or its
  brighter word. Book beside Medium in one line looks like a mistake.
- **Judge it in Futura 100.** Its Bold is heavier than Jost's and its Book lighter, so a page set in the stand-in looks calmer than it will be.

Futura 100 has no Semibold: Demibold is the same step, 600, under its other name. On a TV, three metres away, Medium stands in for Book.

## When it's in capitals

**Capitals name a fixed part of the app, in one to three words, and stand on every button. Everything read is a sentence.**

| Capitals | Sentences |
|---|---|
| A page's and a dialog's title | A card's label ("Free to use until Mon 25 Jan"), a kicker |
| A section's title | A name someone typed in, the same wherever it stands |
| A tab in the bar | A field's label, a chart's key and months |
| A small tag in a row | A switch's words, a row, a hint |
| **A button, always** | |

Spaced 5 to 12% (`+0.05em` to `+0.12em`), a title of 34 less; sentences never. Capitals are set by the stylesheet, never typed, so a screen reader reads words.
A sentence's label is 14, not 12: Futura's small letters are low. Months are written with their first letter big, in Spanish too.

## A button

**Always in capitals, and words or an icon, never both.** ADD EXPENSE, not ADD EXPENSE +. An icon alone is a round button, with its words as its
`aria-label`. This is Nova's own rule: Apple writes its buttons "Add Expense" and Google "Add expense". A row that opens or adds something is a row,
a sentence, and may have its icon; so may a tab.

## Rules

- **Nothing under 11.** The smallest size is 11 px, a chart's months and a tab's name too. Where words don't fit at 11, there
  are fewer of them: twelve months on a phone are their first letters, the chosen one whole.
- **A sum is the size of what it adds up.** The sum beside a section's title is 16, the size of its rows, in every
  section, over rows or tiles; a ledger's total line is 16, as its lines are, set apart by its rule and its name in ink. Only a
  card's or a tab's main total stands above what it adds up (22, 34). Those are Medium; only a sum of rows is Demibold.
- **A big figure is told by its size**: 44, 34 and 22 are all Medium in the figures cut. A value in a row is regular, as its name is, so a
  list reads as one and only its sum stands out.
- **Figures are tabular** (`font-variant-numeric: tabular-nums`) so they don't shift as they count, and are never
  letter-spaced.
- **The figure shrinks to fit** its width rather than wrapping or cutting. A set of boxes side by side (the twelve months) shares one size, the largest at which its longest
  amount shows whole, measured on the phone with its own font.
- **A state is read, not shown off.** When the last backup went or the next payday is a word beside its section's
  title (16, regular, soft), not a big figure: the big figure is for what the screen exists to show.
- **What's chosen changes colour and weight, never its place.** The cells of a switch share its width, and a strip's each have the room
  their word needs in Demibold, so nothing shifts as the choice moves; both are measured as if chosen.
- **Room below the line.** A box that cuts its text off (`overflow: hidden`) clips what hangs below the line: a J's
  tail, a comma. Pad it 0.3 em at the foot and take the same back with the margin (`padding-bottom: 0.3em;
  margin-bottom: -0.3em`), so the tail shows and nothing moves.
- **A switch whose words don't fit** closes up (12 px, 2 px a side) rather than wrap or cut
  (`.seg.tight`, `Nova.fit`). A strip stands closer first (6 px a side), then takes 12 px, and only then scrolls.
- **One title a screen.** Above it a kicker says what it's about ("Europe · 14 nights").
- **Futura 100's name.** Its contextual alternates draw "Futura 100" as its logo; turn `calt` off where the name is
  written.
