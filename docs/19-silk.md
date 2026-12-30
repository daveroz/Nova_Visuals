# Silk

![Six silks](../previews/silk.jpg)

The picture behind the top of a page: long folds of silk falling side by side, each swaying where it is at its own pace, so it
never repeats. It is the one place where an app's colours are vivid. The page's cards stand on it, solid, and everything under it is on the
page's near black.

## Its colours

A place's light, from none to the most, picks its colour, always in this order:

| Light | 0 | .20 | .31 | .395 | .47 | .55 | .635 | .74 | .85 |
|---|---|---|---|---|---|---|---|---|---|
| | near black | the app's colour, very dark | dark | **vivid** | **soft yellow** | its second colour, light | **vivid** | dark | near black |
| Budgetwise, teal and copper | #030A0A | #001B1B | #015957 | #09B89B | #FFDA7E | #FDB269 | #C7622C | #652D12 | #140804 |
| Trip planner, navy and gold | #050911 | #08142A | #11356A | #3A78BE | #FFE08E | #F8C660 | #BE8322 | #5C3A0C | #140D05 |
| Worldly, plum and sienna | #080506 | #1B081A | #5B1C4C | #AE4A8E | #FFDC8A | #FBB077 | #C5663A | #64301A | #140805 |
| LotoLab, violet and sand | #070609 | #130A24 | #422876 | #8A62CC | #FFE3A0 | #F0CE9A | #B58D5E | #574026 | #130E08 |
| Fuji Remote, wine and sage | #090506 | #210713 | #601434 | #AC365A | #FFDE90 | #D3D596 | #8B9A5E | #3C4727 | #0D1008 |

The Deco launcher works its own out from the app in the middle or the cover that's playing, in the same order (`Tones.java`).

1. **Two colours, opposite and as vivid.** The first is the app's own and carries the edges; the second, its accent's family, glows in the heart of a fold.
2. **They never touch.** Soft yellow lies between them, a line and not a third colour. Violet and blue would turn grey on their way to it, so they take one
   muted step before, at .43: #CDACB8 in LotoLab, #A3C0BC in the trip planner.
3. **Smoothed into one blend** (a Gaussian about .03 wide), so no colour leaves a ring.
4. **Dark enough**: between the folds it's near black (.10 of the light), and the brightest folds end dark again in their heart.
5. **A new app takes a pair no other has.**

## Its folds

They lie 118 px apart on a page 390 wide, slanted, each lit a little differently along its length: softly ended under it (about 30 px),
melting longer over it (about 62). That soft end is what makes it silk; an edge as bright on both sides reads as a neon tube. They sway, never
flow: no fluid, no turbulence. One sway takes 15 to 26 seconds, the same pace as the small swirls in a section's total (15 to 23), so the two move as one.

## Its grain

- **It's sprayed**: fine flecks that give the light a little more or less, and a few specks. On a phone a fleck is about a pixel.
- **It moves the light along the silk's own colours**, .08 at most, so a speck has the colour that comes next there: yellow in the teal, copper in the
  yellow. Never a black or grey one laid over the picture.
- **It leaves the light as it was** on average, and fades out in the dark.
- **It holds still** while the silk moves under it. So it's drawn once, and only the light thirty times a second.
- It is the grain of [Paper Shaders](https://github.com/paper-design/shaders)' Grain Gradient, Copyright 2026 Paper, Apache License 2.0. An app that has it ships
  Paper's `LICENSE` and `NOTICE`, and says in the code what was changed.

## On a page

- It runs corner to corner from the very top of the screen, quieter behind the clock, and ends halfway down a switch or a button, where the page's
  solid near black rises over it with the one curve, 12 px.
- What stands on it is solid. Where words or a logo must lie on the silk itself, the silk is dimmed there, never the words boxed.
- Charts stay in their cards.
- The page scrolls up over it, and the silk drifts after it a fifth as far.
- **A section's total** has two soft swirls of the same light over the whole card, in its kind's colour from the twelve families, from near black and back, muted, with the same grain;
  they're quieter behind the words and the bar.
- **It rests** when out of sight, in the background, under a dialog, or when the phone's animations are off. There, and where the phone can't draw it, a still picture
  of the same figures takes its place.

## Where it's drawn

| | Alive | Still |
|---|---|---|
| Web (Budgetwise, trip planner) | `js/light.js`, WebGL 2 | `node tools/light.js`, by the same shaders |
| Android 13 and later (Worldly, LotoLab, Fuji Remote) | `Silk.java`, a RuntimeShader, with `ramp.png` and `grain.png` | `light.py`, which writes those two too |
| A TV (Deco launcher) | `LightShowView.java`, two small pictures blown up and mixed by the grain's tile (`Grain.java`) | the same, holding still |

To give a new app silk, take the files of the row it belongs to and change only the colours.
