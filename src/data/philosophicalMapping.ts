import { PositionId, PhilosophicalPosition } from '@/types/philosophical';
import { VignetteId, OptionId } from '@/types/vignette';
import defaultMappingsJson from './default-mappings.json';

export const philosophicalPositions: Record<PositionId, PhilosophicalPosition> = {
  N1: {
    id: 'N1',
    name: 'Internalisme Moral',
    description: 'Le jugement moral implique nécessairement une motivation à agir. Si vous jugez vraiment que X est obligatoire, vous devez être motivé à faire X.',
    sepUrl: 'https://plato.stanford.edu/entries/reasons-internal-external/'
  },
  N2: {
    id: 'N2',
    name: 'Externalisme Moral',
    description: 'Les raisons morales peuvent exister indépendamment de votre motivation. On peut reconnaître une obligation sans être motivé à agir.',
    sepUrl: 'https://plato.stanford.edu/entries/reasons-internal-external/'
  },
  N3: {
    id: 'N3',
    name: 'Humeanisme',
    description: 'La raison est esclave des passions. Sans désir ou passion préexistante, la raison seule ne peut pas motiver l\'action.',
    sepUrl: 'https://plato.stanford.edu/entries/moral-motivation/'
  },
  N4: {
    id: 'N4',
    name: 'Kantisme / Rationalisme',
    description: 'La raison pratique est autonome et peut dicter l\'action indépendamment des désirs. Les impératifs rationnels ont un pouvoir motivateur intrinsèque.',
    sepUrl: 'https://plato.stanford.edu/entries/kant-moral/'
  },
  N5: {
    id: 'N5',
    name: 'Théorie Causale de l\'Action',
    description: 'Les raisons sont des causes mentales. Une action intentionnelle se produit quand les bonnes croyances et désirs causent le comportement.',
    sepUrl: 'https://plato.stanford.edu/entries/action/'
  },
  N6: {
    id: 'N6',
    name: 'Anti-Causalisme',
    description: 'L\'action intentionnelle nécessite une structure téléologique, pas seulement une chaîne causale. Les raisons ne sont pas de simples causes.',
    sepUrl: 'https://plato.stanford.edu/entries/action/'
  }
};

type ResponseKey = `${VignetteId}-${OptionId}`;

// Importer les mappings depuis le fichier JSON
// Vous pouvez éditer default-mappings.json avant le build pour personnaliser les mappings par défaut
export const responseToPositionMapping: Record<string, PositionId[]> = defaultMappingsJson as Record<string, PositionId[]>;

export const mapResponseToPositions = (
  vignetteId: VignetteId,
  optionId: OptionId
): PositionId[] => {
  const key: ResponseKey = `${vignetteId}-${optionId}`;
  return responseToPositionMapping[key] || [];
};
