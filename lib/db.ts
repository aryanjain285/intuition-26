// Import JSON data directly (works on Vercel)
import ordersData from '@/data/orders.json';
import productsData from '@/data/products.json';
import customersData from '@/data/customers.json';
import ticketsData from '@/data/tickets.json';
import invoicesData from '@/data/invoices.json';
import campaignsData from '@/data/campaigns.json';
import metricsData from '@/data/metrics.json';

// In-memory store (resets on cold start, but fine for demo)
const dataStore: Record<string, any[]> = {
  orders: [...ordersData],
  products: [...productsData],
  customers: [...customersData],
  tickets: [...ticketsData],
  invoices: [...invoicesData],
  campaigns: [...campaignsData],
  metrics: [...(metricsData as any)],
};

export async function readDb(collection: string) {
  const data = dataStore[collection];
  if (!data) {
    console.warn(`[DB] Collection ${collection} not found, returning empty array.`);
    return [];
  }
  console.log(`[DB] Read ${data.length} items from ${collection}`);
  return data;
}

export async function writeDb(collection: string, data: any[]) {
  dataStore[collection] = data;
  console.log(`[DB] Wrote ${data.length} items to ${collection}`);
}

export async function getById(collection: string, id: string | number) {
  const items = await readDb(collection);
  return items.find((item: any) => item.id == id);
}

export async function insert(collection: string, item: any) {
  const items = await readDb(collection);
  const newItem = { id: Date.now(), ...item, createdAt: new Date().toISOString() };
  items.push(newItem);
  await writeDb(collection, items);
  return newItem;
}

export async function update(collection: string, id: string | number, updates: any) {
  const items = await readDb(collection);
  const index = items.findIndex((item: any) => item.id == id);
  if (index === -1) return null;

  items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
  await writeDb(collection, items);
  return items[index];
}

export async function remove(collection: string, id: string | number) {
  const items = await readDb(collection);
  const newItems = items.filter((item: any) => item.id != id);
  if (newItems.length === items.length) return false;
  await writeDb(collection, newItems);
  return true;
}
