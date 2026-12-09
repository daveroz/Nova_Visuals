# 7 · Components

![Components](../previews/components.jpg)

The kit in `tokens/nova.css` and `tokens/nova.js`, with the Android classes they follow.

## Page head

The face in a glass ring (`.face-disc`, 50), the page's name (`.title`, Bold caps 18.5) and a line under it (`.sub`,
muted 10.4). 14 between the face and the words, 22 below.

```html
<div class="head">
  <div class="face-disc"><div class="disc"></div><div class="face"></div><span class="rim rim-ring"></span></div>
  <div><h1 class="title">Rates</h1><p class="sub">Market and Visa, side by side</p></div>
</div>
```

## Sections and hints

`.section`: Bold caps 8.8 muted, 30 above, 12 below. `.hint`: Medium 9.6 dim under a group, saying what the
choice does in a sentence or two.

## List card

One `.card.list` per group; `.row`s inside with hairlines between. A row is what it is (`.name`) and what's happening
(`.detail`), then one ending: a value, a chevron, a check, a dot or a small pill.

- **Leading**: an icon (22), a round flag (32) or a status dot (8, green or amber).
- **Attention**: an amber icon or dot means it needs a look. Fix it and it goes back to text-soft or green.
- **ALLOW**: `.pill.allow`, #2A2F39, Bold caps 8.8. It goes once access is given, replaced by a green check.

## Tiles

`.tiles` of `.tile`s, two columns. Clock tiles: the city, the day and UTC offset, the time in chrome. Widget tiles:
an icon disc and a + at the top, the name (caps) and a line at the bottom. A tap opens or adds.

## Segmented control

`Segmented.java`, `.seg`. A recessed track (#10131A, radius 14, padding 4) with the options side by side; the chosen
one white on a raised pill that slides to it in 240 ms (decelerate 1.6). Labels blend from `off` to `on` as the pill
reaches them. Options: words, numbers, words with icons (19), or round flags (18). Two to six options.

```html
<div class="seg"><span class="seg-pill"></span><button aria-pressed="true">Smooth</button><button>Second</button></div>
```

## Buttons

- **Light pill** (`.pill.float-pill`): the page's one main action (Refresh), floating 16 above the tab bar, with a
  19 icon after the word. While it works its icon turns and its word says what it's doing.
- **Lit** (`.btn.lit`): solid in the light, for what's on or the main action in a dialog (Save, Play).
- **Dark** (`.btn.dark`): everything else, in navy glass with an icy rim. Round (44) for icon-only actions.
- **Disc** (`.disc`): an icon in a 42 glass disc (swap, +).

## Inputs

`.well`: #111520 → #080A10 with an ice 16% line, radius 12. While typing (`.active`, `:focus`) it takes the light:
key 18% → 10%, a key 60% edge, the selection key 33%. Numbers align right with their unit after.

## Tab bar

`GlassBar.java`, `.tabbar`. Frosted glass docked at the bottom, 70 tall plus the gesture inset; up to five tabs,
each a 26 icon over its name (Bold caps 8.5). The open tab is `on` with a filled icon; others are `off`. Switching
tabs fades the page in and lifts it 6 in 200 ms, and the face winks.

## Pickers and dialogs

See [pickers and dialogs](13-dialogs.md).

## States

| State | How it shows |
|---|---|
| Chosen | White (`on`), a raised pill, a filled icon. |
| Pressed | Dark buttons 6% lighter, lit ones 14% darker, ALLOW #363C48. No ripples of colour. |
| Typing | The well takes the light. |
| Working | The pill's icon turns; the face is focused. |
| Needs a look | Amber icon or dot, with a line saying why. |
| Unavailable | Worldly hides what can't be used, or says why in its row. If something must show disabled: 40% opacity, never another colour. |
