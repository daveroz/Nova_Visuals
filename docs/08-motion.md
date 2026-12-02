# 8 · Motion

![Motion](../previews/motion.jpg)

Quick to answer, slow to settle. Things move once, decelerate into place and never bounce. The face is the one that's
always a little alive.

## Timing

| What | Duration | Curve |
|---|---|---|
| Glance (the eyes) | 170 ms | decelerate 1 |
| Blink | 180 ms (a double 360, 15% of the time) | there and back |
| Another tab | 200 ms, the page rising 6 | ease in and out |
| Face morph | 220 ms | decelerate 1.4 |
| Segmented pill | 240 ms | decelerate 1.6 |
| Woken up (surprised) | 700 ms | |
| Dizzy (two turns) | 900 ms | linear |
| Face reactions | 1.1–2.4 s, then back to rest | |
| Left alone | 45 s, then sleepy, 1.6 s later asleep | |

`decelerate f` is Android's `DecelerateInterpolator(f)`: 1 − (1 − t)^2f. In CSS, `--ease-decel` is a close cubic
(0.15, 0.65, 0.3, 1).

## Always going, gently

- **Skies**: about 8 frames a second while the home screen shows: stars twinkle, clouds drift, trees sway with the
  wind, and now and then a plane crosses far away.
- **Sound wall**: 20 frames a second with music, 12 for the resting airstream.
- **Record**: turns at 33⅓ rpm while a song plays, slowing to a stop on pause.
- **SBB clock**: the second hand laps in 58.5 s, waits at 12, and the minute hand jumps with the clock's elastic
  swing.
- **Rest**: everything stops about a second after another app covers the home screen, and is drawn again at once
  when it comes back.

## Rules

- One movement per action. A tab change fades and lifts; it doesn't also slide or scale.
- No bounce, no overshoot, no spring. The SBB swing is the one exception, because the real clock does it.
- Nothing loops on a page except the face's idle life. Loops belong to widgets, and they stop when unseen.
- Under reduced motion: no slides or fades (the pill jumps, the page appears), the face doesn't glance or doze.
