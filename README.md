# For My Little Piggy ❤️

A mobile-first, interactive romantic 21st birthday & New Year 2027 surprise website built for **Karen Blessie** with React, Vite, Framer Motion, Lucide Icons, and custom HTML5 Canvas animations.

## Time Lock
- **Unlock timestamp:** `2027-01-01T00:00:00+05:30` (January 1, 2027, 00:00:00 IST)
- Before midnight IST, visitors see a playful locked countdown screen with 12 randomized teasing messages.
- At exact midnight IST, it **automatically unlocks** without refreshing.
- Once unlocked, it stays **permanently unlocked forever** (no yearly re-lock, never depends on `localStorage`).
- **Developer preview mode:** open the site with `?preview=true` appended to the URL (for example `http://localhost:5173/?preview=true`). Normal visitors never see any preview controls.

## Local Development

```bash
npm install
npm run dev
```

- Normal visitor mode (locked until Jan 1, 2027 00:00 IST): `http://localhost:5173/`
- Developer preview mode: `http://localhost:5173/?preview=true`

## Production Build

```bash
npm run build
npm run preview
```

## Background Music (Autoplay + Custom MP3)
By default, the site immediately starts a gentle, royalty-free instrumental piano progression generated live with the Web Audio API (no vocals, zero external audio links). On iOS Safari / Android Chrome (which block audible autoplay before a first touch), music automatically unlocks on the very first tap anywhere on the screen, with a top-right Mute/Unmute pill.

To use your own instrumental MP3 instead, simply place it at:
```
public/music.mp3
```
It will be detected automatically, and falls back smoothly to the built-in soft piano if unavailable.

## Deploy to GitHub Pages (Free, ~2 minutes)
This project already uses `base: './'` in `vite.config.js` and includes `.github/workflows/deploy.yml`.

1. Create a new GitHub repository (for example, `for-my-little-piggy`).
2. Inside this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Birthday surprise for Karen"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Wait ~1 minute for the **Deploy to GitHub Pages** workflow to turn green.
5. Share your live link:
   `https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/`

## Alternative: Netlify Drop (Fastest — 30 seconds)
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag and drop the generated `dist/` folder to get a live shareable HTTPS link instantly.
