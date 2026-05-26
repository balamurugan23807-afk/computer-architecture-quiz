# Computer System Quiz

An interactive quiz application with timer, scoring system, and persistent leaderboard built with HTML, CSS, and JavaScript. Deployed on Netlify.

## Features

- 📚 25 Questions covering Computer System Architecture (Units 1 & 2)
- ⏱️ 15-minute countdown timer with visual warnings
- 🏆 Persistent leaderboard with Firebase backend
- 📱 Fully responsive design
- ✨ Beautiful glassmorphism UI with animations

## Quick Start

1. **Open the quiz**: Simply open `index.html` in a web browser

## Firebase Configuration (For Leaderboard)

The leaderboard requires Firebase configuration. Follow these steps:

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Add a web app to get your config

### Step 2: Enable Realtime Database
1. In Firebase Console, go to "Realtime Database"
2. Click "Create Database"
3. Choose a location (preferably closest to you)
4. Start in **Test Mode** (allows read/write for 30 days)

### Step 3: Update Configuration
Open `firebase-config.js` and replace the placeholder values:

```javascript
window.firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

## Deploy to Netlify

### Option 1: Drag & Drop
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag the project folder (containing index.html) to the drop zone
3. Your site is now live!

### Option 2: Git Integration (Recommended)
1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com) and sign up
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Netlify will automatically detect the settings from `netlify.toml`
6. Click "Deploy site"

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Project Structure

```
quiz-app/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── quiz.js             # Quiz logic and questions
├── firebase-config.js  # Firebase configuration (template)
├── netlify.toml        # Netlify deployment config
├── SPEC.md             # Detailed specifications
└── README.md           # This file
```

## Quiz Details

- **Total Questions**: 25
- **Time Limit**: 15 minutes
- **Scoring**: +4 points per correct answer
- **Maximum Score**: 100 points

### Topics Covered
- Components of Computer System
- Functional Units
- Basic Operational Concept
- Performance Measurement
- Instruction Formats
- Addressing Modes
- Logical Operations
- Fixed & Floating Point Representation
- Binary Arithmetic (Add, Subtract, Multiply, Divide)

## Security Rules (For Production)

When ready to deploy to production, update your Firebase rules:

```json
{
  "rules": {
    "leaderboard": {
      "$uid": {
        ".write": "$uid === auth.uid",
        ".read": "auth != null"
      }
    }
  }
}
```

Or for public read/write (with some protection):

```json
{
  "rules": {
    ".read": true,
    ".write": "auth != null"
  }
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use and modify!

