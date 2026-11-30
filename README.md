# sunda-refactor

A Jekyll site for the Sunda pages, built for GitHub Pages (no plugins needed).

## Structure

```
_config.yml              Site settings (title, default theme, baseurl)
_data/nav.yml            Navigation, including subpages
_data/themes.yml         Theme list used by the switcher
_layouts/default.html    Shared page shell
_includes/               Header nav, theme switcher, theme init script
index.html               Beranda
sunda/index.html         Sunda
sunda/pkwurekayasa.html  Subpage of Sunda
buku/index.html          Buku
profil/index.html        Profil
assets/css/base.css      Layout and components
assets/css/themes/       One file per theme (paper, night, forest, ink)
assets/js/site.js        Theme switcher and mobile menu
```

## Adding a page

Create a file with front matter, for example:

```
---
layout: default
title: Judul
nav_key: buku
---
```

Add it to `_data/nav.yml` to show it in the menu. For a subpage, add `parent:` with `title` and `url` to get breadcrumbs, and add it under `children` in the nav entry.

## Adding a theme

1. Copy one file in `assets/css/themes/` and change the selector and colors.
2. Add an entry to `_data/themes.yml`.

## Run locally

With Ruby and Jekyll installed:

```
bundle exec jekyll serve
```

Or without Jekyll, open the built HTML by serving the folder with `python3 -m http.server`. Note that Liquid tags won't render that way, so use Jekyll to preview.

## Deploy on GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `/ (root)`. GitHub builds the Jekyll site automatically.

If the site lives at `https://babahum306.github.io/sunda-refactor/`, set `baseurl: "/sunda-refactor"` in `_config.yml`.
