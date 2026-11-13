# 2 · Colour

![Palette](../previews/palette.jpg)

## The palette

| Token | Value | Role |
|---|---|---|
| `night` | `#060708` | The stage behind everything. Never pure black: the haze needs room to show. |
| `text` | `#F2F3F5` | Values, titles. 16.6 : 1 on glass. |
| `text-soft` | `#CDD0D6` | Body text, secondary values. 11.9 : 1. |
| `muted` | `#9EA2AA` | Labels in capitals, explanations. 7.2 : 1. |
| `dim` | `#6E727B` | Captions, inactive tabs, units. 3.8 : 1, so never use it for text that must be read. |
| `amber` | `#EB9438` | The key light: on, chosen, lit, the shutter, the key action. 7.7 : 1. |
| `amber-light` | `#F0AE6A` | Icons, lit text, lamp cores. |
| `amber-deep` | `#C97624` | The foot of the key pill's gradient. |
| `ink` | `#1A0F04` | Text and icons on the amber key. 7.9 : 1. |
| `led` | `#FDF2E7` | White lamps of the ceiling rig; icons on amber. |
| `fog` | `#C4C6CA` | Fog banks, at 5–8%. |
| `green` | `#34D399` | Connected, done: shown as a lamp, never as a fill. |
| `red` | `#F2766B` | Faults and deletions. |

Contrast ratios are measured against glass over the night (about `#131417`).

## Glass and edges

Glass is a charcoal gradient, not a colour. It runs from `#1B1C20` to `#0C0D10` at 78–86% opacity
and is lighter at the top left. Bar glass (tab bar, dock, sheets, notices) is denser, at 90–94%.
A **lens** (the chosen tab or segment) is white at 7–16% inside glass. A **well** (a switch's
track, a segmented control) is black at 40–55%.

Rims and rules are white at low strength. The rim is 11%, rising to 26% at the corners that catch
the light, and warms to `#FFD6AA` at 20–30% where the key light falls. Hairlines between rows are
white at 8% and fade at both ends.

## How colour is used

- **Amber means something.** It marks the chosen tab, the key action, a lit bubble, the value of
  a scale, an AUTO badge, the shutter, and icons. If amber is everywhere, nothing is chosen.
- **One key per screen.** The solid amber pill appears once on a screen, for the main action.
- **Lit, not filled.** Something that's on glows: an amber rim, a soft amber wash and a glow
  outside. It doesn't turn into a solid block. The key pill is the only solid amber surface.
- **Signals are lamps.** Green and red appear as small glowing dots or as text, never as banners
  or fills.
- **No blue.** Cool tints creep in through greys: keep greys neutral (R ≈ G ≈ B, B at most +4).
- **Photos stay true.** Pictures are never tinted. They sit in glass with an even margin.
