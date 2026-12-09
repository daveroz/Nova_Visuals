# Type

![Type](../previews/type.jpg)

Nova is set in **Futura 100**: Bold for what names and acts, Text Medium for what's read. Without a licence, **Jost**
stands in (see [`fonts/`](../fonts)).

## The scale

| Style | Size | Weight | Tracking | Case | Colour |
|---|---|---|---|---|---|
| Title | 34 (22 in a dialog) | 700 | +0.02em (0.04) | capitals | ink |
| Kicker, label | 12 | 500 | +0.08em | capitals | label |
| Section | 13 | 700 | +0.1em | capitals | soft |
| Figure | 44, shrinks to fit | 700 | −0.02em | | ink |
| Readout | 10 over 17 | 500 | +0.08em over 0 | capitals over figures | label over ink |
| Button | 12 | 700 | +0.1em | capitals | ink |
| Switch | 12 | 500, chosen 700 | +0.1em | capitals | soft, chosen clay |
| Tab | 10 | 500, chosen 700 | +0.1em | capitals | label, chosen ink |
| Row name | 16 | 400 | 0 | sentence | ink |
| Detail | 13 / 1.4 | 400 | 0 | sentence | soft |
| Hint | 13 / 1.5 | 400 | 0 | sentence | label |

## Rules

- **Capitals label, sentences read.** A label, a button, a switch or a tab is short, in spaced capitals. Anything you
  read as a sentence is in sentence case, never in capitals.
- **Figures are tabular** (`font-variant-numeric: tabular-nums`) so they don't shift as they count, and are never
  letter-spaced.
- **The figure shrinks to fit** its width rather than wrapping or cutting; readouts cut with an ellipsis only as a
  last resort.
- **One title a screen.** Above it a kicker says what it's about ("Europe · 14 nights").
- **Futura 100's name.** Its contextual alternates draw "Futura 100" as its logo; turn `calt` off where the name is
  written.
