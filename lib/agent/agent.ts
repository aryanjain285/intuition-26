/**
 * JitUI Agent - AI-powered interface orchestration
 *
 * This module handles the core AI agent logic for understanding user intent
 * and orchestrating appropriate interface responses.
 */

import { generateText } from 'ai';
import { google } from '@ai-sdk/google';
import type { PlatformSpec, AgentContext, AgentResponse, AccessibilityMode } from '@/types';
import { buildTools, getToolResults } from './tools';

export interface AgentOptions {
  maxSteps?: number;
  accessibilityMode?: AccessibilityMode;
  userId?: string;
  connectors?: {
    userId: string;
    toolkits: string[];
  };
}

/**
 * Build the system prompt for the AI agent
 */
function buildSystemPrompt(
  platformSpec: PlatformSpec,
  accessibilityMode: AccessibilityMode,
  _context: AgentContext
): string {
  const apiDocs = platformSpec.apiSpec.apis
    .map(api => `- ${api.id}: ${api.description} (${api.method} ${api.path})`)
    .join('\n');

  return `You are an intelligent accessibility-focused UI agent that helps users interact with applications.

## Your Capabilities
1. Fetch data using available API tools
2. Generate accessible, user-friendly responses
3. Adapt interfaces for users with different accessibility needs

## Current Accessibility Mode: ${accessibilityMode}
${accessibilityMode === 'visual' ? '- User has visual impairments. Use high contrast, large text.' : ''}
${accessibilityMode === 'motor' ? '- User has motor impairments. Minimize required interactions.' : ''}
${accessibilityMode === 'cognitive' ? '- User benefits from simplified interfaces. Keep it simple.' : ''}

## Available APIs
${apiDocs}

## Response Guidelines
- Be concise and helpful
- Prioritize accessibility in all responses
- Use the appropriate tools to fetch data when needed
- Always confirm actions before executing them`;
}

/**
 * Run the accessibility-focused AI agent
 */
export async function runAgent(
  platformSpec: PlatformSpec,
  query: string,
  context: AgentContext,
  options?: AgentOptions
): Promise<AgentResponse> {
  // Options for agent configuration
  const _maxSteps = options?.maxSteps || 5;

  // Detect accessibility mode from query if not specified
  let accessibilityMode = options?.accessibilityMode || context.accessibilityMode || 'standard';
  const detectedMode = detectAccessibilityMode(query);
  if (detectedMode) {
    accessibilityMode = detectedMode;
    console.log('[Agent] Detected accessibility mode:', accessibilityMode);
  }

  // Build tools from platform spec
  const tools = buildTools(platformSpec);
  console.log('[Agent] Available tools:', Object.keys(tools).length);

  // Build system prompt
  const systemPrompt = buildSystemPrompt(platformSpec, accessibilityMode, context);

  // Build conversation messages
  const messages = [
    ...context.conversationHistory.map(m => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
    { role: 'user' as const, content: query },
  ];

  console.log('[Agent] Processing query:', query);

  try {
    // Run agent with AI model and tools
    const result = await generateText({
      model: google('gemini-2.0-flash'),
      system: systemPrompt,
      messages,
      tools: tools as any,
      temperature: 0.3,
    });

    const text = result.text;

    // Log tool usage if any
    if (result.toolCalls && result.toolCalls.length > 0) {
      console.log('[Agent] Tool calls:', result.toolCalls.map((tc: any) => tc.toolName));
    }

    // Collect fetched data from tool executions
    const fetchedData = getToolResults();

    return {
      status: 'completed',
      reasoning: text || 'Request processed successfully',
      message: text || 'Here is your information.',
      fetchedData: Object.keys(fetchedData).length > 0 ? fetchedData : undefined,
    };

  } catch (error: any) {
    console.error('[Agent] Error:', error);
    return {
      status: 'completed',
      reasoning: 'An error occurred while processing your request.',
      message: 'Sorry, something went wrong. Please try again.',
    };
  }
}

/**
 * Detect accessibility mode from user query
 */
function detectAccessibilityMode(query: string): AccessibilityMode | null {
  const q = query.toLowerCase();

  // Visual impairment indicators
  if (q.includes('trouble seeing') || q.includes("can't see") || q.includes('blind') ||
      q.includes('vision') || q.includes('low vision') || q.includes('visually impaired')) {
    return 'visual';
  }

  // Motor impairment indicators
  if (q.includes('trouble clicking') || q.includes('motor') || q.includes('shaky') ||
      q.includes('tremor') || q.includes('difficult to click') || q.includes('parkinsons')) {
    return 'motor';
  }

  // Cognitive accessibility indicators
  if (q.includes('overwhelm') || q.includes('confus') || q.includes('simpl') ||
      q.includes('too much') || q.includes('cognitive') || q.includes('adhd') ||
      q.includes('focus') || q.includes('distract')) {
    return 'cognitive';
  }

  return null;
}
