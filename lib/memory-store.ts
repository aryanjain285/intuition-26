/**
 * Memory Store Utilities
 */

export function clearMemory() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('jitui-memory');
  }
}

export function recordInteraction(query: string, tree: any, accessibilityMode: string) {
  // Records interaction to local storage
  if (typeof window === 'undefined') return;

  const stored = localStorage.getItem('jitui-memory');
  const data = stored ? JSON.parse(stored) : { interactions: [] };

  data.interactions.push({
    id: `int_${Date.now()}`,
    query,
    timestamp: new Date().toISOString(),
    accessibilityMode,
  });

  localStorage.setItem('jitui-memory', JSON.stringify(data));
}
