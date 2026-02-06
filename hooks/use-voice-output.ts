'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { TTSClient, BrowserTTSClient } from '@/lib/voice/tts-client';

export interface UseVoiceOutputOptions {
  useOpenAI?: boolean;
  voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
  speed?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

export interface UseVoiceOutputReturn {
  isSpeaking: boolean;
  isLoading: boolean;
  speak: (text: string) => Promise<void>;
  stop: () => void;
  error: string | null;
}

export function useVoiceOutput(options: UseVoiceOutputOptions = {}): UseVoiceOutputReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ttsRef = useRef<TTSClient | BrowserTTSClient | null>(null);

  useEffect(() => {
    if (options.useOpenAI !== false) {
      ttsRef.current = new TTSClient({
        voice: options.voice || 'nova',
        speed: options.speed || 1.0,
        onStart: () => {
          setIsSpeaking(true);
          setIsLoading(false);
          options.onStart?.();
        },
        onEnd: () => {
          setIsSpeaking(false);
          options.onEnd?.();
        },
        onError: (err) => {
          setError(err);
          setIsSpeaking(false);
          setIsLoading(false);
        },
      });
    } else {
      ttsRef.current = new BrowserTTSClient({
        speed: options.speed || 1.0,
        onStart: () => {
          setIsSpeaking(true);
          setIsLoading(false);
          options.onStart?.();
        },
        onEnd: () => {
          setIsSpeaking(false);
          options.onEnd?.();
        },
        onError: (err) => {
          setError(err);
          setIsSpeaking(false);
          setIsLoading(false);
        },
      });
    }

    return () => {
      ttsRef.current?.stop();
    };
  }, [options.useOpenAI, options.voice, options.speed, options.onStart, options.onEnd]);

  const speak = useCallback(async (text: string) => {
    if (!ttsRef.current) return;
    setError(null);
    setIsLoading(true);
    await ttsRef.current.speak(text);
  }, []);

  const stop = useCallback(() => {
    ttsRef.current?.stop();
    setIsSpeaking(false);
    setIsLoading(false);
  }, []);

  return {
    isSpeaking,
    isLoading,
    speak,
    stop,
    error,
  };
}
