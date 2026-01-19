import { Node, Edge } from '@xyflow/react';
import { PositionId } from './philosophical';

export interface GraphNodeData extends Record<string, unknown> {
  positionId: PositionId;
  name: string;
  description: string;
  isSelected: boolean;
  hasConflict: boolean;
}

export type GraphNode = Node<GraphNodeData>;

export interface GraphEdgeData extends Record<string, unknown> {
  type: 'support' | 'attack';
  strength: number;
}

export type GraphEdge = Edge<GraphEdgeData>;

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
