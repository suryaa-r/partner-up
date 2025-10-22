# Partner Up - App Store Publishing Guide

## Prerequisites

1. **Install EAS CLI**
   ```bash
   npm install -g @expo/eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Initialize EAS in your project**
   ```bash
   cd partner-up-mobile
   eas build:configure
   ```

## Configuration Steps

### 1. Update app.json
- Replace `"owner": "your-expo-username"` with your actual Expo username
- Replace `"your-project-id-here"` with your actual project ID (get from `eas init`)

### 2. For Android Play Store

1. **Generate Android Keystore** (if you don't have one):
   ```bash
   eas credentials
   ```

2. **Build AAB for Play Store**:
   ```bash
   eas build --platform android --profile production
   ```

3. **Download the .aab file** from the build URL provided

### 3. For iOS App Store

1. **Apple Developer Account Setup**:
   - Update `eas.json` with your Apple ID, Team ID, and App Store Connect App ID
   - Ensure you have a valid Apple Developer account

2. **Build IPA for App Store**:
   ```bash
   eas build --platform ios --profile production
   ```

3. **Download the .ipa file** from the build URL provided

## Build Commands

### Development Builds
```bash
eas build --profile development --platform android
eas build --profile development --platform ios
```

### Preview Builds (APK for testing)
```bash
eas build --profile preview --platform android
```

### Production Builds
```bash
# Android AAB for Play Store
eas build --profile production --platform android

# iOS IPA for App Store
eas build --profile production --platform ios

# Both platforms
eas build --profile production --platform all
```

## Submission to Stores

### Android Play Store
1. **Setup Google Service Account**:
   - Create service account in Google Cloud Console
   - Download JSON key file as `google-service-account.json`
   - Place in project root

2. **Submit to Play Store**:
   ```bash
   eas submit --platform android
   ```

### iOS App Store
1. **Update eas.json** with your Apple credentials
2. **Submit to App Store**:
   ```bash
   eas submit --platform ios
   ```

## Important Notes

1. **Update WebView URL**: Change the URL in `App.js` from `http://localhost:3000` to your production web app URL

2. **App Icons**: Add the following icon files to `assets/` folder:
   - `icon.png` (1024x1024)
   - `adaptive-icon.png` (1024x1024)
   - `splash.png` (1284x2778)
   - `favicon.png` (48x48)

3. **Permissions**: The app requests location and camera permissions for core functionality

4. **Bundle Identifiers**:
   - iOS: `com.partnerup.travel`
   - Android: `com.partnerup.travel`

## Troubleshooting

- If build fails, check the build logs in Expo dashboard
- Ensure all required assets are present
- Verify Apple Developer account is active for iOS builds
- Check that bundle identifiers are unique and not already taken

## Next Steps After Build

1. Test the generated APK/IPA files thoroughly
2. Upload to respective app stores
3. Fill out store listings with descriptions, screenshots, etc.
4. Submit for review

For detailed Expo documentation: https://docs.expo.dev/build/setup/