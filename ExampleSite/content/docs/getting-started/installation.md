---
title: "Installation"
description: "Requirements and a step-by-step setup for a brand new site."
weight: 1
tableOfContents: true
---

## Requirements

| Tool          | Version           | Why it is needed                                |
| ------------- | ----------------- | ----------------------------------------------- |
| Hugo          | v0.158.0 or newer | Builds the site                                 |
| Node.js + npm | Current LTS       | Runs the Tailwind CSS CLI                       |
| Git           | Any recent version | Adds the theme to your site as a submodule     |

Check what you have installed:

```bash
hugo version
node --version
git --version
```

## Create a site

```bash
hugo new project my-blog
cd my-blog
git init
```

## Add the theme

Add Lowkey as a Git submodule in `themes/lowkey`:

```bash
git submodule add https://github.com/nixentric/Lowkey-Hugo-Theme.git themes/lowkey
```

If you use SSH with GitHub, the URL `git@github.com:nixentric/Lowkey-Hugo-Theme.git` works too.

{{< alert warning "Keep the folder name" >}}
The example configuration says <code>theme = 'lowkey'</code>. If you clone the theme into a different folder, change that line to match.
{{< /alert >}}

## Copy the example site

The example site holds a ready-made configuration and sample content. Remove the default config Hugo created, then copy the example over your site:

```bash
rm hugo.toml
cp -R themes/lowkey/ExampleSite/. .
```

You now have:

```text
my-blog/
├── config/_default/
│   ├── hugo.toml      # site settings
│   ├── params.toml    # theme settings
│   └── menus.toml     # header and footer links
├── content/
│   ├── _index.md      # home page
│   ├── about.md       # about page
│   ├── posts/         # blog posts
│   ├── docs/          # these docs
│   ├── categories/
│   └── tags/
└── package.json       # Tailwind CSS and the default font
```

## Install the CSS tools and fonts

```bash
npm install
```

This installs Tailwind CSS v4 (`tailwindcss` and `@tailwindcss/cli`) and the default Inter font package (`@fontsource-variable/inter`) into `node_modules/`. Hugo builds your styles with its built-in Tailwind CSS support and mounts the font package via `[module.mounts]` in `hugo.toml`.

### Using Hugo Modules (optional)

Lowkey is also a Hugo Module (`github.com/nixentric/Lowkey-Hugo-Theme/v2`). If you have [Go](https://go.dev/dl/) installed and prefer Hugo Modules over a Git submodule, initialize your site with `hugo mod init` and import the theme in `config/_default/hugo.toml` instead of setting `theme = 'lowkey'`:

```toml
[module]
  [[module.imports]]
    path = "github.com/nixentric/Lowkey-Hugo-Theme/v2"
```

## Start the development server

```bash
hugo server
```

Open [http://localhost:1313](http://localhost:1313). Every change you save reloads the page automatically. Add `-D` to also show posts that are still drafts.

## Updating the theme

Pull the newest version of the submodule:

```bash
git submodule update --remote --merge
```

Your content, configuration and any templates you overrode in your own `layouts/` folder are never touched by an update.

### Upgrading from an older version

Lowkey now requires Hugo v0.158.0 or newer. If your site was set up before that, rename these settings:

| Old setting                         | New setting                              |
| ----------------------------------- | ---------------------------------------- |
| `languageCode = 'en-US'`            | `locale = 'en-US'`                       |
| `paginate = 5`                      | `[pagination]` → `pagerSize = 5`         |
| `disqusShortname` in `params.toml`  | `[services.disqus]` → `shortname = '…'`  |

The old `paginate` key is ignored by recent Hugo versions without any warning, so lists silently fall back to 10 posts per page until you rename it.

Older guides installed the theme in `themes/enchanted-lowkey`. That folder keeps working as long as your config says `theme = 'enchanted-lowkey'`; the setting must match the folder name, so keep it if you copy the new example config.

You can also remove `type: taxonomies` and `layout: "home"` from `content/categories/_index.md` and `content/tags/_index.md`. They are no longer needed, but they do no harm if you keep them.

#### Tailwind CSS v4

The theme now uses Tailwind CSS v4 through Hugo's built-in `css.TailwindCSS` instead of PostCSS. In an existing site:

1. In `package.json`, replace `tailwindcss`, `postcss`, `postcss-cli` and `autoprefixer` with `"tailwindcss": "^4.3.5"` and `"@tailwindcss/cli": "^4.3.5"`, then run `npm install`.
2. Copy the `hugo_stats.json` mount, the `[build]` block and the `[security.exec]` block from the example `config/_default/hugo.toml`.
3. If you copied `tailwind.css` into your site, start again from the theme's new file: the v3 `@tailwind` lines no longer work.

## Troubleshooting

**`TAILWINDCSS: failed to transform "/css/tailwind.css"`**
Run `npm install` in the root of your site (the folder with `package.json`), not inside the theme folder. If the message says `"tailwindcss" is not whitelisted in policy "security.exec.allow"`, copy the `[security.exec]` block from the example `hugo.toml`.

**`Access to this API has been restricted`**
Hugo runs Node.js in a sandbox that may only read files inside your project. This happens when the theme is a symlink to a folder somewhere else. Keep the theme inside `themes/`, as a submodule or a plain copy.

**The page has no styles**
Check that `node_modules/` exists, then stop and restart `hugo server`.
