# Quiz App Specification

## 1. Project Overview

**Project Name:** Computer System Quiz
**Type:** Web Application (Single Page App)
**Core Functionality:** Interactive quiz application with timer, scoring system, and persistent leaderboard
**Target Users:** Students studying Computer System Architecture

---

## 2. UI/UX Specification

### Layout Structure

**Pages:**
1. **Home Page** - Start quiz, view leaderboard
2. **Quiz Page** - Question display, timer, options, navigation
3. **Result Page** - Score display, save to leaderboard

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary: `#1a1a2e` (Deep Navy)
- Secondary: `#16213e` (Dark Blue)
- Accent: `#e94560` (Coral Red)
- Success: `#00d9a5` (Mint Green)
- Warning: `#ffc93c` (Golden Yellow)
- Text Primary: `#ffffff`
- Text Secondary: `#a0a0a0`
- Background: `#0f0f1a`

**Typography:**
- Headings: 'Orbitron', sans-serif (from Google Fonts)
- Body: 'Rajdhani', sans-serif (from Google Fonts)
- Font sizes:
  - H1: 2.5rem
  - H2: 2rem
  - H3: 1.5rem
  - Body: 1.1rem
  - Small: 0.9rem

**Spacing System:**
- Base unit: 8px
- Margins: 8px, 16px, 24px, 32px, 48px
- Paddings: 8px, 16px, 24px, 32px

**Visual Effects:**
- Card shadows: `0 8px 32px rgba(233, 69, 96, 0.2)`
- Glassmorphism: `backdrop-filter: blur(10px)` with semi-transparent backgrounds
- Glow effects on buttons: `box-shadow: 0 0 20px rgba(233, 69, 96, 0.5)`
- Smooth transitions: `transition: all 0.3s ease`

### Components

**Home Page:**
- Animated title with glow effect
- Quiz description card
- "Start Quiz" button (primary action)
- "View Leaderboard" button (secondary action)
- Leaderboard preview (top 5)

**Quiz Page:**
- Progress bar (showing question number)
- Timer display (countdown with color change at 30s, 10s)
- Question card with number
- 4 option buttons (A, B, C, D)
- Navigation: "Previous" and "Next" buttons
- "Submit Quiz" button on last question
- Question counter: "Question X of 25"

**Result Page:**
- Score display with animation
- Percentage score
- Time taken
- Performance message based on score
- Name input for leaderboard
- "Save Score" button
- "Play Again" button
- "View Full Leaderboard" link

**Leaderboard Modal:**
- Table with columns: Rank, Name, Score, Percentage, Date
- Top 3 highlighted with medals (gold, silver, bronze)
- Close button

---

## 3. Functionality Specification

### Core Features

**Quiz System:**
- 25 multiple choice questions (provided by user)
- Single correct answer per question
- Questions loaded from local JavaScript array
- Random question order on each attempt
- Option shuffling for each question

**Timer:**
- Total time: 15 minutes (900 seconds)
- Countdown display in MM:SS format
- Visual warnings:
  - Yellow at 30 seconds remaining
  - Red at 10 seconds remaining
  - Pulsing animation in last 10 seconds
- Auto-submit when timer reaches 0
- Timer pause not allowed

**Scoring:**
- +4 points for correct answer
- 0 points for incorrect answer
- No negative marking
- Maximum score: 100 points
- Percentage calculation: (score / 100) * 100

**Leaderboard:**
- Backend: Firebase Realtime Database
- Stores: name, score, percentage, timestamp
- Top 10 displayed
- Sorted by score (descending), then by time (ascending)
- Persists across sessions

### User Interactions and Flows

**Start Flow:**
1. User lands on Home Page
2. Clicks "Start Quiz"
3. Redirected to Quiz Page
4. 3-2-1 countdown before first question

**Quiz Flow:**
1. Question displayed with 4 options
2. User selects an option (can change before submit)
3. Clicks "Next" to proceed
4. Can go back to previous questions
5. On last question, "Submit Quiz" appears
6. Quiz auto-submits if timer expires

**Result Flow:**
1. Result page shows score
2. User enters name (required, max 20 chars)
3. Clicks "Save Score" to add to leaderboard
4. Can view full leaderboard
5. Can play again (resets quiz)

### Edge Cases

- Empty name: Show validation error
- Timer expires: Auto-submit current answers
- Network offline: Show cached leaderboard, queue save
- Browser refresh during quiz: Restart quiz (no persistence)

---

## 4. Technical Specification

### Frontend
- Plain HTML5, CSS3, JavaScript (ES6+)
- No frameworks (vanilla JS)
- Responsive design with CSS Grid/Flexbox

### Backend
- Firebase Realtime Database (free tier)
- Netlify Functions for serverless API (optional)

### Deployment
- Netlify (free hosting)
- Continuous deployment via Git

---

## 5. Acceptance Criteria

- [ ] Home page loads with title, description, and buttons
- [ ] Quiz starts with countdown
- [ ] Timer counts down from 15:00
- [ ] Timer changes color at 30s and 10s
- [ ] All 25 questions display correctly
- [ ] Options are selectable and show visual feedback
- [ ] Previous/Next navigation works
- [ ] Quiz auto-submits when timer expires
- [ ] Score calculates correctly
- [ ] Result page shows score, percentage, time taken
- [ ] Name input validates (required, max 20 chars)
- [ ] Score saves to Firebase leaderboard
- [ ] Leaderboard displays sorted entries
- [ ] Leaderboard persists after page refresh
- [ ] Responsive on mobile, tablet, desktop
- [ ] Deployed and accessible on Netlify

---

## 6. Questions Data

The quiz contains 25 questions about Computer System Architecture covering:
- Unit 1: Components of Computer System (Questions 1-12)
- Unit 2: Data Representation & Arithmetic (Questions 13-25)

Questions are stored in a JavaScript array with structure:
```javascript
{
  id: number,
  question: string,
  options: string[4],
  answer: number (0-3 for A-D)
}
```
