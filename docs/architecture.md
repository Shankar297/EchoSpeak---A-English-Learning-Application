# EchoSpeak System Architecture

## Architecture Overview

EchoSpeak is structured following clean layered architecture:

```
UI Components & Pages (React 18 / Tailwind CSS)
       ↓
Zustand State Stores & Custom Hardware Hooks (useAudioPlayer / useAudioRecorder)
       ↓
Services & Game Rules Engine (contentRepository / speechEvaluationService / gameRules)
       ↓
Data Layer (Local JSON Files / Browser localStorage)
```

### Component Hierarchy
- `App.tsx`: Central router mapping 17 page views.
- `StatsHeader.tsx`: Fixed top bar displaying Level, Streak 🔥, XP, Hearts ❤️, and Settings gear.
- `Navbar.tsx` / `Sidebar.tsx`: Navigation controllers for mobile bottom bar and desktop sidebar.
- `ExerciseRenderer.tsx`: Generic exercise router handling 6 exercise types (`listen`, `shadow`, `multiple_choice`, `fill_blank`, `vocabulary`, `conversation`).

### Hardware Integration
- **Speech Player (`useAudioPlayer`)**: Uses HTML5 Audio API with fallback to Web Speech API `SpeechSynthesis`.
- **Speech Recorder (`useAudioRecorder`)**: Uses MediaRecorder API and Web Audio API `AudioContext` for real-time audio visualization (`AudioVisualizer`).
