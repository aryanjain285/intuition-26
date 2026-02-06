import { NextResponse } from 'next/server';
import ordersData from '@/data/orders.json';

export async function GET() {
  return NextResponse.json(ordersData);
}
