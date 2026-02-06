import { NextRequest, NextResponse } from 'next/server';
import {
  authorizeToolkit,
  waitForToolkitConnection,
  isToolkitConnected,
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

// POST - Start OAuth flow for a toolkit
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = 'default-user', toolkit } = body;

    if (!toolkit) {
      return NextResponse.json(
        { error: 'toolkit is required' },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!isComposioConfigured()) {
      return NextResponse.json(
        { error: 'Composio is not configured' },
        { status: 503, headers: corsHeaders }
      );
    }

    console.log(`[Connectors API] Authorizing toolkit ${toolkit} for user ${userId}`);

    const { redirectUrl } = await authorizeToolkit(userId, toolkit);

    return NextResponse.json(
      {
        success: true,
        redirectUrl,
        toolkit,
      },
      { headers: corsHeaders }
    );
  } catch (error: any) {
    console.error('[Connectors API] Error authorizing toolkit:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to authorize toolkit' },
      { status: 500, headers: corsHeaders }
    );
  }
}

// GET - Check connection status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'default-user';
    const toolkit = searchParams.get('toolkit');
    const wait = searchParams.get('wait') === 'true';
    const timeout = parseInt(searchParams.get('timeout') || '30000', 10);

    if (!toolkit) {
      return NextResponse.json(
        { error: 'toolkit is required' },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!isComposioConfigured()) {
      return NextResponse.json(
        { error: 'Composio is not configured' },
        { status: 503, headers: corsHeaders }
      );
    }

    if (wait) {
      const connected = await waitForToolkitConnection(userId, toolkit, timeout);
      return NextResponse.json(
        { connected, toolkit },
        { headers: corsHeaders }
      );
    }

    const connected = await isToolkitConnected(userId, toolkit);
    return NextResponse.json(
      { connected, toolkit },
      { headers: corsHeaders }
    );
  } catch (error: any) {
    console.error('[Connectors API] Error checking connection:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to check connection status' },
      { status: 500, headers: corsHeaders }
    );
  }
}
