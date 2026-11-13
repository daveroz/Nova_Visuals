# 8 · Motion

Nova moves like a stage before the show: slowly, and continuously.

## The stage

- The key and fill lights drift on slow sines with 60–180 s periods, a few percent of the screen.
- The fog banks cross at about a screen width every three minutes.
- The ceiling rig runs a chase every 7 s.
- It all runs at about 30 fps while the screen is in front and holds still in the background.
  Glass picks up the light at about 15 fps; you can't see the difference.

## Interface

| What | Duration | Easing |
|---|---|---|
| Press (glass takes the key light) | 80 ms in, 160 ms out | linear |
| Appear (sheet, menu, notice) | 220 ms | decelerate (0, 0, 0.2, 1) |
| Dismiss | 160 ms | accelerate (0.4, 0, 1, 1) |
| Tab change | instant content, 160 ms lens slide | standard (0.2, 0, 0, 1) |
| Value change | instant (readings never animate their digits) | |
| Postview (a picture just taken) | 2.5 s over the live view, then fade 200 ms | |
| Lamp on/off | 120 ms rise, 300 ms fall, like a filament | |

## Rules

- **Readings don't move.** A value updates in place, instantly, and uses tabular figures.
- **Light fades, it doesn't pop.** Lamps rise fast and fall slow.
- **Nothing bounces.** No springs or overshoot. The stage is calm.
- **Respect reduced motion.** Stop the stage's drift and the chase (keep a still frame of it)
  and make transitions instant.
- **Haptics** go with taps on bubbles, the shutter and steps (a light tick), never with scrolling.
