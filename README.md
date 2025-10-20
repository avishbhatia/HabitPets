# 🐾 Habit Pets

A gamified habit tracking app where your virtual pet grows as you build consistency! Track your daily habits, maintain streaks, and watch your adorable companion thrive.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/avishbhatia/HabitPets)

## ✨ Features

### 🎮 Gamification
- **Interactive Pets**: Choose from multiple pets (dog, cat, hamster, dragon, unicorn!)
- **Pet Stats**: Feed, play with, and care for your pet - they have hunger, happiness, energy, and health
- **Dynamic Moods**: Your pet reacts to your habits and their needs
- **Celebration Mode**: Complete all habits and watch your pet celebrate! 🎉

### 📊 Habit Tracking
- **Flexible Streaks**: Maintain your streak by completing at least one habit per day
- **Backdate Entries**: Edit past days using the calendar view
- **Points System**: Earn 10 points per completed habit
- **Weekly Progress**: Beautiful chart showing your consistency

### 🎨 Beautiful UI/UX
- Modern gradient design inspired by Duolingo and Perplexity
- Smooth animations and transitions
- Responsive mobile-first design
- Interactive calendar with visual progress indicators

### 🔥 Demo Mode
- **No Setup Required**: Try the app immediately with demo mode
- Uses browser localStorage for data persistence
- Perfect for testing before setting up Firebase

### ☁️ Cloud Sync (Optional)
- Firebase Authentication with Google Sign-in
- Firestore database for cross-device sync
- Secure and reliable data storage

## 🚀 Quick Start

### Try It Now (Demo Mode)
1. Visit the deployed app
2. Click "Try Demo Mode"
3. Start tracking habits immediately!

### Full Setup (with Cloud Sync)

1. **Clone the repository**
   ```bash
   git clone https://github.com/avishbhatia/HabitPets.git
   cd HabitPets
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

5. **Optional: Setup Firebase for cloud sync**
   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Google Authentication
   - Create a Firestore database
   - Copy your config to `.env.local`:
     ```env
     NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
     NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
     NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
     ```

See [SETUP_NOW.md](SETUP_NOW.md) for detailed Firebase setup instructions.

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Charts**: Chart.js + react-chartjs-2
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Deployment**: Vercel

## 📱 Features in Detail

### Pet System
- **4 Stats**: Hunger, Happiness, Energy, Health
- **7 Moods**: Happy, Excited, Sad, Hungry, Sleeping, Sick, Celebrating
- **3 Actions**: Feed, Play, Pet
- **Time Decay**: Stats naturally decrease over time, encouraging regular interaction

### Habit Tracking
- Add/remove custom habits with targets
- Check in habits throughout the day
- Visual progress with completion percentages
- Historical data with calendar view

### Streak System
- **Flexible**: Maintain streak with at least 1 habit per day
- **Forgiving**: No pressure to complete everything
- **Visual**: See your streak grow in real-time

## 🎯 Roadmap

- [ ] Additional pet species (phoenix, slime, axolotl)
- [ ] Achievement system with badges
- [ ] Social features (share progress, compete with friends)
- [ ] Custom pet accessories and customization
- [ ] Habit categories and analytics
- [ ] Reminder notifications

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for learning or building your own habit tracker!

## 🙏 Acknowledgments

Inspired by:
- Duolingo's gamification approach
- Perplexity's modern UI design
- Tamagotchi's virtual pet mechanics

---

Built with ❤️ by [Avish Bhatia](https://github.com/avishbhatia)

**Start your habit journey today! 🚀**
