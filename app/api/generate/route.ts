import { NextRequest, NextResponse } from 'next/server';
import type { PlatformSpec, AgentContext, AccessibilityMode } from '@/types';
import { runAgent } from '@/lib/agent/agent';
import { clearToolResults } from '@/lib/agent/tools';
import platformSpecData from '@/data/platform-spec.json';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, accessibilityMode, clientContext, userId, connectors } = body;

    console.log('[API] Generate request:', {
      query,
      accessibilityMode,
      userId: userId || 'default-user',
    });

    // Clear previous tool results
    clearToolResults();

    // Load platform spec
    const platformSpec: PlatformSpec = platformSpecData as PlatformSpec;

    // Build agent context
    const agentContext: AgentContext = {
      conversationHistory: [],
      availableData: {},
      accessibilityMode: accessibilityMode as AccessibilityMode,
    };

    // Run the agent
    const agentResponse = await runAgent(platformSpec, query, agentContext, {
      accessibilityMode: accessibilityMode as AccessibilityMode,
      maxSteps: 5,
      userId: userId || 'default-user',
      connectors: connectors ? {
        userId: userId || 'default-user',
        toolkits: connectors,
      } : undefined,
    });

    // Create workflow ID
    const workflowId = `wf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const response = {
      workflowId,
      step: 1,
      status: agentResponse.status,
      reasoning: agentResponse.reasoning,
      message: agentResponse.message,
      fetchedData: agentResponse.fetchedData,
    };

    console.log('[API] Response:', {
      workflowId,
      status: response.status,
      hasFetchedData: !!response.fetchedData,
    });

    return NextResponse.json(response, { headers: corsHeaders });

  } catch (error: any) {
    console.error('[API] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process request' },
      { status: 500, headers: corsHeaders }
    );
  }
}
