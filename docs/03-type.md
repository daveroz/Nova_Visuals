# Type

![Type](../previews/type.jpg)

Nova is set in **Futura 100**, in four cuts: **Bold** (700) for titles and buttons; **Text Medium** (500)
for labels, tabs and a switch's words; **Text Book** (400) for sentences; and **Medium** (500, the display cut, as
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
| **34** | A page's title (Bold); a card's main total (500, figures) |
| **22** | A dialog's title (Bold); a subtotal or a typed amount that stands on its own (500, figures) |
| **16** | What is read first: a row's name and its value, a section's sum, a list's total, a long description |
| **14** | What explains it: a detail under a name, a hint, a switch's words |
| **12** | What names it: labels, section titles, buttons |
| **11** | The least: tabs, a chart's months, small tags |

And three rules:

1. **A sum is the size of what it adds up**: 16, beside a section's title or closing a list. Only a total that stands on
   its own is bigger: 22, then 34 as a card's main one.
2. **One 44 a page**, so there is no doubt which number the page is about.
3. **Within a size, colour gives the order**: ink for names and values, soft for details, label for labels. Weight only
   tells a title and a button; a number stands out by its size.

Apple and Google both work from a fixed list like this one, each role with its size (Apple's
[text styles](https://developer.apple.com/design/human-interface-guidelines/typography): 34, 28, 22, 20, 17, 16, 15, 13, 12, 11;
Google's [Material 3](https://developer.android.com/develop/ui/compose/designsystems/material3): 57 down to 22, 16, 14, 12, 11), and Apple
too asks for size, weight and colour together. Neither names a size for a total or a subtotal: those are Nova's own choice.
Figures that shrink to fit may stand between two sizes, and so may a monogram; a picture made of type (a cover's name,
THE END) is a drawing, outside the list. `node tools/check-text.js page.html` lists any other size.

| Style | Size | Weight | Tracking | Case | Colour |
|---|---|---|---|---|---|
| Title | 34 (22 in a dialog) | 700 | +0.02em (0.04) | capitals | ink |
| Kicker, label | 12 | 500, never bold | +0.08em | capitals | label |
| Section | 12 | 500, never bold | +0.1em | capitals | soft |
| A section's sum | 16, a row's size, in every section | 500, figures cut | −0.01em | | ink |
| Figure | 44, shrinks to fit | 500, figures cut | −0.02em | | ink |
| Card's total | 34 | 500, figures cut | −0.02em | | ink |
| Subtotal | 22 | 500, figures cut | −0.01em | | ink |
| Long description | 16 / 1.5 | 400 | 0 | sentence | soft |
| Button | 12 | 700 | +0.1em | capitals | ink |
| Switch, strip | 14 (12 closed up) | 500, chosen the same | 0 | sentence | label, chosen ink |
| Tab | 11 | 500, chosen the same | +0.06em | capitals | label, chosen ink |
| Chart months | 11 | 400 | 0 | capitals | label, chosen ink |
| Chart share | 11 | 500, figures cut | 0 | | ink |
| Row name, its value | 16 | 400 | 0 | sentence | ink |
| Detail | 14 / 1.4 | 400 | 0 | sentence | soft |
| Hint | 14 / 1.5 | 400 | 0 | sentence | label |

## Rules

- **Nothing under 11.** The smallest size is 11 px, a chart's months and a tab's name too. Where words don't fit at 11, there
  are fewer of them: twelve months on a phone are their first letters, the chosen one whole.
- **A sum is the size of what it adds up.** The sum beside a section's title is 16, the size of its rows, in every
  section, over rows or tiles; a ledger's total line is 16, as its lines are, set apart by its rule and its name in ink. Only a
  card's or a tab's main total stands above what it adds up (22, 34). No figure is bold, a page's main total
  included.
- **Numbers are never bold.** A main total is told by its size: 44, 34 and 22 are all Medium in the figures cut, as is a sum
  (16). A value in a row is regular, as its name is, so a list reads as one and only its sum stands out.
- **One bold heading.** A page's title is bold; a section's title names a block and is medium, so it doesn't
  outweigh the sum beside it.
- **Capitals label, sentences read.** A label, a button or a tab is short, in spaced capitals; a switch's
  and a strip's words are read, so they are sentences (14, Text Medium). Anything you
  read as a sentence is in sentence case, never in capitals.
- **Figures are tabular** (`font-variant-numeric: tabular-nums`) so they don't shift as they count, and are never
  letter-spaced.
- **The figure shrinks to fit** its width rather than wrapping or cutting. A set of boxes side by side (the twelve months) shares one size, the largest at which its longest
  amount shows whole, measured on the phone with its own font.
- **A state is read, not shown off.** When the last backup went or the next payday is a word beside its section's
  title (16, regular, soft), not a big figure: the big figure is for what the screen exists to show.
- **What's chosen changes colour, not weight.** A chosen switch word, tab or month keeps its weight, so nothing
  shifts as the choice moves. A chart's heading and a card's label are regular labels, never Bold.
- **Room below the line.** A box that cuts its text off (`overflow: hidden`) clips what hangs below the line: a J's
  tail, a comma. Pad it 0.3 em at the foot and take the same back with the margin (`padding-bottom: 0.3em;
  margin-bottom: -0.3em`), so the tail shows and nothing moves.
- **A switch whose words don't fit** closes up (12 px, 2 px a side) rather than wrap or cut
  (`.seg.tight`, `Nova.fit`).
- **One title a screen.** Above it a kicker says what it's about ("Europe · 14 nights").
- **Futura 100's name.** Its contextual alternates draw "Futura 100" as its logo; turn `calt` off where the name is
  written.
