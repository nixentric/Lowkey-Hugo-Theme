---
title: "Styling"
description: "Change colors, fonts and widths with Tailwind CSS."
weight: 1
tableOfContents: true
---

## How the styles are built

All styles live in one file, `assets/css/tailwind.css`. When Hugo builds the site, it runs that file through Tailwind CSS v4 (Hugo's built-in [`css.TailwindCSS`](https://gohugo.io/functions/css/tailwindcss/) with the `@tailwindcss/cli` package `npm install` added) and produces a single small stylesheet that contains only the classes your pages actually use.

Tailwind reads those classes from `hugo_stats.json`, a list of every class on every rendered page that Hugo writes because `[build.buildStats]` is enabled in `hugo.toml`. So a Tailwind class you use in your own template, the theme's templates or a Markdown file is picked up automatically. Keep the `[build]`, `[security.exec]` and `hugo_stats.json` mount settings from the example `hugo.toml`, or the stylesheet is built without them.

Tailwind v4 has no `tailwind.config.js`: the few settings the theme needs (dark mode, fonts) are at the top of `tailwind.css`.

## Changing the stylesheet

Copy the theme's stylesheet into your site:

```bash
mkdir -p assets/css
cp themes/lowkey/assets/css/tailwind.css assets/css/tailwind.css
```

Your copy now replaces the theme's. Edit it freely; `hugo server` reloads the page when you save.

{{< alert warning "Keeping up with updates" >}}
Once you copy the stylesheet, style changes in future theme versions do not reach your site. Compare your copy with the theme's file after updating.
{{< /alert >}}

## Accent color

Links, the active page in the docs sidebar and the "Read more" buttons use Tailwind's `emerald` color. Search your copy of `tailwind.css` for `emerald` and replace it with another [Tailwind color](https://tailwindcss.com/docs/colors), for example `sky` or `rose`:

```css
#content a {
  @apply underline font-bold text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200;
}
```

## Fonts

Lowkey does not bundle font binaries in the theme repository. Instead, it automatically loads any font stylesheets and binaries mounted into `assets/fonts/` via Hugo's virtual filesystem (`[module.mounts]` or `[module.imports]`), and lets you switch font families from `params.toml` without copying `tailwind.css`.

### Default setup (self-hosted Inter via Hugo module mounts)

The example site installs `@fontsource-variable/inter` in `package.json` and mounts it into `assets/fonts/inter` in `config/_default/hugo.toml`:

```toml
[module]
  [[module.mounts]]
    source = "assets"
    target = "assets"
  [[module.mounts]]
    source = "node_modules/@fontsource-variable/inter"
    target = "assets/fonts/inter"
    files = ["index.css", "files/*-wght-normal.woff2"]
```

Hugo publishes the `.woff2` files and minifies/fingerprints the stylesheet automatically, so visitors never connect to a third-party font service. Because local `[[module.mounts]]` are built into Hugo, this does not require Go.

### Switching to any Google Font (self-hosted, recommended)

Every Google Font is published on npm by [Fontsource](https://fontsource.org/). To switch to another font (for example, Plus Jakarta Sans and JetBrains Mono):

1. Install the font package in your site root:

   ```bash
   npm install @fontsource-variable/plus-jakarta-sans @fontsource-variable/jetbrains-mono
   ```

2. Mount each package into `assets/fonts/` in `config/_default/hugo.toml` (keep the default `assets` mount):

   ```toml
   [module]
     [[module.mounts]]
       source = "assets"
       target = "assets"
     [[module.mounts]]
       source = "node_modules/@fontsource-variable/plus-jakarta-sans"
       target = "assets/fonts/plus-jakarta-sans"
       files = ["index.css", "files/*.woff2"]
     [[module.mounts]]
       source = "node_modules/@fontsource-variable/jetbrains-mono"
       target = "assets/fonts/jetbrains-mono"
       files = ["index.css", "files/*.woff2"]
   ```

3. Select the font families in `config/_default/params.toml`:

   ```toml
   [fonts]
     sans = "Plus Jakarta Sans Variable"
     mono = "JetBrains Mono Variable"
   ```

Variable packages from `@fontsource-variable/*` register the family name with `Variable` (for example `"Plus Jakarta Sans Variable"`). Static packages from `@fontsource/*` use the plain name (for example `"Plus Jakarta Sans"`).

### Using Google Fonts directly (CDN)

If you prefer not to install npm font packages, add the Google Fonts CSS2 family specs and names directly in `config/_default/params.toml` (and remove any unused font mounts from `hugo.toml`):

```toml
[fonts]
  sans = "Plus Jakarta Sans"
  heading = "Fraunces"
  mono = "JetBrains Mono"
  google = [
    "Plus Jakarta Sans:wght@400..700",
    "Fraunces:wght@600;700",
    "JetBrains Mono:wght@400;500",
  ]
```

Lowkey adds the `preconnect` hints and Google Fonts stylesheet to `<head>` automatically. Note that loading from `fonts.googleapis.com` sends visitor requests to Google's servers; use the self-hosted mount option above if you want zero third-party requests.

### Using a remote Hugo font module or local files

Because Lowkey reads any CSS and font files under `assets/fonts/`, you can also:

- **Import a remote Hugo Module** (requires [Go](https://go.dev/dl/) and `hugo mod init`): mount a font repository into `assets/fonts/<name>` via `[[module.imports]]` in `hugo.toml`.
- **Drop local files** into your site's `assets/fonts/<name>/` (a `.css` file with `@font-face` rules and its `.woff2` files), then set `sans`, `heading`, or `mono` in `params.toml`.
- **Use system fonts only:** remove the font mounts from `hugo.toml` and the `[fonts]` block from `params.toml`. The browser falls back cleanly to the native system font stack.

For serif or custom fallback stacks, pass a comma-separated CSS value (for example `sans = "'Literata', Georgia, serif"`).

## Page width

| Pages              | Maximum width |
| ------------------ | ------------- |
| Posts, lists, home | 768 pixels    |
| Documentation      | 1024 pixels   |

Both have 20 pixels of padding on each side. To change them, [override]({{< relref "layouts" >}}) `layouts/_default/baseof.html` (for every page) or `layouts/docs/all.html` (for docs).

## Dark mode styles

Prefix any class with `dark:` to apply it only in dark mode, for example `bg-white dark:bg-black`. See [Dark mode]({{< relref "/docs/features/dark-mode" >}}).
