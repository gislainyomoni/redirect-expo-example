# Navigation Redirect Issue

## Demo

<video src="./demo.mov" controls width="100%"></video>

## Problem Description

This is a minimal example demonstrating a navigation issue in an Expo Router application.

### Expected Behavior

When a user signs in, they should be redirected to the `/home` page and the URL should correctly reflect `/home`.

### Actual Behavior

1. **First sign-in**: Works correctly ✅

   - User signs in → Redirected to `/home`
   - URL shows `/home` correctly

2. **After sign-out and re-sign-in**: URL mismatch ❌
   - User signs out from the `/profile` page
   - User signs in again → Visually redirected to `/home` page
   - **BUT** the URL incorrectly shows `/biometrics` instead of `/home`

### Reproduction Steps

1. Sign in → Should land on `/home` (works correctly)
2. Navigate to `/profile` page
3. Click "sign out" button
4. Sign in again
5. Observe: The page content shows the home screen, but the URL displays `/biometrics`

## Project Structure

This is a minimal Expo Router app with the following structure:

```
apps/myApp/
├── src/app/
│   ├── index.tsx              # Root route with auth redirect logic
│   ├── _layout.tsx            # Main app layout
│   ├── (auth)/
│   │   ├── _layout.tsx        # Auth layout
│   │   └── sign-in.tsx        # Sign in page
│   └── (app)/
│       ├── _layout.tsx        # Authenticated app layout
│       └── (tabs)/
│           ├── _layout.tsx    # Tabs layout
│           ├── home.tsx       # Home page
│           ├── profile.tsx    # Profile page (with sign out)
│           └── ...
│       ├── biometrics.tsx     # Biometrics modal page
│       └── ...
```

## Key Files

- **Root redirect** (`src/app/index.tsx`): Redirects authenticated users to `/home`
- **Auth store** (`packages/infra/src/auth/auth.ts`): Manages authentication state with Zustand
- **Sign out** (`src/app/(app)/(tabs)/profile.tsx`): Calls `signOut()` which resets auth state

## Install and Run

start the app

```
bun install
bun start
```

## Technical Details

The app uses:

- Expo Router for file-based routing
- Zustand for state management
- Stack navigation with protected routes
- Modal presentation for certain screens (biometrics, push-notifications, etc.)

## Issue

The navigation state appears to retain a reference to `/biometrics` after sign-out, causing the URL to display incorrectly even though the user is visually on the home page after re-authentication.
