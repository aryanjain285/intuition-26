/**
 * TTS Client - Uses the /api/tts endpoint for OpenAI TTS
 */

export interface TTSConfig {
  voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
  speed?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: string) => void;
}

export class TTSClient {
  private config: TTSConfig;
  private audioElement: HTMLAudioElement | null = null;
  private isSpeaking = false;

  constructor(config: TTSConfig = {}) {
    this.config = {
      voice: 'nova',
      speed: 1.0,
      ...config,
    };
  }

  /**
   * Speak text using OpenAI TTS via API
   */
  async speak(text: string): Promise<void> {
    if (!text || this.isSpeaking) return;

    try {
      this.isSpeaking = true;
      this.config.onStart?.();

      console.log('[TTS] Requesting speech for:', text.substring(0, 50) + '...');

      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voice: this.config.voice,
          speed: this.config.speed,
        }),
      });

      if (!response.ok) {
        throw new Error(`TTS request failed: ${response.status}`);
      }

      // Get audio blob
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      // Create audio element and play
      this.audioElement = new Audio(audioUrl);

      // Set attributes for Safari compatibility
      this.audioElement.setAttribute('playsinline', 'true');
      this.audioElement.setAttribute('webkit-playsinline', 'true');

      this.audioElement.onended = () => {
        this.isSpeaking = false;
        this.config.onEnd?.();
        URL.revokeObjectURL(audioUrl);
      };

      this.audioElement.onerror = (e) => {
        console.error('[TTS] Audio error:', e);
        this.isSpeaking = false;
        this.config.onError?.('Audio playback failed');
        URL.revokeObjectURL(audioUrl);
      };

      // Handle autoplay policy - Safari requires user gesture
      try {
        await this.audioElement.play();
        console.log('[TTS] Audio playing successfully');
      } catch (playError: any) {
        console.warn('[TTS] Autoplay blocked:', playError.message);
        // Store the audio URL for manual playback
        (window as any).__pendingTTSAudio = {
          url: audioUrl,
          audio: this.audioElement,
        };
        this.isSpeaking = false;
        this.config.onError?.('Click anywhere to enable audio (browser autoplay policy)');

        // Set up one-time click handler to play audio
        const playOnClick = async () => {
          const pending = (window as any).__pendingTTSAudio;
          if (pending?.audio) {
            try {
              await pending.audio.play();
              console.log('[TTS] Audio playing after user interaction');
            } catch (e) {
              console.error('[TTS] Still cannot play:', e);
            }
            delete (window as any).__pendingTTSAudio;
          }
          document.removeEventListener('click', playOnClick);
        };
        document.addEventListener('click', playOnClick, { once: true });
      }

    } catch (error: any) {
      console.error('[TTS] Error:', error);
      this.isSpeaking = false;
      this.config.onError?.(error.message || 'TTS failed');
    }
  }

  /**
   * Stop current speech
   */
  stop() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
      this.audioElement = null;
    }
    this.isSpeaking = false;
  }

  /**
   * Check if currently speaking
   */
  isCurrentlySpeaking(): boolean {
    return this.isSpeaking;
  }

  /**
   * Update configuration
   */
  setConfig(config: Partial<TTSConfig>) {
    this.config = { ...this.config, ...config };
  }
}

/**
 * Use browser's built-in speech synthesis as fallback
 */
export class BrowserTTSClient {
  private config: TTSConfig;
  private utterance: SpeechSynthesisUtterance | null = null;

  constructor(config: TTSConfig = {}) {
    this.config = {
      speed: 1.0,
      ...config,
    };
  }

  speak(text: string) {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      this.config.onError?.('Speech synthesis not available');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.rate = this.config.speed || 1.0;

    this.utterance.onstart = () => {
      this.config.onStart?.();
    };

    this.utterance.onend = () => {
      this.config.onEnd?.();
    };

    this.utterance.onerror = (event) => {
      this.config.onError?.(event.error);
    };

    window.speechSynthesis.speak(this.utterance);
  }

  stop() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  isCurrentlySpeaking(): boolean {
    if (typeof window === 'undefined') return false;
    return window.speechSynthesis?.speaking || false;
  }

  setConfig(config: Partial<TTSConfig>) {
    this.config = { ...this.config, ...config };
  }
}

/**
 * Check if TTS is available
 */
export function isTTSAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  return 'speechSynthesis' in window;
}
