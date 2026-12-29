import { create } from 'zustand';

interface AudioState {
  isPlaying: boolean;
  currentAudioId: string | null;
  playbackRate: number;
  isRecording: boolean;
  recordingDurationSeconds: number;
  lastRecordedBlobUrl: string | null;

  // Actions
  setIsPlaying: (isPlaying: boolean, audioId?: string | null) => void;
  setPlaybackRate: (rate: number) => void;
  setIsRecording: (isRecording: boolean) => void;
  setRecordingDurationSeconds: (duration: number) => void;
  setLastRecordedBlobUrl: (url: string | null) => void;
  stopAll: () => void;
}

export const useAudioStore = create<AudioState>()((set) => ({
  isPlaying: false,
  currentAudioId: null,
  playbackRate: 1.0,
  isRecording: false,
  recordingDurationSeconds: 0,
  lastRecordedBlobUrl: null,

  setIsPlaying: (isPlaying, audioId = null) =>
    set({ isPlaying, currentAudioId: audioId }),

  setPlaybackRate: (rate) => set({ playbackRate: rate }),

  setIsRecording: (isRecording) => set({ isRecording }),

  setRecordingDurationSeconds: (duration) => set({ recordingDurationSeconds: duration }),

  setLastRecordedBlobUrl: (url) => set({ lastRecordedBlobUrl: url }),

  stopAll: () =>
    set({
      isPlaying: false,
      currentAudioId: null,
      isRecording: false,
    }),
}));
