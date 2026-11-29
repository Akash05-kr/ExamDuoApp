# ExamDuo

React Native (Expo) Android application built for the ExamDuo App Developer Intern recruitment assignment.

## Features

1. **Home Screen UI:** Recreates the Figma Home design with local bundled assets, custom fonts (`Nunito` and `Inter`), hero test series banner, category filters, course cards, selections summary, ranker cards, and floating bottom navigation bar (other tabs are placeholders).
2. **In-App Practice WebView:** Every **Enroll** button opens `https://examduo.ai/cat/practice` inside the app via `react-native-webview` with loading progress, error/offline retry UI, a visible **Home** back button, and Android hardware back support.
3. **Wi-Fi Connectivity Pop-up:** Monitors live Android Wi-Fi network state via `@react-native-community/netinfo` at the application root and displays `"Connected to Wi-Fi Network"` or `"Not Connected to Wi-Fi Network"` on real Wi-Fi connection transitions without startup false alerts or duplicate stacked pop-ups.

## Tech Stack

- React Native `0.88.1` & Expo SDK `58` (`expo-router`, `expo-font`, `expo-linear-gradient`, `expo-status-bar`)
- TypeScript
- `react-native-webview`
- `@react-native-community/netinfo`
- `react-native-safe-area-context`
- `react-native-svg` & `lucide-react-native`

## APK Download

- **Release:** [v1.0.0](https://github.com/Akash05-kr/ExamDuoApp/releases/tag/v1.0.0)
- **Direct APK (`ExamDuo.apk`):** https://github.com/Akash05-kr/ExamDuoApp/releases/download/v1.0.0/ExamDuo.apk

## Local Setup & Run

```bash
npm install
npx expo start
```

### Verification Commands

```bash
npm run typecheck
npx expo-doctor
node --test tests/wifi.test.mjs
```

## Building the Android APK

Generate the native Android project and build a standalone release APK locally:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

The generated APK is output to `android/app/build/outputs/apk/release/app-release.apk`.

For cloud builds via EAS:

```bash
npx eas-cli@latest build --platform android --profile preview
```

## Wi-Fi Detection Notes

- Distinguishes active Wi-Fi association (`type === 'wifi' && isConnected === true && isWifiEnabled !== false`) from cellular connectivity and Wi-Fi radio-only states without an active network.
- Ignores `unknown` / `null` transitional states and duplicate events for the same state, and refreshes via `NetInfo.fetch()` when returning to the foreground.
- Does not request location permissions since SSID inspection is not required.
