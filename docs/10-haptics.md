# Haptics

Buttons and switches answer with a light tick: subtle, under the finger, never a buzz.

| Kind | When | Android | Web |
|---|---|---|---|
| `tap` | a button, a row, a tab | `HapticFeedbackConstants.CONTEXT_CLICK` | `navigator.vibrate(8)` |
| `switch` | a switch's choice moves (tap or swipe); not when the chosen one is tapped again | `SEGMENT_TICK` (Android 14+), else `CONTEXT_CLICK` | `vibrate(5)` |
| `step` | each repeat of a held stepper; nothing on release | `SEGMENT_FREQUENT_TICK` (14+), else `CLOCK_TICK` | `vibrate(5)` |

`Nova.feel(kind)` calls the app's bridge (`window.NovaAndroid.feel`) when there is one, else vibrates if the page has
been touched. On Android, call `view.performHapticFeedback(constant)`: it follows the phone's own touch-feedback
setting, so someone who turned it off feels nothing.

Don't tick for things the app does by itself (a refresh landing, a count ending), and never more than once for one
touch.
