# 9 · The face

![The face](../previews/face.jpg)

At the top of every page and of the converter, where a logo would be: a desk robot's two white eyes (#F5F4FA) on a
glass disc in a crystal ring. It's the app's character, and it answers what you do.

## The eyes

Each of the 23 expressions is the robot's two eyes traced from its reference sheets as outlines of 64 points each,
from the leftmost point clockwise, in the robot's head widths (`face/eyes.json`, Worldly's `assets/eyes.bin`).

`neutral worried blinklow sadup focused glee blinkhigh suspicious annoyed frustrated unimpressed squint angry scared
awe sleepy happy skeptical furious surprised saddown wink asleep`

- The head is 1.82 times the disc across. The eyes sit at −0.585 head widths, and keep 75% of the robot's own up and
  down (`LIFT`), so the face stays centred in its disc.
- Outlines are drawn through the middles of their sides, the points as the curves' handles: smooth, never polygonal.

## How it moves

- **Morph**: from one expression to the next point by point, 220 ms, decelerate 1.4.
- **Blink**: every 2.6–6.2 s, both eyes squeezing into the robot's one long line and opening again, 180 ms; one
  time in seven or so, twice (360 ms). No blinking while the eyes are already a line.
- **Glance**: every 1.5–4.1 s at rest, 55% of the time aside (up to ±0.8 across, ±0.4 up and down), 170 ms.
- **Dizzy**: the eyes roll round twice in 900 ms.
- **Doze**: left alone 45 s it grows sleepy, then 1.6 s later falls asleep (the blink's line) and stops moving. A
  touch wakes it surprised for 0.7 s.
- **Tap**: glee, a wink, happy, awe or surprise, for 1.6 s.

## What it says

The app's names for what's happening map to expressions (`NovaFace.ALIASES`):

| When | It's | Expression | For |
|---|---|---|---|
| The app opens | happy | happy | 1.5 s |
| Another tab | playful | wink | 1.1 s |
| Typing the fee or an amount; data coming in | thinking | focused, looking up and aside | while it lasts |
| Saved, done, allowed | approve / grateful | happy | 1.5 s |
| Access refused | sad | saddown | 1.6 s |
| A new city or currency | excited | glee | 1.6 s |
| Converter: another currency | playful | wink | 1 s |
| Converter: nothing typed | poker | unimpressed | 1.6 s |
| Converter: no rate yet | confused | skeptical | 2.2 s |
| Converter: a million or more | rich | awe | 2.4 s |
| Converter: a result | excited | glee | 1.6 s |
| Converter: swap | dizzy | scared, rolling | 0.9 s |

## Rules

- One face per screen, at the top left. It's never decoration elsewhere, never a loading spinner.
- It reacts to the user's own actions and to what they're waiting for. It doesn't react to background events they
  didn't ask about.
- Its eyes are always #F5F4FA. The light never colours them.
- The Rates widget's mood faces (a crowned, laughing face when the market's up, a sad one in a chipped ring when it's
  down) use the same white and the same eyes, drawn with `NovaFace.drawEyes`.

## Using it

```html
<script src="face/eyes.js"></script><script src="face/face.js"></script>
<div class="face-disc"><div class="disc"></div><div class="face"></div><span class="rim rim-ring"></span></div>
<script>
  const face = new NovaFace(document.querySelector('.face'));
  face.flash('excited', 1600);   // glee, then back to rest
  face.rest('happy');            // what it goes back to
</script>
```

On Android, `reference/android/Face.java` is the view Worldly uses.
