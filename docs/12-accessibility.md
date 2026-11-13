# 12 · Accessibility

- **Contrast.** Text (16.6 : 1), soft (11.9 : 1), muted (7.2 : 1) and amber (7.7 : 1) all pass
  WCAG AA on glass, and all but muted and amber pass AAA. Dim (3.8 : 1) is for captions and inactive
  tabs only, with the same information available elsewhere. Ink on the key is 7.9 : 1.
- **Never colour alone.** "On" is lit (glow and rim) *and* says so: the switch moves, the chip's
  text brightens, AUTO is a word. Green and red lamps come with text.
- **Targets** are at least 44 × 44 dp. Bubbles for frequent steps are 42–56. Leave 8 dp between
  targets.
- **Text size.** Respect the system font scale. Values shrink to fit their space rather than
  clip, and labels can wrap to two lines at large scales.
- **Motion.** With reduced motion, the stage holds a still frame (lights, fog and rig fixed), and
  transitions are instant.
- **Transparency.** If the system asks for reduced transparency, make glass opaque (`#141518`
  → `#0C0D10`) and keep the rim and grain.
- **Screen readers.** Every bubble and icon-only control has a label that says what it does
  ("Larger aperture number", "Close the remote"). Readouts read as "Aperture f/2.2, set by the
  camera".
- **Haptics** confirm taps on the shutter, steps and bubbles.
