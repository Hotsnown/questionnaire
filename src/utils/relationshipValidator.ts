import { PositionId, Relationship, RelationType } from '@/types/philosophical';

const VALID_POSITION_IDS: PositionId[] = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];
const VALID_RELATION_TYPES: RelationType[] = ['support', 'attack'];

export interface RelationshipValidationResult {
  valid: boolean;
  errors: string[];
}

export const validatePositionId = (positionId: string): boolean => {
  return VALID_POSITION_IDS.includes(positionId as PositionId);
};

export const validateRelationType = (type: string): boolean => {
  return VALID_RELATION_TYPES.includes(type as RelationType);
};

export const validateStrength = (strength: number): boolean => {
  return typeof strength === 'number' && strength >= 0.0 && strength <= 1.0;
};

export const validateRelationship = (
  relationship: Relationship,
  existingRelationships: Relationship[] = []
): RelationshipValidationResult => {
  const errors: string[] = [];

  // Validate from position
  if (!relationship.from) {
    errors.push('La position source est obligatoire');
  } else if (!validatePositionId(relationship.from)) {
    errors.push(`Position source invalide: ${relationship.from}`);
  }

  // Validate to position
  if (!relationship.to) {
    errors.push('La position cible est obligatoire');
  } else if (!validatePositionId(relationship.to)) {
    errors.push(`Position cible invalide: ${relationship.to}`);
  }

  // No self-loops
  if (relationship.from && relationship.to && relationship.from === relationship.to) {
    errors.push('Une position ne peut pas avoir de relation avec elle-même');
  }

  // Validate type
  if (!relationship.type) {
    errors.push('Le type de relation est obligatoire');
  } else if (!validateRelationType(relationship.type)) {
    errors.push(`Type de relation invalide: ${relationship.type} (doit être "support" ou "attack")`);
  }

  // Validate strength
  if (relationship.strength === undefined || relationship.strength === null) {
    errors.push('La force de la relation est obligatoire');
  } else if (!validateStrength(relationship.strength)) {
    errors.push('La force doit être un nombre entre 0.0 et 1.0');
  }

  // Check for duplicate pair (from -> to must be unique)
  if (relationship.from && relationship.to) {
    const duplicatePair = existingRelationships.find(r => {
      // Allow same relationship if it's the one being edited (based on object reference or other criteria)
      return r.from === relationship.from && r.to === relationship.to && r !== relationship;
    });

    if (duplicatePair) {
      errors.push(`Une relation de ${relationship.from} vers ${relationship.to} existe déjà`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const validateRelationshipArray = (relationships: Relationship[]): RelationshipValidationResult => {
  const errors: string[] = [];

  if (!Array.isArray(relationships)) {
    errors.push('Les relations doivent être un tableau');
    return { valid: false, errors };
  }

  // Validate each relationship individually
  relationships.forEach((relationship, index) => {
    const result = validateRelationship(relationship, relationships);
    if (!result.valid) {
      errors.push(`Relation ${index + 1} (${relationship.from} → ${relationship.to}): ${result.errors.join(', ')}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
};
