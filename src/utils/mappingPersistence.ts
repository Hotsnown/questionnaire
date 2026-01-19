import { MappingConfig } from '@/types/philosophical';
import { validateMappingConfig } from './mappingValidator';

const STORAGE_KEY = 'customMappings';

export const saveMappingsToLocalStorage = (mappings: MappingConfig): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mappings));
  } catch (error) {
    console.error('Failed to save mappings to localStorage:', error);
  }
};

export const loadMappingsFromLocalStorage = (): MappingConfig | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as MappingConfig;
    const validation = validateMappingConfig(parsed);

    if (!validation.valid) {
      console.error('Invalid mappings in localStorage:', validation.errors);
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to load mappings from localStorage:', error);
    return null;
  }
};

export const clearMappingsFromLocalStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear mappings from localStorage:', error);
  }
};

export const exportMappingsToJSON = (mappings: MappingConfig): string => {
  return JSON.stringify(mappings, null, 2);
};

export const importMappingsFromJSON = (json: string): MappingConfig | null => {
  try {
    const parsed = JSON.parse(json) as MappingConfig;
    const validation = validateMappingConfig(parsed);

    if (!validation.valid) {
      throw new Error(`Invalid mappings: ${validation.errors.join(', ')}`);
    }

    return parsed;
  } catch (error) {
    console.error('Failed to import mappings:', error);
    throw error;
  }
};

export const downloadMappingsJSON = (mappings: MappingConfig, filename: string = 'mappings.json'): void => {
  const json = exportMappingsToJSON(mappings);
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
