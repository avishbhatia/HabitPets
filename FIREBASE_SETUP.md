# Firebase Setup Guide

Follow these steps to enable Google authentication and cloud data storage for Habit Pets.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" or select an existing project
3. Give your project a name (e.g., "habit-pets")
4. Follow the prompts to create the project

## Step 2: Enable Google Authentication

1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click **Get Started** if you haven't set up authentication yet
3. Go to the **Sign-in method** tab
4. Click on **Google** in the providers list
5. Toggle the **Enable** switch
6. Add your support email
7. Click **Save**

## Step 3: Create Firestore Database

1. In your Firebase project, go to **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** for development (you can update rules later)
4. Select a region close to your users
5. Click **Enable**

## Step 4: Get Your Firebase Configuration

1. In your Firebase project, go to **Project Settings** (gear icon in the top left)
2. Scroll down to **Your apps** section
3. Click the web icon (`</>`) to add a web app
4. Register your app with a nickname (e.g., "Habit Pets Web")
5. Copy the configuration object

## Step 5: Configure Your App

1. Create a file named `.env.local` in the root of your project:

```bash
touch .env.local
```

2. Add your Firebase configuration to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

3. Replace the placeholder values with your actual Firebase config values

## Step 6: Add Authorized Domain (if deploying)

If you're deploying to a domain (e.g., Vercel):

1. Go to **Authentication** > **Settings** tab
2. Under **Authorized domains**, add your deployment domain
3. Click **Add domain**

## Step 7: Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart
npm run dev
```

## Step 8: Test Authentication

1. Go to `http://localhost:3000`
2. You should be redirected to the login page
3. Click "Sign in with Google"
4. Sign in with your Google account
5. You should be redirected to the main app!

## Security Rules (Production)

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

This ensures users can only read and write their own data.

## Troubleshooting

### "Firebase is not configured" error
- Make sure your `.env.local` file exists and has the correct values
- Restart your development server after creating/modifying `.env.local`

### "configuration-not-found" error
- Check that all `NEXT_PUBLIC_` prefixes are correct
- Verify your Firebase project is active

### Authentication popup blocked
- Allow popups for localhost in your browser
- Try using a different browser

### Need Help?
- Check the [Firebase Documentation](https://firebase.google.com/docs)
- Join the Firebase community on Stack Overflow

