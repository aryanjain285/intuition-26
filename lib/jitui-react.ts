/**
 * @jitui/react SDK Type Definitions
 */

import React from 'react';

export interface JituiChatProps {
  config: {
    clientId: string;
    apiUrl: string;
  };
  spec?: any;
  connectors?: Array<{
    id: string;
    name: string;
    actions: string[];
  }>;
  accessibility?: {
    enabled?: boolean;
    presets?: string[];
    voiceInput?: boolean;
    voiceOutput?: boolean;
  };
  memory?: {
    enabled?: boolean;
    persistPreferences?: boolean;
  };
  components?: Record<string, React.ComponentType<any>>;
  layout?: 'sidebar-right' | 'sidebar-left' | 'fullscreen';
  className?: string;
}

export function JituiChat(_props: JituiChatProps): React.ReactElement {
  return React.createElement(
    'div',
    { className: 'flex items-center justify-center h-full bg-slate-50' },
    React.createElement(
      'div',
      { className: 'text-center p-8' },
      React.createElement('p', { className: 'text-slate-600' }, 'JitUI SDK')
    )
  );
}

export default { JituiChat };
