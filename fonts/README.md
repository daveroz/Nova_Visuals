# Fonts

Nova uses two cuts of **Futura 100** (Monotype):

| File | Weight | Use |
|---|---|---|
| `futura100-text-medium.otf` | 500 | Everything read: rows, details, hints, numbers, the clocks' times |
| `futura100-bold.otf` | 700 | Titles, section headings, buttons, tabs, segments |

Futura 100 is a commercial typeface, so it isn't in this repository. Put your licensed copies here with these names
(they're ignored by git). `tokens/nova.css` loads them from here; Worldly keeps its own in
`app/src/main/assets/fonts/`. On Android, copy them into `res/font` as `futura100_text_medium.otf` and
`futura100_bold.otf` for `tokens/Nova.kt`.

Without them the kit falls back to **Jost** (a free Futura-like face on Google Fonts), then Futura and Century
Gothic. Sizes and spacing are tuned for Futura 100; Jost is close but a little wider.
