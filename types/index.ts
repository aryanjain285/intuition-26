// Core types for the accessibility agent

export interface JSONNode {
  type: string;
  props?: Record<string, any>;
  children?: (JSONNode | string)[];
  key?: string;
  show?: any;
  tier?: 1 | 2 | 3;
  generatedCode?: string;
  dependencies?: string[];
}

export interface AgentContext {
  workflowId?: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  availableData: Record<string, { path: string; type: string; fields?: string[]; count?: number }>;
  displayedComponent?: any;
  accessibilityMode?: AccessibilityMode;
}

export interface AgentResponse {
  status: 'completed' | 'needs_action' | 'needs_input';
  reasoning: string;
  tree?: JSONNode;
  actions?: Array<{
    actionType: 'api' | 'server-action';
    actionId: string;
    toolCallId: string;
    params: any;
    executionDetails: any;
  }>;
  transforms?: Record<string, string>;
  message?: string;
  nextPrompt?: string;
  fetchedData?: Record<string, any>; // Data fetched by tools during execution
}

export type AccessibilityMode = 'standard' | 'visual' | 'motor' | 'cognitive';

export type AdaptiveIntent =
  | 'increase_text'
  | 'increase_buttons'
  | 'high_contrast'
  | 'read_screen'
  | 'data_insights'
  | 'simplify'
  | 'focus'
  | null;

export interface AccessibilityPreferences {
  mode: AccessibilityMode;
  fontSize: 'medium' | 'large' | 'xlarge';
  highContrast: boolean;
  reducedMotion: boolean;
  voiceGuidance: boolean;
}

export interface ComponentMap {
  [key: string]: React.ComponentType<any>;
}

export interface PlatformSpec {
  apiSpec: {
    baseUrl: string;
    apis: Array<{
      id: string;
      name: string;
      description: string;
      method: string;
      path: string;
      parameters?: Record<string, any>;
    }>;
    serverActions: Array<{
      id: string;
      name: string;
      description: string;
      input?: {
        properties?: Record<string, any>;
        required?: string[];
      };
      serverAction?: {
        functionName: string;
        modulePath: string;
      };
    }>;
  };
  componentCatalog: {
    components: Record<string, {
      description?: string;
      props?: Record<string, any>;
      hasChildren?: boolean;
      zodSchemaCode?: string;
      examples?: string[];
    }>;
  };
  componentRegistry?: Record<string, any>;
}

export interface VoiceState {
  isListening: boolean;
  isSpeaking: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
}

export interface MetricsBadgeData {
  beforeCount: number;
  afterCount: number;
  reductionPercent: number;
}
