import { useState, useCallback, useEffect } from 'react';
import { TTSPlayer } from '../utils/ttsPlayer';
import { useSettingsStore } from '../stores/settingsStore';

export function useAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeText, setActiveText] = useState<string | null>(null);
  const { speechRate } = useSettingsStore();

  const playText = useCallback(
    (text: string, customRate?: number) => {
      TTSPlayer.stop();
      setIsPlaying(true);
      setActiveText(text);

      const rate = customRate || speechRate;

      TTSPlayer.play(
        text,
        rate,
        1.0,
        () => {
          setIsPlaying(false);
          setActiveText(null);
        },
        () => {
          setIsPlaying(false);
          setActiveText(null);
        }
      );
    },
    [speechRate]
  );

  const stop = useCallback(() => {
    TTSPlayer.stop();
    setIsPlaying(false);
    setActiveText(null);
  }, []);

  useEffect(() => {
    return () => {
      TTSPlayer.stop();
    };
  }, []);

  return {
    isPlaying,
    activeText,
    playText,
    stop,
    speechRate,
  };
}
