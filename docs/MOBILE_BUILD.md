# Mobile App Build Guide (Android & iOS)

This guide provides instructions on how to build and run the VinFast Dashboard as a native mobile application using **Capacitor**.

## 🏗 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v22 or later
- **Android Development**:
  - [Android Studio](https://developer.android.com/studio)
  - Android SDK and Build Tools
- **iOS Development** (macOS only):
  - [Xcode](https://developer.apple.com/xcode/)
  - [CocoaPods](https://cocoapods.org/) (`sudo gem install cocoapods`)

## 🛠 Project Configuration

The project uses a custom build target for Capacitor. Because Capacitor requires a static site (SPA), we must disable server-side features (like API routes) during the mobile build.

The command `npm run build:cap` handles this by:
1. Temporarily hiding the `src/pages/api` directory.
2. Building Astro in `static` mode.
3. Restoring the `api` directory after build.

## 📱 Android Build

### 1. Build and Sync
To build the web assets and sync them with the Android project:
```bash
npm run cap:build:android
```
This will generate a debug APK located at `android/app/build/outputs/apk/debug/app-debug.apk`.

### 2. Open in Android Studio
To open the project in Android Studio for debugging or signing:
```bash
npm run cap:open:android
```

### 3. Release Build (AAB)
To generate an Android App Bundle (AAB) for Play Store:
```bash
npm run cap:build:android:release
```

## 🍎 iOS Build (macOS only)

### 1. Build and Sync
To build the web assets and sync them with the iOS project:
```bash
npm run cap:build:ios
```

### 2. Open in Xcode
To open the project in Xcode:
```bash
npm run cap:open:ios
```

### 3. Run on Simulator/Device
From Xcode, select your target device/simulator and press **Run (Cmd + R)**.

## 🔄 Updating the App

If you make changes to the frontend code and want to see them in the mobile app:

1. Rebuild and sync:
   ```bash
   npx cap copy
   npx cap sync
   ```
2. Run the app again from your IDE (Android Studio/Xcode).

## ⚠️ Known Limitations

- **API Routes**: Since the mobile app runs as a local static site, `src/pages/api/*` endpoints are not available locally. The app is configured to point to a production proxy or a remote backend for API calls.
- **Environment Variables**: Ensure `.env` contains the correct public-facing API URLs for mobile builds.
