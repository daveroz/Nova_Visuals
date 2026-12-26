# Colour

![Colour](../previews/palette.jpg)

## The rule

1. **Split every screen 60 / 30 / 10.** 60 black grounds, 30 ecru, 10 accent at most. Only charts may use more colours.
   It is a balance to aim for, not a sum to hit: about 70 / 20 to 30 / 2 to 5 on the first screenful is right.
2. **The page is always black.** Cards and buttons are ecru let down into black, so they stay warm; never navy, never a
   neutral grey.
3. **Mix warm and cool.** Where colours meet (a chart, a picture, a cover), put a blue among the rusts, sands and olives.
   It's the clearest habit in Sanzo Wada's combinations.
4. **One colour shouts.** Burnt sienna is the only accent, and it never stands for a kind of thing in a chart.
5. **Keep neighbours apart.** Colours side by side come from different families, or sit three steps apart in one. Words
   need 4.5:1.
6. **Charts sit on the subtle black** (`card`, #12110F), never on ecru: their colours are the only bright thing there.
7. **A family keeps its meaning.** One family for each kind of thing, in steps 300 to 600, everywhere it appears.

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
too, their words dark: ink #12110F, soft #4A463E, label #5F5A50, accent #C55918. A second ecru card on a page is one too
many.

## 10: burnt sienna

**#E9763A** (rust 400), its words black. It fills a strip's chosen cell and the floating action, draws the display's
lines and the bar of a box being typed in, and marks what runs short. On ecru it is #C55918 for shapes and #9A430F for
words.

A switch inside a card or a dialog fills its chosen cell in ecru instead, so the accent stays rare.

## Signals

`warn` is the accent, always with an icon and a word. `ok` is olive #A0A146, a dot with its word. There's no pure red or
green, and a signal is never colour alone.

## The families

A number is the same lightness in every family, so any two swap step for step. The accent is rust 400.

| Family | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Navy** | #E4ECF8 | #C3D5F3 | #98B9EE | #6F9CE5 | #497CCF | #2F5EAC | #1F427B | #112548 | #081529 |
| **Rust** | #F9E7DF | #F7C9B4 | #F2A17A | #E9763A | #C55918 | #9A430F | #6D2F0A | #3F1A07 | #220F07 |
| **Olive** | #ECEDD7 | #D6D9A7 | #BBBD70 | #A0A146 | #818230 | #646422 | #464717 | #28280C | #161608 |
| **Sand** | #F4EADA | #E8D1AC | #D9B06B | #C1933E | #9C762F | #785B25 | #54401D | #302410 | #1A140A |
| **Chestnut** | #F7E7E6 | #F1C9C8 | #E9A2A1 | #DE7A7B | #C2555A | #9D3B41 | #71272B | #421518 | #240D0D |
| **Taupe** | #F2E8ED | #E3CDD8 | #D0ABBF | #B98CA5 | #9C6C87 | #7B5169 | #58384A | #331F2A | #1C1117 |

Uses: navy, blues for charts; rust, the accent; never a category; olive, charts; `ok`; sand, charts; chestnut, charts; taupe, charts.

## Categories and parts

| | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Categories | #6F9CE5 | #C1933E | #C2555A | #A0A146 | #B98CA5 | #2F5EAC |
| | blue | sand | chestnut | olive | taupe | deep blue |
| Parts (of one category) | #E9E0D0 | #BDB6A9 | #7F796F | #6B655A | | |

Take categories in this order and keep a category's colour wherever it appears; a seventh folds into "Other" (#4A463E).
The first four pass a colour-blindness check on a card. Taupe is quieter and deep blue is close to blue, so those two
always need their name beside them, as every category should have. A thin bar inside the ecru lead card uses steps 500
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
| **Nova** | Black #000000 | Ecru #E9E0D0 | Rust 400 #E9763A | p. 7, row 3, no. 5 |
| **Harbor** | Navy 700 #1F427B | Olive 100 #ECEDD7 | Rust 300 #F2A17A | p. 6, row 3, no. 1 |
| **Wine cellar** | Chestnut 700 #71272B | Taupe 300 #D0ABBF | Navy 400 #6F9CE5 | p. 8, row 5, no. 1 |
| **Orchard** | Chestnut 700 #71272B | Olive 100 #ECEDD7 | Rust 300 #F2A17A | p. 6, row 7, no. 1 |
| **Night grove** | Navy 900 #081529 | Olive 400 #A0A146 | Rust 400 #E9763A | p. 8, row 1, no. 1 |
| **Forest mist** | Olive 800 #28280C | Navy 200 #C3D5F3 | Rust 300 #F2A17A | p. 8, row 4, no. 4 |
| **Daylight** | Sand 200 #E8D1AC | Navy 700 #1F427B | Chestnut 600 #9D3B41 | p. 8, row 1, no. 4 |

**Twos**, for a card or a label. Check the contrast before putting words on one: the close pairs are for shapes only.

| One | Other | Wada |
| --- | --- | --- |
| Rust 400 #E9763A | Black #000000 | p. 3, row 3, no. 1 |
| Rust 300 #F2A17A | Navy 800 #112548 | p. 2, row 1, no. 2 |
| Olive 100 #ECEDD7 | Navy 800 #112548 | p. 3, row 5, no. 5 |
| Chestnut 400 #DE7A7B | Navy 900 #081529 | p. 2, row 2, no. 1 |
| Sand 200 #E8D1AC | Rust 500 #C55918 | p. 4, row 7, no. 2 |
| Chestnut 700 #71272B | Navy 100 #E4ECF8 | p. 2, row 4, no. 1 |
| Taupe 300 #D0ABBF | Navy 800 #112548 | p. 2, row 6, no. 2 |
| Rust 500 #C55918 | Olive 500 #818230 | p. 2, row 2, no. 5 |
| Taupe 700 #58384A | Rust 500 #C55918 | p. 4, row 5, no. 1 |
| Chestnut 600 #9D3B41 | Olive 100 #ECEDD7 | p. 4, row 7, no. 4 |
| Olive 200 #D6D9A7 | Navy 700 #1F427B | p. 4, row 3, no. 3 |
| Rust 500 #C55918 | Navy 200 #C3D5F3 | p. 2, row 2, no. 3 |

**Fours**, for pictures and covers, not for charts.

|  |  |  |  | Wada |
| --- | --- | --- | --- | --- |
| Rust 600 #9A430F | Sand 200 #E8D1AC | Olive 700 #464717 | Navy 700 #1F427B | p. 11, row 6, no. 3 |
| Rust 500 #C55918 | Sand 200 #E8D1AC | Olive 600 #646422 | Navy 800 #112548 | p. 8, row 7, no. 3 |
| Olive 100 #ECEDD7 | Rust 300 #F2A17A | Sand 700 #54401D | Navy 800 #112548 | p. 10, row 4, no. 1 |
| Rust 500 #C55918 | Chestnut 300 #E9A2A1 | Sand 300 #D9B06B | Navy 800 #112548 | p. 9, row 7, no. 4 |
| Taupe 300 #D0ABBF | Rust 600 #9A430F | Olive 100 #ECEDD7 | Sand 200 #E8D1AC | p. 9, row 1, no. 1 |
| Taupe 400 #B98CA5 | Rust 500 #C55918 | Olive 800 #28280C | Navy 100 #E4ECF8 | p. 9, row 5, no. 3 |

## The light

The light that runs is ecru over black (the page's sweep) and the accent along the ecru tab bar, fading in and out. A
round button's ring has the accent at its middle. Those, and a velocity chart's graded columns
([chapter 11](11-charts.md)), are the only gradients in Nova; the light is always moving.
