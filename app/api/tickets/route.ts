import { NextResponse } from 'next/server';
import ticketsData from '@/data/tickets.json';

export async function GET() {
  return NextResponse.json(ticketsData);
}
