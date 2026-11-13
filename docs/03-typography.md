# 3 · Typography

![Type](../previews/type.jpg)

Nova is set in **Carbon+**, regular and bold: a squared sans with a technical, engraved feel.
It's commercial (see [`fonts/README.md`](../fonts/README.md)). Fallbacks are Oxanium, then Chakra
Petch, then the system sans.

## The scale

| Style | Weight | Size (sp/px) | Case | Tracking | Colour | Use |
|---|---|---|---|---|---|---|
| Display | Bold | 56–112 | | +1% | text | Clock, a single big reading |
| Value | Bold | 30–38 | | +1% | text | Aperture, shutter speed, counts |
| Title | Bold | 24–30 | Sentence | | text | Page and dialog titles |
| Wide title | Bold | 18–22 | Capitals | +32% | text | Product and device names: X100VI |
| Eyebrow | Regular | 10–11 | Capitals | +32% | amber | What a page or card is: NOW PLAYING |
| Label | Regular | 8–11 | Capitals | +22% | muted | Field labels, buttons, tabs |
| Body | Regular | 13–15 | Sentence | | text-soft | Explanations, notes; line height 1.45 |
| Caption | Regular | 8–9 | Capitals | +20% | dim | Captions under tiles, units |

## Rules

- **Numbers lead.** On any card the value is the biggest thing. Its label is small, above it or
  beside it. Two big values share a row only when they belong together (aperture and shutter speed).
- **Capitals only when small.** Spaced capitals are for labels, captions, buttons and tabs at
  8–12. Titles and sentences are in sentence case.
- **Shrink before wrapping.** A value that doesn't fit, such as 1/4000, shrinks (down to about
  half) rather than wraps. Labels shrink to fit too, down to 6–7, and never wrap.
- **Plain words.** Labels name the thing ("Battery", "Shutter life"). Sentences say what's
  happening ("Saving the picture…"), with no exclamation marks.
- **Tabular figures** for values that change in place (counters, timers), so they don't jitter.
