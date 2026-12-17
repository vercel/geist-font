# Geist

![The word "Geist." set in bold Geist Sans. Below are four font specimens, each showing the alphabet in uppercase and lowercase, numbers, and symbols:
Sans - A modern sans-serif typeface. Serif - A high-contrast display serif. Mono - A monospaced typeface with fixed-width spacing ideal for coding. Pixel - A pixelated bitmap-style typeface with a retro digital aesthetic.](./documentation/img/geist-banner--light.png#gh-light-mode-only)
![The word "Geist." set in bold Geist Sans. Below are four font specimens, each showing the alphabet in uppercase and lowercase, numbers, and symbols:
Sans - A modern sans-serif typeface. Serif - A high-contrast display serif. Mono - A monospaced typeface with fixed-width spacing ideal for coding. Pixel - A pixelated bitmap-style typeface with a retro digital aesthetic.](./documentation/img/geist-banner--dark.png#gh-dark-mode-only)

# Geist Sans, Geist Mono, Geist Pixel & Geist Serif

Geist is a font family created by [Vercel](https://vercel.com/design). Geist Sans and Geist Mono were created in collaboration with [Basement Studio](https://basement.studio/). Geist Pixel was created in collaboration with [Andrés Briganti](https://briganti.works). Geist Serif was created by Evil Rabbit in collaboration with [Andrés Briganti](https://briganti.works) and [Mark Davis](https://designermarkdavis.com/Cal-Sans).

Geist Sans is a sans-serif typeface designed for legibility and simplicity. It is a modern, geometric typeface that is based on the principles of [classic Swiss typography](https://en.wikipedia.org/wiki/International_Typographic_Style). It is designed to be used in headlines, logos, posters, and other large display sizes.

Geist Mono is a monospaced typeface that has been crafted to be the perfect partner to Geist Sans. It is designed to be used in code editors, diagrams, terminals, and other textbased interfaces where code is represented.

Geist Pixel is a pixel typeface designed to complement the Geist font family, built on the same principles of minimalism, precision, and simplicity that define the universe. Conceived as a display font, it pays homage to the pixel font genre while expressing the brand’s future-forward, visionary spirit, and is available in five stylistic variants for a wide range of applications.

Geist Serif is a high-contrast display serif with fine, saw-toothed serifs and sharp hairlines. Its Regular and Square variants are suited to primary typography, while Triangle and Heart offer more decorative alternatives.

### Installation

Download the latest release from the [releases page](https://github.com/vercel/geist-font/releases/latest) and install the fonts on your system.

**Via npm package:**

```
npm i geist
```

Geist Pixel and Geist Serif have scoped entry points, so you only ship the font files you import. Import a single variant:

```js
import { GeistPixelGrid } from "geist/font/pixel/grid";
import { GeistSerifSquare } from "geist/font/serif/square";
```

Or load one variable font and pick its shape through the `ELSH` axis:

```js
import { GeistPixel } from "geist/font/pixel/variable";
import { GeistSerif } from "geist/font/serif/variable";
```

**Via Google Fonts:**

[Geist](https://fonts.google.com/specimen/Geist), [Geist Mono](https://fonts.google.com/specimen/Geist+Mono), and [Geist Pixel](https://fonts.google.com/specimen/Geist+Pixel) are available on Google Fonts. On Google Fonts, Geist Pixel ships as one variable family that selects its shape through the `ELSH` axis. Geist Serif is not on Google Fonts yet; install it from the releases page or via npm.

### OpenType features

Geist Sans and Geist Mono include stylistic sets for selecting alternate glyphs without changing the font family. In CSS, use `font-feature-settings` with the corresponding four-character tag. For example, to use the alternate lowercase `a`:

```css
.alternate-a {
  font-feature-settings: "ss02" 1;
}
```

| Stylistic set | Geist Sans                        | Geist Mono                        |
| ------------- | --------------------------------- | --------------------------------- |
| `ss01`        | No-tail `a`                       | No-tail `a` (upright only)        |
| `ss02`        | Alternate `a`                     | Alternate `a`                     |
| `ss03`        | Alternate `l`                     | Alternate `l`                     |
| `ss04`        | Alternate `R`                     | Alternate `R`                     |
| `ss05`        | Alternate `I`                     | Alternate `g` (italic only)       |
| `ss06`        | Alternate `G`                     | Alternate `G`                     |
| `ss07`        | Alternate arrows (`→`)            | Alternate arrows (`→`)            |
| `ss08`        | Rounded dots (`i`, `:`)           | Rounded dots (`i`, `:`)           |
| `ss09`        | Alternate `0` and `1`             | Non-slashed `0`                   |
| `ss10`        | Alternate enclosing shapes (`()`) | Alternate enclosing shapes (`()`) |
| `ss11`        | Contextual brand styles (`AI`)    | Coding ligatures (`->`, `!=`)     |

For example, enable coding ligatures on elements using Geist Mono:

```css
code {
  font-feature-settings: "ss11" 1;
}
```

Both fonts also support fractions (`frac`), superscripts (`sups`), subscripts (`subs`), and ordinals (`ordn`). Geist Sans includes the `tnum` (tabular figures) and `dlig` (discretionary ligatures) features. You can also use higher-level CSS properties, such as `font-variant-numeric: diagonal-fractions`, to select numeric features.

### Inspiration

Geist has been influenced and inspired by the following typefaces: [Inter](https://rsms.me/inter/), [Univers](https://www.linotype.com/1212814/univers-family.html), [SF Mono](https://developer.apple.com/fonts/), [SF Pro](https://developer.apple.com/fonts/), [Suisse International](https://www.swisstypefaces.com/fonts/suisse/), [ABC Diatype Mono](https://abcdinamo.com/typefaces/diatype), and [ABC Diatype](https://abcdinamo.com/typefaces/diatype). We thank the creators of these typefaces for their craft.

## Building

Fonts are built automatically by GitHub Actions - take a look in the "Actions" tab for the latest build.

If you want to build fonts manually on your own computer:

- `make build` will produce font files.
- `make test` will run [Fontspector](https://github.com/fonttools/fontspector)'s quality assurance tests.
- `make proof` will generate HTML proof files.

The proof files and QA tests are also available automatically via GitHub Actions - look at https://vercel.github.io/geist-font/.

## License

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is available with a FAQ at
https://scripts.sil.org/OFL

## Repository Layout

This font repository structure is inspired by [Unified Font Repository v0.3](https://github.com/unified-font-repository/Unified-Font-Repository), modified for the Google Fonts workflow.
