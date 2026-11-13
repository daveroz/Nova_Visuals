# Fonts

Nova is set in **Carbon+**, regular and bold. Carbon+ is a commercial typeface, so it isn't in this
repository. To use it:

1. Get a licence for Carbon+ from its foundry, or use a copy you already hold a licence for.
2. Put the files here as `carbonplus.otf` (regular) and `carbonplus-Bold.otf` (bold). `.gitignore`
   keeps them out of version control.
3. `tokens/nova.css` looks for an installed Carbon+ first, then for these files.

If Carbon+ isn't available, the stack falls back to **Oxanium**, then **Chakra Petch** (both
open-source squared sans serifs on Google Fonts), then the system sans. Spacing and sizes are
set for Carbon+: with a fallback, check that labels still fit.

On Android, put the files in `app/src/main/assets/fonts/` and load them with
`Typeface.createFromAsset`.
