import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { GraphData } from '@/types/graph';
import { CustomNode } from './CustomNode';
import { CustomEdge } from './CustomEdge';
import styles from './PhilosophicalGraph.module.css';

const nodeTypes = {
  custom: CustomNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

interface PhilosophicalGraphProps {
  graphData: GraphData | null;
}

const PhilosophicalGraphInner = ({ graphData }: PhilosophicalGraphProps) => {
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);

  useEffect(() => {
    if (graphData) {
      setNodes(graphData.nodes);
      setEdges(graphData.edges);
    }
  }, [graphData, setNodes, setEdges]);

  const onInit = useCallback(() => {
    console.log('Graph initialized');
  }, []);

  return (
    <div className={styles.container}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onInit={onInit}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        attributionPosition="bottom-right"
        className={styles.flow}
      >
        <Background color="var(--color-hacker-cyan)" gap={16} />
        <Controls className={styles.controls} />
        <MiniMap
          className={styles.minimap}
          nodeColor="var(--color-hacker-cyan)"
        />
      </ReactFlow>
    </div>
  );
};

export const PhilosophicalGraph = (props: PhilosophicalGraphProps) => {
  return (
    <ReactFlowProvider>
      <PhilosophicalGraphInner {...props} />
    </ReactFlowProvider>
  );
};
