# Reference: Nova's Android classes

**Colours:** the classes in this folder still carry the older clay and neutral greys. The colours of
[chapter 2](../../docs/02-color.md) are in `tokens/android/values/nova_colors.xml`; for classes that wear them, take the
apps' own copies (LotoLab 3.6, Worldly 3.6, Fuji Remote 0.21.0, the Deco launcher 5.10).

How the Android apps draw Nova 2. The Java classes are LotoLab 3.0's (`app/src/main/java/app/loto/analysis/`),
brought up to Nova as of 25 December 2026 in `Segmented.java` and `Theme.java`'s buttons, boxes and tags: no frames, grounds instead. On 27 December 2026 the switch, the boxes and the corners were brought up to the web kit's;
the apps' own copies don't have them yet.
Worldly carries the same set, brought up in 3.4 (its `Segmented.java` is this one; its `Theme.java` adds the widgets'
round buttons and `result`), Fuji Remote most of it (`Nova.kt` is its Kotlin way in), and the Deco launcher the
drawing under its own `Glass.java`. SAB Monitor and the trip planner are web apps and use the web kit in `tokens/`.
For shape and motion these classes are the source of truth: when the docs and these differ, these win. For colour, the docs win.

They compile on their own against the Android SDK (no AndroidX, no R class). They're package-private
(`app.loto.analysis`): to use them, copy them into your app's package and change the first line. Type is Futura 100
from `assets/fonts/` (see `fonts/README.md`); without it they fall back to the system sans.

| File | What |
|---|---|
| `Theme.java` | The greys and grounds (`GROUND`, `RAISED`, `CHOSEN`), clay and sage; type (`FONT_SCALE` 0.58 / 0.754, `FringeText`, `Chrome` for figures); cards, boxes to type in (a clay line round the one being typed in), pills, tags, square buttons and round ones (discs), the filled button (`lit`); the tick under the finger (`feel`: `TAP`, `SWITCH`, `STEP`); the ease and the 1.2 s limit (`touchedAt`, set from `dispatchTouchEvent`); `whenStill`, which holds main-thread work until a control's motion has played |
| `Rolling.java` | A figure changing digit by digit ([chapter 9](../../docs/09-motion.md#numbers-that-roll)), drawn by `Theme.Chrome`: `rolling().hold(was, to, up)`, then `start(wait, lasts)`; `after(view)` takes the currency beside it along. Worldly 3.24's |
| `Segmented.java` | The switch: one track with curved corners, a lighter piece behind the chosen word that slides to the next (320 ms), as on the web; `fit()` closes up words that don't fit |
| `GlassBar.java` | The tab bar: black under a 1 px #333 line, a light gliding along it to the new tab in 900 ms |
| `Stage.java` | Cards: flat #111, in the shape they're given |
| `Melt.java` | What goes up under the clock melts ([chapter 18](../../docs/18-loading-scrolling.md#the-melt)): two shaders over the page on Android 13 and later, a dim strip before it. LotoLab 4.4's, the same in Worldly and Fuji Remote |
| `Scene.java` | The light: clay at rest (`Scene.idle()`), or a picture's colour for a sound widget's lamps |
| `Glyph.java` | Nova's icons on Android: 26 of the 73, drawn from `icons/icons.js`'s own path data (a small SVG path parser turns it into `Path`s); chosen, 2 units and solid parts filled. Add one by copying its `d`, `solid` and `dot` |
| `Optics.java`, `Look.java`, `Lens.java` | Nova 1's camera effects (strikes, haze, the lens fringe), all set to nothing; kept so older code still calls them |
| `Nova.kt` | Fuji Remote's `object Nova`: the same colours as constants, the type, `feel`, and the drawables by name (`glass`, `dark`, `bubble`, `lit`, `key`, `disc`, `ring`) |

The names are older than the look. `GlassBar` isn't glass, `FringeText` has no fringe and `Chrome` isn't silver any
more: they kept their names so the apps changed as little as possible when Nova 1 became Nova 2. Some comments still
tell of the glass; the code is current.

## On a TV

The Deco launcher draws the same thing at a distance: shapes 1.5 times as large, and focus, not a finger, gets a
ground of its own ([chapter 12](../../docs/12-apps.md#on-a-tv)). Its `Glass.java` keeps Nova 1's method names over these classes.

## Resources

`tokens/android/values/` has the colours (`nova_colors.xml`) and sizes, type and motion times (`nova_dimens.xml`)
for XML layouts, from `tokens/nova.tokens.json`.
