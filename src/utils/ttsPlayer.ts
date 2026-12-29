/**
 * TTS (Text To Speech) Player Utility
 * Uses native Web Speech API SpeechSynthesis to guarantee natural voice playback for any sentence.
 */
export class TTSPlayer {
  private static synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;

  static play(
    text: string,
    rate: number = 1.0,
    pitch: number = 1.0,
    onEnd?: () => void,
    onError?: (err: unknown) => void
  ) {
    if (!this.synth) {
      if (onError) onError('SpeechSynthesis not supported on this browser.');
      return;
    }

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.lang = 'en-US';

    // Pick a natural English voice if available
    const voices = this.synth.getVoices();
    const preferredVoice = voices.find(
      v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Karen'))
    ) || voices.find(v => v.lang.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (evt) => {
      if (onError) onError(evt);
    };

    this.synth.speak(utterance);
  }

  static stop() {
    if (this.synth && (this.synth.speaking || this.synth.pending)) {
      this.synth.cancel();
    }
  }

  static isSpeaking(): boolean {
    return !!(this.synth && this.synth.speaking);
  }
}
