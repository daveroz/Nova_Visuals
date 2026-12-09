# Pickers and dialogs

## A dialog

A #111 square, at most 410 wide, a 1 px #333 line, on black dimmed to 72%. A title (22, capitals), a sentence saying
what will happen, then the actions in a row: the way out first (quiet, `.btn`), the action last (`.btn.lit`). Words
say what they do: "Delete", "Keep it", never "OK" and "Cancel" if a verb fits.

It rises 12 px as it fades in (420 ms); it leaves at once.

## Pickers

- **A few choices** (≤ 3): a switch.
- **More** (≤ 8): a strip that scrolls, or rows with the chosen one lit.
- **Many** (currencies, cities, stations): a dialog with a search well at the top and rows; the chosen row lit and
  ticked.
- **A number**: a well with the number pad, or a tile's steppers for small counts.

## Asking for access

A dialog in the app's words before the system's: what for, in one sentence ("To show the rain where you are, SAB
Monitor needs your location"), then "Not now" and the lit "Allow". If refused, say what's lost in a hint, once.
