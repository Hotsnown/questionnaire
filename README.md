# Questionnaire Philosophique

Application web progressive (PWA) de cartographie philosophique interactive.

## Fonctionnalités

- 4 vignettes narratives pour explorer vos positions philosophiques
- Visualisation de graphe interactif des croyances
- Détection automatique des incohérences logiques
- Liens vers Stanford Encyclopedia of Philosophy
- Interface cosmic terminal (brutalisme + hacker aesthetic)
- Support PWA avec installation et offline
- Mobile-first responsive design

## Tech Stack

- React 18.3 + TypeScript
- Vite 5
- @xyflow/react (graphe interactif)
- Zustand (state management)
- Framer Motion (animations)
- CSS Modules
- Vitest (testing)

## Développement

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Preview du build
npm run preview

# Lancer les tests
npm test
```

## ⚙️ Configuration

L'application peut être configurée **avant le déploiement** en éditant des fichiers JSON:

```
src/data/
├── default-vignettes.json      # Les vignettes du questionnaire
├── default-mappings.json        # Mapping options → positions philosophiques
├── default-conflicts.json       # Conflits entre positions
└── default-relationships.json   # Relations support/attack entre positions
```

**Exemple - Ajouter une vignette:**

Éditez `src/data/default-vignettes.json`:
```json
{
  "id": "E",
  "title": "Nouvelle Vignette",
  "test": "Test philosophique",
  "situation": "Description...",
  "question": "Question ?",
  "options": [
    {"id": "1", "label": "Option A", "text": "..."},
    {"id": "2", "label": "Option B", "text": "..."}
  ],
  "variableIsolee": "Variable"
}
```

Puis ajoutez les mappings correspondants dans `default-mappings.json`:
```json
{
  "E-1": ["N1", "N3"],
  "E-2": ["N2", "N4"]
}
```

📖 **Guide complet:** Voir [CONFIGURATION.md](./CONFIGURATION.md) pour tous les détails.

### Édition en Production

L'application inclut aussi un **mode éditeur** accessible via:
- Raccourci clavier: **Ctrl+Shift+E**
- Bouton flottant: **⚙️**

Cet éditeur permet de modifier les vignettes, mappings, conflicts et relationships directement dans le navigateur (sauvegardé en localStorage).

## Structure du Projet

```
src/
├── components/       # Composants UI réutilisables
├── features/         # Features par domaine (vignettes, graph, results)
├── data/             # Données statiques (vignettes, mapping philosophique)
├── store/            # Zustand store
├── utils/            # Utilitaires
├── hooks/            # Custom React hooks
├── styles/           # Styles globaux et variables CSS
├── types/            # Définitions TypeScript
└── App.tsx           # Composant racine
```

## Esthétique

Interface cosmic terminal avec:
- Brutalisme (0px border-radius)
- Typographie monospace (JetBrains Mono)
- Palette: Noir obsidienne + Cyan/Vert phosphore
- Animations glitch
- Scanlines CRT

## 🚀 Déploiement

L'application peut être déployée **gratuitement** sur plusieurs plateformes:

### Déploiement Rapide (1 clic)

**Netlify** (Recommandé):
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

**Vercel**:
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Autres Options

- **GitHub Pages** - Workflow automatique inclus (`.github/workflows/deploy.yml`)
- **Cloudflare Pages** - Configuration incluse
- **Render** - Support Vite natif

📖 **Guide complet:** Voir [DEPLOYMENT.md](./DEPLOYMENT.md) pour les instructions détaillées.

### Configuration Déploiement

Tous les fichiers de configuration sont déjà inclus:
- `netlify.toml` - Configuration Netlify
- `vercel.json` - Configuration Vercel
- `.github/workflows/deploy.yml` - GitHub Actions pour GitHub Pages

## Licence

MIT
