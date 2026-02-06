'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  BackgroundVariant,
  MarkerType,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Link from 'next/link';
import {
  Brain,
  Sparkles,
  ArrowLeft,
  Zap,
  Target,
  Activity,
  Clock,
  Layers,
  Mail,
  Eye,
} from 'lucide-react';
import { clearMemory } from '@/lib/memory-store';

interface APIMemoryData {
  interactions: Array<{
    id: string;
    query: string;
    category: string;
    entities: string[];
    timestamp: string;
    accessibilityMode: string;
  }>;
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

interface Stats {
  totalInteractions: number;
  totalIntents: number;
  knowledgeNodes: number;
  todayInteractions: number;
}

const accentColor = '#F87171';

// Custom node colors based on type
const nodeColors: Record<string, { bg: string; border: string; text: string }> = {
  intent: { bg: '#FEE2E2', border: '#F87171', text: '#991B1B' },
  entity: { bg: '#DBEAFE', border: '#3B82F6', text: '#1E40AF' },
  action: { bg: '#D1FAE5', border: '#10B981', text: '#065F46' },
  connector: { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E' },
  ui: { bg: '#E9D5FF', border: '#A855F7', text: '#6B21A8' },
};

// Get icon for node type
function getNodeIcon(type: string) {
  switch (type) {
    case 'intent': return <Brain className="w-4 h-4" />;
    case 'entity': return <Layers className="w-4 h-4" />;
    case 'action': return <Zap className="w-4 h-4" />;
    case 'connector': return <Mail className="w-4 h-4" />;
    case 'ui': return <Eye className="w-4 h-4" />;
    default: return <Target className="w-4 h-4" />;
  }
}

// Custom node component
function CustomNode({ data }: { data: any }) {
  const colors = nodeColors[data.type] || nodeColors.intent;

  return (
    <div
      className="px-4 py-3 rounded-xl shadow-lg border-2 min-w-[140px] max-w-[200px] relative"
      style={{ backgroundColor: colors.bg, borderColor: colors.border }}
    >
      {/* Source handle (edges going out) */}
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: colors.border, width: 8, height: 8 }}
      />
      {/* Target handle (edges coming in) */}
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: colors.border, width: 8, height: 8 }}
      />
      <div className="flex items-center gap-2 mb-1">
        <div style={{ color: colors.border }}>{getNodeIcon(data.type)}</div>
        <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: colors.border }}>
          {data.type}
        </span>
      </div>
      <p className="text-sm font-medium truncate" style={{ color: colors.text }} title={data.label}>
        {data.label}
      </p>
      {data.weight > 1 && (
        <div className="mt-2 flex items-center gap-1">
          <Activity className="w-3 h-3" style={{ color: colors.border }} />
          <span className="text-xs" style={{ color: colors.text }}>
            {data.weight}x used
          </span>
        </div>
      )}
    </div>
  );
}

const nodeTypes = {
  custom: CustomNode,
};

export default function KnowledgeGraphPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState([] as Node[]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([] as Edge[]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [apiInsights, setApiInsights] = useState<APIMemoryData['insights'] | null>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  // Load knowledge graph data
  useEffect(() => {
    const loadGraph = async () => {
      try {
        const response = await fetch('/api/memory');
        if (response.ok) {
          const apiData: APIMemoryData = await response.json();
          setApiInsights(apiData.insights);

          const apiNodes = apiData.knowledgeGraph.nodes;
          const apiEdges = apiData.knowledgeGraph.edges;

          // Convert API nodes to React Flow nodes
          const flowNodes: Node[] = apiNodes.map((kn, index) => {
            const angle = (index / Math.max(apiNodes.length, 1)) * 2 * Math.PI;
            const radius = 200 + (kn.weight * 20);
            const typeOffset = {
              intent: 0,
              entity: 100,
              action: 200,
              connector: 300,
              ui: 400,
            }[kn.type] || 0;

            return {
              id: kn.id,
              type: 'custom',
              position: {
                x: 400 + Math.cos(angle + typeOffset * 0.01) * radius,
                y: 300 + Math.sin(angle + typeOffset * 0.01) * radius,
              },
              data: {
                label: kn.label,
                type: kn.type,
                weight: kn.weight,
              },
            };
          });

          // Convert API edges to React Flow edges
          const flowEdges: Edge[] = apiEdges.map((edge) => {
            const sourceNode = apiNodes.find(n => n.id === edge.source);
            return {
              id: `${edge.source}-${edge.target}`,
              source: edge.source,
              target: edge.target,
              animated: true,
              style: {
                stroke: sourceNode?.type === 'intent' ? accentColor : '#94A3B8',
                strokeWidth: Math.min(edge.weight || 1, 3),
              },
              markerEnd: {
                type: MarkerType.ArrowClosed,
                color: sourceNode?.type === 'intent' ? accentColor : '#94A3B8',
              },
            };
          });

          setNodes(flowNodes);
          setEdges(flowEdges);

          // Build stats
          const today = new Date().toDateString();
          const todayInteractions = apiData.interactions.filter(
            i => new Date(i.timestamp).toDateString() === today
          ).length;

          setStats({
            totalInteractions: apiData.interactions.length,
            totalIntents: new Set(apiData.interactions.map(i => i.query)).size,
            knowledgeNodes: apiNodes.length,
            todayInteractions,
          });
        }
      } catch (error) {
        console.error('[KnowledgeGraph] API fetch error:', error);
      }
    };

    loadGraph();
    const interval = setInterval(loadGraph, 5000);
    return () => clearInterval(interval);
  }, [setNodes, setEdges]);

  const onNodeClick = useCallback((_: any, node: Node) => {
    setSelectedNode(node);
  }, []);

  const isEmpty = nodes.length === 0;

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 flex-shrink-0">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/ai"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to ARIA
            </Link>
            <div className="h-6 w-px bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: accentColor }}>
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-800">Knowledge Graph</h1>
                <p className="text-xs text-slate-500">AI Learning & User Intent Mapping</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={async () => {
                clearMemory();
                try {
                  await fetch('/api/memory', { method: 'DELETE' });
                } catch {}
                window.location.reload();
              }}
              className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Clear Memory
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium">Live Updating</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-slate-200 flex-shrink-0 overflow-y-auto">
          <div className="p-5 space-y-6">
            {/* Stats Cards */}
            <div>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Learning Statistics
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <Activity className="w-4 h-4 text-blue-500 mb-1" />
                  <p className="text-xl font-bold text-slate-800">{stats?.totalInteractions || 0}</p>
                  <p className="text-[10px] text-slate-500">Interactions</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <Brain className="w-4 h-4 text-purple-500 mb-1" />
                  <p className="text-xl font-bold text-slate-800">{stats?.totalIntents || 0}</p>
                  <p className="text-[10px] text-slate-500">Unique Intents</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <Layers className="w-4 h-4 text-green-500 mb-1" />
                  <p className="text-xl font-bold text-slate-800">{stats?.knowledgeNodes || 0}</p>
                  <p className="text-[10px] text-slate-500">Nodes</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <Clock className="w-4 h-4 text-orange-500 mb-1" />
                  <p className="text-xl font-bold text-slate-800">{stats?.todayInteractions || 0}</p>
                  <p className="text-[10px] text-slate-500">Today</p>
                </div>
              </div>
            </div>

            {/* AI Insights */}
            {apiInsights?.userProfile && (
              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" style={{ color: accentColor }} />
                  AI Insights
                </h3>
                <div className="p-3 bg-gradient-to-br from-red-50 to-orange-50 rounded-lg border border-red-100">
                  <p className="text-xs text-slate-700 mb-2">{apiInsights.userProfile}</p>
                  {apiInsights.commonPatterns.length > 0 && (
                    <div className="mt-2">
                      <p className="text-[10px] font-semibold text-slate-500 mb-1">Patterns:</p>
                      <ul className="space-y-0.5">
                        {apiInsights.commonPatterns.slice(0, 2).map((pattern, i) => (
                          <li key={i} className="text-[10px] text-slate-600 flex items-start gap-1">
                            <span className="text-green-500">•</span>
                            {pattern}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Selected Node */}
            {selectedNode && (
              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Selected Node
                </h3>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    {getNodeIcon(selectedNode.data.type as string)}
                    <span className="text-xs font-semibold uppercase text-slate-500">
                      {selectedNode.data.type as string}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">{selectedNode.data.label as string}</p>
                  <p className="text-xs text-slate-500 mt-1">Weight: {selectedNode.data.weight as number}x</p>
                </div>
              </div>
            )}

            {/* Legend */}
            <div>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Node Types
              </h3>
              <div className="space-y-1.5">
                {Object.entries(nodeColors).map(([type, colors]) => (
                  <div key={type} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: colors.bg, border: `2px solid ${colors.border}` }}
                    />
                    <span className="text-xs text-slate-600 capitalize">{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Graph Area */}
        <main className="flex-1 relative">
          {isEmpty ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Brain className="w-8 h-8 text-slate-400" />
              </div>
              <h2 className="text-lg font-semibold text-slate-800 mb-2">No Knowledge Yet</h2>
              <p className="text-sm text-slate-500 mb-6 max-w-sm">
                Start interacting with ARIA to build your knowledge graph.
              </p>
              <Link
                href="/ai"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium text-sm transition-all hover:scale-105"
                style={{ background: accentColor }}
              >
                <Sparkles className="w-4 h-4" />
                Start Interacting with ARIA
              </Link>

              <div className="mt-10 text-left max-w-md">
                <h3 className="text-xs font-semibold text-slate-700 mb-3">How it works:</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0">1</div>
                    <p className="text-xs text-slate-600">You make requests like &quot;Show me my orders&quot;</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
                    <p className="text-xs text-slate-600">ARIA extracts entities and categorizes actions</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold flex-shrink-0">3</div>
                    <p className="text-xs text-slate-600">Knowledge graph grows and personalizes over time</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onNodeClick={onNodeClick}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={{ padding: 0.2 }}
              minZoom={0.1}
              maxZoom={2}
            >
              <Controls />
              <MiniMap
                nodeColor={(node) => nodeColors[node.data?.type as string]?.border || '#94A3B8'}
                maskColor="rgba(0,0,0,0.1)"
              />
              <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
            </ReactFlow>
          )}
        </main>
      </div>
    </div>
  );
}
