# Colour

![Colour](../previews/palette.jpg)

## The rule

1. **Split every screen 60 / 30 / 10.** 60 black grounds, 30 ecru, 10 accent at most. Only charts and a section's total may use
   more colours.
   It is a balance to aim for, not a sum to hit: about 70 / 20 to 30 / 2 to 5 on the first screenful is right.
2. **The page is always black.** Cards and buttons are ecru let down into black, so they stay warm; never navy, never a
   neutral grey.
3. **Mix warm and cool.** Where colours meet (a chart, a picture, a cover), put a blue among the rusts, sands and olives.
   It's the clearest habit in Sanzo Wada's combinations.
4. **Muted and earthy, always.** Every colour comes from the families below, which are built on the owner's own palette;
   never turn one up. Wada and the rest teach which colours meet, not how bright they are.
5. **One colour shouts.** Burnt sienna is the only accent, and it never stands for a kind of thing in a chart.
6. **Keep neighbours apart.** Colours side by side come from different families, or sit three steps apart in one. Words
   need 4.5:1.
7. **Charts sit on the subtle black** (`card`, #12110F), never on ecru: their colours are the only bright thing there.
8. **A family keeps its meaning.** One family for each kind of thing, in steps 300 to 600, everywhere it appears.

## 60: the grounds

| Token | Hex | Use |
|---|---|---|
| `bg` | #000000 | The page |
| `sunk` | #0B0A09 | Below a card: what shows round a dialog's card through the dim |
| `card` | #12110F | Cards, the display, a dialog |
| `ground` | #1B1A17 | What can be tapped: a switch's or strip's cells, a button, a disc, a result, a tag, the add tile |
| `press` | #1B1A17 | A card or row while pressed |
| `raised` | #22201D | A box to type in (while typing: #2B2925), a monogram, the open one of a list, a list in a dialog |
| `chosen` | #36332D | A button while held, a small tag in a row, an empty tick |
| `div` | #2A2824 | Hairlines between rows |
| `edge` | #3A3731 | The display's readout frames |
| `ring` | #5C574E | The bar along the foot of a box to type in, an off dot |

## 30: ecru

| Token | Hex | Use |
|---|---|---|
| `ink` | #E9E0D0 | Names, values, titles, figures; the tab bar, the lead card, the filled button, a switch's chosen cell |
| `soft` | #BDB6A9 | Details, section names, icons |
| `label` | #9C958A | Kickers, labels, hints |
| `tick` | #7F796F | Axis ticks, a disabled word, a quiet icon |

Words alone don't come to 30. The tab bar and **the page's total** (`.lead`, one a page: the figure the page is for) are ecru
too, their words dark: ink #12110F, soft #4A463E, label #5F5A50, accent #A96C49. A second ecru card on a page is one too
many.

## 10: burnt sienna

**#8B5333** (rust 600), its words ecru. It fills a strip's chosen cell and the floating action. Its lighter step, clay
**#C18B68** (rust 400), draws lines and words on black: the display's lines, the bar of a box being typed in, what runs
short. On ecru both are #8B5333.

A switch inside a card or a dialog fills its chosen cell in ecru instead, so the accent stays rare.

## A section's total

Where a page shows one kind of thing at a time (Budgetwise's expenses, savings, debt), the total wears that kind's
colour, as its part of the chart does: `.tone-navy` #263247, `.tone-olive` #454638, `.tone-chestnut` #604541,
`.tone-taupe` #57534B, with ecru words, and `.tone-sand` #D6C3A5 with dark ones. One a page, in place of the ecru lead
card: the 30 is then ecru and that one colour together.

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

Uses: navy, blues for charts; rust, the accent; never a category; olive, charts; `ok`; sand, charts; chestnut, charts; taupe, charts.

## Categories and parts

| | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Categories | #718096 | #B5A18A | #9E6F6B | #AAA58C | #B09B88 | #45566D |
| | blue | sand | chestnut | olive | taupe | deep blue |
| Parts (of one category) | #E9E0D0 | #BDB6A9 | #7F796F | #6B655A | | |

Take categories in this order and keep a category's colour wherever it appears; a seventh folds into "Other" (#4A463E).
Muted colours are closer to each other than bright ones, so a category always has its name beside it and a 2 px gap from
the next. A thin bar inside the ecru lead card uses steps 500
and 600.

Budgetwise's meanings: income sand, expenses blue, savings olive, debt chestnut, funds taupe.

## Combinations

![Combinations](../previews/combinations.jpg)

Each follows a combination in Sanzo Wada's *A Dictionary of Color Combinations*, in the nearest steps of the families.
The page, row and number are those of HexPot's PDF. Wada shows equal blocks; the proportions are Nova's.

**Threes, as 60 / 30 / 10.** Nova is the apps' own. The others set the black page aside, so they are for widgets,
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

**Fours**, for pictures and covers, not for charts.

|  |  |  |  | Wada |
| --- | --- | --- | --- | --- |
| Rust 600 #8B5333 | Sand 200 #D6C3A5 | Olive 700 #454638 | Navy 700 #263247 | p. 11, row 6, no. 3 |
| Rust 500 #A96C49 | Sand 200 #D6C3A5 | Olive 600 #625A49 | Navy 800 #1D293B | p. 8, row 7, no. 3 |
| Olive 100 #EDECDF | Rust 300 #DAAC90 | Sand 700 #4E4130 | Navy 800 #1D293B | p. 10, row 4, no. 1 |
| Rust 500 #A96C49 | Chestnut 300 #CFAFAB | Sand 300 #C8B499 | Navy 800 #1D293B | p. 9, row 7, no. 4 |
| Taupe 300 #C5B4A7 | Rust 600 #8B5333 | Olive 100 #EDECDF | Sand 200 #D6C3A5 | p. 9, row 1, no. 1 |
| Taupe 400 #B09B88 | Rust 500 #A96C49 | Olive 800 #303126 | Navy 100 #E6ECF3 | p. 9, row 5, no. 3 |

## The light

The light that runs is ecru over black (the page's sweep) and the accent along the ecru tab bar, fading in and out. A
round button's ring has the accent at its middle. Those, and a velocity chart's graded columns
([chapter 11](11-charts.md)), are the only gradients in Nova; the light is always moving.
