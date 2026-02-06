'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { SpeechRecognitionService, isSpeechRecognitionAvailable } from '@/lib/voice/speech-recognition';

export interface UseVoiceInputOptions {
  onFinalTranscript?: (transcript: string) => void;
  onAutoSubmit?: (transcript: string) => void;
  autoSubmitDelay?: number;
  autoSubmit?: boolean;
  continuous?: boolean;
}

export interface UseVoiceInputReturn {
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
  isAvailable: boolean;
  startListening: () => void;
  stopListening: () => void;
  clearTranscript: () => void;
}

export function useVoiceInput(options: UseVoiceInputOptions = {}): UseVoiceInputReturn {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isAvailable, setIsAvailable] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionService | null>(null);
  const autoSubmitTimerRef = useRef<NodeJS.Timeout | null>(null);
  const accumulatedTranscriptRef = useRef<string>('');
  const optionsRef = useRef(options);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const autoSubmitDelay = options.autoSubmitDelay ?? 1500;
  const autoSubmitEnabled = options.autoSubmit !== false;

  const clearAutoSubmitTimer = useCallback(() => {
    if (autoSubmitTimerRef.current) {
      clearTimeout(autoSubmitTimerRef.current);
      autoSubmitTimerRef.current = null;
    }
  }, []);

  const scheduleAutoSubmit = useCallback(() => {
    clearAutoSubmitTimer();
    if (!autoSubmitEnabled) return;

    autoSubmitTimerRef.current = setTimeout(() => {
      const finalTranscript = accumulatedTranscriptRef.current.trim();
      if (finalTranscript && optionsRef.current.onAutoSubmit) {
        optionsRef.current.onAutoSubmit(finalTranscript);
        setTranscript('');
        accumulatedTranscriptRef.current = '';
      }
    }, autoSubmitDelay);
  }, [autoSubmitEnabled, autoSubmitDelay, clearAutoSubmitTimer]);

  useEffect(() => {
    setIsAvailable(isSpeechRecognitionAvailable());

    if (isSpeechRecognitionAvailable()) {
      recognitionRef.current = new SpeechRecognitionService({
        continuous: options.continuous || false,
        interimResults: true,
        lang: 'en-US',
        onResult: (text, isFinal) => {
          clearAutoSubmitTimer();
          if (isFinal) {
            const newTranscript = accumulatedTranscriptRef.current + (accumulatedTranscriptRef.current ? ' ' : '') + text;
            accumulatedTranscriptRef.current = newTranscript;
            setTranscript(newTranscript);
            setInterimTranscript('');
            optionsRef.current.onFinalTranscript?.(text);
            scheduleAutoSubmit();
          } else {
            setInterimTranscript(text);
          }
        },
        onError: (err) => {
          clearAutoSubmitTimer();
          setError(err);
          setIsListening(false);
        },
        onStart: () => {
          setIsListening(true);
          setError(null);
          accumulatedTranscriptRef.current = '';
        },
        onEnd: () => {
          setIsListening(false);
          if (accumulatedTranscriptRef.current.trim()) {
            scheduleAutoSubmit();
          }
        },
      });
    }

    return () => {
      clearAutoSubmitTimer();
      recognitionRef.current?.abort();
    };
  }, [options.continuous, clearAutoSubmitTimer, scheduleAutoSubmit]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      setError('Speech recognition not available');
      return;
    }
    setError(null);
    setInterimTranscript('');
    recognitionRef.current.start();
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  const clearTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
  }, []);

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    isAvailable,
    startListening,
    stopListening,
    clearTranscript,
  };
}
