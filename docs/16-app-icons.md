# App icons

![App icons](../previews/app-icons.jpg)

One family, since 30 December 2026 (for two days before, one solid mark in the app's light over its picture's lines; until then a white line on
a coloured light):

1. **The app's own ground**, in [its colour](02-color.md#an-apps-own-ground): one straight fade from deep colour at the top to near black at the
   foot. Nothing drawn on it: no lines, no silk, no rim along the edge (launchers cut their own shape).
2. **A white mark**, plain and rounded, white for its first half and then fading to a pale tint of the ground at its foot.
3. **One part in the accent**, and only one kind of part: a strap, a leaf, a blade, the lamps. It runs from the accent's light to its deep.
4. **See-through parts behind**, flat, in a light tint of the ground at a fifth to a half: what gives depth (a second case, notes, rings, a disc).
5. **A soft shade** under the white and the accent: 13 down, 13 soft, black at 40%, on a mark drawn 512 wide. No glow, no shine.
6. **Centred by eye.** What sticks out (a strap, a handle) is long but weighs little, so the mark stands between its box's
   middle and its weight's. A round mark (a radar, a lens) stands exactly in the middle, whatever sits on it.
7. **The object, not a scene**: no face, no letters. It fits the circle a launcher cuts and reads at 40 px.
8. **Themed**: the same shapes in one colour, the see-through ones see-through. Where the accent lies on the white it is cut out of it.

| App | Its object | Its ground | White fades to | Its accent | See-through |
|---|---|---|---|---|---|
| BudgetWise | a wallet, two notes behind, its strap | teal #12403D, #041514 | #C3EBE1 | copper #FFC07E, #DE6A2E | #8FF0DC, #B9FBEC |
| Deco Launcher | a television, the music's wave of lamps on it, a second screen behind | olive #3E4420, #0A0C05 | #E0E4CB | copper #FFC98A, #D7743A | #D3DDA0 |
| Fuji Remote | a lens's aperture, six blades, one in the accent, on a disc | wine #5A2036, #12060B | #F0D3DB | sage #E9EDB6, #93A35F | #F2A9BE |
| LotoLab | a four-leaf clover, leaning a little, for luck, one leaf in the accent | violet #3A2C68, #0A0714 | #DDD2F2 | gold #FFE6A6, #C89A4E | #C6AEF7 |
| SAB Monitor | a weather radar: rings, a beam from the middle to the rim, one echo | dark teal #24403F, #050909 | #CFE0DE | rose #FFC2B4, #C9685C | #A9DAD5 |
| Trip planner | a carry-on, a belt round it, a second case behind | navy #1B3A66, #060C18 | #C3D6EE | amber #FFDE8E, #D9932E | #A9CBF5 |
| Worldly | its widgets: two white, one see-through, one turned in the accent | plum #4A2A44, #0E070B | #EBD3DF | sienna #FFBE80, #D4612B | #EFB9DC |

Each draws its own with `tools/icon.js` in its repository (`scripts/icon.cjs` in SAB Monitor's, `scripts/icon.js` in LotoLab's, `assets/make_icon.js` in
Fuji Remote's and the Deco launcher's).

## Making one

[`tools/app_icon.js`](../tools/app_icon.js) is the Deco launcher's, to start a new one from: change its `PARTS`, its colours and `CENTRE`. It needs
Playwright and its Chromium.

```sh
node tools/app_icon.js path/to/project                      # adaptive layers, the themed silhouette, a 512 px picture in docs/
node tools/app_icon.js path/to/project banner <font file>   # an Android TV banner: the mark, and the name beside it
node tools/app_icon.js icon.png                             # one 512 px picture
```

A TV banner is the same ground and mark with the app's name beside it, in sentence case.
