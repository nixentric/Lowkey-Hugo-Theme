# Lowkey Hugo Theme

![Lowkey Hugo Theme](cover.png)

**Lowkey Hugo theme** is a simple and modern theme that is inspired by [Adam Wathan's Blog](https://adamwathan.me/). It is built using Tailwind CSS, which allows for easy customization. The theme features a minimalistic and streamlined layout, with a focus on readability and ease of use. With its lightweight code and fast loading times, Lowkey Hugo theme is a great choice for a personal blog, a portfolio or project documentation.

## Demo & Documentation

- **Demo:** [lowkey.nixentric.com](https://lowkey.nixentric.com)
- **Documentation:** [lowkey.nixentric.com/docs](https://lowkey.nixentric.com/docs/)

## Features

- Clean, readable single-column layout with configurable typography (self-hosted Inter via Hugo module mounts by default, or any Google Font in `params.toml`)
- True black (OLED) dark mode that follows the system setting, with a toggle and no flash on load
- Friendly dates: "3 days ago" for new posts, a localized date such as "August 3, 2026" for older ones
- Documentation pages with a sidebar generated from your folders
- Shortcodes for alerts, captioned images and task lists
- Syntax highlighting, tables, footnotes, math (MathJax), diagrams (Mermaid) and emoji
- Table of contents per post
- Categories and tags with post counts
- Comments with [giscus](https://giscus.app) or Disqus
- Meta descriptions, canonical links, `robots.txt`, sitemap, RSS and Google Analytics 4
- Translations for English, Portuguese and Indonesian
- Mobile friendly, with no sideways scrolling
- Every template can be overridden from your own site

## Requirements

- [Hugo](https://gohugo.io/installation/) v0.158.0 or newer
- [Node.js](https://nodejs.org/) (LTS) and npm, for Tailwind CSS
- Git

## Installation

Create a site, add the theme and copy the example site into it:

```bash
hugo new project my-blog
cd my-blog
git init
git submodule add https://github.com/nixentric/Lowkey-Hugo-Theme.git themes/lowkey
rm hugo.toml
cp -R themes/lowkey/ExampleSite/. .
npm install
hugo server
```

Open http://localhost:1313. If you use SSH with GitHub, `git@github.com:nixentric/Lowkey-Hugo-Theme.git` works as the submodule URL too. The folder name and `theme = 'lowkey'` in `config/_default/hugo.toml` must match.

The theme styles itself with Tailwind CSS v4, which Hugo runs through its built-in `css.TailwindCSS`. The example site you copied already has everything it needs; if you set up your own config instead, add these:

- In `package.json`: `"tailwindcss": "^4.3.5"` and `"@tailwindcss/cli": "^4.3.5"`, then run `npm install`.
- In `hugo.toml`: the `hugo_stats.json` mount, the `[build]` block and the `[security.exec]` block from `ExampleSite/config/_default/hugo.toml`.

Installed the theme as `themes/enchanted-lowkey` from an older guide? That keeps working with `theme = 'enchanted-lowkey'`. To use the new name (optional), run this from your site folder and then set `theme = 'lowkey'`:

```bash
git mv themes/enchanted-lowkey themes/lowkey   # git submodule
mv themes/enchanted-lowkey themes/lowkey       # plain clone or download
```

The [installation guide](https://lowkey.nixentric.com/docs/getting-started/installation/) explains each step and how to fix common errors. Everything else, from configuration to dark mode, comments and custom templates, is in the [documentation](https://lowkey.nixentric.com/docs/).

## Updating

```bash
git submodule update --remote --merge
```

## Technology

- [Hugo](https://gohugo.io/)
- [Tailwind CSS](https://tailwindcss.com/) v4, through Hugo's built-in `css.TailwindCSS`

## Contributors

<a href="https://github.com/nixentric/Lowkey-Hugo-Theme/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=nixentric/Lowkey-Hugo-Theme" />
</a>

## License

[MIT](LICENSE). The example site loads the Inter font via [`@fontsource-variable/inter`](https://fontsource.org/fonts/inter), licensed under the SIL Open Font License 1.1.
