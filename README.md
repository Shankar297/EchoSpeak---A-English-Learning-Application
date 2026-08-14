# 🎙️ EchoSpeak — Game-Based English Shadowing Web Application

> **Product Goal**: *"Make English speaking practice feel like playing a game rather than studying a course."*

EchoSpeak is a production-ready, game-based English shadowing single-page web application (SPA) built with **React 18**, **Vite**, **TypeScript**, **Zustand**, and **Tailwind CSS**. It combines natural speech shadowing, speech audio visualization, gamified lesson paths, interactive arcade minigames, and personal progress analytics.

---

## 🌟 Key Features & Product Highlights

### 1. 🎙️ Core 5-Mode Shadowing Engine
- **Mode 1 (Listen)**: Listen to native reference audio with adjustable speed controls (`0.75x`, `1.0x`, `1.25x`, `1.5x`).
- **Mode 2 (Echo)**: Listen to the audio, pause, then repeat aloud.
- **Mode 3 (Shadow)**: Speak simultaneously along with native speaker audio to train natural speech rhythm and intonation.
- **Mode 4 (Hidden Transcript)**: Practice pure listening and memory recall without reading text.
- **Mode 5 (Challenge)**: Speak confident sentences from memory.
- **Audio Hardware Integration**:
  - `useAudioRecorder`: MediaRecorder API wrapper with live audio level meter (`AudioVisualizer`), timer, review playback, and permission handling.
  - `useAudioPlayer`: Web Speech API (`SpeechSynthesis`) fallback ensuring high-quality, reliable TTS pronunciation for all sentences and words.
  - `SpeechEvaluationService`: Acoustic matching & feedback with transparent *"Practice recording completed"* evaluation labels.

### 2. 🎮 Interactive English Arcade (3 Minigames)
- **Complete the Word 🧩** (`/games/complete-the-word`): Drag & drop missing letters into pre-filled word boxes (e.g. `E N _ G L _ S H`). Includes hint system (meaning, TTS audio, reveal letter) and confetti rewards (+15 XP/word).
- **Sentence Scramble Blitz 🧩** (`/games/sentence-scramble`): Assemble scrambled word tiles into correct English sentences, listen to audio, and shadow out loud (+25 XP/sentence).
- **Word Pair Burst 💥** (`/games/word-pair-burst`): 60-second speed matching blitz linking 200 vocabulary words with definitions. Triggers 2x, 3x, 5x streak combo multipliers!

### 3. 🌟 Word of the Day Modal
- Displays a calendar-seeded "Word of the Day" with phonetic transcription, definition, example sentence, and audio pronunciation.
- Appears **only once per calendar day** on first open via `localStorage` tracking.
- Features top-right cancel button (`X`) and a 15-second animated progress auto-close timer.

### 4. 🏆 Gamification & Progression Engine
- **XP Engine (`gameRules.ts`)**: Rewards XP for exercises (+5 to +100 XP), combo multipliers, and level progression (`Math.floor(totalXp / 250) + 1`).
- **Streak Engine (`dateUtils.ts`)**: Timezone-safe daily streak calculation with freeze protection.
- **Hearts / Energy**: 5 max hearts system with deduction on wrong answers and instant refill modal.
- **Achievements & Badges**: 6 milestone badges verified against actual user progress with claimable XP rewards.

### 5. 🗺️ Duolingo-Style Path Map
- S-curve vertical node layout for A1, A2, B1, B2, C1 levels.
- Displays locked, available, in-progress, and completed lesson nodes.

### 6. 📚 200 Vocabulary Bank & Stats
- 200 curated vocabulary entries with audio pronunciation, example sentences, level filtering (A1-C1), real-time search, and favorite starring.
- Progress analytics dashboard with skill radar breakdown (Speaking, Listening, Pronunciation, Grammar, Rhythm).

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18 (TypeScript Strict Mode) |
| **Build Tooling** | Vite v8 (Rolldown production bundler) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/postcss`), Lucide Icons, Framer Motion |
| **State Management** | Zustand (Persistent `localStorage` middleware) |
| **Audio & Speech APIs** | Web Speech API (`SpeechSynthesis`), MediaRecorder API, Web Audio API |
| **Animations & FX** | `canvas-confetti`, custom CSS pulse-glow animations |
| **Testing** | Vitest, React Testing Library |

---

## 📂 Project Architecture

```
english-learning-app/
├── src/
│   ├── components/
│   │   ├── common/            # StatsHeader, Navbar, Sidebar, AudioVisualizer, WaveformRecorder, WordOfTheDayModal...
│   │   ├── exercise/          # ExerciseRenderer, ListenView, ShadowView, MultipleChoiceView, VocabView, ConversationView...
│   │   └── learning/          # LearningPathNode (S-curve layout)
│   ├── data/                  # Seed JSON datasets (levels, courses, units, lessons, exercises, sentences, 200 vocabulary, achievements...)
│   ├── hooks/                 # useAudioPlayer, useAudioRecorder
│   ├── pages/                 # 17 Page Routes (HomePage, LearningMapPage, GamesHubPage, CompleteTheWordGamePage, VocabularyPage...)
│   ├── services/              # contentRepository.ts (Decoupled data access layer), speechEvaluationService.ts
│   ├── stores/                # Zustand stores (gameStore, learningStore, userStore, settingsStore, audioStore)
│   ├── tests/                 # Vitest test suite (gameRules.test.ts, contentRepository.test.ts)
│   ├── types/                 # Strict TypeScript schemas (course, exercise, sentence, vocabulary, user, achievement...)
│   ├── utils/                 # gameRules.ts, dateUtils.ts, ttsPlayer.ts
│   ├── App.tsx                # React Router v6 route configuration
│   └── index.css              # Global design system tokens & custom scrollbars
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/english-learning-app.git
   cd english-learning-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open `http://127.0.0.1:5173` in your browser.

4. **Run unit test suite**:
   ```bash
   npx vitest run
   ```

5. **Run TypeScript strict typecheck**:
   ```bash
   npx tsc --noEmit
   ```

6. **Build for production**:
   ```bash
   npm run build
   ```

---

## 💾 State Management & LocalStorage Persistence

EchoSpeak stores user progress locally in the browser using Zustand's `persist` middleware:

- `english-shadowing-user-store`: User profile name, avatar, target level, daily goal.
- `english-shadowing-game-store`: Total XP, Level, Daily Streak 🔥, Hearts ❤️, unlocked achievements, daily minutes.
- `english-shadowing-learning-store`: Completed lesson IDs & active course.
- `english-shadowing-settings-store`: Speech rate, sound effects, theme preferences.

---

## 📄 Architecture Decoupling Note

All content operations pass through a clean **Repository Interface** (`contentRepository.ts`). The application currently uses local JSON files, but can be seamlessly connected to a cloud REST/GraphQL or Firebase backend without modifying UI components.

---

## 📄 License
This project is licensed under the MIT License.
