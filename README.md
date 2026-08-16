# Mob Cam Web

Landing page for **Mob Cam** — hosted on GitHub Pages from this repository's root.

Live copy: `https://<your-username>.github.io/Mob-Cam-Web/` (or a custom domain, once set up).

## What's here

```
Mob Cam Web/
├── index.html              Landing page (must stay in root for GitHub Pages)
├── style.css                Site styles (must stay in root)
├── script.js                Mobile nav toggle + OS-aware download CTA
├── assets/                  Logo, favicon, and social preview image
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── logo.png
│   ├── logo-wordmark.png
│   └── og-image.png
├── applicationWindows/      Windows installer lives here
├── applicationMac/          macOS installer lives here
└── applicationLinux/        Linux build lives here
```

## Publishing an installer

The Download section links straight to each `application*/` folder. To make a
"Download" button work, drop the built installer into the matching folder and
either:

- name the file so the folder's index listing is the only file there, or
- update the `href` on that OS's `.btn-primary` in `index.html` to point at
  the exact filename (e.g. `applicationWindows/MobCam-Setup-1.0.0.exe`).

Each `application*` folder should get its own short `README.md` noting the
expected filename and current version once a build exists there.

## Local preview

No build step — open `index.html` directly in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploying

1. Push this repo to GitHub as `Mob-Cam-Web`.
2. Repo Settings → Pages → Deploy from branch → `main` / root.
3. GitHub Pages serves `index.html` from the root automatically.

## Related repositories

- Desktop app: https://github.com/RobinKumar5986/Mob-Cam-Desktop
- Mobile app: https://github.com/RobinKumar5986/Mob-Cam
