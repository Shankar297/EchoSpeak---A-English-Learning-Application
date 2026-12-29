import { useState, useRef, useCallback, useEffect } from 'react';

export type RecorderState =
  | 'idle'
  | 'requesting_permission'
  | 'recording'
  | 'processing'
  | 'completed'
  | 'error';

export interface AudioRecorderReturn {
  state: RecorderState;
  audioBlobUrl: string | null;
  audioBlob: Blob | null;
  durationSeconds: number;
  audioLevel: number; // 0 to 100 live meter
  errorMessage: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  resetRecorder: () => void;
}

export function useAudioRecorder(): AudioRecorderReturn {
  const [state, setState] = useState<RecorderState>('idle');
  const [audioBlobUrl, setAudioBlobUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [durationSeconds, setDurationSeconds] = useState<number>(0);
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const cleanupAudioNodes = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
  }, []);

  const startRecording = useCallback(async () => {
    cleanupAudioNodes();
    setErrorMessage(null);
    setAudioBlobUrl(null);
    setAudioBlob(null);
    setDurationSeconds(0);
    setState('requesting_permission');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setState('error');
      setErrorMessage('Microphone access is not supported in this browser environment.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      // Set up AudioContext for real-time waveform level monitoring
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateLevel = () => {
        analyser.getByteFrequencyData(dataArray);
        const sum = dataArray.reduce((acc, val) => acc + val, 0);
        const avg = sum / dataArray.length;
        const normalized = Math.min(100, Math.round((avg / 128) * 100));
        setAudioLevel(normalized);
        animFrameRef.current = requestAnimationFrame(updateLevel);
      };

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioBlobUrl(url);
        setState('completed');
        cleanupAudioNodes();
      };

      mediaRecorder.start(100);
      setState('recording');

      // Start duration timer
      const startTime = Date.now();
      timerRef.current = setInterval(() => {
        setDurationSeconds(Math.floor((Date.now() - startTime) / 1000));
      }, 200);

      updateLevel();
    } catch (err: unknown) {
      cleanupAudioNodes();
      setState('error');
      const errName = (err as { name?: string }).name;
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        setErrorMessage('Microphone permission was denied. Please allow microphone access to practice speaking.');
      } else {
        setErrorMessage('Could not access microphone device.');
      }
    }
  }, [cleanupAudioNodes]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      setState('processing');
      mediaRecorderRef.current.stop();
    }
  }, []);

  const resetRecorder = useCallback(() => {
    cleanupAudioNodes();
    setState('idle');
    setAudioBlobUrl(null);
    setAudioBlob(null);
    setDurationSeconds(0);
    setAudioLevel(0);
    setErrorMessage(null);
  }, [cleanupAudioNodes]);

  useEffect(() => {
    return () => {
      cleanupAudioNodes();
    };
  }, [cleanupAudioNodes]);

  return {
    state,
    audioBlobUrl,
    audioBlob,
    durationSeconds,
    audioLevel,
    errorMessage,
    startRecording,
    stopRecording,
    resetRecorder,
  };
}
