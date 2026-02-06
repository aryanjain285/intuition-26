import { NextResponse } from 'next/server';
import campaignsData from '@/data/campaigns.json';

export async function GET() {
  return NextResponse.json(campaignsData);
}
