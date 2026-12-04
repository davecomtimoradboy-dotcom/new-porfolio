# David Timothy — React Native Portfolio

A standalone Expo / React Native mobile app for Android and iOS. The original portfolio website at the repository root is intentionally left unchanged.

## Features
- Home screen with introduction and quick navigation
- About, education and skills
- Featured projects: StudyFlow, The World's Bank and Davcom Mining Resources
- Contact actions for email, phone and GitHub
- Dark interface with the original portfolio's lime accent
- Bottom tab navigation

## Run locally
From this mobile directory:

    npm install
    npx expo start

Scan the QR code using Expo Go. Press a for an Android emulator or i for an iOS simulator (macOS required for the iOS simulator).

## Build installable apps
Install EAS CLI and sign in:

    npm install -g eas-cli
    eas login
    eas build:configure
    eas build --platform android
    eas build --platform ios

An iOS App Store build requires an Apple Developer account. Android APK/AAB distribution can be configured through EAS Build.

## Notes
The contact buttons open the user's email or phone app. This keeps the app independent of the website's existing FormSubmit contact form and does not modify that website.
