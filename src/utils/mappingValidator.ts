import { PositionId, MappingConfig } from '@/types/philosophical';
import { VignetteId, OptionId } from '@/types/vignette';

const VALID_POSITION_IDS: PositionId[] = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];

export interface MappingValidationResult {
  valid: boolean;
  errors: string[];
}

export const validatePositionId = (positionId: string): boolean => {
  return VALID_POSITION_IDS.includes(positionId as PositionId);
};

export const validateResponseKey = (key: string): boolean => {
  const parts = key.split('-');
  if (parts.length !== 2) return false;

  const [vignetteId, optionId] = parts;
  // Simple validation - can be expanded with specific vignette/option IDs
  return vignetteId !== undefined && optionId !== undefined && vignetteId.length > 0 && optionId.length > 0;
};

export const validateMapping = (
  _vignetteId: VignetteId,
  _optionId: OptionId,
  positions: PositionId[]
): MappingValidationResult => {
  const errors: string[] = [];

  // Check positions array (can be empty)
  if (!Array.isArray(positions)) {
    errors.push('Les positions doivent être un tableau');
    return { valid: false, errors };
  }

  // Check for valid position IDs
  const invalidPositions = positions.filter(pos => !validatePositionId(pos));
  if (invalidPositions.length > 0) {
    errors.push(`Positions invalides: ${invalidPositions.join(', ')}`);
  }

  // Check for duplicates
  const uniquePositions = new Set(positions);
  if (uniquePositions.size !== positions.length) {
    errors.push('Pas de doublons autorisés dans les positions');
  }

  // Check array length (0-6 positions)
  if (positions.length > 6) {
    errors.push('Maximum 6 positions par option');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const validateMappingConfig = (config: MappingConfig): MappingValidationResult => {
  const errors: string[] = [];

  if (typeof config !== 'object' || config === null) {
    errors.push('La configuration doit être un objet');
    return { valid: false, errors };
  }

  for (const [key, positions] of Object.entries(config)) {
    // Validate key format
    if (!validateResponseKey(key)) {
      errors.push(`Clé invalide: ${key}`);
      continue;
    }

    // Validate positions array
    if (!Array.isArray(positions)) {
      errors.push(`Les positions pour ${key} doivent être un tableau`);
      continue;
    }

    // Validate each position
    const invalidPositions = positions.filter(pos => !validatePositionId(pos));
    if (invalidPositions.length > 0) {
      errors.push(`Positions invalides pour ${key}: ${invalidPositions.join(', ')}`);
    }

    // Check for duplicates
    const uniquePositions = new Set(positions);
    if (uniquePositions.size !== positions.length) {
      errors.push(`Doublons détectés pour ${key}`);
    }

    // Check length
    if (positions.length > 6) {
      errors.push(`Trop de positions pour ${key} (max 6)`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
