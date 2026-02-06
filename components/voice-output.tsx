'use client';

import React from 'react';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { Button } from '@/components/tier2';
import { useVoiceOutput } from '@/hooks/use-voice-output';

export interface VoiceOutputProps {
  text?: string;
  autoPlay?: boolean;
  showButton?: boolean;
  className?: string;
}

export function VoiceOutput({
  text,
  autoPlay = false,
  showButton = true,
  className = '',
}: VoiceOutputProps) {
  const { isSpeaking, isLoading, error, speak, stop } = useVoiceOutput();

  React.useEffect(() => {
    if (autoPlay && text) {
      speak(text);
    }
  }, [autoPlay, text, speak]);

  if (!showButton && !isSpeaking) {
    return null;
  }

  const handleClick = () => {
    if (isSpeaking) {
      stop();
    } else if (text) {
      speak(text);
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showButton && (
        <Button
          variant={isSpeaking ? 'default' : 'outline'}
          size="icon"
          onClick={handleClick}
          disabled={isLoading || !text}
          className={isSpeaking ? 'bg-blue-500 hover:bg-blue-600 text-white' : ''}
          title={isSpeaking ? 'Stop speaking' : 'Read aloud'}
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : isSpeaking ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </Button>
      )}

      {/* Speaking indicator */}
      {isSpeaking && (
        <div className="flex items-center gap-1">
          <span className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-1 bg-blue-500 rounded-full animate-pulse"
                style={{
                  height: `${8 + Math.random() * 8}px`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </span>
          <span className="text-xs text-muted-foreground ml-1">Speaking...</span>
        </div>
      )}

      {error && (
        <span className="text-xs text-red-500">{error}</span>
      )}
    </div>
  );
}

// Inline speaking indicator component
export function SpeakingIndicator({ isSpeaking }: { isSpeaking: boolean }) {
  if (!isSpeaking) return null;

  return (
    <div className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
      <span className="flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-0.5 bg-blue-600 rounded-full animate-pulse"
            style={{
              height: `${6 + Math.random() * 6}px`,
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </span>
      <span className="ml-1">Speaking</span>
    </div>
  );
}
