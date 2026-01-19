import { useCallback } from 'react';
import { useReactFlow } from '@xyflow/react';
import { PositionId } from '@/types/philosophical';

export const useGraphNavigation = () => {
  const reactFlow = useReactFlow();

  const centerOnNode = useCallback((nodeId: PositionId) => {
    const node = reactFlow.getNode(nodeId);
    if (node) {
      reactFlow.fitView({
        nodes: [node],
        duration: 500,
        padding: 0.5,
      });
    }
  }, [reactFlow]);

  const fitAll = useCallback(() => {
    reactFlow.fitView({
      duration: 500,
      padding: 0.2,
    });
  }, [reactFlow]);

  const zoomIn = useCallback(() => {
    reactFlow.zoomIn({ duration: 200 });
  }, [reactFlow]);

  const zoomOut = useCallback(() => {
    reactFlow.zoomOut({ duration: 200 });
  }, [reactFlow]);

  return {
    centerOnNode,
    fitAll,
    zoomIn,
    zoomOut,
  };
};
