# 11 · Designing menus

![Menus](../previews/menus.jpg)

## Context menu

- Bar glass, radius 16, 6 dp inner padding, 220–280 dp wide, anchored to what opened it (a "more"
  bubble, a long-pressed card).
- Rows are 46 dp, each an amber icon (18) and the label in 14 regular, with an optional shortcut
  in dim capitals at the end.
- The focused or pressed row is a lens (white 5–12%, a hairline rim).
- Groups are separated by a hairline with 12 dp insets. A destructive row comes last, in red, icon
  and text both.
- The page behind dims (night at 55%) and blurs slightly.

## Dialog

- Glass, radius 20, padding 22 / 20. An eyebrow (what it's about), the title as a question,
  one or two sentences of body, then the buttons.
- Two buttons side by side: Cancel as a glass pill on the left, the action on the key on the
  right, named for what it does (Restore, Delete, Disconnect). Never "OK".
- Use a dialog only to confirm what can't be undone, or to ask for something the app can't continue
  without.

## Bottom sheet

- Bar glass from the bottom, radius 26, with a 40 × 4 grabber, an eyebrow and a title, and a
  close bubble at the right.
- Option rows are 54 dp: a swatch or icon in a 34 dp squircle, a title and a dim detail, and a
  radio at the end. The radio is a hairline ring that, when chosen, becomes an amber ring with a
  glowing core.
- Tapping a row chooses it and closes the sheet, unless the sheet holds several settings.

## Settings

- Grouped cards under small section labels ("In this app", "On the camera").
- Rows: an icon square, title and detail, then a switch, a value with a chevron, or chips under the
  row for a few choices (intervals).
- Changes apply at once and say so in a muted line under the card. There's no Save button.

## Focus menus (TV, remote, keyboard)

- The focused item scales up 6% and gets an amber-light rim (2 dp) with a soft amber glow outside.
  Its label brightens to text white.
- Unfocused items stay as glass, labels soft.
- Focus moves with a 160 ms ease and the glow follows.
- For menus that are lists, the focused row is a lens with the amber light under its label,
  as in the segmented control.

## Notifications

- Bar glass, radius 16, a lamp (amber, green or red) at the left, the app's line icon, a title
  and one line, and the time as a caption.
- In a stack, the newest card is on top and the older ones show only as 4 dp slices under it.
