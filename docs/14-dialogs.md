# Pickers and dialogs

## A dialog

A #12110F card with 12 px corners, at most 410 wide, no line, on black dimmed to 72%. A title (22, capitals), a sentence saying
what will happen, then the actions in a row: the way out first (quiet, `.btn`), the action last (`.btn.lit`). Words
say what they do: "Delete", "Keep it", never "OK" and "Cancel" if a verb fits.

It rises 12 px as it fades in (420 ms), and assembles itself as it does: its title wipes in (from 40 ms, 520 long),
its body arrives piece by piece (from 90, at most 50 apart, 380 each) and its main button, a pill, grows out of a dot
at its centre (from 320, 420 long). It leaves at once. The box being typed in is a step lighter, its caret clay.
A long list scrolls by itself (`.scrolls`, [chapter 18](18-loading-scrolling.md)). A list inside it (the expenses to track, the lines to copy from) is tapped, not typed in: #22201D, its corners 6 px round, half the dialog's. An
action that can be taken back (take an amount off all twelve months) leaves a plain line saying what changed, with an
Undo button beside it, never a box.

A dialog holds what its row sets, and only that: a row "Automatic backups · Daily" opens one dialog with how often and
on which network; a row "Payday · 16" opens a grid of the days and the weekend rule. It shows no control that only
changes the keyboard (a Numbers/Sums switch): the number pad is the box's own. Twelve amounts in a dialog are the month
grid ([chapter 7](07-components.md)): three across, the month inside each box, the amounts at one size that fits.

## Pickers

- **A few choices** (≤ 3): a switch.
- **More** (≤ 8): a strip that scrolls, or rows with the chosen one on a lighter ground.
- **Many** (currencies, cities, stations): a dialog with a search at the top and rows; the chosen row on a
  lighter ground and ticked.
- **A number**: a box to type in with the number pad, or a tile's steppers for small counts (a box only tapped: no
  line).

## Asking for access

A dialog in the app's words before the system's: what for, in one sentence ("To show the rain where you are, SAB
Monitor needs your location"), then "Not now" and the lit "Allow". If refused, say what's lost in a hint, once.
