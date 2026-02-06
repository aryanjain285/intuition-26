'use client';

/**
 * JitUI AI Assistant Page
 *
 * Simple integration with the @jitui/react SDK for AI-powered adaptive interfaces.
 */

import { JituiChat } from '@jitui/react';
import platformSpec from '@/data/platform-spec.json';

export default function AIPage() {
  return (
    <div className="h-screen">
      <JituiChat
        config={{
          clientId: 'jitui-demo',
          apiUrl: process.env.NEXT_PUBLIC_JITUI_API_URL || '',
        }}
        spec={platformSpec}
        connectors={[
          { id: 'gmail', name: 'Gmail', actions: ['GMAIL_SEND_EMAIL'] },
          { id: 'slack', name: 'Slack', actions: ['SLACK_SEND_MESSAGE'] },
          { id: 'notion', name: 'Notion', actions: ['NOTION_CREATE_PAGE'] },
        ]}
        accessibility={{
          enabled: true,
          presets: ['standard', 'high-contrast', 'large-text', 'dyslexia-friendly', 'motor-friendly'],
          voiceInput: true,
          voiceOutput: true,
        }}
        memory={{ enabled: true, persistPreferences: true }}
      />
    </div>
  );
}
