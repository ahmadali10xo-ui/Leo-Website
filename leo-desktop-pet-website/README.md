# Leo Desktop Pet website

The official landing page for [Leo Desktop Pet](https://github.com/ahmadali10xo-ui/Leo-Desktop-Pet).
React + TypeScript + Vite. One page, no backend, no database.
This is a separate project from the desktop app and contains none of its code.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Deploy to GitHub Pages

1. Create a new, empty GitHub repository for the website (for example `leo-desktop-pet-website`). Keep it separate from the app repository.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Leo Desktop Pet website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/leo-desktop-pet-website.git
   git push -u origin main
   ```
3. On GitHub open **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. When it finishes (see the **Actions** tab), the site is live at
   `https://<your-username>.github.io/leo-desktop-pet-website/`.

The build uses relative paths (`base: './'`), so it works under any repository name. If you rename the repository, nothing needs to change.

## Update the site

- **New app release:** edit `src/data/site.ts`. Change `VERSION`, and update file names and sizes to match the assets on the release page. Download links point to `releases/download/v<VERSION>/<file>`.
- **Feature text:** also in `src/data/site.ts`.
- **Page copy and layout:** `src/App.tsx`. **Colors and fonts:** top of `src/styles.css`.
- **Your own images of Leo:** put `hero.png` (or `.webp`, `.jpg`, `.svg`) in `src/assets/leo/`. It replaces the built-in illustration automatically. See `src/assets/leo/README.md`.

## Structure

```
src/
  App.tsx              page sections
  styles.css           all styling
  data/site.ts         links, version, downloads, feature text
  components/          Icons.tsx, LeoHero.tsx
  assets/leo/          drop your Leo images here
public/favicon.png
index.html             title, description, social metadata
```
