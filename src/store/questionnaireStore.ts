import { create } from 'zustand';
import { VignetteId, OptionId, ResponseMap, Vignette } from '@/types/vignette';
import { PositionId, MappingConfig, Relationship } from '@/types/philosophical';
import { GraphData } from '@/types/graph';
import { vignettes } from '@/data/vignettes';
import { responseToPositionMapping } from '@/data/philosophicalMapping';
import { relationships as defaultRelationships } from '@/data/conflictDetection';
import {
  loadMappingsFromLocalStorage,
  saveMappingsToLocalStorage,
  clearMappingsFromLocalStorage
} from '@/utils/mappingPersistence';
import {
  loadRelationshipsFromLocalStorage,
  saveRelationshipsToLocalStorage,
  clearRelationshipsFromLocalStorage
} from '@/utils/relationshipPersistence';

export type AppScreen = 'intro' | 'vignettes' | 'results';
export type EditorTab = 'vignettes' | 'mappings' | 'relationships';

interface QuestionnaireState {
  currentScreen: AppScreen;
  currentVignetteId: VignetteId;
  responses: ResponseMap;
  selectedPositions: PositionId[];
  graphData: GraphData | null;
  detectedConflicts: Relationship[];  // Attack relationships (conflicts)

  editorMode: boolean;
  editorTab: EditorTab;
  editingVignetteId: VignetteId | null;
  customVignettes: Vignette[];

  // Mappings state
  customMappings: MappingConfig | null;
  editingMappingId: string | null;

  // Relationships state (includes both support and attack/conflicts)
  customRelationships: Relationship[] | null;
  editingRelationshipId: string | null;

  setScreen: (screen: AppScreen) => void;
  setResponse: (vignetteId: VignetteId, optionId: OptionId) => void;
  nextVignette: () => void;
  previousVignette: () => void;
  setVignette: (vignetteId: VignetteId) => void;
  buildGraph: (positions: PositionId[]) => void;
  detectConflicts: (positions: PositionId[]) => void;
  reset: () => void;

  enterEditorMode: () => void;
  exitEditorMode: () => void;
  setEditorTab: (tab: EditorTab) => void;
  setEditingVignette: (vignetteId: VignetteId | null) => void;
  updateVignette: (vignette: Vignette) => void;
  saveVignette: (vignette: Vignette) => void;
  deleteVignette: (vignetteId: VignetteId) => void;
  resetVignettesToDefault: () => void;
  getActiveVignettes: () => Vignette[];

  // Mapping methods
  saveMapping: (vignetteId: VignetteId, optionId: OptionId, positions: PositionId[]) => void;
  deleteMapping: (vignetteId: VignetteId, optionId: OptionId) => void;
  resetMappings: () => void;
  getActiveMappings: () => MappingConfig;
  setEditingMapping: (id: string | null) => void;

  // Relationship methods (includes both support and attack/conflicts)
  saveRelationship: (relationship: Relationship) => void;
  deleteRelationship: (from: PositionId, to: PositionId) => void;
  resetRelationships: () => void;
  getActiveRelationships: () => Relationship[];
  getActiveConflicts: () => Relationship[];  // Returns attack relationships
  setEditingRelationship: (id: string | null) => void;

  // Recalculation
  recalculateResults: () => void;
}

// Load custom data from localStorage on initialization
const loadedCustomMappings = loadMappingsFromLocalStorage();
const loadedCustomRelationships = loadRelationshipsFromLocalStorage();

const initialState = {
  currentScreen: 'intro' as AppScreen,
  currentVignetteId: 'A' as VignetteId,
  responses: {} as ResponseMap,
  selectedPositions: [] as PositionId[],
  graphData: null,
  detectedConflicts: [],
  editorMode: false,
  editorTab: 'vignettes' as EditorTab,
  editingVignetteId: null,
  customVignettes: [],
  customMappings: loadedCustomMappings,
  editingMappingId: null,
  customRelationships: loadedCustomRelationships,
  editingRelationshipId: null,
};

export const useQuestionnaireStore = create<QuestionnaireState>((set, get) => ({
  ...initialState,

  setScreen: (screen) => set({ currentScreen: screen }),

  setResponse: (vignetteId, optionId) => {
    set((state) => ({
      responses: {
        ...state.responses,
        [vignetteId]: optionId,
      },
    }));

    // Recalculate positions using active mappings
    const mappings = get().getActiveMappings();
    const responses = { ...get().responses, [vignetteId]: optionId };
    const positions: PositionId[] = [];

    Object.entries(responses).forEach(([vid, oid]) => {
      const key = `${vid}-${oid}`;
      const mapped = mappings[key] || [];
      positions.push(...mapped);
    });

    const uniquePositions = Array.from(new Set(positions));
    set({ selectedPositions: uniquePositions });

    // Detect conflicts
    get().detectConflicts(uniquePositions);

    // Build graph
    get().buildGraph(uniquePositions);
  },

  nextVignette: () => {
    const currentId = get().currentVignetteId;
    const vignetteList = get().getActiveVignettes();
    const currentIndex = vignetteList.findIndex(v => v.id === currentId);

    if (currentIndex < vignetteList.length - 1) {
      const nextVignette = vignetteList[currentIndex + 1];
      if (nextVignette) {
        set({ currentVignetteId: nextVignette.id });
      }
    } else {
      set({ currentScreen: 'results' });
    }
  },

  previousVignette: () => {
    const currentId = get().currentVignetteId;
    const vignetteList = get().getActiveVignettes();
    const currentIndex = vignetteList.findIndex(v => v.id === currentId);

    if (currentIndex > 0) {
      const prevVignette = vignetteList[currentIndex - 1];
      if (prevVignette) {
        set({ currentVignetteId: prevVignette.id });
      }
    }
  },

  setVignette: (vignetteId) => set({ currentVignetteId: vignetteId }),

  buildGraph: (positions) => {
    const nodes = positions.map((posId, index) => ({
      id: posId,
      type: 'custom',
      position: { x: index * 200, y: 100 },
      data: {
        positionId: posId,
        name: posId,
        description: '',
        isSelected: true,
        hasConflict: false,
      },
    }));

    const edges: GraphData['edges'] = [];

    set({ graphData: { nodes, edges } });
  },

  detectConflicts: (positions: PositionId[]) => {
    const activeConflicts = get().getActiveConflicts();
    const detected: Relationship[] = [];

    for (const conflict of activeConflicts) {
      if (positions.includes(conflict.from) && positions.includes(conflict.to)) {
        detected.push(conflict);
      }
    }

    set({ detectedConflicts: detected });
  },

  reset: () => set(initialState),

  enterEditorMode: () => set({ editorMode: true }),

  exitEditorMode: () => set({
    editorMode: false,
    editingVignetteId: null,
    editingMappingId: null,
    editingRelationshipId: null,
  }),

  setEditorTab: (tab) => set({ editorTab: tab }),

  setEditingVignette: (vignetteId) => set({ editingVignetteId: vignetteId }),

  updateVignette: (vignette) => {
    set((state) => {
      const customIndex = state.customVignettes.findIndex(v => v.id === vignette.id);

      if (customIndex >= 0) {
        const updated = [...state.customVignettes];
        updated[customIndex] = vignette;
        return { customVignettes: updated };
      } else {
        return { customVignettes: [...state.customVignettes, vignette] };
      }
    });
  },

  saveVignette: (vignette) => {
    get().updateVignette(vignette);

    const responses = get().responses;
    const hasResponses = Object.keys(responses).length > 0;

    if (hasResponses) {
      const positions = get().selectedPositions;
      get().buildGraph(positions);
      get().detectConflicts(positions);
    }

    const saved = localStorage.getItem('customVignettes');
    const customVignettes = saved ? JSON.parse(saved) : [];
    const existingIndex = customVignettes.findIndex((v: Vignette) => v.id === vignette.id);

    if (existingIndex >= 0) {
      customVignettes[existingIndex] = vignette;
    } else {
      customVignettes.push(vignette);
    }

    localStorage.setItem('customVignettes', JSON.stringify(customVignettes));
  },

  deleteVignette: (vignetteId) => {
    // Remove from customVignettes state
    const currentCustomVignettes = get().customVignettes;
    const updatedCustomVignettes = currentCustomVignettes.filter(v => v.id !== vignetteId);
    set({ customVignettes: updatedCustomVignettes });

    // Update localStorage
    localStorage.setItem('customVignettes', JSON.stringify(updatedCustomVignettes));

    // Clear responses for this vignette
    const currentResponses = get().responses;
    const { [vignetteId]: _, ...remainingResponses } = currentResponses;
    set({ responses: remainingResponses });

    // Recalculate
    get().recalculateResults();
  },

  resetVignettesToDefault: () => {
    localStorage.removeItem('customVignettes');
    set({ customVignettes: [] });
  },

  getActiveVignettes: () => {
    const state = get();
    const customMap = new Map(state.customVignettes.map(v => [v.id, v]));

    return vignettes.map(v => customMap.get(v.id) || v);
  },

  // Mapping methods
  saveMapping: (vignetteId, optionId, positions) => {
    const key = `${vignetteId}-${optionId}`;
    const currentMappings = get().customMappings || {};

    const updatedMappings = {
      ...currentMappings,
      [key]: positions,
    };

    set({ customMappings: updatedMappings });
    saveMappingsToLocalStorage(updatedMappings);

    // Recalculate if there are responses
    get().recalculateResults();
  },

  deleteMapping: (vignetteId, optionId) => {
    const key = `${vignetteId}-${optionId}`;
    const currentMappings = get().customMappings || {};

    const { [key]: _, ...updatedMappings } = currentMappings;

    set({ customMappings: Object.keys(updatedMappings).length > 0 ? updatedMappings : null });
    saveMappingsToLocalStorage(updatedMappings);

    // Recalculate if there are responses
    get().recalculateResults();
  },

  resetMappings: () => {
    clearMappingsFromLocalStorage();
    set({ customMappings: null });
    get().recalculateResults();
  },

  getActiveMappings: () => {
    const state = get();
    return state.customMappings || responseToPositionMapping;
  },

  setEditingMapping: (id) => set({ editingMappingId: id }),

  // Relationship methods (includes both support and attack/conflicts)
  saveRelationship: (relationship) => {
    const currentRelationships = get().customRelationships || [];
    const existingIndex = currentRelationships.findIndex(
      r => r.from === relationship.from && r.to === relationship.to
    );

    let updatedRelationships: Relationship[];
    if (existingIndex >= 0) {
      updatedRelationships = [...currentRelationships];
      updatedRelationships[existingIndex] = relationship;
    } else {
      updatedRelationships = [...currentRelationships, relationship];
    }

    set({ customRelationships: updatedRelationships });
    saveRelationshipsToLocalStorage(updatedRelationships);

    // Recalculate if there are responses
    get().recalculateResults();
  },

  deleteRelationship: (from, to) => {
    const currentRelationships = get().customRelationships || [];
    const updatedRelationships = currentRelationships.filter(
      r => !(r.from === from && r.to === to)
    );

    set({ customRelationships: updatedRelationships });
    saveRelationshipsToLocalStorage(updatedRelationships);

    // Recalculate if there are responses
    get().recalculateResults();
  },

  resetRelationships: () => {
    clearRelationshipsFromLocalStorage();
    set({ customRelationships: null });
    get().recalculateResults();
  },

  getActiveRelationships: () => {
    const state = get();
    return state.customRelationships || defaultRelationships;
  },

  getActiveConflicts: () => {
    // Conflicts are just attack relationships
    const relationships = get().getActiveRelationships();
    return relationships.filter(r => r.type === 'attack');
  },

  setEditingRelationship: (id) => set({ editingRelationshipId: id }),

  // Recalculation
  recalculateResults: () => {
    const responses = get().responses;
    const hasResponses = Object.keys(responses).length > 0;

    if (hasResponses) {
      const mappings = get().getActiveMappings();
      const positions: PositionId[] = [];

      Object.entries(responses).forEach(([vid, oid]) => {
        const key = `${vid}-${oid}`;
        const mapped = mappings[key] || [];
        positions.push(...mapped);
      });

      const uniquePositions = Array.from(new Set(positions));
      set({ selectedPositions: uniquePositions });

      get().detectConflicts(uniquePositions);
      get().buildGraph(uniquePositions);
    }
  },
}));
