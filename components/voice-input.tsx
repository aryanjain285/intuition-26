'use client';

import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/tier2';
import { useVoiceInput } from '@/hooks/use-voice-input';

export interface VoiceInputProps {
  onTranscript: (text: string) => void;
  onPartialTranscript?: (text: string) => void;
  /** Called when auto-submit triggers after silence (default: same as onTranscript) */
  onAutoSubmit?: (text: string) => void;
  /** Delay in ms before auto-submitting after speech ends (default: 1500ms) */
  autoSubmitDelay?: number;
  /** Enable auto-submit after speech ends (default: true) */
  autoSubmit?: boolean;
  disabled?: boolean;
  className?: string;
}

export function VoiceInput({
  onTranscript,
  onPartialTranscript,
  onAutoSubmit,
  autoSubmitDelay = 1500,
  autoSubmit = true,
  disabled = false,
  className = '',
}: VoiceInputProps) {
  const {
    isListening,
    isAvailable,
    transcript,
    interimTranscript,
    error,
    startListening,
    stopListening,
    clearTranscript,
  } = useVoiceInput({
    onFinalTranscript: onTranscript,
    onAutoSubmit: onAutoSubmit || onTranscript,
    autoSubmitDelay,
    autoSubmit,
  });

  // Call onPartialTranscript when interimTranscript changes
  React.useEffect(() => {
    if (interimTranscript && onPartialTranscript) {
      onPartialTranscript(interimTranscript);
    }
  }, [interimTranscript, onPartialTranscript]);

  if (!isAvailable) {
    return (
      <Button
        variant="outline"
        size="icon"
        disabled
        className={`opacity-50 cursor-not-allowed ${className}`}
        title="Speech recognition not supported"
      >
        <MicOff className="h-5 w-5" />
      </Button>
    );
  }

  const handleClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className={`relative ${className}`}>
      <Button
        variant={isListening ? 'default' : 'outline'}
        size="icon"
        onClick={handleClick}
        disabled={disabled}
        className={`relative transition-all ${
          isListening
            ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
            : ''
        }`}
        title={isListening ? 'Stop listening' : 'Start voice input'}
      >
        {isListening ? (
          <Mic className="h-5 w-5" />
        ) : (
          <Mic className="h-5 w-5" />
        )}
        {isListening && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        )}
      </Button>

      {/* Interim transcript display */}
      {isListening && (transcript || interimTranscript) && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-card border border-border rounded-lg shadow-lg text-sm max-w-xs text-center">
          <div className="whitespace-nowrap overflow-hidden text-ellipsis">
            {transcript || interimTranscript}
          </div>
          {transcript && autoSubmit && (
            <div className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Sending in {(autoSubmitDelay / 1000).toFixed(1)}s...
            </div>
          )}
        </div>
      )}

      {/* Error display */}
      {error && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-red-100 text-red-800 rounded-lg text-xs">
          {error}
        </div>
      )}
    </div>
  );
}
