# Quick Setup Guide

Follow these steps to get your UltraThink app running:

## 1. Configure Supabase Credentials

Edit the `.env` file in the root directory and add your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Where to find these:**
1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Select your project
3. Go to Settings > API
4. Copy the "Project URL" and "anon/public" key

## 2. Configure Redirect URLs in Supabase

1. In Supabase Dashboard, go to Authentication > URL Configuration
2. Add this redirect URL: `ultrathink://auth/callback`
3. Save changes

## 3. Test the App

### Option A: Quick Test (Email Auth Only)

```bash
npm start
```

Scan the QR code with Expo Go app to test email authentication.

### Option B: Full Test (With Social Auth)

For social authentication (Google, Apple), you need a development build:

```bash
# Install EAS CLI if you haven't
npm install -g eas-cli

# Login to EAS
eas login

# Build for your platform
npm run build:dev:android    # For Android
npm run build:dev:ios        # For iOS (Mac only)

# After build completes, start with dev client
npm run start:dev
```

## 4. Configure OAuth Providers (Optional)

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials:
   - **Web application** credentials for Supabase
   - **iOS** and **Android** credentials for your app
5. In Supabase Dashboard:
   - Go to Authentication > Providers
   - Enable Google
   - Add your Client ID and Secret
   - Save changes

### Apple OAuth

1. Go to [Apple Developer](https://developer.apple.com/)
2. Create a new App ID and Service ID
3. Enable "Sign in with Apple" capability
4. Configure redirect URL: Use your Supabase callback URL
5. In Supabase Dashboard:
   - Go to Authentication > Providers
   - Enable Apple
   - Add your credentials
   - Save changes

## 5. Update Bundle Identifiers (For Production)

Before building for production, update the bundle identifiers in `app.json`:

```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.yourcompany.ultrathink"
    },
    "android": {
      "package": "com.yourcompany.ultrathink"
    }
  }
}
```

## Next Steps

- Test authentication with email/password
- Test social authentication (requires development build)
- Customize the theme in `constants/theme.ts`
- Add your custom features and screens
- Build for production when ready

## Troubleshooting

**Issue: "Cannot connect to Supabase"**
- Check that your `.env` file has the correct credentials
- Make sure the Supabase project is not paused

**Issue: "Social auth not working"**
- Social auth requires a development build, not Expo Go
- Verify redirect URLs are configured in Supabase
- Check OAuth provider credentials in Supabase dashboard

**Issue: "App won't start"**
- Clear cache: `npm run start:clear`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Make sure all dependencies are installed

## Need Help?

Check the full README.md for detailed documentation and troubleshooting.
