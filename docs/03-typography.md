# 3 · Typography

![Type](../previews/type.jpg)

## Futura 100

Two cuts of **Futura 100** (Monotype), nothing else:

- **Text Medium** (500), cut for small sizes: everything you read. Rows, details, hints, every number, the clocks'
  times, the converter's amount.
- **Bold** (700): what labels or acts. Page titles, section headings, buttons, tabs, segmented choices, dialog titles.

The fonts are commercial and aren't in this repository: see [fonts/README.md](../fonts/README.md). The web kit falls
back to Jost, then Futura and Century Gothic.

## Capitals act, sentences read

Bold is always in **spaced capitals**: page titles, the small headings over each group, buttons (REFRESH, ALLOW),
segmented choices, tab names, widget tiles' names. What you read (descriptions, list lines, hints) stays in sentence
case. Place names are written as they are: "Mexico City", "Wednesday".

Write the capitals in the strings themselves (Worldly's smart uppercase keeps "iPhone" or "km" intact); in CSS,
`text-transform: uppercase` is fine for the kit.

## The scale

Sizes are dp/px on screen. Worldly writes them as the old Carbon+ sizes times `FONT_SCALE` 0.769; these are the
results.

| Role | Cut | Size | Tracking | Colour |
|---|---|---|---|---|
| Page title | Bold caps | 18.5 | +8% | text |
| Page line | Medium | 10.4 | | muted |
| Section heading | Bold caps | 8.8 | +20% | muted |
| Row title | Medium | 12.3 | | text |
| Row value | Medium | 10.8 | | text-soft |
| Detail | Medium | 9.6, line 1.45 | | muted |
| Hint | Medium | 9.6, line 1.55 | | dim |
| City | Medium | 13.1 | | text |
| Tile name | Medium caps | 12.3 | +6% | text |
| Big figure (a clock's time) | Medium | 29.2 | | chrome |
| Amount | Medium | 23.1 | | text |
| Segment | Bold caps | 9.6 | +14% | on / off |
| Tab | Bold caps | 8.5 | +12% | on / off |
| Button | Bold caps | 10 | +16% | ink / text |
| Small button (ALLOW) | Bold caps | 8.8 | +16% | on |
| Dialog title | Bold caps | 12.3 | +14% | text |
| Widget label (Market) | Medium | 8 | | muted |

## Polished silver

Big figures (a clock's time, the converter's results, the Calendar's day number) are filled with a vertical
gradient: white at the capitals' top, #E6EAF0 at 42%, #A3ACB8 at the baseline. No glow, no fringe, no shadow.

```css
.chrome { background: linear-gradient(180deg, #fff, #E6EAF0 42%, #A3ACB8); -webkit-background-clip: text; color: transparent; }
```

## Numbers

- Group thousands with commas as you type: 1,250,000. A typed comma counts as the decimal point.
- Times use 24 hours on the clocks (16:37). The digits of a running time keep one width so lines don't jump.
- Units after a number are smaller Bold caps in muted: 4,901,750,000 COP.
