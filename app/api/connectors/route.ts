import { NextRequest, NextResponse } from 'next/server';
import {
  getToolkitsWithStatus,
  isComposioConfigured,
} from '@/lib/composio';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'default-user';

    if (!isComposioConfigured()) {
      return NextResponse.json(
        { error: 'Composio is not configured' },
        { status: 503, headers: corsHeaders }
      );
    }

    const toolkits = await getToolkitsWithStatus(userId);

    return NextResponse.json(
      {
        toolkits,
        total: toolkits.length,
        connected: toolkits.filter(t => t.isConnected).length,
      },
      { headers: corsHeaders }
    );
  } catch (error: any) {
    console.error('[Connectors API] Error listing toolkits:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to list connectors' },
      { status: 500, headers: corsHeaders }
    );
  }
}
