# Layouts

![Layouts](../previews/layouts.jpg)

Five ways to lay out a page that has pictures. They stand on [corner to corner](19-corner-to-corner.md) and keep everything
else: the colors, one curve, no borders, the seven sizes. All of it is in [`tokens/layout.css`](../tokens/layout.css), after `nova.css`.

| The page | Its layout |
|---|---|
| **A first tab**, to look through | what is used first (a search), one card to go on with, then the sheet: kinds, a grid |
| **One thing** | its picture as the stage, its name and two measures on it, the main button on the seam; then what it is |
| **Settings, or anything with no picture** | a **low** stage: a few words and one button; everything else is rows on the sheet |
| **A list of things with pictures** | a **column**: the pictures on the ground at the left, their words on the black beside it |
| **A picture alone** | the whole screen; its controls are a card at the foot that comes and goes |

## The rules

> **1. One ground for the whole app.** Where there is one, it is the same behind every tab, and still while the page goes over
> it. It never changes with what stands on it. Only a thing's own page has its picture there.
>
> **2. What is read stands on black**, a sheet or the black side of a column. The ground shows where nothing is read.
>
> **3. A tab has no title.** The tab bar has just said it. The page starts with what is used first.
>
> **4. Nothing moves because of a choice** but the choice itself. A row that grows keeps the height of its tallest from the start.
>
> **5. What belongs together is told by the gap and the ground**, and what differs by its **height**, never by a line or by bold.
>
> **6. What can be sent away leaves an edge** to pull it back by.

## The ground (`.still`)

A stage with no picture and a column stand on `--stage-ground`: rust 700 to 900, at 160°, darker than the button that stands on it. With the light in a chart it is the only
gradient in Nova. It is behind the page, never on a card or a button. Most apps need none: black is the page.

## The pieces

- **One card at a time (`.reel`)**: 24 px of each neighbor, 196 high. The next comes after 5 s, while a mark under it fills; a finger on it
  holds it, and it waits while anything is open over it. It is the one thing in Nova that moves without being asked, so there is one
  an app; with reduce motion on it stays still.
- **A grid (`.shots`)**: three across on a phone, five from 700 px; 2 by 3; 12 between, 20 down; the name under each at 14, a detail at 12.
- **Kinds (`.kinds`)**: two to five, each by a picture. The chosen one is a quarter wider; the others fade out at their foot.
- **A column (`.column`)**: 116 px, a picture of 84 with 16 on each side. The words start 16 from its edge, and so do the section's label
  and the page's button. Rows are 16 apart, with no cards and no lines: the pictures keep them apart.
- **Several in one (`.pile`)**: three at most, the first in front, the next two 7 px right, 8 px down and darker. It is as big as the one picture beside it in the list.
- **What a thing is**: two blocks, 16 apart. Its story over its facts, one group (`.group.facts`); its tags, another
  (`.group.tags`, [chapter 7](07-components.md)). The same ground, the same 4 px between; the tags are lower.
- **Two measures (`.measures`)** are twins: the same ten pieces, the same line of words over them, each on its own half.
- **A picture alone (`.full`)**: a tap shows the card at the foot (`.foot-card`), a swipe down sends it off in 280 ms. An edge of it stays at 18%
  with its handle.
- **Many to pick from many (`.pick-row`)**: those picked most first, a search, then a line each with **−** (without it) and **+** (with it). What is
  set is summed up at the foot, over the button that shows it.
- **A long name in bold** has 0.14 em under its last line, or a cut box takes the tail off a y or a g.
