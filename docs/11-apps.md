# 11 · Designing an app

Worldly is the worked example: four tabs, one subject each, the same anatomy on every page.

| Clocks | Rates | Widgets | Status |
|---|---|---|---|
| ![](../previews/app-clocks.jpg) | ![](../previews/app-rates.jpg) | ![](../previews/app-widgets.jpg) | ![](../previews/app-status.jpg) |

The real app, rendered from its code, for comparison:

| | | | |
|---|---|---|---|
| ![](../previews/worldly/app-clocks.jpg) | ![](../previews/worldly/app-rates.jpg) | ![](../previews/worldly/app-widgets.jpg) | ![](../previews/worldly/app-status.jpg) |

## Anatomy of a page

1. **Status bar** over the room, the page fading out under it.
2. **Head**: the face, the page's name, a line saying what the page is for.
3. **Groups**: a section heading, then one card (a list or a row of tiles), then a hint saying what the choice does.
4. **Foot**: the page fades into the frosted tab bar; the light pill floats 16 above it.

## The four pages

- **Clocks**: the cities as tiles (city, day and UTC offset, time in chrome); how many clocks the widget shows (a
  segmented 1 2 3 4 6 8); the skies' motion (Animated, Still). Tap a tile to pick another city.
- **Rates**: your currencies as list rows with round flags, codes, names and rates, a chevron to the converter; how
  many rows the widget shows; what they convert to; your bank's fee (a well, kept as you type).
- **Widgets**: a tile for each widget (an icon disc, a +, its name and a line). Tap to add it to the home screen.
  The SBB clock's motion (Smooth, Second, Minute).
- **Status**: access (Calendar, Background, Screen use, Media, Sound levels), each with ALLOW until it's given, then a
  green check; live data, each with a green or amber dot and when it last worked.

## Writing

- Page names are one word. The line under it says what's there in a few words.
- Section headings name the thing, not the action: "Clocks on the widget", not "Choose clocks".
- Hints explain the consequence plainly: "Up to four clocks sit in one row; six or eight in two even rows, so every
  clock keeps its shape."
- Detail lines say what's happening, with numbers when there are any: "Last 22:36:58, 4 min ago".
- No exclamation marks, no "please", no jargon (it's "Screen use", not "Usage access permission").

## Building one

```html
<link rel="stylesheet" href="tokens/nova.css">
<script src="tokens/light.js"></script><script src="icons/icons.js"></script>
<script src="face/eyes.js"></script><script src="face/face.js"></script><script src="tokens/nova.js"></script>
...
<script>Nova.init();</script>
```

`specimens/app.html` is the whole app built from the kit; start from it.
