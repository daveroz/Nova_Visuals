# Fonts

Nova is set in five cuts of **Futura 100** (Monotype):

| File | Family in CSS | Weight | Use |
|---|---|---|---|
| `futura100-text-400.woff2` | `Futura 100` | 400 (Text Book) | Sentences: rows, details, hints |
| `futura100-text-500.woff2` | `Futura 100` | 500 (Text Medium) | Tabs, tags, what is typed in |
| `futura100-text-600.woff2` | `Futura 100` | 600 (Text Demibold) | Titles, sections, what's chosen, sums |
| `futura100-text-700.woff2` | `Futura 100` | 700 (Text Bold) | A button's words, nothing else |
| `futura100-figures-500.woff2` | `Futura 100 Figures` | 500 (Medium, the display cut) | Figures, the biggest too (`var(--fig)`); never Bold |

Futura 100 is a commercial typeface, so it isn't in this repository. Put your licensed copies here with these names
(git ignores every font here but Jost). `tokens/nova.css` loads them from the system first (`local()`), then from
here. It scales them to Jost's capital height (`size-adjust: 92.8%`: Futura 100's capitals are 7.7% taller and its
words up to 10% wider at the same size), so every size in the kit reads the same in either face, and loads them with
`font-display: block`, so a page never swaps one face for the other in front of you. Never turn on its stylistic set
01 (`ss01`).

Futura 100's contextual alternates (`calt`) draw the words "Futura 100" as the typeface's own logo. Where you write
its name, turn them off: `font-feature-settings: 'calt' 0` (after any `font` shorthand, which resets it).

## In an app: one locked pack and one key

Budgetwise and the trip planner are public repositories, so their copy of Futura 100 is never readable in them:

1. **Only what the app uses.** Each cut is cut down to the characters the app shows (Latin, plus Latin Extended-A
   and signs such as ≈ ≤ ≥ ± → for the trip planner), as WOFF2: about 20 – 30 KB each.
2. **Locked.** The five files go into one tar, locked with AES-256
   (`openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt`), committed as `.github/futura100.tar.enc`. The files
   themselves are git-ignored (`fonts/futura100-*`, `*.otf`).
3. **One key.** One repository secret, `FUTURA100_KEY`, a single short line. The build's "Futura 100" step unlocks
   the pack into `fonts/`, checks each WOFF2 is whole (its header states its own length), and the APK carries them.
   Without the key, or with a part of it, the build warns and the app shows Jost.

## Jost

Without Futura 100 the kit falls back to **Jost** by Owen Earl (indestructible type*), an open face drawn after
Futura, kept here in [`jost/`](jost) (Latin, 400, 500, 600 and 700, as WOFF2) under the SIL Open Font License
([`jost/JOST-OFL.txt`](jost/JOST-OFL.txt)). After Jost come Futura and Century Gothic if the system has them. Sizes
and spacing hold in both, as Futura 100 is scaled to Jost's capital height.
