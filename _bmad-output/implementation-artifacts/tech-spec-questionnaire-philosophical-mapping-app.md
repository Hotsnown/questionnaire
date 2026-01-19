---
title: 'Questionnaire - Application de Cartographie Philosophique Interactive'
slug: 'questionnaire-philosophical-mapping-app'
created: '2026-01-18'
status: 'ready-for-dev'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['React 18.3+', 'TypeScript', 'Vite 5+', '@xyflow/react', 'Zustand', 'CSS Modules', 'Framer Motion', 'vite-plugin-pwa', 'Vitest']
files_to_modify: []
code_patterns: ['Feature-based organization', 'TypeScript strict mode', 'Composition over inheritance', 'CSS Modules with BEM', 'Custom hooks for reusable logic', 'Colocated tests']
test_patterns: ['Vitest for unit tests', 'Testing Library for components', 'Colocated tests alongside components']
---

# Tech-Spec: Questionnaire - Application de Cartographie Philosophique Interactive

**Created:** 2026-01-18

## Overview

### Problem Statement

Les personnes intéressées par la philosophie s'auto-attribuent des positions philosophiques ("je suis kantien", "je suis utilitariste") sans comprendre leurs implications réelles ni détecter leurs contradictions logiques. Elles débattent de positions philosophiques sans cartographie claire de leurs croyances et sans conscience de leurs propres incohérences intellectuelles.

Les solutions existantes (quiz simplistes, cours académiques, forums de débat) n'offrent ni l'engagement nécessaire, ni la personnalisation, ni surtout un moyen simple d'identifier les crux (points de rupture logique) entre leurs propres croyances.

### Solution

Application web progressive (PWA) mobile-first construite avec React + Vite qui transforme l'exploration philosophique en expérience visuelle et interactive.

**Flux utilisateur:**
1. L'utilisateur répond à 4 vignettes narratives séquentielles sans jargon philosophique
2. Chaque réponse est mappée automatiquement vers des positions philosophiques (N1-N6: Internalisme, Externalisme, Humeanisme, Kantisme, Causalisme, Anti-causalisme)
3. Un graphe de croyances se construit progressivement (nœuds = positions, arêtes = relations de soutien/attaque)
4. L'algorithme détecte automatiquement les incohérences logiques dans les positions choisies
5. L'utilisateur explore le graphe final avec liens vers Stanford Encyclopedia of Philosophy pour investigation approfondie

**Esthétique distinctive:** Cosmic terminal / Deep space interface - fusion terminal hacker années 90 + grimoire alchimiste moderne (brutalisme, monospace, cyan/vert phosphore, glitch effects).

### Scope

**In Scope:**
- 4 vignettes narratives complètes avec contenu final:
  - Le Mathématicien Froid (test Internalisme vs Externalisme)
  - Le Robot Mélomane (test Humeanisme vs Kantisme)
  - L'Assassin Nerveux (test Causalisme vs Anti-causalisme)
  - Le Tyran Épanoui (test Subjectivisme vs Objectivisme Eudaimonia)
- Système de navigation séquentielle avec interaction swipe sur mobile
- **Système d'édition facile des vignettes** - Modification du contenu (titre, situation, question, options) avec sauvegarde et preview
- Algorithme de mapping réponses → positions philosophiques (N1-N6)
- Visualisation de graphe interactif avec react-flow (nœuds, arêtes directionnelles)
- **Recalcul automatique du graphe** lors de modification des vignettes ou mapping
- Détection automatique d'incohérences logiques (ex: conflit Externalisme + Humeanisme)
- Affichage visuel des conflits (rouge clignotant) avec explications textuelles
- Intégration liens Stanford Encyclopedia of Philosophy (SEP) cliquables
- Esthétique cosmic terminal complète:
  - Brutalisme (0px border-radius, lignes angulaires)
  - Typographie monospace (JetBrains Mono / Space Mono)
  - Palette: Noir obsidienne + Cyan/Vert phosphore + Orange ambre
  - Micro-animations glitch (pas de fade-ins)
  - Curseur bloc clignotant
  - Scanlines CRT subtiles
- Responsive design mobile-first (mobile, tablette, desktop)
- PWA avec offline support et installabilité
- Construction progressive du graphe (révélation après chaque vignette)

**Out of Scope:**
- Comptes utilisateur / authentification
- Sauvegarde persistante des profils (sessions uniquement)
- Export de graphe (PDF, PNG, formats externes)
- Boutons de partage social intégré
- Comparaison de profils entre utilisateurs
- Vignettes supplémentaires au-delà des 4 initiales
- Traduction multilingue (français uniquement pour POC)
- Toggle mode sombre/clair (dark mode uniquement)
- Analytics ou tracking de quelque nature
- Backend API ou base de données
- Features d'accessibilité avancées (screen readers, navigation clavier complète)
- Système de contribution communautaire

## Context for Development

### Codebase Patterns

**Projet Greenfield - Clean Slate Confirmé** - Aucun code existant. Structure complète à créer from scratch.

**Architecture React + Vite Moderne:**

Structure de projet recommandée:
```
questionnaire/
├── src/
│   ├── components/        # Composants réutilisables
│   │   ├── ui/           # Composants UI de base
│   │   └── layout/       # Layout components
│   ├── features/         # Features par domaine
│   │   ├── vignettes/    # Système de vignettes
│   │   ├── graph/        # Visualisation graphe
│   │   └── results/      # Résultats & exploration
│   ├── store/            # Zustand stores
│   ├── data/             # Données statiques (vignettes, mapping N1-N6)
│   ├── utils/            # Helpers & utilities
│   ├── hooks/            # Custom React hooks
│   ├── styles/           # Global styles & CSS variables
│   ├── types/            # TypeScript definitions
│   └── App.tsx           # Root component
├── public/               # Assets statiques & PWA icons
└── index.html
```

**Patterns et Conventions à Suivre:**
- **TypeScript strict mode** - Type safety maximale
- **Feature-based organization** - Grouper par domaine fonctionnel, pas par type technique
- **Composition over inheritance** - Composants réutilisables via composition
- **CSS Modules avec BEM** - Styles scopés, naming convention cohérent
- **Custom hooks** - Extraire la logique réutilisable
- **Zustand pour state minimal** - State global seulement quand nécessaire
- **Colocated tests** - Tests à côté des composants qu'ils testent

**Documents de référence disponibles:**
- `_bmad-output/planning-artifacts/product-brief-questionnaire-2026-01-18.md` - Vision produit complète
- `_bmad-output/planning-artifacts/prd.md` - Exigences détaillées
- `_bmad-output/planning-artifacts/ux-design-specification.md` - Spécifications UX
- `_bmad-output/planning-artifacts/style-guide-interface.md` - Guide esthétique cosmic terminal
- `_bmad-output/planning-artifacts/demo-scenario-vignettes.md` - Contenu complet des 4 vignettes avec mapping philosophique

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `_bmad-output/planning-artifacts/demo-scenario-vignettes.md` | Contenu exact des 4 vignettes + mapping complet réponses → positions (N1-N6) + règles de détection d'incohérences |
| `_bmad-output/planning-artifacts/style-guide-interface.md` | Spécifications esthétiques détaillées (cosmic terminal, brutalisme, palette couleurs, typographie, animations) |
| `_bmad-output/planning-artifacts/ux-design-specification.md` | Flux utilisateur, wireframes, interactions mobile-first |

### Technical Decisions

**Stack choisi (optimisé pour mobile-first PWA avec graphe interactif):**

1. **Framework:** React 18 avec Vite
   - Raison: Écosystème mature, excellent pour PWA, HMR ultra-rapide, bundle optimization native

2. **Visualisation de graphe:** react-flow
   - Raison: Librairie React-native pour graphes interactifs, personnalisable, performant sur mobile, gestion zoom/pan native

3. **State management:** Zustand
   - Raison: Simple, minimal boilerplate, performant, parfait pour flux séquentiel + exploration

4. **Styling:** CSS Modules + CSS Custom Properties
   - Raison: Contrôle total nécessaire pour esthétique cosmic terminal unique, scoped styles, pas de runtime overhead

5. **Animations:** Framer Motion
   - Raison: Glitch effects, transitions complexes, gestures pour swipe mobile

6. **PWA:** vite-plugin-pwa (Workbox)
   - Raison: Offline support, installabilité, intégration native Vite

7. **Déploiement:** Vercel ou Netlify
   - Raison: Static hosting optimisé, CI/CD automatique, edge network global

**Pas de backend requis** - Tout le logic côté client (mapping, détection d'incohérences).

## Implementation Plan

### Tasks

**Phase 1: Project Setup & Configuration**

- [ ] Task 1: Initialize Vite + React + TypeScript project
  - File: `package.json`
  - Action: Create with all dependencies (react, typescript, vite, @xyflow/react, zustand, framer-motion, vite-plugin-pwa, vitest)
  - Notes: Use `npm create vite@latest questionnaire -- --template react-ts` puis ajouter dépendances

- [ ] Task 2: Configure Vite
  - File: `vite.config.ts`
  - Action: Setup React plugin, PWA plugin avec manifest et workbox config, path aliases (@/ pour src/)
  - Notes: Configurer offline fallback sur index.html

- [ ] Task 3: Configure TypeScript
  - File: `tsconfig.json`
  - Action: Strict mode enabled, path aliases, types pour vitest et testing-library
  - Notes: `"strict": true, "noUncheckedIndexedAccess": true`

- [ ] Task 4: Setup Vitest
  - File: `vitest.config.ts`
  - Action: Configure avec jsdom environment, globals, setupFiles
  - File: `src/test/setup.ts`
  - Action: Setup testing-library, jest-dom matchers

- [ ] Task 5: Create project structure
  - Action: Créer tous les dossiers selon l'architecture définie
  - Folders: `src/components/{ui,layout}`, `src/features/{vignettes,graph,results}`, `src/{store,data,utils,hooks,styles,types}`

**Phase 2: Data Layer & Types**

- [ ] Task 6: Define TypeScript types
  - File: `src/types/vignette.ts`
  - Action: Définir types `Vignette`, `VignetteOption`, `VignetteResponse`
  - File: `src/types/philosophical.ts`
  - Action: Définir types `PhilosophicalPosition` (N1-N6), `PositionNode`, `Relationship`, `Conflict`
  - File: `src/types/graph.ts`
  - Action: Définir types pour react-flow: `GraphNode`, `GraphEdge`, `GraphData`

- [ ] Task 7: Create vignettes data
  - File: `src/data/vignettes.ts`
  - Action: Copier le contenu exact des 4 vignettes depuis `demo-scenario-vignettes.md`
  - Notes: Mathématicien Froid, Robot Mélomane, Assassin Nerveux, Tyran Épanoui avec options et textes complets

- [ ] Task 8: Create philosophical mapping rules
  - File: `src/data/philosophicalMapping.ts`
  - Action: Implémenter mapping réponses → positions (N1-N6) selon les règles documentées
  - Notes: Vignette A Option 1 → N1 (Internalisme), Option 2 → N2 (Externalisme), etc.

- [ ] Task 9: Create conflict detection rules
  - File: `src/data/conflictDetection.ts`
  - Action: Définir les relations de soutien/attaque entre positions
  - Notes: Exemple clé: N2 (Externalisme) + N3 (Humeanisme) = conflit "Argument from Queerness"

- [ ] Task 10: Create SEP links data
  - File: `src/data/sepLinks.ts`
  - Action: Mapper chaque position philosophique vers URL Stanford Encyclopedia
  - Notes: N1 → "https://plato.stanford.edu/entries/reasons-internal-external/", etc.

**Phase 3: Styling Foundation (Cosmic Terminal)**

- [ ] Task 11: Create CSS custom properties
  - File: `src/styles/variables.css`
  - Action: Définir toutes les variables du style guide cosmic terminal
  - Notes: Couleurs (noir obsidienne, cyan, vert phosphore, orange ambre), typographie (monospace, serif), spacing, borders

- [ ] Task 12: Setup global styles
  - File: `src/styles/globals.css`
  - Action: Reset CSS, body styling, font imports (JetBrains Mono / Space Mono), cursor bloc clignotant
  - Notes: `border-radius: 0` global, scanlines CRT effect sur body::before

- [ ] Task 13: Create animation utilities
  - File: `src/styles/animations.css`
  - Action: Keyframes pour glitch effects, pulse, scanlines animées
  - Notes: Pas de fade-ins, seulement apparitions instantanées ou glitch

**Phase 4: State Management**

- [ ] Task 14: Create Zustand store
  - File: `src/store/questionnaireStore.ts`
  - Action: État global pour progression (vignette courante, réponses, graphe construit, conflits détectés)
  - Notes: Actions: `setResponse`, `nextVignette`, `previousVignette`, `buildGraph`, `detectConflicts`, `reset`

- [ ] Task 14b: Extend store with editor mode
  - File: `src/store/questionnaireStore.ts`
  - Action: Ajouter état `editorMode` (boolean), `editingVignette` (id), actions `enterEditorMode`, `exitEditorMode`, `updateVignette`, `saveVignette`
  - Notes: Quand vignette sauvegardée, recalculer automatiquement le graphe si des réponses existent

**Phase 5: Utils & Hooks**

- [ ] Task 15: Create graph builder utility
  - File: `src/utils/graphBuilder.ts`
  - Action: Fonction qui prend les réponses et construit les nœuds/arêtes du graphe react-flow
  - Notes: Utiliser `philosophicalMapping.ts` et `conflictDetection.ts`

- [ ] Task 16: Create conflict analyzer utility
  - File: `src/utils/conflictAnalyzer.ts`
  - Action: Analyse les positions sélectionnées et retourne les conflits avec explications
  - Notes: Retourner array de `Conflict` avec positions impliquées, type, explication textuelle, lien SEP

- [ ] Task 17: Create vignette validator utility
  - File: `src/utils/vignetteValidator.ts`
  - Action: Valide la structure d'une vignette (champs requis, format, cohérence mapping)
  - Notes: Retourne errors array si invalide, utilisé avant sauvegarde

- [ ] Task 18: Create vignette persistence utility
  - File: `src/utils/vignettePersistence.ts`
  - Action: Sauvegarde/charge vignettes depuis localStorage (pour édition), export/import JSON
  - Notes: Format compatible avec `src/data/vignettes.ts`

- [ ] Task 19: Create swipe gesture hook
  - File: `src/hooks/useSwipeGesture.ts`
  - Action: Custom hook utilisant Framer Motion pour détecter swipe left/right sur mobile
  - Notes: Thresholds configurables, callbacks onSwipeLeft/onSwipeRight

- [ ] Task 20: Create graph navigation hook
  - File: `src/hooks/useGraphNavigation.ts`
  - Action: Hook pour gérer zoom/pan du graphe, center on node, highlight conflicts
  - Notes: Wrapper autour de react-flow hooks

**Phase 6: UI Components**

- [ ] Task 19: Create Button component
  - File: `src/components/ui/Button.tsx`
  - File: `src/components/ui/Button.module.css`
  - Action: Bouton avec variantes (primary, secondary, ghost) et états hover avec effet inverse/clignote
  - Notes: Styling cosmic terminal, 0px border-radius

- [ ] Task 20: Create Card component
  - File: `src/components/ui/Card.tsx`
  - File: `src/components/ui/Card.module.css`
  - Action: Container avec bordures fines techniques, fond sombre
  - Notes: Variantes pour vignettes vs graphe

- [ ] Task 21: Create GlitchText component
  - File: `src/components/ui/GlitchText.tsx`
  - File: `src/components/ui/GlitchText.module.css`
  - Action: Texte avec effet glitch animé (apparition ou permanent)
  - Notes: Utiliser Framer Motion + CSS animations

- [ ] Task 22: Create ProgressIndicator component
  - File: `src/components/ui/ProgressIndicator.tsx`
  - File: `src/components/ui/ProgressIndicator.module.css`
  - Action: Indicateur 1/4, 2/4, etc. pour progression vignettes
  - Notes: Style minimal, monospace

- [ ] Task 23: Create CosmicContainer layout
  - File: `src/components/layout/CosmicContainer.tsx`
  - File: `src/components/layout/CosmicContainer.module.css`
  - Action: Layout principal avec scanlines, fond noir, padding responsive
  - Notes: Mobile-first, max-width desktop

**Phase 7: Feature - Vignettes**

- [ ] Task 24: Create VignetteOption component
  - File: `src/features/vignettes/VignetteOption.tsx`
  - File: `src/features/vignettes/VignetteOption.module.css`
  - Action: Affichage d'une option de réponse, sélectionnable, état selected
  - Notes: Large touch target pour mobile, effet hover/active

- [ ] Task 25: Create VignetteCard component
  - File: `src/features/vignettes/VignetteCard.tsx`
  - File: `src/features/vignettes/VignetteCard.module.css`
  - Action: Affiche titre, situation, question, et liste des options
  - Notes: Texte lisible sur mobile, spacing généreux

- [ ] Task 26: Create VignetteSwiper component
  - File: `src/features/vignettes/VignetteSwiper.tsx`
  - File: `src/features/vignettes/VignetteSwiper.module.css`
  - Action: Container avec support swipe (useSwipeGesture), animations de transition entre vignettes
  - Notes: Utiliser Framer Motion AnimatePresence, direction left/right

- [ ] Task 27: Create VignetteFlow component
  - File: `src/features/vignettes/VignetteFlow.tsx`
  - Action: Orchestrateur du flux vignettes (lecture store, gestion navigation, sauvegarde réponses)
  - Notes: Affiche ProgressIndicator, VignetteSwiper, boutons navigation si besoin

- [ ] Task 27b: Create VignetteEditor component
  - File: `src/features/vignettes/VignetteEditor.tsx`
  - File: `src/features/vignettes/VignetteEditor.module.css`
  - Action: Formulaire d'édition pour modifier une vignette (titre, situation, question, 2 options avec labels)
  - Notes: Validation en temps réel, preview live, sauvegarde/annulation, style cosmic

- [ ] Task 27c: Create VignetteEditorPanel component
  - File: `src/features/vignettes/VignetteEditorPanel.tsx`
  - File: `src/features/vignettes/VignetteEditorPanel.module.css`
  - Action: Panel principal avec liste des vignettes + bouton éditer + preview
  - Notes: Sélection vignette à éditer, bouton "Mode Édition" accessible via combo clavier secrète

**Phase 8: Feature - Graph**

- [ ] Task 28: Create CustomNode component
  - File: `src/features/graph/CustomNode.tsx`
  - File: `src/features/graph/CustomNode.module.css`
  - Action: Nœud react-flow personnalisé pour positions philosophiques (N1-N6)
  - Notes: Affiche label, état selected, style cosmic (bordure cyan/vert)

- [ ] Task 29: Create CustomEdge component
  - File: `src/features/graph/CustomEdge.tsx`
  - File: `src/features/graph/CustomEdge.module.css`
  - Action: Arête react-flow personnalisée pour relations soutien (bleu) / attaque (rouge)
  - Notes: Flèches directionnelles, épaisseur variable selon force relation

- [ ] Task 30: Create ConflictIndicator component
  - File: `src/features/graph/ConflictIndicator.tsx`
  - File: `src/features/graph/ConflictIndicator.module.css`
  - Action: Overlay sur nœuds en conflit, animation clignotante rouge
  - Notes: Tooltip avec explication courte du conflit

- [ ] Task 31: Create PhilosophicalGraph component
  - File: `src/features/graph/PhilosophicalGraph.tsx`
  - File: `src/features/graph/PhilosophicalGraph.module.css`
  - Action: Wrapper react-flow avec CustomNode/CustomEdge, layout automatique, controls zoom/pan
  - Notes: Utiliser useGraphNavigation hook, mobile-optimized controls

- [ ] Task 32: Create GraphBuilder component
  - File: `src/features/graph/GraphBuilder.tsx`
  - Action: Composant qui écoute le store, appelle graphBuilder utility, passe data à PhilosophicalGraph
  - Notes: Révélation progressive si en mode "build", affichage final si mode "explore"

**Phase 9: Feature - Results**

- [ ] Task 33: Create ConflictExplanation component
  - File: `src/features/results/ConflictExplanation.tsx`
  - File: `src/features/results/ConflictExplanation.module.css`
  - Action: Panel détaillant un conflit sélectionné (positions impliquées, explication philosophique)
  - Notes: Accordéon ou modal, style cosmic

- [ ] Task 34: Create SEPLinks component
  - File: `src/features/results/SEPLinks.tsx`
  - File: `src/features/results/SEPLinks.module.css`
  - Action: Liste de liens cliquables vers Stanford Encyclopedia pour chaque position + conflits
  - Notes: Liens externes, icône externe, style cyber

- [ ] Task 35: Create ResultsView component
  - File: `src/features/results/ResultsView.tsx`
  - File: `src/features/results/ResultsView.module.css`
  - Action: Vue complète des résultats (GraphBuilder + ConflictExplanation + SEPLinks)
  - Notes: Layout responsive, graphe principal, sidebar détails sur desktop, tabs sur mobile

**Phase 10: App & Routing**

- [ ] Task 36: Create App component
  - File: `src/App.tsx`
  - File: `src/App.module.css`
  - Action: Router basique (intro → vignettes → results), gestion état global via store
  - Notes: Pas besoin de react-router pour MVP, simple state machine suffit

- [ ] Task 37: Create main entry point
  - File: `src/main.tsx`
  - Action: ReactDOM.render, import global styles, setup store provider si nécessaire
  - Notes: Strict mode enabled

- [ ] Task 38: Create index.html
  - File: `index.html`
  - Action: Template HTML avec meta PWA, titre, description
  - Notes: Meta viewport pour mobile, theme-color cosmic

**Phase 11: PWA Setup**

- [ ] Task 39: Create PWA manifest
  - File: `public/manifest.json`
  - Action: Définir nom, short_name, icons, theme_color, background_color, display standalone
  - Notes: Theme cosmic (noir + cyan)

- [ ] Task 40: Generate PWA icons
  - Files: `public/icons/icon-{72,96,128,144,152,192,384,512}.png`
  - Action: Créer icônes PWA multiples tailles avec design cosmic terminal minimal
  - Notes: Peut utiliser un générateur d'icônes ou design simple (lettre Q stylisée)

- [ ] Task 41: Configure service worker
  - File: `vite.config.ts` (PWA plugin config)
  - Action: Configurer stratégies de cache (précache app shell, runtime cache vignettes data)
  - Notes: Offline fallback sur index.html

**Phase 12: Testing**

- [ ] Task 42: Test philosophical mapping
  - File: `src/data/philosophicalMapping.test.ts`
  - Action: Vérifier que chaque combinaison réponses → positions donne le bon mapping
  - Notes: Tester les 16 combinaisons possibles (4 vignettes × 2 options)

- [ ] Task 43: Test conflict detection
  - File: `src/utils/conflictAnalyzer.test.ts`
  - Action: Tester détection du conflit Externalisme+Humeanisme et autres cas
  - Notes: Au moins 5 test cases (2 avec conflits, 3 sans conflits)

- [ ] Task 44: Test graph builder
  - File: `src/utils/graphBuilder.test.ts`
  - Action: Vérifier construction correcte des nœuds et arêtes depuis réponses
  - Notes: Mock responses, vérifier structure GraphData

- [ ] Task 45: Test VignetteSwiper
  - File: `src/features/vignettes/VignetteSwiper.test.tsx`
  - Action: Test navigation, swipe gestures, état selected
  - Notes: Mock useSwipeGesture hook, testing-library

- [ ] Task 46: Test questionnaireStore
  - File: `src/store/questionnaireStore.test.ts`
  - Action: Tester toutes les actions (setResponse, nextVignette, buildGraph, detectConflicts, reset)
  - Notes: Vérifier state transitions

- [ ] Task 46b: Test vignette editor functionality
  - File: `src/features/vignettes/VignetteEditor.test.tsx`
  - Action: Tester édition, validation, sauvegarde, annulation, preview
  - Notes: Mock vignettePersistence, vérifier que le store est mis à jour

- [ ] Task 46c: Test graph recalculation after edit
  - File: `src/utils/graphBuilder.test.ts` (ajouter test case)
  - Action: Vérifier que le graphe est recalculé correctement après modification d'une vignette
  - Notes: Simuler édition + sauvegarde, vérifier nouveau graphe

**Phase 13: Polish & Optimization**

- [ ] Task 47: Optimize bundle size
  - Action: Vérifier bundle analysis, code splitting si nécessaire, tree shaking
  - Notes: Target < 500kb initial bundle

- [ ] Task 48: Mobile testing & fixes
  - Action: Tester sur vrais devices mobile (iOS Safari, Android Chrome)
  - Notes: Vérifier swipe gestures, touch targets, performance graphe

- [ ] Task 49: Add loading states
  - Action: Skeletons ou spinners pour chargement graphe si nécessaire
  - Notes: Style cosmic (pas de spinners classiques, ASCII art ou glitch effect)

- [ ] Task 50: Final cosmic polish
  - Action: Ajuster animations, timing, effets glitch, scanlines intensity
  - Notes: Référer au style guide pour validation finale

### Acceptance Criteria

**AC1: Vignettes Functionality**
- [ ] Given l'utilisateur lance l'app, when il arrive sur la première vignette, then il voit le titre "Le Mathématicien Froid", la situation complète, la question, et 2 options claires

**AC2: Swipe Navigation**
- [ ] Given l'utilisateur est sur une vignette et a sélectionné une option, when il swipe left sur mobile, then il passe à la vignette suivante avec animation de transition

**AC3: Response Persistence**
- [ ] Given l'utilisateur a répondu à 2 vignettes, when il swipe right pour revenir en arrière, then ses réponses précédentes sont toujours sélectionnées

**AC4: Sequential Flow**
- [ ] Given l'utilisateur n'a pas sélectionné d'option, when il tente de passer à la vignette suivante, then le bouton "Suivant" est désactivé ou le swipe n'a pas d'effet

**AC5: Graph Construction**
- [ ] Given l'utilisateur a répondu aux 4 vignettes, when il arrive sur l'écran résultats, then le graphe affiche les 2-4 nœuds correspondant à ses positions philosophiques avec les arêtes correctes

**AC6: Philosophical Mapping Accuracy**
- [ ] Given l'utilisateur répond Option 1 à vignette A et Option 2 à vignette B, when le graphe est construit, then il contient le nœud N1 (Internalisme) et N3 (Humeanisme)

**AC7: Conflict Detection - Externalisme + Humeanisme**
- [ ] Given l'utilisateur sélectionne Externalisme (N2) et Humeanisme (N3), when le graphe est affiché, then un indicateur rouge clignotant apparaît sur les nœuds N2 et N3 avec l'explication du conflit "Argument from Queerness"

**AC8: No False Positives in Conflict Detection**
- [ ] Given l'utilisateur sélectionne Internalisme (N1) et Humeanisme (N3), when le graphe est affiché, then aucun conflit n'est détecté car ces positions sont compatibles (soutien mutuel)

**AC9: SEP Links Integration**
- [ ] Given l'utilisateur explore le graphe final, when il clique sur un nœud "Internalisme", then un lien vers la page Stanford Encyclopedia correspondante s'affiche et est cliquable

**AC10: SEP Links for Conflicts**
- [ ] Given un conflit est détecté, when l'utilisateur clique sur le conflit ou ouvre ConflictExplanation, then un lien vers l'article SEP pertinent (ex: "Moral Motivation") est disponible

**AC11: Cosmic Terminal Aesthetic - Colors**
- [ ] Given l'utilisateur navigue dans l'app, when il observe l'interface, then les couleurs respectent strictement la palette (noir obsidienne background, cyan/vert accents, orange highlights) sans coins arrondis

**AC12: Cosmic Terminal Aesthetic - Typography**
- [ ] Given du texte est affiché, when l'utilisateur lit, then le corps de texte utilise une police monospace (JetBrains Mono ou Space Mono) et les titres une police serif ou pixel

**AC13: Cosmic Terminal Aesthetic - Animations**
- [ ] Given un élément apparaît à l'écran, when l'animation se joue, then c'est soit instantané soit avec effet glitch (jamais de fade-in classique)

**AC14: Cosmic Terminal Aesthetic - Cursor**
- [ ] Given l'utilisateur interagit avec un champ de texte ou zone interactive, when le curseur est visible, then c'est un bloc clignotant style terminal (pas une ligne fine)

**AC15: Mobile-First Responsiveness**
- [ ] Given l'utilisateur accède sur mobile (viewport 375px), when il navigue, then toutes les vignettes, options, et le graphe sont parfaitement utilisables au pouce

**AC16: Tablet Responsiveness**
- [ ] Given l'utilisateur accède sur tablette (viewport 768px), when il explore le graphe, then le layout s'adapte avec plus d'espace pour le graphe et les détails côte à côte

**AC17: Desktop Responsiveness**
- [ ] Given l'utilisateur accède sur desktop (viewport 1920px), when il voit la vue résultats, then le graphe occupe ~70% de l'écran et le panel de détails (ConflictExplanation + SEPLinks) est en sidebar fixe

**AC18: Graph Interactivity - Zoom**
- [ ] Given l'utilisateur est sur l'écran résultats, when il utilise pinch-to-zoom (mobile) ou molette (desktop), then le graphe zoome/dézoome fluide avec limites raisonnables

**AC19: Graph Interactivity - Pan**
- [ ] Given le graphe est zoomé, when l'utilisateur drag sur le graphe, then il peut panner pour explorer toutes les zones

**AC20: Graph Interactivity - Node Click**
- [ ] Given l'utilisateur clique sur un nœud, when le nœud est sélectionné, then le panel ConflictExplanation affiche les détails de cette position avec lien SEP

**AC21: Progressive Graph Revelation (Optional Enhancement)**
- [ ] Given l'utilisateur répond aux vignettes une par une, when il termine chaque vignette, then le graphe commence à se construire progressivement (nœuds apparaissent au fur et à mesure)
- Note: Cette AC peut être déplacée en "nice to have" si complexe pour MVP

**AC22: PWA Installability**
- [ ] Given l'utilisateur visite l'app sur mobile Chrome/Safari, when les conditions PWA sont remplies, then le navigateur propose d'installer l'app sur l'écran d'accueil

**AC23: PWA Offline Support**
- [ ] Given l'utilisateur a visité l'app une fois, when il perd la connexion internet et recharge, then l'app se charge depuis le cache et reste fonctionnelle

**AC24: No Analytics/Tracking**
- [ ] Given l'utilisateur utilise l'app, when on inspecte le réseau, then aucune requête vers des services analytics (GA, Mixpanel, etc.) n'est émise

**AC25: Session-Only Persistence**
- [ ] Given l'utilisateur répond aux vignettes, when il rafraîchit la page, then ses réponses sont perdues (pas de localStorage/cookies sauf service worker cache)

**AC26: Performance - Initial Load**
- [ ] Given l'utilisateur charge l'app pour la première fois, when on mesure le temps de chargement, then le First Contentful Paint est < 1.5s sur connexion 3G

**AC27: Performance - Graph Rendering**
- [ ] Given l'utilisateur a un graphe avec 4-6 nœuds, when le graphe s'affiche, then le rendu est fluide (60fps) même sur mobile mid-range

**AC28: Edge Case - All Same Responses**
- [ ] Given l'utilisateur sélectionne toujours Option 1 pour toutes les vignettes, when le graphe est construit, then il affiche correctement toutes les positions correspondantes sans crash

**AC29: Edge Case - Back to First Vignette**
- [ ] Given l'utilisateur est sur la 4ème vignette, when il swipe right 3 fois, then il retourne à la 1ère vignette avec réponses préservées

**AC30: Error Handling - Missing Vignette Data**
- [ ] Given une vignette est mal configurée dans les data, when l'app tente de la charger, then un message d'erreur gracieux s'affiche (pas de crash complet)

**AC31: Editor Mode - Access**
- [ ] Given l'utilisateur utilise une combinaison clavier secrète (ex: Ctrl+Shift+E), when la combinaison est pressée, then le mode éditeur s'active et le panel d'édition des vignettes apparaît

**AC32: Editor Mode - Vignette Selection**
- [ ] Given l'utilisateur est en mode éditeur, when il sélectionne une vignette dans la liste, then le formulaire d'édition se remplit avec le contenu actuel de la vignette

**AC33: Editor Mode - Live Validation**
- [ ] Given l'utilisateur édite une vignette, when un champ requis est vide ou invalide, then une erreur de validation s'affiche en temps réel avant sauvegarde

**AC34: Editor Mode - Preview**
- [ ] Given l'utilisateur modifie le texte d'une vignette, when il tape dans le formulaire, then un preview live montre le rendu exact tel que l'utilisateur final le verra

**AC35: Editor Mode - Save Vignette**
- [ ] Given l'utilisateur a édité une vignette valide, when il clique sur "Sauvegarder", then la vignette est sauvegardée dans localStorage et le contenu de l'app est mis à jour immédiatement

**AC36: Editor Mode - Cancel Changes**
- [ ] Given l'utilisateur a fait des modifications non sauvegardées, when il clique sur "Annuler", then les modifications sont perdues et la vignette retourne à son état précédent

**AC37: Graph Recalculation After Edit**
- [ ] Given l'utilisateur a répondu aux vignettes et a un graphe construit, when il édite une vignette et sauvegarde, then le graphe est recalculé automatiquement avec les nouvelles données

**AC38: Graph Recalculation - Mapping Changes**
- [ ] Given l'utilisateur modifie le mapping philosophique d'une option (ex: Option 1 de vignette A passe de N1 à N2), when la modification est sauvegardée, then le graphe reflète immédiatement la nouvelle position philosophique

**AC39: Editor Mode - Export Vignettes**
- [ ] Given l'utilisateur est en mode éditeur, when il clique sur "Exporter", then un fichier JSON contenant toutes les vignettes éditées est téléchargé

**AC40: Editor Mode - Import Vignettes**
- [ ] Given l'utilisateur a un fichier JSON de vignettes, when il l'importe via le mode éditeur, then les vignettes sont validées puis chargées dans l'application

**AC41: Editor Mode - Persistence**
- [ ] Given l'utilisateur a édité des vignettes, when il recharge la page, then les vignettes éditées persistent (via localStorage) et l'app utilise la version éditée

**AC42: Editor Mode - Reset to Default**
- [ ] Given l'utilisateur a édité des vignettes, when il clique sur "Réinitialiser par défaut", then toutes les vignettes retournent au contenu original depuis `src/data/vignettes.ts`

## Additional Context

### Dependencies

**Core Dependencies:**
```json
{
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "typescript": "^5.5.0",
  "@xyflow/react": "^12.0.0",
  "zustand": "^4.5.0",
  "framer-motion": "^11.0.0"
}
```

**Dev Dependencies:**
```json
{
  "vite": "^5.4.0",
  "@vitejs/plugin-react": "^4.3.0",
  "vite-plugin-pwa": "^0.20.0",
  "vitest": "^2.0.0",
  "@testing-library/react": "^16.0.0",
  "@testing-library/jest-dom": "^6.5.0",
  "@types/react": "^18.3.0",
  "@types/react-dom": "^18.3.0"
}
```

**Rationale:**
- **@xyflow/react** (nouvelle version de react-flow) pour graphe interactif avec zoom/pan natif
- **Zustand** minimal state management sans boilerplate
- **Framer Motion** pour animations complexes et gestures swipe mobile
- **vite-plugin-pwa** pour PWA capabilities avec Workbox
- **Vitest** aligné avec Vite pour vitesse de test maximale

### Testing Strategy

**Approche:**
- **Unit tests** pour logique critique (mapping philosophique, détection conflits)
- **Component tests** pour interactions utilisateur (swipe, clicks, navigation)
- **Visual regression** non inclus dans MVP (peut être ajouté post-POC)

**Priorités de Test:**
1. **Logique métier critique:**
   - `utils/graphBuilder.test.ts` - Mapping réponses → positions (N1-N6)
   - `utils/conflictAnalyzer.test.ts` - Détection incohérences (ex: Externalisme + Humeanisme)
   - `data/philosophicalMapping.test.ts` - Validation règles de mapping

2. **Composants interactifs clés:**
   - `VignetteSwiper.test.tsx` - Navigation séquentielle et swipe
   - `PhilosophicalGraph.test.tsx` - Rendu graphe et interactions
   - `ConflictIndicator.test.tsx` - Affichage conflits

3. **Store:**
   - `questionnaireStore.test.ts` - State transitions et persistence

**Frameworks:**
- Vitest avec Testing Library
- Tests colocalisés avec composants
- Coverage minimum: 80% sur logique métier critique

### Notes

**Principes clés pour l'implémentation:**

1. **Mobile-First Absolu:** Toute interface doit être pensée mobile d'abord, desktop est bonus
2. **Pas de Tracking:** Aucun analytics, aucune collecte de données - principe fondamental du projet
3. **Esthétique Non-Négociable:** L'identité visuelle cosmic terminal est un différenciateur clé
4. **Contenu Final:** Utiliser le contenu exact des vignettes depuis `demo-scenario-vignettes.md`
5. **Mapping Rigoureux:** Suivre exactement les règles de mapping philosophique (N1-N6) documentées
6. **Édition Facile Critique:** Le système d'édition des vignettes est essentiel pour itérer rapidement sur le contenu et tester différentes formulations - c'est une feature POC prioritaire pour amélioration continue
