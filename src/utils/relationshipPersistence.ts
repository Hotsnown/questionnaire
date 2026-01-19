import { Relationship } from '@/types/philosophical';
import { validateRelationshipArray } from './relationshipValidator';

const STORAGE_KEY = 'customRelationships';

export const saveRelationshipsToLocalStorage = (relationships: Relationship[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(relationships));
  } catch (error) {
    console.error('Failed to save relationships to localStorage:', error);
  }
};

export const loadRelationshipsFromLocalStorage = (): Relationship[] | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as Relationship[];
    const validation = validateRelationshipArray(parsed);

    if (!validation.valid) {
      console.error('Invalid relationships in localStorage:', validation.errors);
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to load relationships from localStorage:', error);
    return null;
  }
};

export const clearRelationshipsFromLocalStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear relationships from localStorage:', error);
  }
};

export const exportRelationshipsToJSON = (relationships: Relationship[]): string => {
  return JSON.stringify(relationships, null, 2);
};

export const importRelationshipsFromJSON = (json: string): Relationship[] | null => {
  try {
    const parsed = JSON.parse(json) as Relationship[];
    const validation = validateRelationshipArray(parsed);

    if (!validation.valid) {
      throw new Error(`Invalid relationships: ${validation.errors.join(', ')}`);
    }

    return parsed;
  } catch (error) {
    console.error('Failed to import relationships:', error);
    throw error;
  }
};

export const downloadRelationshipsJSON = (relationships: Relationship[], filename: string = 'relationships.json'): void => {
  const json = exportRelationshipsToJSON(relationships);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
