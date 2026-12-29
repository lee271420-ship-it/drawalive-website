# DrawAlive Website

Static marketing site for DrawAlive.

## Build

Pages, sitemap and llms.txt are generated: edit `scripts/site/content_*.py`, then run `python3 scripts/site/build.py`. Change `BASE` in `build.py` when the domain changes. `scripts/site/media.py` rebuilds clips and drawings; `scripts/site/check.py` checks links and duplicate titles.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173` in a browser.

Legal links point to the public GitHub Gists used by the app.
