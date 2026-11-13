# 10 · Designing a launcher

![Launcher](../previews/launcher.jpg)

A Nova home screen is the stage itself, with a few things placed on it. The wallpaper is the stage:
key light, fill, fog, the ceiling rig, grain, moving slowly.

## Home screen, top to bottom

1. **Clock**, straight on the stage with no card: the time in display bold (76–96), a faint amber
   glow behind it, the date as a label under it, then a line of small facts with amber icons
   (weather, sunrise, the next alarm).
2. **One wide widget** in warm glass: what's happening now (music, a timer, a journey).
3. **Two small widgets** side by side: today's calendar, a connected device.
4. **App grid**: 4 across, icons 60 dp with 10 dp labels under them in soft text, 18–22 dp between rows.
5. **Search**: a glass capsule, 48 dp, with a search icon and a muted prompt.
6. **Dock**: a floating capsule of bar glass, 80 dp, with four bubbles (56 dp).

## App icons

- A squircle of glass, radius 18 (60 dp icon), with the rim sweep and a little sheen.
- One line icon in amber light, 26 dp, in the middle. No colour backgrounds and no logos in brand
  colours. A third-party icon is redrawn as a line icon, or set inside the glass at 70% with
  its own colours muted by 30%.
- Labels in soft text, regular, 10, with a little tracking. One line, shrinking rather than
  wrapping.
- A notification is a small amber lamp at the top right of the icon, not a red badge with a count.

## Widgets

- Each widget is glass on the stage with radius 16 and padding 16, laid out like a card in an
  app (eyebrow, value, detail).
- **Now playing** has a lamp wall: square lamps across the widget following the sound, bass on the
  left, lit amber, with unlit lamps faintly visible. When nothing plays, a slow wave of light
  crosses it.
- **Clock and calendar**: big numerals with small labels. Today is lit, as an amber disc or an
  amber label.
- **Device**: name, a status lamp, one reading (battery, shots, connection).
- Widgets update in place without animating digits.

## App drawer

A sheet of bar glass rising over the home screen with a search capsule at the top and the grid
under it. Letters for sections are eyebrows. The chosen or focused app sits in a lens.

## Lock screen

The stage at half brightness, with the ceiling rig off and the fog still. The clock is in
display bold and the date in a label. Notifications are bar-glass cards with a lamp, the app's
line icon, and two lines of text. The unlock hint is a dim caption at the foot.

## TV or large screens

The same stage, with the rig's lamps along the top of the screen (9 or more). Rows of cards
scroll sideways. The focused card scales up 6% with an amber rim and glow (see [Menus](11-menus.md)).
