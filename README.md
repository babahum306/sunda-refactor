# sunda-refactor

A clean static rewrite of the Sundanese pages site.

## Structure

```
index.html        Home page
sunda.html        Sundanese language and culture
buku.html         Books and writings
profil.html       Profile
pages/            Shared partials (none yet)
css/styles.css    All styles
js/main.js        Small progressive enhancements (nav toggle)
```

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy

Works on GitHub Pages as-is: Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
