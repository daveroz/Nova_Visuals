# Colour

![Colour](../previews/palette.jpg)

## The rule

1. **Split every screen 60 / 30 / 10.** 60 black grounds, 30 ecru, 10 accent at most. Only charts and a section's total may use
   more colours.
   It is a balance to aim for, not a sum to hit: about 70 / 20 to 30 / 2 to 5 on the first screenful is right.
2. **The page is black, or an app's own near-black.** On black, cards and buttons are ecru let down into it, so they stay
   warm. An app may let one family down almost to black instead and build all its grounds from it
   ([below](#an-apps-own-ground)); never a neutral grey, never a family that means something in that app.
3. **Mix warm and cool.** Where colours meet (a chart, a picture, a cover), put a blue, a spruce or a moss among the rusts, sands and
   plums.
   It's the clearest habit in Sanzo Wada's combinations.
4. **Muted and earthy, always.** Every colour comes from the families below, which are built on the owner's own palette
   or mixed to match it; never turn one up by eye. Two things have their own, livelier steps: a chart
   ([below](#categories-and-parts)) and the silk ([chapter 19](19-silk.md)). Wada and the rest teach which colours meet, not how bright they are.
5. **One colour shouts.** Burnt sienna is the only accent, and it never stands for a kind of thing in a chart.
6. **Keep neighbours apart.** Colours side by side come from different families, or sit three steps apart in one. Words
   need 4.5:1.
7. **Charts sit on a card's near-black** (`card`, #12110F, or the app's own), never on ecru or on a picture: their colours are the only bright thing there.
8. **A family keeps its meaning.** One family for each kind of thing, in steps 300 to 600, everywhere it appears.

## 60: the grounds

| Token | Hex | Use |
|---|---|---|
| `bg` | #000000 | The page |
| `sunk` | #0B0A09 | Below a card: what shows round a dialog's card through the dim |
| `card` | #12110F | Cards, a dialog |
| `ground` | #1B1A17 | What can be tapped: a switch's or strip's track, a button, a disc, a result, a tag, the add tile |
| `press` | #1B1A17 | A card or row while pressed |
| `raised` | #22201D | A box to type in (while typing: #36332D), a monogram, the open one of a list, a list in a dialog |
| `picked` | #4A463E | A switch's chosen piece, its word ecru; a filter that is set |
| `chosen` | #36332D | A button while held, a small tag in a row, an empty tick |
| `div` | #2A2824 | Hairlines between rows |
| `edge` | #3A3731 | The tab bar's top line |
| `ring` | #5C574E | An off dot |

### An app's own ground

Black is the default. An app may have a colour of its own instead, one for the whole app, on every page:

1. **One family, near black.** The page is no lighter than the family's step 900. It should read as dark first, and as a
   colour second.
2. **Every ground moves with it.** Card, ground, box, chosen, picked and hairline keep their order and their distance, in the
   same family. The tab bar is the card's; the system's bars follow.
3. **Not a family that has a meaning there.** Where navy is what you spend, the page isn't navy.
4. **The rest stays.** Ecru, sienna, the charts' colours and the totals don't change. Words keep 4.5:1 on every ground they
   stand on.

Worldly's, since 28 December 2026, is a deep taupe (Budgetwise's first; the two changed places), its accent sienna, its cards a small step lighter (a card pressed is `raised`):

| `bg` | `card` | `ground`, `press` | `raised` | `chosen`, `edge` | `picked` | `div` | `track` | `ring` |
|---|---|---|---|---|---|---|---|---|
| #050404 | #130E0D | #181312 | #1D1815 | #2A2421 | #3C3432 | #1F1B19 | #2C2725 | #57514F |

The trip planner's is a deep navy, as dark, its accent ochre in place of sienna:

| `bg` | `card` | `ground`, `press` | `raised` | `chosen`, `edge` | `picked` | `div` | `track` | `ring` |
|---|---|---|---|---|---|---|---|---|
| #02040B | #060B14 | #0E141E | #131A24 | #1F2630 | #303743 | #151C26 | #212933 | #4B525F |

Budgetwise's is a deep teal, as dark, its accent sienna. The ground's colour is the 60 and stops there: when Worldly wore this teal
with its buttons and chart in teal too, the whole app read as green and nothing stood out. So the accent never comes from the ground's family:

| `bg` | `card` | `ground`, `press` | `raised` | `chosen`, `edge` | `picked` | `div` | `track` | `ring` |
|---|---|---|---|---|---|---|---|---|
| #010505 | #040D0D | #0B1717 | #101C1C | #1C2828 | #2D3939 | #121E1E | #1F2A2A | #485555 |

LotoLab's is a deep violet, as dark, its accent sand (#6F5D44 where words stand on it, #B5A18A for lines and words):

| `bg` | `card` | `ground`, `raised` | `press` | `chosen`, `edge` | `picked` | `div` | `track` | `ring` |
|---|---|---|---|---|---|---|---|---|
| #040406 | #100E15 | #15131A, #1D1B23 | #1A181F | #26242C | #36353D | #1C1B22 | #28262E | #53515A |

Fuji Remote's is a deep wine, as dark, its accent sage (#5C6248 where words stand on it, #A3A98C for lines and words):

| `bg` | `card` | `ground` | `press` | `raised`, `div` | `chosen`, `edge` | `picked` | `track` | `ring` |
|---|---|---|---|---|---|---|---|---|
| #060404 | #150D0D | #1B1212 | #201617 | #23191A | #2C2323 | #3E3334 | #2E2525 | #5B4F50 |

SAB Monitor's is black, in [Black lake](#combinations): its words a pale spruce (#C6D9D7; #A3B4B2 and #869593 for the quieter ones) in
place of ecru, its accent chestnut (#795652, words on it #E3EEED; #B9908C for lines). Its picture is the map itself, from the very top of
the screen, and there the stations come first: land #0B0C0C, the city #121414, its streets a faint grey (#1B1F1F to #2F3635), and
the names of places only up close. It wore a deep violet with copper streets for a day, and the streets competed with the stations:

| `bg` | `card` | `ground`, `press` | `raised` | `chosen`, `edge` | `picked` | `div` | `track` | `ring` |
|---|---|---|---|---|---|---|---|---|
| #000000 | #0A0B0B | #141616 | #191B1B | #242727 | #353939 | #1A1D1D | #262929 | #525857 |

The Deco launcher's is a neutral near black with no family of its own, because its colour is what's on the screen
([its light](#colour-that-follows-the-content)). What's chosen is `picked`; where the remote is, a light grey (#6B6963) with ecru words:

| `bg` | `card` | `ground`, `div` | `picked`, `chosen` | focus |
|---|---|---|---|---|
| #060607 | #111214 | #1C1D20 | #303236 | #6B6963 |

### Colour that follows the content

The launcher's light takes the colours of the app in the middle, or of the album cover that's playing. For any picture that takes its
colour from what it shows:

1. **Opposite colours never touch.** They meet only through a line of soft yellow, and both are as vivid: near black, the colour itself, the yellow, then the
   one across from it in the heart of a fold, and back into the dark. So the edges carry the app's own colour. Every app's silk has this
   order ([chapter 19](19-silk.md)); before, the two met in a grey brown, and then in a pale cream that left one of them bland.
2. **In small pieces, neighbours only.** Where there's no room for the yellow line (squares, bars, dots), the colour goes to the one next to it on
   the wheel, ever lighter: red to orange, blue to teal, purple to pink, at most 45 degrees away in OKLCH.
3. **Grey stays grey**: graphite to silver, no colour made up for it.
4. **The page around it is neutral**, so any colour can come: cards, switches and focus have none.
5. **It fades**, in 480 ms, from one app's to the next's.

## 30: ecru

| Token | Hex | Use |
|---|---|---|
| `ink` | #E9E0D0 | Names, values, titles, figures. Never a fill |
| `soft` | #BDB6A9 | Details, section names, icons |
| `label` | #9C958A | Kickers, labels, hints |
| `tick` | #7F796F | Axis ticks, a disabled word, a quiet icon |

**Ecru is for words and figures only** (since 26 December 2026): no card, bar, button, chosen cell or tab bar is filled with
it, and a pale beige that reads as ecru doesn't fill one either. The words alone don't come to 30 on most screens; the open
section's total, in its colour, makes up part of the rest, and what's left stays black. The tab bar is the charts' black.

## 10: burnt sienna

**#8B5333** (rust 600), its words ecru. It fills a strip's chosen cell, the floating action and a screen's one main button. Its lighter step, clay
**#C18B68** (rust 400), draws lines and words on black: what runs
short.

A switch fills its chosen piece in a warm grey (`picked`, #4A463E) with an ecru word, so the accent
stays rare.

## A section's total

Where a page shows one kind of thing at a time (Budgetwise's expenses, savings, debt), the total wears that kind's
colour, as its part of the chart does: `.tone-navy` #263247, `.tone-olive` #454638, `.tone-chestnut` #604541,
`.tone-stone` #57534B and `.tone-sand` #4E4130, the other families at step 700, all with ecru words. One a page: a total of
everything above it (the trip planner's Plan) stays on the card's black.

**No total is more saturated than the others**, or it competes for attention: OKLCH chroma up to about 0.04 (navy, the most,
is 0.041). Ochre 700 is 0.062, so ochre has no `.tone-*`; it is for small areas, pictures and combinations. Sand stands in. Its bar and switches stay on black under it.

## Signals

`warn` is the accent, always with an icon and a word. `ok` is olive #AAA58C, a dot with its word. There's no pure red or
green, and a signal is never colour alone.

## The families

A number is close to one lightness in every family, so any two swap step for step. The accent is rust 600.

These are the palette's own colours, as they were given; the other steps fill the gaps between them: ivory and sand
#F3EBDD #E9E0D0 #D6C3A5 #B5A18A; taupe and chestnut #B09B88 #847773 #604541 #463F3D #292321; olive #AAA58C #89836B
#625A49 #454638 #303126; rust #C18B68 #A96C49 #8B5333 #60402E; navy #718096 #45566D #263247 #1D293B #151C28; stone
#57534B.

| Family | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Navy** | #E6ECF3 | #CBD5E3 | #AAB9CD | #8E9DB2 | #718096 | #45566D | #263247 | #1D293B | #151C28 |
| **Rust** | #F6E8DD | #ECCDB9 | #DAAC90 | #C18B68 | #A96C49 | #8B5333 | #60402E | #3B251A | #25150E |
| **Olive** | #EDECDF | #D8D5BF | #BCB8A0 | #AAA58C | #89836B | #625A49 | #454638 | #303126 | #1A1A10 |
| **Sand** | #F3EBDD | #D6C3A5 | #C8B499 | #B5A18A | #8D7A61 | #6F5D44 | #4E4130 | #322A1E | #1F180F |
| **Chestnut** | #F4E8E6 | #E4CFCC | #CFAFAB | #B9908C | #9E6F6B | #795652 | #604541 | #372625 | #231614 |
| **Taupe** | #F0EAE5 | #DDD2CA | #C5B4A7 | #B09B88 | #847773 | #685E5B | #463F3D | #292321 | #1E1816 |
| **Stone** | #EFEBE2 | #D8D4CA | #BCB7AC | #A09B90 | #827D73 | #57534B | #45423B | #2D2B26 | #1B1916 |
| **Ochre** | #F1EBDB | #DFD3B8 | #C7B68F | #AF9967 | #937A44 | #745D2B | #544018 | #36290E | #211807 |
| **Moss** | #E7EDE6 | #CDD8CB | #AEBCAA | #8FA28B | #6F846D | #536752 | #394938 | #242F24 | #141C15 |
| **Spruce** | #E3EEED | #C6D9D7 | #A3BEBC | #82A3A1 | #618584 | #476767 | #2F4949 | #1D2F2F | #101C1C |
| **Heather** | #EEE9F1 | #D8D1DE | #BDB3C6 | #A296AD | #847790 | #665B72 | #483F51 | #2E2935 | #1B1820 |
| **Plum** | #F3E8EC | #E2CED6 | #CAAFBA | #B1919F | #947282 | #755665 | #533B47 | #36262E | #20161B |

The last six were added on 26 December 2026 to fill the gaps in the first six, with hues Wada uses and the set lacked (his
greens meet reds and pinks half again as often as chance would have it), none more saturated than rust. Stone is a warm
grey built on #57534B and #45423B, the quietest of them.

Uses: rust, the accent, never a category; the rest, charts and a section's total, and pictures, widgets and themes.

**These look alike at the same step**, so never side by side: stone with taupe, olive or sand; olive with sand or moss;
plum with heather. Set them three steps apart, or take one of them.

## Categories and parts

| | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Categories | #648BB8 | #996340 | #AAA360 | #39827A | #C784A4 | #8C8679 |
| | blue | sand | olive | spruce | plum | stone |
| Parts (of one category) | #BCB7AC | #A09B90 | #827D73 | #57534B | | |

Take categories in this order and keep a category's colour wherever it appears; a seventh folds into "Other" (#45423B).
A category always has its name beside it and a 2 px gap from the next.

Since 30 December 2026 every chart's colours are halfway between the family and a vivid colour of its hue (`.lit-*` in
`tokens/nova.css`). The other five: rust #B5603A, chestnut #B56266, ochre #A38331, moss #76A375 (its deep one #4A7650), heather #8C6FA8.
Budgetwise's expenses and savings are a step deeper: navy #567CAA, olive #99924F. A category's thin bars, the squares beside its costs
and its total's light take the same colour, lighter and darker.

Neighbours are 17 or more apart in OKLab, 8 or more to red-green colour-blind eyes, but for the last two: plum and stone are 12, and 7
to those eyes. Two that aren't neighbours can be closer (navy and plum 4, spruce and stone 4, to those eyes), so the name counts.

Budgetwise's meanings: income sand, expenses navy, savings olive, debt chestnut, funds stone. The trip planner's: flights
navy, stays sand, food olive, getting around spruce, experiences plum, insurance stone.

## Combinations

![Combinations](../previews/combinations.jpg)

Each follows a combination in Sanzo Wada's *A Dictionary of Color Combinations*, in the nearest steps of the families.
The page, row and number are those of HexPot's PDF. Wada shows equal blocks; the proportions are Nova's.

**Threes, as 60 / 30 / 10.** Nova is the apps' own. The others, but for Black lake, set the black page aside, so they are for widgets,
pictures and themes, never an app's normal screens.

|  | 60 | 30 | 10 | Wada |
| --- | --- | --- | --- | --- |
| **Nova** | Black #000000 | Ecru #E9E0D0 | Rust 600 #8B5333 | p. 7, row 3, no. 5 |
| **Harbor** | Navy 700 #263247 | Olive 100 #EDECDF | Rust 300 #DAAC90 | p. 6, row 3, no. 1 |
| **Wine cellar** | Chestnut 700 #604541 | Taupe 200 #DDD2CA | Navy 400 #8E9DB2 | p. 8, row 5, no. 1 |
| **Orchard** | Chestnut 700 #604541 | Olive 100 #EDECDF | Rust 300 #DAAC90 | p. 6, row 7, no. 1 |
| **Night grove** | Navy 900 #151C28 | Olive 400 #AAA58C | Rust 400 #C18B68 | p. 8, row 1, no. 1 |
| **Forest mist** | Olive 800 #303126 | Navy 200 #CBD5E3 | Rust 300 #DAAC90 | p. 8, row 4, no. 4 |
| **Daylight** | Sand 200 #D6C3A5 | Navy 700 #263247 | Chestnut 600 #795652 | p. 8, row 1, no. 4 |
| **Rose garden** | Moss 900 #141C15 | Olive 100 #EDECDF | Chestnut 400 #B9908C | p. 6, row 6, no. 1 |
| **Lighthouse** | Navy 700 #263247 | Spruce 100 #E3EEED | Ochre 300 #C7B68F | p. 6, row 6, no. 2 |
| **Fig tree** | Plum 700 #533B47 | Olive 300 #BCB8A0 | Navy 400 #8E9DB2 | p. 6, row 4, no. 2 |
| **Thistle** | Heather 800 #2E2935 | Moss 300 #AEBCAA | Rust 300 #DAAC90 | p. 8, row 6, no. 3 |
| **Black lake** | Black #000000 | Spruce 200 #C6D9D7 | Chestnut 600 #795652 | p. 8, row 3, no. 1 |
| **Fig and linen** | Sand 200 #D6C3A5 | Plum 700 #533B47 | Navy 600 #45566D | p. 8, row 4, no. 1 |

**Twos**, for a card or a label. Check the contrast before putting words on one: the close pairs are for shapes only.

| One | Other | Wada |
| --- | --- | --- |
| Rust 400 #C18B68 | Black #000000 | p. 3, row 3, no. 1 |
| Rust 300 #DAAC90 | Navy 800 #1D293B | p. 2, row 1, no. 2 |
| Olive 100 #EDECDF | Navy 800 #1D293B | p. 3, row 5, no. 5 |
| Chestnut 400 #B9908C | Navy 900 #151C28 | p. 2, row 2, no. 1 |
| Sand 200 #D6C3A5 | Rust 500 #A96C49 | p. 4, row 7, no. 2 |
| Chestnut 700 #604541 | Navy 100 #E6ECF3 | p. 2, row 4, no. 1 |
| Taupe 300 #C5B4A7 | Navy 800 #1D293B | p. 2, row 6, no. 2 |
| Rust 500 #A96C49 | Olive 500 #89836B | p. 2, row 2, no. 5 |
| Taupe 700 #463F3D | Rust 500 #A96C49 | p. 4, row 5, no. 1 |
| Chestnut 600 #795652 | Olive 100 #EDECDF | p. 4, row 7, no. 4 |
| Olive 200 #D8D5BF | Navy 700 #263247 | p. 4, row 3, no. 3 |
| Rust 500 #A96C49 | Navy 200 #CBD5E3 | p. 2, row 2, no. 3 |
| Olive 100 #EDECDF | Moss 700 #394938 | p. 5, row 1, no. 4 |
| Spruce 200 #C6D9D7 | Navy 800 #1D293B | p. 5, row 3, no. 4 |
| Ochre 400 #AF9967 | Navy 700 #263247 | p. 2, row 1, no. 4 |
| Moss 300 #AEBCAA | Black #000000 | p. 3, row 7, no. 4 |
| Rust 300 #DAAC90 | Heather 900 #1B1820 | p. 3, row 4, no. 3 |
| Plum 700 #533B47 | Spruce 400 #82A3A1 | p. 3, row 6, no. 3 |
| Plum 300 #CAAFBA | Navy 600 #45566D | p. 4, row 7, no. 1 |
| Ochre 300 #C7B68F | Sand 800 #322A1E | p. 5, row 3, no. 3 |
| Rust 800 #3B251A | Moss 200 #CDD8CB | p. 2, row 4, no. 4 |

**Fours**, for pictures and covers, not for charts.

|  |  |  |  | Wada |
| --- | --- | --- | --- | --- |
| Rust 600 #8B5333 | Sand 200 #D6C3A5 | Olive 700 #454638 | Navy 700 #263247 | p. 11, row 6, no. 3 |
| Rust 500 #A96C49 | Sand 200 #D6C3A5 | Olive 600 #625A49 | Navy 800 #1D293B | p. 8, row 7, no. 3 |
| Olive 100 #EDECDF | Rust 300 #DAAC90 | Sand 700 #4E4130 | Navy 800 #1D293B | p. 10, row 4, no. 1 |
| Rust 500 #A96C49 | Chestnut 300 #CFAFAB | Sand 300 #C8B499 | Navy 800 #1D293B | p. 9, row 7, no. 4 |
| Taupe 300 #C5B4A7 | Rust 600 #8B5333 | Olive 100 #EDECDF | Sand 200 #D6C3A5 | p. 9, row 1, no. 1 |
| Taupe 400 #B09B88 | Rust 500 #A96C49 | Olive 800 #303126 | Navy 100 #E6ECF3 | p. 9, row 5, no. 3 |
| Chestnut 500 #9E6F6B | Olive 100 #EDECDF | Ochre 400 #AF9967 | Spruce 600 #476767 | p. 8, row 7, no. 1 |
| Olive 100 #EDECDF | Chestnut 400 #B9908C | Moss 800 #242F24 | Spruce 200 #C6D9D7 | p. 10, row 5, no. 3 |
| Plum 400 #B1919F | Olive 100 #EDECDF | Moss 800 #242F24 | Navy 300 #AAB9CD | p. 11, row 2, no. 1 |
| Chestnut 600 #795652 | Sand 300 #C8B499 | Moss 700 #394938 | Heather 300 #BDB3C6 | p. 11, row 5, no. 3 |
| Plum 200 #E2CED6 | Sand 200 #D6C3A5 | Ochre 600 #745D2B | Moss 800 #242F24 | p. 11, row 6, no. 2 |
| Plum 400 #B1919F | Rust 500 #A96C49 | Ochre 300 #C7B68F | Heather 300 #BDB3C6 | p. 11, row 3, no. 2 |

## The light

The light that runs is clay (#C18B68), along the page's top and the tab bar, fading in and out. A
round button's ring has the accent at its middle. Those, and the light in a chart
([chapter 11](11-charts.md)), are the only gradients in Nova; the light is always moving.
