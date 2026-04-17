# Allied Trainer — How to build the APK

You have **two paths** to get an installable APK. Pick whichever suits you.

---

## Path A — Install as PWA (zero build, works RIGHT NOW)

This gives you a real "installed app" icon on your phone home screen. No APK needed.

### On your Android phone
1. Host the `pwa/` folder anywhere that serves HTTPS — easiest options:
   - **Netlify Drop** (drag-and-drop, free, instant): https://app.netlify.com/drop
   - **GitHub Pages**: push to a repo, enable Pages
   - **Vercel**: drag-and-drop at vercel.com
2. Open the hosted URL in **Chrome** on your phone.
3. Chrome will show an **"Install Allied"** banner at the bottom (or tap ⋮ menu → **Install app**).
4. Tap install. The app icon appears on your home screen and launches standalone — no browser bar, works offline.

That's it. This is already a "real" mobile app for day-to-day use.

### Local testing on phone (same Wi-Fi, no hosting)
From the `pwa/` folder on your laptop:
```bash
cd pwa
python3 -m http.server 8000
```
Then on your phone (same Wi-Fi): open `http://<your-laptop-ip>:8000`. PWA install prompt will appear (Chrome requires HTTPS for install on most domains, but localhost and LAN IPs work for testing).

---

## Path B — Real signed APK via Capacitor (the actual `.apk` file)

This produces an installable `.apk` you can share, sideload, or publish to Play Store.

### Prerequisites (one-time setup on your MacBook)
1. **Node.js 18+** — https://nodejs.org/ (install the LTS)
2. **Android Studio** — https://developer.android.com/studio (this includes the Android SDK + build tools + Java JDK)
3. When Android Studio first opens: go through the setup wizard — it will download the SDK. Accept all license agreements.

### Build the APK

From the `capacitor-project/` folder:

```bash
cd capacitor-project

# 1. Install Capacitor CLI + dependencies
npm install

# 2. Add the Android platform (creates the android/ folder)
npx cap add android

# 3. Copy www/ into the Android project
npx cap sync android

# 4. Open in Android Studio
npx cap open android
```

Android Studio will open the project. Give it 2–5 min to sync Gradle the first time.

### In Android Studio
- Top menu → **Build → Build Bundle(s) / APK(s) → Build APK(s)**
- Wait for "APK(s) generated successfully" (bottom right).
- Click the **"locate"** link — Android Studio opens the folder containing `app-debug.apk`.
- Path: `capacitor-project/android/app/build/outputs/apk/debug/app-debug.apk`
- Transfer that `.apk` to your phone (AirDrop / email / USB / Google Drive) and tap to install.
  - You'll need to enable **"Install from unknown sources"** in Android settings for the app you're installing from.

### Build a release (signed) APK for sharing
Debug APKs expire and show a debug banner. For a proper release APK:
1. In Android Studio: **Build → Generate Signed Bundle / APK → APK**
2. Click **Create new...** to make a keystore (save the `.jks` file + passwords somewhere safe — you'll need the same keystore for all future updates).
3. Pick **release** build variant → Finish.
4. APK lands at `android/app/release/app-release.apk`.

---

## What's in this package

```
rudhran-gym/
├── pwa/                          ← Path A · Host this folder anywhere
│   ├── index.html
│   ├── app.js                    ← All workout data (Daniel Park Ch. 602 plan)
│   ├── manifest.webmanifest
│   ├── sw.js                     ← Offline service worker
│   └── icons/
│       ├── icon-192.png
│       ├── icon-512.png
│       ├── icon-maskable-512.png
│       └── icon-1024.png
└── capacitor-project/            ← Path B · Build real APK here
    ├── package.json
    ├── capacitor.config.json
    └── www/                      ← Copy of pwa/ (Capacitor bundles this)
```

---

## Updating the plan later

Both paths read their content from `app.js`. To change workouts, meals, or goals:
1. Edit `app.js` (in `pwa/` for PWA, in `capacitor-project/www/` for APK).
2. For PWA: re-upload to your host. Phone will refresh automatically.
3. For APK: run `npx cap sync android` + rebuild APK in Android Studio.

---

## Troubleshooting

**"npx cap add android" fails** → run `npm install` first, make sure you're inside `capacitor-project/`.

**Gradle sync fails** → in Android Studio: File → Invalidate Caches / Restart. Also check that `JAVA_HOME` is set (Android Studio's bundled JDK is at `Android Studio.app/Contents/jbr/Contents/Home` on Mac).

**APK installs but white screen** → run `npx cap sync android` again. Make sure `www/index.html` actually exists.

**Icon looks wrong on home screen** → Android Studio auto-generates launcher icons from `android/app/src/main/res/`. To override, run `npx @capacitor/assets generate` with a 1024×1024 source icon (`icons/icon-1024.png` is included for this).
