import { Vignette } from '@/types/vignette';
import defaultVignettesJson from './default-vignettes.json';

// Importer les vignettes depuis le fichier JSON
// Vous pouvez éditer default-vignettes.json avant le build pour personnaliser les vignettes par défaut
export const vignettes: Vignette[] = defaultVignettesJson as Vignette[];

export const getVignetteById = (id: string): Vignette | undefined => {
  return vignettes.find(v => v.id === id);
};

export const getNextVignetteId = (currentId: string): string | null => {
  const currentIndex = vignettes.findIndex(v => v.id === currentId);
  if (currentIndex === -1 || currentIndex === vignettes.length - 1) {
    return null;
  }
  return vignettes[currentIndex + 1]?.id ?? null;
};

export const getPreviousVignetteId = (currentId: string): string | null => {
  const currentIndex = vignettes.findIndex(v => v.id === currentId);
  if (currentIndex <= 0) {
    return null;
  }
  return vignettes[currentIndex - 1]?.id ?? null;
};
