import { NextResponse } from 'next/server';
import invoicesData from '@/data/invoices.json';

export async function GET() {
  return NextResponse.json(invoicesData);
}
