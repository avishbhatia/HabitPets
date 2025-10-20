# 🐾 Habit Pets - Gamified Habit Tracker

A Next.js habit tracking app with virtual pets that grow as you build consistency! Track your habits, maintain streaks, and watch your pet evolve from baby to adult.

## ✨ Features

- **Google Authentication** - Secure login with your Gmail account
- **Cloud Sync** - Your data is saved to Firebase Firestore and syncs across devices
- **Habit Tracking** - Add, complete, and manage your daily habits
- **Streak System** - Build consistency by completing all your habits daily
- **Virtual Pets** - Choose from cute pets that grow based on your streak
- **Progress Charts** - Visualize your weekly habit completion
- **Pet Shop** - Browse and select different pets (free & premium)
- **Responsive Design** - Works beautifully on desktop and mobile

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

**Important:** You need to set up Firebase to use authentication and data storage.

Follow the detailed guide in [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) or quick steps:

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Google Authentication**
3. Create a **Firestore Database** (start in test mode)
4. Get your Firebase config from Project Settings
5. Create `.env.local` file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in with Google!

## 📁 Project Structure

```
habit-pets-starter/
├── pages/
│   ├── index.js          # Main habit dashboard
│   ├── login.js          # Google authentication page
│   ├── shop.js           # Pet selection and purchase
│   ├── admin.js          # Admin panel (stub)
│   └── _app.js           # App wrapper with AuthProvider
├── components/
│   └── PetCard.js        # Pet display component
├── lib/
│   ├── firebase.js       # Firebase initialization
│   ├── authContext.js    # Authentication context & hooks
│   ├── userService.js    # Firestore data operations
│   └── pets.js           # Pet growth logic
├── styles/
│   └── globals.css       # Tailwind CSS styles
└── FIREBASE_SETUP.md     # Detailed setup guide
```

## 🎮 How to Use

1. **Sign In** - Use your Google account to log in
2. **Add Habits** - Click "+ Add Habit" to create new habits
3. **Check In** - Click "Check-in" when you complete a habit
4. **Build Streaks** - Complete ALL habits to increase your streak
5. **Watch Your Pet Grow**:
   - 0-2 days: Baby 🍼
   - 3-9 days: Teen 🎒
   - 10+ days: Adult 🎓
6. **Switch Pets** - Try different pets from the shop

## 🔐 Authentication & Data

- **Authentication**: Google OAuth via Firebase Auth
- **Data Storage**: Firestore (NoSQL database)
- **Data Structure**: Each user has their own document with habits, streaks, and pets
- **Privacy**: Users can only access their own data

## 💳 Stripe Integration (Optional)

To enable premium pet purchases:

1. Get Stripe test keys from [stripe.com](https://stripe.com)
2. Add to `.env.local`:
```env
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
```
3. Uncomment the Stripe code in `/pages/api/stripe/checkout.js`

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Add your deployment domain to Firebase authorized domains

### Firestore Security Rules (Production)

Update rules in Firebase Console:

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

## 🛠 Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Cloud Firestore
- **Charts**: Chart.js + react-chartjs-2
- **Payments**: Stripe (optional)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### "Firebase is not configured" error
- Ensure `.env.local` exists with correct values
- Restart the development server

### Can't sign in with Google
- Enable Google auth in Firebase Console
- Check that popup blockers are disabled
- Verify authorized domains include `localhost`

### Data not saving
- Check Firestore database is created
- Verify Firestore rules allow user writes
- Check browser console for errors

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Chart.js](https://www.chartjs.org/docs/)

## 📄 License

This is a starter template - feel free to use it for your projects!

## 🎯 Future Enhancements

- [ ] Daily reminders and notifications
- [ ] Habit categories and tags
- [ ] Social features (friend challenges)
- [ ] More pet types and animations
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Habit statistics and insights
- [ ] Achievement badges

---

Built with ❤️ for better habits!
