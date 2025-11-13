# UltraThink - React Native + Expo Mobile App

A modern React Native mobile app built with Expo, featuring Supabase authentication with social login, a beautiful dark theme with orange accents, and file-based navigation.

## Features

- **Supabase Authentication**: Email/password and social authentication (Google, Apple)
- **Dark Theme**: Beautiful dark theme with orange accent colors throughout
- **Expo Router**: File-based navigation with protected routes
- **Tab Navigation**: Multi-screen app with Home, Profile, and Settings
- **Session Management**: Auto-login and persistent sessions
- **Themed Components**: Reusable UI components (Button, Input, Card, Loading)
- **TypeScript**: Fully typed for better development experience
- **Development Builds**: EAS Build configuration for custom native code

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)
- A Supabase account and project
- iOS Simulator (Mac) or Android Emulator/Device

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Supabase credentials in `.env`:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. In your Supabase dashboard:
   - Go to Authentication > URL Configuration
   - Add `ultrathink://auth/callback` to Redirect URLs
   - Configure OAuth providers (Google, Apple) if needed

### 3. Configure OAuth Providers (Optional)

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth credentials for iOS and Android
3. Add the credentials to your Supabase project
4. Configure the redirect URI: `ultrathink://auth/callback`

#### Apple OAuth
1. Go to [Apple Developer](https://developer.apple.com/)
2. Create a Service ID for Sign in with Apple
3. Add the credentials to your Supabase project
4. Configure the redirect URI: `ultrathink://auth/callback`

## Running the App

### Development Mode (Expo Go)

For quick testing without native code:

```bash
npm start
```

Then scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

Note: Social auth requires a development build.

### Development Build (Recommended)

For testing with social authentication:

1. **Set up EAS Build**:
   ```bash
   eas login
   eas build:configure
   ```

2. **Build for iOS Simulator**:
   ```bash
   eas build --profile development --platform ios --simulator
   ```

3. **Build for Android Device/Emulator**:
   ```bash
   eas build --profile development --platform android
   ```

4. **Install and run**:
   ```bash
   npx expo start --dev-client
   ```

## Project Structure

```
├── app/                    # Expo Router app directory
│   ├── (auth)/            # Authentication screens
│   │   ├── _layout.tsx   # Auth layout
│   │   └── login.tsx     # Login/signup screen
│   ├── (tabs)/           # Protected tab screens
│   │   ├── _layout.tsx  # Tabs layout
│   │   ├── index.tsx    # Home screen
│   │   ├── profile.tsx  # Profile screen
│   │   └── settings.tsx # Settings screen
│   ├── _layout.tsx      # Root layout
│   └── index.tsx        # App entry point
├── components/           # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   └── Loading.tsx
├── constants/           # App constants
│   └── theme.ts        # Theme configuration
├── contexts/           # React contexts
│   └── SessionContext.tsx
├── lib/               # Libraries and utilities
│   └── supabase.ts   # Supabase client
├── .env              # Environment variables (not committed)
├── .env.example      # Environment variables template
├── app.json          # Expo configuration
├── eas.json          # EAS Build configuration
└── package.json      # Dependencies

```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator (Mac only)
- `npm run web` - Run in web browser

## Building for Production

### iOS (App Store)

1. **Build**:
   ```bash
   eas build --profile production --platform ios
   ```

2. **Submit**:
   ```bash
   eas submit -p ios
   ```

### Android (Play Store)

1. **Build**:
   ```bash
   eas build --profile production --platform android
   ```

2. **Submit**:
   ```bash
   eas submit -p android
   ```

## Theme Customization

The app uses a centralized theme configuration in `constants/theme.ts`. To customize colors:

```typescript
export const theme = {
  colors: {
    primary: {
      main: '#FF6B35',    // Orange accent color
      light: '#FF8C42',
      dark: '#E55A2B',
    },
    background: {
      primary: '#121212',   // Main background
      secondary: '#1E1E1E', // Card backgrounds
    },
    // ... more colors
  },
};
```

## Troubleshooting

### Authentication Issues

- Make sure redirect URLs are configured in Supabase
- Verify environment variables are loaded correctly
- Check that OAuth providers are enabled in Supabase dashboard

### Build Issues

- Run `npm install` to ensure all dependencies are installed
- Clear cache: `npx expo start -c`
- For EAS builds, check your `eas.json` configuration

### Navigation Issues

- Make sure you have the correct file structure in the `app/` directory
- Check that all layouts export a default component
- Verify that the expo-router plugin is in `app.json`

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Documentation](https://expo.github.io/router/docs/)
- [Supabase Documentation](https://supabase.com/docs)
- [React Native Documentation](https://reactnative.dev/)

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
