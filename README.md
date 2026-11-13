# Nova — light in fog

![Nova](previews/cover.jpg)

**Nova** is a dark visual language for apps, launchers, widgets and menus. A dark stage in haze is
lit by one amber key light. Quiet glass sits in front of it, lets a little of that light through
and catches it on its rim. Small lamps glow and fine grain lies over everything. It's
minimal and futuristic, in the spirit of a concert light show seen through fog: LED rigs, beams
in haze, a stage before the show. It is **always dark**: there is no light theme.

It was first built for Fuji Remote, an Android app for Fujifilm cameras. This bundle
explains it well enough to design anything else in it: an app, a launcher, a menu, a widget, a TV
screen.

## The five rules

1. **Dark only.** A near-black, neutral night (#060708). Never pure black, never blue-black.
2. **One key light.** Amber (#EB9438) is the only colour of light. It means on, chosen or lit. White
   lamps sit beside it, and green and red are signals.
3. **Quiet glass.** Charcoal glass with squircle corners and a hairline rim. You see the content
   first and the glass second.
4. **Lamps, haze, grain.** Light is something that glows in fog, never a flat fill. Every
   surface has grain.
5. **Numbers lead.** Readings are big and bold in Carbon+; labels are small spaced capitals.

## What's inside

| Folder | What |
|---|---|
| [`docs/`](docs) | The guide, chapter by chapter (below) |
| [`tokens/`](tokens) | Design tokens: `nova.tokens.json`, `nova.css` (reference implementation), `Nova.kt`, Android `values/` |
| [`icons/`](icons) | 60 line icons: `svg/*.svg` (currentColor) and `icons.js` (inline), with the exporter |
| [`specimens/`](specimens) | HTML pages for every sheet and screen in `previews/`, and `render.js` to re-render them |
| [`previews/`](previews) | The rendered sheets and screens (JPEG) |
| [`reference/`](reference) | The Android drawables (glass, lamps, stage) and the squircle path for the web |
| [`fonts/`](fonts) | Where Carbon+ goes (it isn't included: see `fonts/README.md`) |

## The guide

1. [Principles](docs/01-principles.md): what Nova is and isn't
2. [Colour](docs/02-color.md): the palette, roles and contrast
3. [Typography](docs/03-typography.md): Carbon+ and the type scale
4. [Materials](docs/04-materials.md): the stage, glass, bubbles, lamps, the key, haze, mist and grain
5. [Shape and space](docs/05-shape-space.md): squircles, radii, the grid
6. [Icons](docs/06-icons.md): drawing and using the line icons
7. [Components](docs/07-components.md): the kit, piece by piece
8. [Motion](docs/08-motion.md): how things move, and how slowly
9. [Designing an app](docs/09-apps.md): screen anatomy, with Fuji Remote as the worked example
10. [Designing a launcher](docs/10-launcher.md): home screen, widgets, dock, app icons, lock screen
11. [Designing menus](docs/11-menus.md): context menus, sheets, dialogs, settings, TV focus
12. [Accessibility](docs/12-accessibility.md): contrast, targets, motion
13. [Do and don't](docs/13-do-dont.md)

## Previews

| | |
|---|---|
| ![Palette](previews/palette.jpg) | ![Type](previews/type.jpg) |
| ![Materials](previews/materials.jpg) | ![Components](previews/components.jpg) |
| ![Icons](previews/icons.jpg) | ![Menus](previews/menus.jpg) |

| Remote | Camera | Lab | Equipment | Backups | Settings | Launcher |
|---|---|---|---|---|---|---|
| ![](previews/app-remote.jpg) | ![](previews/app-camera.jpg) | ![](previews/app-lab.jpg) | ![](previews/app-equipment.jpg) | ![](previews/app-backups.jpg) | ![](previews/app-settings.jpg) | ![](previews/launcher.jpg) |

## Using it

- **Web**: link `tokens/nova.css` and `icons/icons.js`. Build each page on a `.stage` with a
  `.grain` layer, and use `.glass`, `.bubble`, `.pill`, `.chip`, `.seg`, `.tabbar` and `.tile`.
  The specimens show every piece in use.
- **Android**: copy `tokens/android/values/` and `tokens/Nova.kt`. Port the drawables in
  `reference/android/` (`GlassDrawable`, `squirclePath`, `LedDrawable`, `ShutterDrawable`,
  `GlassSwitch`, `LedRing`, `StageView`).
- **Anything else**: `tokens/nova.tokens.json` holds every value. `docs/04-materials.md` gives the
  recipe for each layer in plain terms.

To re-render the previews: put Carbon+ in `fonts/`, then `npm i playwright` and
`node specimens/render.js`.

The pictures in the specimens are generated (night bokeh). No photos of people or places are
included.
