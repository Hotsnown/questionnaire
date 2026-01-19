import { Vignette } from '@/types/vignette';

const STORAGE_KEY = 'customVignettes';

export const saveVignettesToStorage = (vignettes: Vignette[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vignettes));
  } catch (error) {
    console.error('Failed to save vignettes to storage:', error);
  }
};

export const loadVignettesFromStorage = (): Vignette[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Failed to load vignettes from storage:', error);
    return [];
  }
};

export const exportVignettesAsJSON = (vignettes: Vignette[]): string => {
  return JSON.stringify(vignettes, null, 2);
};

export const importVignettesFromJSON = (json: string): Vignette[] => {
  try {
    return JSON.parse(json);
  } catch (error) {
    console.error('Failed to import vignettes:', error);
    return [];
  }
};

export const downloadVignettesJSON = (vignettes: Vignette[], filename = 'vignettes.json'): void => {
  const json = exportVignettesAsJSON(vignettes);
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
