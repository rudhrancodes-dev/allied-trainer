# Allied Trainer

Personal fitness companion app — offline-first workout and meal planner built as a PWA, packaged to Android via Capacitor.

> 🌀 **Made by vibe coding** — designed and shipped in a single flow session with Claude Code. No scaffolds, no boilerplates, just conversation → working APK.

## Screenshots

| Today | Meals | Weekly | Progress |
|:---:|:---:|:---:|:---:|
| ![Today](docs/screenshots/today.png) | ![Meals](docs/screenshots/meals.png) | ![Weekly](docs/screenshots/weekly.png) | ![Progress](docs/screenshots/stats.png) |

## Features
- Full workout + meal plan bundled in `app.js` (Daniel Park Ch. 602 program).
- Installable PWA: home-screen icon, standalone window, works offline via service worker.
- Native Android build through Capacitor (status bar, haptics, app lifecycle plugins).
- Single source of content — edit `app.js` once, ships to both PWA and APK.

## Project Layout
```
rudhran-gym/
├── pwa/                  # Static PWA — host anywhere over HTTPS
│   ├── index.html
│   ├── app.js            # Plan data + app logic
│   ├── manifest.webmanifest
│   ├── sw.js             # Offline service worker
│   └── icons/
└── capacitor-project/    # Capacitor wrapper → builds the .apk
    ├── package.json
    ├── capacitor.config.json
    └── www/              # Mirror of pwa/
```

## Install (PWA)
Host `pwa/` on Netlify Drop / Vercel / GitHub Pages → open in Chrome → **Install app**.

## Build APK
```bash
cd capacitor-project
npm install
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

Full build instructions in [BUILD.md](BUILD.md).

## Download
Pre-built debug APK attached to the latest [GitHub release](../../releases/latest).

## Tech
HTML · JavaScript · Service Workers · Capacitor 6 · Android Gradle Plugin
