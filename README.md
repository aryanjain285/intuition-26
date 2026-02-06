# JitUI - AI-Powered Adaptive Accessibility Interface

> **INTUition 2026 Hackathon Submission**

An SDK that transforms any application into an AI-powered, accessibility-first interface that adapts to each user's unique needs in real-time.

## The Problem

**1 billion people** worldwide live with disabilities. Yet software remains stubbornly one-size-fits-all:

- **Rigid interfaces** that ignore user abilities and preferences
- **High cognitive load** from complex, overwhelming dashboards
- **Poor accessibility** - 97% of websites fail WCAG compliance
- **No personalization** - the same UI for millions of diverse users
- **Context switching** between multiple tools for simple workflows

## Our Solution

**JitUI** is a React SDK that brings AI-powered adaptive interfaces to any application:

1. **Understands user intent** through voice or text
2. **Orchestrates personalized experiences** in real-time based on what the user needs
3. **Adapts for accessibility** - visual, motor, cognitive impairments
4. **Learns user patterns** and gets smarter over time
5. **Integrates external tools** (Gmail, Slack, Notion) to reduce context switching

### Key Innovation

Instead of building separate interfaces for different user needs, JitUI dynamically adapts the **perfect interface for each user, for each task, in real-time**.

---

## SDK Integration

JitUI is distributed as a React SDK (`@jitui/react`) that makes integration simple:

```tsx
import { JituiChat } from '@jitui/react';
import platformSpec from '@/data/platform-spec.json';

export default function AIPage() {
  return (
    <JituiChat
      config={{
        clientId: 'my-app',
        apiUrl: process.env.NEXT_PUBLIC_JITUI_API_URL,
      }}
      spec={platformSpec}
      connectors={[
        { id: 'gmail', name: 'Gmail', actions: ['GMAIL_SEND_EMAIL'] },
        { id: 'slack', name: 'Slack', actions: ['SLACK_SEND_MESSAGE'] },
      ]}
      accessibility={{
        enabled: true,
        presets: ['standard', 'high-contrast', 'dyslexia-friendly'],
        voiceInput: true,
        voiceOutput: true,
      }}
      memory={{ enabled: true, persistPreferences: true }}
    />
  );
}
```

**That's it.** ~20 lines of code to add a complete AI-powered, voice-controlled, accessible interface to any React application.

---

## Features

### 1. Voice-Controlled AI Assistant
- Natural language input via Web Speech API
- Text-to-speech responses via OpenAI TTS
- Works alongside traditional text chat

### 2. Adaptive UI
- AI understands user intent and adapts the interface accordingly
- Dynamic data fetching and display
- Seamless transitions between views

### 3. Accessibility Presets (WCAG 2.1 AA Compliant)
| Preset | Description |
|--------|-------------|
| **Standard** | Default interface |
| **High Contrast** | Black/yellow theme, 7:1 contrast ratio |
| **Large Text** | 150% font size, increased spacing |
| **Dyslexia Friendly** | OpenDyslexic-style fonts, cream background |
| **Motor Friendly** | 48px+ touch targets, voice navigation |
| **Focus Mode** | Minimal UI, one task at a time |

### 4. User Memory & Knowledge Graph
- Tracks user interaction patterns
- Builds a knowledge graph of entities, intents, and actions
- AI generates insights about user preferences
- Personalizes future interactions based on history

### 5. External Tool Connectors (MCP)
- **Gmail** - Send/read emails without leaving the app
- **Slack** - Send messages, read channels
- **Notion** - Create/read pages and databases
- **Google Calendar** - Manage events

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Voice     │  │    Chat     │  │   Adaptive UI       │  │
│  │   Input     │  │   Sidebar   │  │   Canvas            │  │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘  │
│         │                │                     │             │
│         └────────────────┴─────────────────────┘             │
│                          │                                   │
│                    ┌─────▼─────┐                            │
│                    │  Zustand  │  (State Management)        │
│                    │   Store   │                            │
│                    └─────┬─────┘                            │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   JitUI     │
                    │   Backend   │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
  ┌─────▼─────┐     ┌─────▼─────┐     ┌─────▼─────┐
  │    AI     │     │   Data    │     │    MCP    │
  │  Engine   │     │   APIs    │     │ Connectors│
  └───────────┘     └───────────┘     └───────────┘
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **State** | Zustand |
| **Voice** | Web Speech API (STT) + OpenAI TTS |
| **Charts** | Recharts |
| **Deployment** | Vercel |
| **External Tools** | Composio MCP |

---

## Demo Flow

1. **Open Dashboard** - See a standard e-commerce dashboard
2. **Click "AI Assistant"** - Open the voice/chat interface
3. **Say**: "Help me, I have trouble seeing"
4. **Watch**: UI transforms to high-contrast, large text mode
5. **Say**: "Show me pending orders"
6. **Watch**: AI displays a simplified orders view
7. **Say**: "Email the customer about order #1234"
8. **Watch**: AI drafts email, connects to Gmail, sends it
9. **Visit Knowledge Graph** - See your interaction patterns visualized

---

## Knowledge Graph

The system builds a knowledge graph from user interactions:

```
         ┌─────────┐
         │ "Show   │
         │ orders" │
         └────┬────┘
              │
    ┌─────────┼─────────┐
    │         │         │
┌───▼───┐ ┌───▼───┐ ┌───▼───┐
│ data  │ │orders │ │ week  │
│(action)│ │(entity)│ │(entity)│
└───────┘ └───────┘ └───────┘
```

**Nodes**: Intents, entities, actions, categories
**Edges**: Relationships between user queries and their components
**Weights**: Frequency of usage (higher = more common pattern)

This enables:
- Pattern recognition across sessions
- Personalized suggestions
- Understanding user workflows

---

## Accessibility Implementation

### WCAG 2.1 AA Compliance

| Criterion | Implementation |
|-----------|----------------|
| **1.4.3 Contrast** | Minimum 4.5:1, High Contrast mode 7:1+ |
| **1.4.4 Resize Text** | Up to 200% without loss of functionality |
| **2.1.1 Keyboard** | Full keyboard navigation support |
| **2.4.7 Focus Visible** | Clear focus indicators (4px outline) |
| **2.5.5 Target Size** | Motor-friendly mode: 48px minimum |

### Adaptive Modes

The AI can automatically suggest accessibility modes based on:
- User's explicit request ("I have trouble seeing")
- Interaction patterns (frequent zooming, slow interactions)
- Stored preferences from memory

---

## Environment Variables

Create a `.env.local` file:

```env
# Required
OPENAI_API_KEY=sk-...           # For TTS
NEXT_PUBLIC_JITUI_API_URL=...   # JitUI Backend URL

# Optional (for external tool connectors)
COMPOSIO_API_KEY=...            # For Gmail, Slack, etc.
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/aryanjain285/intuition-26.git

# Install dependencies
cd intuition-26
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

---

## Deployment

Deployed on **Vercel** with:
- Automatic deployments from GitHub
- Edge functions for API routes
- Serverless architecture

Live Demo: [https://jit-ui-aria.vercel.app](https://jit-ui-aria.vercel.app)

---

## Team

Built for **INTUition 2026** hackathon by the JitUI team.

---

## License

This project is submitted for INTUition 2026 hackathon evaluation.

---

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Shadcn/ui](https://ui.shadcn.com/) - UI components
- [Recharts](https://recharts.org/) - Charts
- [React Flow](https://reactflow.dev/) - Knowledge graph visualization
- [Composio](https://composio.dev/) - MCP tool connectors
