# Fonts

Nova is set in two cuts of **Futura 100** (Monotype):

| File | Weight | Use |
|---|---|---|
| `futura100-text-medium.otf` | 500 (and 400) | Everything read: rows, details, hints, readouts |
| `futura100-bold.otf` | 700 | Titles, labels, buttons, switches, tabs, the big figures |

Futura 100 is a commercial typeface, so it isn't in this repository. Put your licensed copies here with these names
(git ignores them). `tokens/nova.css` loads them from here, then from the system (`local()`). Each app keeps its own
licensed copy (the trip planner in `fonts/`, the Android apps in `res/font` or `assets/fonts`).

Futura 100's contextual alternates (`calt`) draw the words "Futura 100" as the typeface's own logo. Where you write
its name, turn them off: `font-feature-settings: 'calt' 0` (after any `font` shorthand, which resets it).

## Jost

Without Futura 100 the kit falls back to **Jost** by Owen Earl (indestructible type*), an open face drawn after
Futura, kept here in [`jost/`](jost) (Latin, 400, 500 and 700, as WOFF2) under the SIL Open Font License
([`jost/JOST-OFL.txt`](jost/JOST-OFL.txt)). After Jost come Futura and Century Gothic if the system has them. Sizes
and spacing are tuned for Futura 100; Jost is close, a touch wider.
