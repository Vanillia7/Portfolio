# Gamedev Portfolio

Static portfolio site for Godot HTML5 playable demos. Hosted on GitHub Pages.

## Local preview

Plain HTML — open `index.html` in a browser, OR run a local server (Godot iframes need HTTP, not `file://`):

```sh
npx serve .
# or
python -m http.server 3000
```

Visit http://localhost:3000

## Add a new game

1. Export your Godot project as HTML5 (**single-threaded** — see Godot constraints below)
2. Copy `games/_template/` to `games/<your-slug>/`
3. Drop Godot export files into `games/<your-slug>/build/` (should contain `index.html`, `index.js`, `index.wasm`, `index.pck`, etc.)
4. Edit `games/<your-slug>/index.html` — title, description, iframe size, controls
5. Add a thumbnail PNG (320x240 recommended) at `assets/img/thumbs/<your-slug>.png`
6. Add a card `<article class="game-card">` to the grid in `index.html`
7. Commit + push:
   ```sh
   git add .
   git commit -m "add <your-slug>"
   git push
   ```

GitHub Pages redeploys automatically (~1 min).

## One-time GitHub Pages setup

1. Create public repo named `<your-username>.github.io` (so site lives at root, not `/repo/`)
2. `git init`, `git remote add origin git@github.com:<you>/<you>.github.io.git`, `git push -u origin main`
3. GitHub repo → **Settings → Pages** → Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)`
4. Wait ~1 min, site is live at `https://<your-username>.github.io/`

### Custom domain (free, with HTTPS)

1. Buy domain from any registrar
2. Repo → Settings → Pages → Custom domain → enter `yourdomain.com`
3. At your registrar, add a `CNAME` DNS record pointing to `<your-username>.github.io`
4. GitHub auto-provisions HTTPS via Let's Encrypt
5. A `CNAME` file at repo root will be auto-created

## Godot export constraints

- **Single-threaded only.** Godot 4 multi-threaded HTML5 needs `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` headers, which GitHub Pages cannot set. In Godot Export presets → Web → uncheck **Thread Support**.
- **Keep each export under 100MB.** GitHub Pages won't serve files larger than 100MB. (Don't use Git LFS — GH Pages won't serve LFS-tracked files either.)
- If a game grows too big, host it on itch.io and link out from the card instead.

## Limits to watch

- Repo: 1GB soft limit, 100GB/month bandwidth soft limit
- Per-file: 100MB hard limit
- Check repo size: `git count-objects -vH`

## Fonts

Currently loads Press Start 2P + VT323 from Google Fonts (one-line in `index.html` head). To self-host (better privacy, faster, works offline):

1. Download woff2 files (e.g. from google-webfonts-helper)
2. Drop in `assets/fonts/`
3. Add `@font-face` blocks to `css/tokens.css`
4. Remove the Google Fonts `<link>` tags from `<head>`
