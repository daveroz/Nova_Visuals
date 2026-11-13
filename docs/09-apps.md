# 9 · Designing an app

| Remote | Camera | Lab | Equipment | Backups | Settings |
|---|---|---|---|---|---|
| ![](../previews/app-remote.jpg) | ![](../previews/app-camera.jpg) | ![](../previews/app-lab.jpg) | ![](../previews/app-equipment.jpg) | ![](../previews/app-backups.jpg) | ![](../previews/app-settings.jpg) |

## Anatomy of a screen

1. **Stage**, full bleed, behind everything, including the status bar.
2. **Header**: eyebrow, title, a status line with a lamp, and one small glass pill (Log, Import)
   or a close bubble. It's transparent, so the ceiling rig hangs above it.
3. **Content**: cards on a 20 dp margin with 12 dp between them. The first card leads: the
   picture, the big reading, or the main control.
4. **Floating tab bar**, five tabs at most, over the content. Pages leave 104 dp at their foot.

## Laying out a screen

- **Lead with the subject.** A camera app leads with the live view, a recipe app with the picture,
  a counter with its number.
- **One card, one job.** Exposure is one card and settings are another. Don't nest cards: inside
  a card, use hairlines.
- **Big values, small labels.** The reading is 30–38 bold and its label is 8–10 spaced capitals.
- **Controls next to what they change.** Steps sit on the value's sides and the AUTO badge under
  the value it describes.
- **The key at the foot.** The main action goes at the bottom of the content, above the tab bar,
  within the thumb's reach. On a camera screen, the shutter goes at the bottom right.
- **Fit on one screen** for anything used while doing something else (shooting, driving,
  listening). Scroll only for reading and setting up.

## Worked example: the remote

The Remote screen of Fuji Remote, top to bottom:

1. A note line ("Focus locked. Tap the shutter to shoot.") and a close bubble.
2. **Live view** in glass, 6 dp margin, radius 10 inside. Tap to focus, which places an amber focus
   box with a soft fill.
3. **Readout card**: the top line in labels (WB, focus mode, film simulation) with a battery lamp
   at the right. Then aperture ‹ f/2.2 › on the left and shutter speed on the right. In
   aperture-priority the camera picks the shutter speed, so its steps give way to AUTO. Then the
   exposure scale with steps at either end and ISO at the right. A hairline, then the mode letter
   and the shots left.
4. **Tiles**: film simulation, white balance, flash, timer, ISO, each a square of glass with
   its icon and value and a caption under it.
5. A **Focus** glass pill and the **shutter** ring.

## Lists and detail

- A list is a column of cards (tickets for saved things, rows inside a card for settings).
- A detail page leads with a hero, then fields, then the actions (the key first).
- Empty states are one sentence in muted text that says what to do. There are no illustrations.

## Dialogs and choices

- Choose from a few (2–5): chips in place. From many: a bottom sheet with rows.
- Confirm only what can't be undone. Use a glass dialog with the action named on the key (Restore,
  Delete) and Cancel as a glass pill.
