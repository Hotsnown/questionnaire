import { ResponseMap } from '@/types/vignette';
import { PositionId } from '@/types/philosophical';
import { GraphData } from '@/types/graph';
import { mapResponseToPositions, philosophicalPositions } from '@/data/philosophicalMapping';
import { relationships } from '@/data/conflictDetection';

export const buildGraphFromResponses = (responses: ResponseMap): GraphData => {
  const allPositions: PositionId[] = [];

  Object.entries(responses).forEach(([vignetteId, optionId]) => {
    if (optionId) {
      const positions = mapResponseToPositions(vignetteId as any, optionId);
      allPositions.push(...positions);
    }
  });

  const uniquePositions = Array.from(new Set(allPositions));

  const nodes = uniquePositions.map((posId, index) => {
    const position = philosophicalPositions[posId];
    return {
      id: posId,
      type: 'custom',
      position: {
        x: 100 + (index % 3) * 250,
        y: 100 + Math.floor(index / 3) * 200,
      },
      data: {
        positionId: posId,
        name: position?.name || posId,
        description: position?.description || '',
        isSelected: true,
        hasConflict: false,
      },
    };
  });

  const edges = relationships
    .filter((rel) => uniquePositions.includes(rel.from) && uniquePositions.includes(rel.to))
    .map((rel) => ({
      id: `${rel.from}-${rel.to}`,
      source: rel.from,
      target: rel.to,
      type: 'custom',
      data: {
        type: rel.type,
        strength: rel.strength,
      },
      animated: rel.type === 'attack',
    }));

  return { nodes, edges };
};
