/**
 * Web Speech API wrapper for speech-to-text
 */

export interface SpeechRecognitionConfig {
  continuous?: boolean;
  interimResults?: boolean;
  lang?: string;
  onResult?: (transcript: string, isFinal: boolean) => void;
  onError?: (error: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
}

// Type definitions for Web Speech API
interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message?: string;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export class SpeechRecognitionService {
  private recognition: any = null;
  private config: SpeechRecognitionConfig;
  private isListening = false;

  constructor(config: SpeechRecognitionConfig = {}) {
    this.config = {
      continuous: false,
      interimResults: true,
      lang: 'en-US',
      ...config,
    };

    this.initRecognition();
  }

  private initRecognition() {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error('Speech recognition not supported in this browser');
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = this.config.continuous;
    this.recognition.interimResults = this.config.interimResults;
    this.recognition.lang = this.config.lang;

    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      if (finalTranscript) {
        this.config.onResult?.(finalTranscript.trim(), true);
      } else if (interimTranscript) {
        this.config.onResult?.(interimTranscript.trim(), false);
      }
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);
      this.config.onError?.(event.error);
      this.isListening = false;
    };

    this.recognition.onstart = () => {
      this.isListening = true;
      this.config.onStart?.();
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.config.onEnd?.();
    };
  }

  start() {
    if (!this.recognition) {
      this.config.onError?.('Speech recognition not available');
      return;
    }

    if (this.isListening) {
      console.log('Already listening');
      return;
    }

    try {
      this.recognition.start();
    } catch (error) {
      console.error('Failed to start speech recognition:', error);
      this.config.onError?.('Failed to start speech recognition');
    }
  }

  stop() {
    if (!this.recognition || !this.isListening) return;

    try {
      this.recognition.stop();
    } catch (error) {
      console.error('Failed to stop speech recognition:', error);
    }
  }

  abort() {
    if (!this.recognition) return;

    try {
      this.recognition.abort();
    } catch (error) {
      console.error('Failed to abort speech recognition:', error);
    }
  }

  isAvailable(): boolean {
    return this.recognition !== null;
  }

  isCurrentlyListening(): boolean {
    return this.isListening;
  }

  setConfig(config: Partial<SpeechRecognitionConfig>) {
    this.config = { ...this.config, ...config };

    if (this.recognition) {
      if (config.continuous !== undefined) {
        this.recognition.continuous = config.continuous;
      }
      if (config.interimResults !== undefined) {
        this.recognition.interimResults = config.interimResults;
      }
      if (config.lang !== undefined) {
        this.recognition.lang = config.lang;
      }
    }
  }
}

/**
 * Check if speech recognition is available in the browser
 */
export function isSpeechRecognitionAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}
