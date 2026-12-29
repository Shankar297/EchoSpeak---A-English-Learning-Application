# Future Cloud Backend Integration Guide

EchoSpeak was designed from day one to support effortless transition from local offline storage to a production cloud backend (PostgreSQL, Firebase, or Node.js REST/GraphQL API).

## Migration Plan

1. **Replace JSON Repository with API Client**:
   Implement `ContentRepository` with `HTTPContentRepository` using `fetch` or `axios`:
   ```ts
   class HTTPContentRepository implements ContentRepository {
     async getVocabularyList(): Promise<VocabularyItem[]> {
       const res = await fetch('/api/vocabulary');
       return res.json();
     }
     // ...
   }
   ```

2. **User Authentication & Cloud Storage**:
   - Connect Firebase Auth / Supabase Auth.
   - Sync Zustand persistent stores to cloud database on session complete.

3. **Server-Side Speech Evaluation**:
   - Replace `SpeechEvaluationService` client matching with Whisper API or Google Speech-to-Text API endpoint for deep phoneme & fluency scoring.
