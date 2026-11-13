# 4 · Materials

![Materials](../previews/materials.jpg)

Nova has one environment, the **stage**, and a few materials placed on it: **glass**,
**bubbles**, **lamps** and the **key**. Each is built from simple layers, listed here with the
numbers. The exact code is in [`reference/android/`](../reference/android) (Kotlin) and
[`tokens/nova.css`](../tokens/nova.css) (CSS).

## The stage

Behind every screen, full bleed, drawn in this order:

1. **Night**: `#060708`, flat.
2. **Key light**: an amber radial glow, 42% at its heart, centred at 82% across and 15% down,
   with a radius of 42% of the screen's long side. It drifts ±3% on slow sines (periods of 60–120 s).
3. **Fill light**: amber, 18%, centred at 16% across and 90% down, radius 40%. It drifts the other way.
4. **Fog banks (mist)**: two wide, flat ellipses of fog (`#C4C6CA`) at 5–8%, 95% of the width by
   13% of the height. They cross the screen slowly, about a screen width every three minutes.
5. **Ceiling rig**: a row of small lamps just below the status bar, 7 in portrait and 9 in
   landscape, alternating amber-white `#F0BE82` and LED white `#FDF2E7`. Each lamp is a sharp
   6 × 1.5 dp core with a 44 dp glow. A chase runs along the row every 7 s, and each lamp's brightness
   follows `0.22 + 0.5 · max(0, cos(2π(i/n − t/7)))⁴`.
6. **Grain**: a tile of white specks (at most about 6% opacity, 128 px, half the pixels empty)
   repeated over everything.

**How the glow is drawn.** Draw the lights (2–5) at **1/8 of the screen's size** with additive
blending, then stretch that picture to full size with filtering. Stretching makes the soft spread
of light in fog, and it's cheap. Draw only the lamp cores at full resolution. Grain keeps the
gradients from banding.

**Haze vs. mist.** Haze is the general glow the key and fill lights leave in the air (2–3). Mist
is the fog banks that drift through it (4). Use both. Without the fog banks the stage looks like
a gradient, and without the lights it looks like smoke.

The stage animates at about 30 fps while the screen is in front and holds still otherwise.

## Glass

Cards, panels, tiles, the tab bar and sheets are glass. Layers, inside the shape:

| Layer | Recipe |
|---|---|
| Fill | Linear gradient at 160°: `#1B1C20` at 78% → `#111216` at 82% (45%) → `#0C0D10` at 86%. The stage shows through. |
| Light pickup | The stage's light behind the pane, blurred further (1/32 scale), saturation ×1.2, alpha ×1.3, blended with *screen* at 78%. The glass glows faintly where a lamp is behind it. |
| Sheen | White 5% radial, pooled at 15% across the top, fading by 75% of the size. |
| Depth | Black 0 → 20% over the bottom 40% (at most 36 dp). |
| Grain | The stage's grain tile at about 47% of its strength. |
| Rim | A hairline, 0.6 dp (at least 1 px), as a sweep around the shape. Going clockwise from 3 o'clock: faint 11%, mid 18% (bottom right), faint, mid (bottom left), faint, lit 26% (top left), faint, warm (top right). The warm stop is `#FFD2A6`, from 11% up to 38% as the light behind that corner rises. |

**Tones.** *Pane* is a card. *Warm* adds an amber 12% wash in the top-right corner, for the card that
leads a screen. *Cool* has no warm rim. *Bar* is denser (90–94%) for whatever floats over
content. *Lens* is white 7–16%, for the chosen segment or tab, with a little amber pooled under it.
*Well* is black 40–55% with a top inner shadow, for recesses.

**Pressed.** Lay the key light on the glass (amber 18%) and make the rim warm all round.

**On the web**, `backdrop-filter: blur(20px) saturate(120%)` does the light pickup, and a
`conic-gradient` masked to the border does the rim (see `.glass::before` in `nova.css`). **On
Android**, nothing can blur what's behind a view. The stage publishes its small, soft picture of
the light every frame, and each glass surface draws its own part of it (`Stagelight` and
`GlassDrawable` in `reference/android/Glass.kt`).

## Bubbles

Round glass buttons for small, frequent actions: steps, close, share, delete, media controls.

- Fill: a radial gradient from the top, `#1C1D21` → `#101114` (60%) → `#0B0C0E`, at 94%.
- Rim: the same sweep as glass, a little brighter (faint 15%, lit 25%).
- Icon: amber light, 18 dp in a 40 dp bubble, 22 dp in a 44–56 dp bubble. Chevrons are drawn bolder (×1.5).
- **Lit**: amber 30% pooled at the top over a warm dark (`#1E160E`), with the icon in LED white.
  Use it for something that's on, such as flash on or play/pause.

## Lamps (LEDs)

Light that means something: status, the current value, the shutter.

- **Status lamp**: a bright core (LED white at the centre, then the colour) and a glow three times
  its size, falling off softly. Use amber for on or working, green for connected, red for a fault,
  and dark (`#26303D`, no glow) for off.
- **Scale**: thin marks (white 28–45%), with the current value as a taller amber-light mark with a
  soft glow and its neighbours faintly warm.
- **Lamp ring**: 60 lamps over 270°, lit up to a share (amber light, rising from 55% to 100%
  along the run, each with a soft glow) and dark beyond (white 14%). Use it for a share of a
  whole: shutter life, storage, battery.
- **Lamp wall**: square lamps in a grid, lit like a level meter or a wave, as in Justice's LED
  rigs. Unlit lamps stay visible at white 5%. Use it for sound, activity, progress over time.

## The key

The one solid surface: the main action of a screen.

- A capsule, 52 dp tall, filled with a vertical gradient `#F6B472` → `#EB9438` (55%) → `#C97624`.
- White light along the top (35% fading over the top 45%) and a top hairline (`#FFF0DC` 60% → 0).
- An amber glow outside it (40%, about 5 dp, blurred). Leave a 4 dp inset for the glow.
- Text and icon in ink `#1A0F04`, spaced capitals.

## The shutter

An amber ring 3 dp wide with a glow into the haze around it (amber 60%, blurred 6 dp), around a
warm glass button (a radial from `#FFECD6` to `#C97624`, with a white top edge). Pressed, the button
lights up. While busy it dims to 40%.

## Pictures

Photos and live video sit inside glass with an even 6 dp margin, in a squircle (radius 10).
A soft inner vignette (black 55% at the edges) seats them in the glass. They are never tinted.
