<div align="center">

<img src="assets/logo-wordmark.png" alt="Mob Cam" height="56">

### Your phone already has a better camera than your laptop.

Mob Cam streams your Android phone's camera and microphone to your desktop and
publishes them as a **real system camera and microphone** — so Zoom, Meet,
Teams, OBS and every browser just see another webcam.

[**Website**](https://RobinKumar5986.github.io/Mob-Cam-Web/) &nbsp;·&nbsp;
[**Download**](https://RobinKumar5986.github.io/Mob-Cam-Web/#download) &nbsp;·&nbsp;
[**Desktop app**](https://github.com/RobinKumar5986/Mob-Cam-Desktop) &nbsp;·&nbsp;
[**Android app**](https://github.com/RobinKumar5986/Mob-Cam)

![Made with HTML](https://img.shields.io/badge/HTML-static%20site-5B5BF5?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-24292f?style=flat-square)
![Runs locally](https://img.shields.io/badge/AI-100%25%20on--device-17A673?style=flat-square)

</div>

---

## Project links

| | Repository | What it does |
|---|---|---|
| 🖥️ | [**Mob-Cam-Desktop**](https://github.com/RobinKumar5986/Mob-Cam-Desktop) | Python receiver, image and audio pipelines, virtual camera and microphone output |
| 📱 | [**Mob-Cam**](https://github.com/RobinKumar5986/Mob-Cam) | Android app — captures camera and mic, applies effects, streams to the desktop |
| 🌐 | [**Mob-Cam-Web**](https://github.com/RobinKumar5986/Mob-Cam-Web) | This repository — the landing page and download host |

**Live site:** https://RobinKumar5986.github.io/Mob-Cam-Web/

---

## Key features

| | Feature | |
|---|---|---|
| 🎥 | **Camera *and* microphone streaming** | Both captured together and carried on two parallel channels, so audio never queues behind video — published as a real webcam *and* a real microphone |
| 🟩 | **Green screen & background removal** | On-device segmentation — replace, blur, or key out your background |
| 🎯 | **AI head lock & face tracking** | Auto-framing keeps you centred as you move |
| 🧑‍🚀 | **Virtual avatar** | *Coming soon* — an animated avatar driven by your real head movement |

Everything runs locally. No account, no upload, no cloud step.

---

## How it works

```
                          ┌──────────────────────┐
                      ┌──▶│  On-phone effects    │──┐
                      │   │  light · low PC load │  │
 ┌───────────────┐    │   └──────────────────────┘  │   ┌──────────────┐
 │  PHONE        │    │                             │   │  VIRTUAL     │──▶ Zoom
 │  camera + mic │────┤        choose one           ├──▶│  DEVICE      │──▶ Meet
 │  capture      │    │                             │   │  camera+mic  │──▶ OBS
 └───────────────┘    │   ┌──────────────────────┐  │   └──────────────┘
                      └──▶│  On-desktop effects  │──┘
                          │  heavy · best quality│
                          └──────────────────────┘
```

Video and audio travel over **two independent TCP channels** (`4343` and `4344`),
so audio never waits behind video. Every stage keeps at most one frame in
flight — stale frames are dropped, never queued, so the picture stays current.

Full technical detail lives in **[`ProjectContext.txt`](ProjectContext.txt)**.

---

## Platform support

| Platform | Status | Virtual camera | Format |
|---|---|---|---|
| **Linux** | ✅ Available | Yes — via `v4l2loopback` | `.deb` · AppImage |
| **macOS** | ✅ Available | No — restricted by macOS | `.dmg` |
| **Windows** | 🚧 Coming soon | Planned | `.exe` |

On macOS you can still use every streaming feature and effect inside the Mob Cam
window; only the system-wide virtual camera is unavailable.

<details>
<summary><b>Linux — manual virtual camera setup</b></summary>

Only needed if the app can't load the kernel module itself:

```bash
sudo apt install v4l2loopback-dkms v4l-utils
sudo modprobe v4l2loopback devices=1 video_nr=10 \
     card_label='Mob Cam' exclusive_caps=1
```
</details>

---

## Getting started

**Over Wi-Fi** — no configuration. Put both devices on the same network, start
Mob Cam on the phone, connect from the desktop, then pick *Mob Cam* as your
camera in any app.

**Over USB** — most stable, needs one Android setting:

1. Settings → About phone → tap **Build number** seven times
2. Settings → System → Developer options → enable **USB debugging**
3. Plug in the cable and tap **Allow** on the phone
4. Start Mob Cam on both devices

📺 [Video walkthrough: enabling USB debugging](https://www.youtube.com/watch?v=G_Xw3336xLQ)

---

## This repository

Static site, no build step, served by GitHub Pages from the repository root.

```
Mob-Cam-Web/
├── index.html              Landing page  (must stay in root)
├── style.css               Styles, light + dark themes  (must stay in root)
├── script.js               Nav, theme toggle, OS-aware CTA, architecture animation
├── ProjectContext.txt      Full architecture + implementation reference
├── README.md               You are here
├── assets/
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── logo.png
│   ├── logo-wordmark.png        light mode
│   ├── logo-wordmark-dark.png   dark mode
│   └── og-image.png
├── applicationWindows/     Windows installer drop point
├── applicationMac/         macOS installer drop point
└── applicationLinux/       Linux build drop point
```

### Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser.

### Deploying

1. Push to GitHub as `Mob-Cam-Web`
2. Repo Settings → Pages → Deploy from branch → `main` / root
3. Pages serves `index.html` from the root automatically

### Publishing an installer

Upload the built binaries as a **GitHub Release**, then update the three
download `href` values and the version pills in the download section of
`index.html`.

> **Note on the logo:** light and dark wordmarks are two separate image files
> swapped with CSS. Don't reintroduce a `filter: brightness(0) invert(1)` rule —
> it flattens the mark to pure white and kills the brand colour.

---

## Contributing

Issues and pull requests are welcome on all three repositories. If you're
touching the desktop or Android app, read
[`ProjectContext.txt`](ProjectContext.txt) first — it covers the transport
protocol, the pipeline stages, and the backpressure policy.

---

<div align="center">
<sub>Open source. See each repository for its license.</sub>
</div>