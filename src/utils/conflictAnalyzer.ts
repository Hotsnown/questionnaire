import { PositionId, Conflict } from '@/types/philosophical';
import { detectConflicts } from '@/data/conflictDetection';

export const analyzeConflicts = (positions: PositionId[]): Conflict[] => {
  return detectConflicts(positions);
};

export const hasConflict = (positions: PositionId[]): boolean => {
  return analyzeConflicts(positions).length > 0;
};

export const getConflictExplanation = (conflict: Conflict): string => {
  return `${conflict.name}: ${conflict.explanation}`;
};
