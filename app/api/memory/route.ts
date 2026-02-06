import { NextRequest, NextResponse } from 'next/server';

// Import initial memory data
import initialMemory from '@/data/memory.json';

interface Interaction {
  id: string;
  query: string;
  category: string;
  entities: string[];
  timestamp: string;
  accessibilityMode: string;
  accessibilityPreset?: string;
  tree?: any;
  transforms?: Record<string, any>;
  fetchedData?: Record<string, any>;
}

interface MemoryData {
  interactions: Interaction[];
  insights: {
    userProfile: string | null;
    commonPatterns: string[];
    suggestions: string[];
    preferredWorkflows: string[];
    lastUpdated: string | null;
  };
  knowledgeGraph: {
    nodes: Array<{
      id: string;
      type: string;
      label: string;
      weight: number;
    }>;
    edges: Array<{
      source: string;
      target: string;
      weight: number;
    }>;
  };
}

// In-memory store (resets on cold start, fine for demo)
let memoryStore: MemoryData = {
  interactions: [...(initialMemory.interactions || [])],
  insights: {
    userProfile: initialMemory.insights?.userProfile || null,
    commonPatterns: initialMemory.insights?.commonPatterns || [],
    suggestions: initialMemory.insights?.suggestions || [],
    preferredWorkflows: initialMemory.insights?.preferredWorkflows || [],
    lastUpdated: initialMemory.insights?.lastUpdated || null,
  },
  knowledgeGraph: {
    nodes: [...(initialMemory.knowledgeGraph?.nodes || [])],
    edges: [...(initialMemory.knowledgeGraph?.edges || [])],
  },
};

// Read memory from in-memory store
async function readMemory(): Promise<MemoryData> {
  return memoryStore;
}

// Write memory to in-memory store
async function writeMemory(data: MemoryData): Promise<void> {
  memoryStore = data;
}

// Classify intent category
function classifyCategory(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('order') || q.includes('show') || q.includes('list') || q.includes('display')) return 'data';
  if (q.includes('email') || q.includes('send') || q.includes('mail') || q.includes('message')) return 'email';
  if (q.includes('help') || q.includes('trouble') || q.includes('seeing') || q.includes('bigger')) return 'accessibility';
  if (q.includes('chart') || q.includes('graph') || q.includes('analytics') || q.includes('report')) return 'analytics';
  if (q.includes('create') || q.includes('add') || q.includes('schedule')) return 'workflow';
  return 'other';
}

// Extract entities from query
function extractEntities(query: string): string[] {
  const entities: string[] = [];
  const q = query.toLowerCase();

  if (q.includes('order')) entities.push('orders');
  if (q.includes('product')) entities.push('products');
  if (q.includes('customer')) entities.push('customers');
  if (q.includes('email') || q.includes('mail')) entities.push('email');
  if (q.includes('chart') || q.includes('graph')) entities.push('visualization');
  if (q.includes('gmail')) entities.push('gmail');
  if (q.includes('slack')) entities.push('slack');

  const excludedWords = [
    'Show', 'Help', 'Send', 'Get', 'Create', 'Email', 'Can', 'Could', 'Would', 'Will',
    'Please', 'Want', 'Need', 'Make', 'Give', 'Take', 'Find', 'Search', 'Look', 'See',
    'What', 'When', 'Where', 'How', 'Why', 'Who', 'Which', 'That', 'This', 'The', 'And',
    'For', 'From', 'With', 'About', 'Into', 'Through', 'During', 'Before', 'After',
    'Above', 'Below', 'Between', 'Under', 'Again', 'Further', 'Then', 'Once', 'Here',
    'There', 'All', 'Each', 'Few', 'More', 'Most', 'Other', 'Some', 'Such', 'Only',
    'Own', 'Same', 'Than', 'Too', 'Very', 'Just', 'Also', 'Now', 'New', 'First', 'Last',
    'Long', 'Great', 'Little', 'Good', 'Bad', 'High', 'Low', 'Old', 'Young', 'Big', 'Small',
    'Recent', 'Week', 'Month', 'Year', 'Day', 'Today', 'Yesterday', 'Tomorrow',
  ];
  const names = query.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\b/g) || [];
  names.forEach(name => {
    if (!excludedWords.includes(name) && name.length > 2) {
      entities.push(name.toLowerCase());
    }
  });

  return [...new Set(entities)];
}

// Generate insights from interaction patterns (handled by JitUI backend in production)
async function generateInsights(interactions: Interaction[]): Promise<MemoryData['insights']> {
  if (interactions.length < 2) {
    return {
      userProfile: null,
      commonPatterns: [],
      suggestions: [],
      preferredWorkflows: [],
      lastUpdated: new Date().toISOString(),
    };
  }

  const recentInteractions = interactions.slice(-20);

  // Analyze patterns from interactions
  const categoryCounts: Record<string, number> = {};
  const presetCounts: Record<string, number> = {};

  recentInteractions.forEach(i => {
    categoryCounts[i.category] = (categoryCounts[i.category] || 0) + 1;
    if (i.accessibilityPreset) {
      presetCounts[i.accessibilityPreset] = (presetCounts[i.accessibilityPreset] || 0) + 1;
    }
  });

  const topCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => cat);

  const mostUsedPreset = Object.entries(presetCounts)
    .sort((a, b) => b[1] - a[1])[0];

  // Build user profile based on patterns
  let userProfile = 'Regular user exploring dashboard features.';
  if (mostUsedPreset) {
    const presetDescriptions: Record<string, string> = {
      'high-contrast': 'User with visual accessibility needs, prefers high contrast interfaces.',
      'large-text': 'User who benefits from larger text for readability.',
      'dyslexia-friendly': 'User with dyslexia-friendly preferences for improved reading.',
      'motor-friendly': 'User with motor accessibility needs, prefers larger touch targets.',
      'focus-mode': 'User who prefers minimal, focused interfaces.',
    };
    userProfile = presetDescriptions[mostUsedPreset[0]] || userProfile;
  }

  return {
    userProfile,
    commonPatterns: topCategories.map(cat => `Frequently uses ${cat} features`),
    suggestions: mostUsedPreset
      ? [`Consider defaulting to ${mostUsedPreset[0]} mode for this user`]
      : [],
    preferredWorkflows: topCategories.slice(0, 2),
    lastUpdated: new Date().toISOString(),
  };
}

// Update knowledge graph
function updateKnowledgeGraph(
  graph: MemoryData['knowledgeGraph'],
  interaction: Interaction
): MemoryData['knowledgeGraph'] {
  const { nodes, edges } = graph;

  const intentNodeId = `intent_${interaction.id}`;
  const existingIntentNode = nodes.find(n => n.label === interaction.query.slice(0, 30));

  if (existingIntentNode) {
    existingIntentNode.weight += 1;
  } else {
    nodes.push({
      id: intentNodeId,
      type: 'intent',
      label: interaction.query.slice(0, 30) + (interaction.query.length > 30 ? '...' : ''),
      weight: 1,
    });
  }

  const categoryNodeId = `category_${interaction.category}`;
  let categoryNode = nodes.find(n => n.id === categoryNodeId);
  if (!categoryNode) {
    categoryNode = { id: categoryNodeId, type: 'action', label: interaction.category, weight: 1 };
    nodes.push(categoryNode);
  } else {
    categoryNode.weight += 1;
  }

  const intentToCategoryEdge = edges.find(e =>
    (e.source === intentNodeId || e.source === existingIntentNode?.id) && e.target === categoryNodeId
  );
  if (!intentToCategoryEdge) {
    edges.push({
      source: existingIntentNode?.id || intentNodeId,
      target: categoryNodeId,
      weight: 1,
    });
  }

  interaction.entities.forEach(entity => {
    const entityNodeId = `entity_${entity}`;
    let entityNode = nodes.find(n => n.id === entityNodeId);
    if (!entityNode) {
      entityNode = { id: entityNodeId, type: 'entity', label: entity, weight: 1 };
      nodes.push(entityNode);
    } else {
      entityNode.weight += 1;
    }

    const intentToEntityEdge = edges.find(e =>
      (e.source === intentNodeId || e.source === existingIntentNode?.id) && e.target === entityNodeId
    );
    if (!intentToEntityEdge) {
      edges.push({
        source: existingIntentNode?.id || intentNodeId,
        target: entityNodeId,
        weight: 1,
      });
    }
  });

  if (nodes.length > 50) {
    const sortedNodes = [...nodes].sort((a, b) => b.weight - a.weight);
    const keepNodes = new Set(sortedNodes.slice(0, 50).map(n => n.id));
    graph.nodes = nodes.filter(n => keepNodes.has(n.id));
    graph.edges = edges.filter(e => keepNodes.has(e.source) && keepNodes.has(e.target));
  }

  return graph;
}

// GET - Retrieve memory and insights
export async function GET() {
  try {
    const memory = await readMemory();
    return NextResponse.json(memory);
  } catch (error) {
    console.error('[Memory API] GET error:', error);
    return NextResponse.json({ error: 'Failed to read memory' }, { status: 500 });
  }
}

// POST - Record new interaction and update insights
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, accessibilityMode = 'standard', accessibilityPreset, tree, transforms, fetchedData } = body;

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const memory = await readMemory();

    const interaction: Interaction = {
      id: `int_${Date.now()}`,
      query,
      category: classifyCategory(query),
      entities: extractEntities(query),
      timestamp: new Date().toISOString(),
      accessibilityMode,
      accessibilityPreset,
      tree,
      transforms,
      fetchedData,
    };

    memory.interactions.push(interaction);

    if (memory.interactions.length > 100) {
      memory.interactions = memory.interactions.slice(-100);
    }

    memory.knowledgeGraph = updateKnowledgeGraph(memory.knowledgeGraph, interaction);

    if (memory.interactions.length % 5 === 0 || memory.interactions.length <= 3) {
      memory.insights = await generateInsights(memory.interactions);
    }

    await writeMemory(memory);

    return NextResponse.json({
      success: true,
      interaction,
      insights: memory.insights,
      graphStats: {
        nodes: memory.knowledgeGraph.nodes.length,
        edges: memory.knowledgeGraph.edges.length,
      }
    });
  } catch (error) {
    console.error('[Memory API] POST error:', error);
    return NextResponse.json({ error: 'Failed to record interaction' }, { status: 500 });
  }
}

// DELETE - Clear memory
export async function DELETE() {
  try {
    const emptyMemory: MemoryData = {
      interactions: [],
      insights: {
        userProfile: null,
        commonPatterns: [],
        suggestions: [],
        preferredWorkflows: [],
        lastUpdated: null,
      },
      knowledgeGraph: {
        nodes: [],
        edges: [],
      },
    };

    await writeMemory(emptyMemory);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Memory API] DELETE error:', error);
    return NextResponse.json({ error: 'Failed to clear memory' }, { status: 500 });
  }
}
