import { Relationship, PositionId } from '@/types/philosophical';
import defaultRelationshipsJson from './default-relationships.json';

// Importer les relationships depuis le fichier JSON
// Vous pouvez éditer default-relationships.json avant le build pour personnaliser les relationships par défaut
export const relationships: Relationship[] = defaultRelationshipsJson as Relationship[];

// Detect conflicts by finding attack relationships where both positions are selected
export const detectConflicts = (selectedPositions: PositionId[], allRelationships: Relationship[] = relationships): Relationship[] => {
  const detectedConflicts: Relationship[] = [];

  // Filter for attack relationships
  const attackRelationships = allRelationships.filter(r => r.type === 'attack');

  for (const relationship of attackRelationships) {
    if (selectedPositions.includes(relationship.from) && selectedPositions.includes(relationship.to)) {
      detectedConflicts.push(relationship);
    }
  }

  return detectedConflicts;
};
