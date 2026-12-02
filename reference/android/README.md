# Reference: Worldly's Android classes

Worldly's own code for Nova, copied from Worldly 2.59 (`app/src/main/java/app/currencyexchange/widget/`). They're
the source of truth: when the docs and these differ, these win. They're package-private and lean on the rest of the
app, so read them as reference rather than drop them in.

| File | What |
|---|---|
| `Theme.java` | Colours, type (`FONT_SCALE` 0.769), glass rims on controls (`glassEdge`), buttons, wells, pills, discs |
| `Stage.java` | The cards: fill, warmth, sheen, frost, rim, bevel, grain |
| `Optics.java` | The glass's optics: the reflection band, the glint, light strikes, haze |
| `Look.java` | How strong each effect is, and the widgets' opacity |
| `Scene.java` | The light: key, hot, deep, led, line and quiet from a cover's primary colour |
| `Palette.java` | The world clocks' sky and the city's colours for any height of the sun |
| `Segmented.java` | The segmented control and its sliding pill |
| `GlassBar.java` | The frosted tab bar |
| `Glyph.java` | The 23 line icons, outlined and filled |
| `Face.java` | The robot's eyes: morph, blink, glance, doze, reactions |

Some comments are older than the code beside them (Worldly's earlier Carbon+ font and orange light are mentioned in
places); the code is current.
