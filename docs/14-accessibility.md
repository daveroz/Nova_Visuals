# 14 · Accessibility

## Contrast

Text and icons on glass meet WCAG AA at their sizes: text 17.7 : 1, text-soft 13.1, muted 7.3, dim 4.8, off on the
track 5.2, ink on the light pill 17.3. Don't go below `dim` for anything you need to read.

Colour is never the only signal. Amber comes with words ("Battery saving may pause the clocks"); a chosen segment is
white on a raised pill, not just a colour; the open tab's icon is filled.

## The light

The light comes from album covers, so it can be anything. The rule keeps it readable: saturation is held to
0.55–0.85 and value raised to at least 0.92; line and quiet are lifted to luminance 0.42 and 0.5; text on a lit
button switches between near-black and white at luminance 0.3.

## Size and targets

- Minimum text 8 (widget labels), 9.6 for anything in the app's body. Respect the system font scale on Android; the
  kit uses px for fidelity but scales with zoom on the web.
- Targets: segments 42 tall, round buttons 44, rows full width at least 48.

## Motion

- `prefers-reduced-motion`: the pill jumps, pages appear, the face doesn't glance, doze or blink on its own.
- Widgets stop animating when unseen; Skies can be set to Still (one picture a minute), SBB to Minute.

## Transparency

`prefers-reduced-transparency`: cards become fully opaque, the tab bar solid #14171E.

## Screen readers

- The face is an image labelled "Face"; its reactions aren't announced.
- Segmented controls are buttons with `aria-pressed`; the tab bar is a `tablist`.
- Icons beside words are decorative; icon-only buttons (swap, +) have labels ("Swap the currencies").
