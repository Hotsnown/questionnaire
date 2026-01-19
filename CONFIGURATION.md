# Configuration des Vignettes et Mappings

Ce guide explique comment personnaliser les vignettes, mappings, conflicts et relationships **avant le déploiement** de l'application.

## 📁 Fichiers de Configuration

Les fichiers JSON suivants dans `src/data/` contiennent la configuration par défaut de l'application:

```
src/data/
├── default-vignettes.json      # Les vignettes du questionnaire
├── default-mappings.json        # Mapping options → positions philosophiques
├── default-conflicts.json       # Conflits entre positions
└── default-relationships.json   # Relations support/attack entre positions
```

## 🎯 1. Vignettes (`default-vignettes.json`)

### Structure

```json
[
  {
    "id": "A",
    "title": "Le Mathématicien Froid",
    "test": "Test de Gettier (Épistémologie)",
    "situation": "Description de la situation...",
    "question": "La question posée à l'utilisateur",
    "options": [
      {
        "id": "1",
        "label": "Non",
        "text": "Explication de l'option Non"
      },
      {
        "id": "2",
        "label": "Oui",
        "text": "Explication de l'option Oui"
      }
    ],
    "variableIsolee": "Source de la connaissance"
  }
]
```

### Champs

- **id**: Identifiant unique (ex: "A", "B", "C", "MyVignette")
- **title**: Titre court de la vignette
- **test**: Type de test philosophique
- **situation**: Description narrative de la situation
- **question**: La question posée
- **options**: Array de 2+ options (chaque option a `id`, `label`, `text`)
- **variableIsolee**: La variable philosophique isolée

### Ajouter une Vignette

Ajoutez un nouvel objet à l'array:

```json
{
  "id": "E",
  "title": "Le Scientifique Sceptique",
  "test": "Problème de l'induction (Hume)",
  "situation": "Une scientifique observe 1000 cygnes blancs...",
  "question": "Peut-elle conclure que tous les cygnes sont blancs ?",
  "options": [
    {
      "id": "1",
      "label": "Non",
      "text": "L'induction ne permet jamais de certitude absolue..."
    },
    {
      "id": "2",
      "label": "Oui",
      "text": "Une observation répétée fournit une justification suffisante..."
    }
  ],
  "variableIsolee": "Justification des croyances"
}
```

## 🗺️ 2. Mappings (`default-mappings.json`)

### Structure

```json
{
  "A-1": ["N1"],
  "A-2": ["N2"],
  "B-1": ["N3", "N5"],
  "B-2": ["N4"]
}
```

### Format

- **Clé**: `{vignetteId}-{optionId}` (ex: "A-1" = Vignette A, Option 1)
- **Valeur**: Array de PositionIds (N1-N6)

### Positions Philosophiques Disponibles

| ID  | Nom | Description |
|-----|-----|-------------|
| N1  | Internalisme Moral | Le jugement moral implique nécessairement une motivation |
| N2  | Externalisme Moral | Les raisons morales existent indépendamment de la motivation |
| N3  | Humeanisme | La raison est esclave des passions |
| N4  | Kantisme / Rationalisme | La raison pratique est autonome |
| N5  | Théorie Causale de l'Action | Les raisons sont des causes mentales |
| N6  | Anti-Causalisme | L'action requiert une structure téléologique |

### Exemple

Si la vignette E option 1 correspond aux positions N1 et N5:

```json
{
  "E-1": ["N1", "N5"],
  "E-2": ["N2", "N6"]
}
```

## ⚔️ 3. Conflicts (`default-conflicts.json`)

### Structure

```json
[
  {
    "id": "humeanisme-externalisme",
    "positions": ["N3", "N2"],
    "name": "Humeanisme vs Externalisme",
    "explanation": "Explication du conflit...",
    "reference": "Hume, D. (1748). Enquiry Concerning Human Understanding",
    "sepUrl": "https://plato.stanford.edu/entries/compatibilism/"
  }
]
```

### Champs

- **id**: Identifiant unique en kebab-case
- **positions**: Array de exactement 2 PositionIds
- **name**: Nom court du conflit
- **explanation**: Explication détaillée du conflit
- **reference**: Référence bibliographique
- **sepUrl**: URL vers Stanford Encyclopedia of Philosophy (optionnel)

### Ajouter un Conflit

```json
{
  "id": "kantisme-humeanisme",
  "positions": ["N4", "N3"],
  "name": "Kant vs Hume sur la raison pratique",
  "explanation": "Le kantisme affirme que la raison peut motiver l'action par elle-même, tandis que le humeanisme soutient que seules les passions peuvent motiver.",
  "reference": "Kant, I. (1785). Groundwork of the Metaphysics of Morals",
  "sepUrl": "https://plato.stanford.edu/entries/kant-moral/"
}
```

## 🔗 4. Relationships (`default-relationships.json`)

### Structure

```json
[
  {
    "from": "N1",
    "to": "N5",
    "type": "support",
    "strength": 0.7
  },
  {
    "from": "N5",
    "to": "N1",
    "type": "attack",
    "strength": 0.4
  }
]
```

### Champs

- **from**: PositionId source (N1-N6)
- **to**: PositionId cible (N1-N6)
- **type**: "support" ou "attack"
- **strength**: Force de la relation (0.0 à 1.0)

### Types de Relations

- **support**: La position `from` soutient ou renforce `to`
- **attack**: La position `from` contredit ou affaiblit `to`

### Ajouter une Relationship

```json
{
  "from": "N2",
  "to": "N4",
  "type": "support",
  "strength": 0.85
}
```

## 🚀 Workflow de Configuration

### 1. Éditer les Fichiers JSON

```bash
# Ouvrir les fichiers dans votre éditeur
code src/data/default-vignettes.json
code src/data/default-mappings.json
code src/data/default-conflicts.json
code src/data/default-relationships.json
```

### 2. Valider la Syntaxe JSON

Assurez-vous que le JSON est valide:
- Pas de virgule après le dernier élément d'un array/object
- Guillemets doubles pour les chaînes
- Pas de commentaires (JSON strict)

Vous pouvez utiliser [JSONLint](https://jsonlint.com/) pour valider.

### 3. Tester Localement

```bash
# Lancer le serveur de dev
npm run dev

# Vérifier que les vignettes s'affichent correctement
# Ouvrir http://localhost:5173
```

### 4. Build et Déploiement

```bash
# Build de production
npm run build

# Preview local du build
npm run preview

# Déployer (selon la plateforme)
# Les fichiers JSON sont inclus dans le bundle
```

## ✅ Validation

### Vignettes
- ✓ Chaque vignette a un `id` unique
- ✓ Au moins 2 options par vignette
- ✓ Tous les champs requis sont présents

### Mappings
- ✓ Clés au format `{vignetteId}-{optionId}`
- ✓ Positions valides (N1-N6)
- ✓ Pas de doublons dans le même mapping

### Conflicts
- ✓ ID en kebab-case
- ✓ Exactement 2 positions
- ✓ Paires uniques (pas de doublon [A,B] et [B,A])

### Relationships
- ✓ Positions valides (N1-N6)
- ✓ Pas de self-loop (from ≠ to)
- ✓ Type = "support" ou "attack"
- ✓ Strength entre 0.0 et 1.0

## 🔧 Édition en Production

Une fois déployée, l'application permet aussi d'éditer la configuration via l'interface:

1. Appuyer sur **Ctrl+Shift+E** ou cliquer sur ⚙️
2. Utiliser les onglets: Vignettes | Mappings | Conflicts | Relationships
3. Les modifications sont sauvegardées dans localStorage du navigateur

**Note**: Les modifications en production n'affectent que le navigateur local. Pour déployer des changements globaux, modifiez les fichiers JSON et redéployez.

## 📤 Export/Import

### Exporter la Configuration Actuelle

Dans l'éditeur (Ctrl+Shift+E):
- **📦 Export Complet**: Télécharge toute la configuration (vignettes + mappings + conflicts + relationships)
- Sauvegardez ce JSON comme backup ou pour le réutiliser

### Importer une Configuration

1. Préparez un fichier JSON au format exporté
2. Dans l'éditeur: **📦 Import Complet**
3. Sélectionnez votre fichier JSON

## 🎨 Exemple Complet

Voir les fichiers par défaut dans `src/data/` pour des exemples complets de chaque type de configuration.

## 🆘 Dépannage

### Erreur "Cannot find module './default-vignettes.json'"

Vérifiez que le fichier existe bien dans `src/data/`.

### JSON invalide

Utilisez [JSONLint](https://jsonlint.com/) pour valider la syntaxe.

### Build échoue

```bash
# Nettoyer et réinstaller
rm -rf node_modules dist
npm install
npm run build
```

### Vignettes ne s'affichent pas

1. Vérifiez la console du navigateur (F12)
2. Vérifiez que `default-vignettes.json` n'est pas vide
3. Validez la structure JSON

## 📚 Resources

- [JSON Validator](https://jsonlint.com/)
- [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/)
- [Guide de déploiement](./DEPLOYMENT.md)
- [README principal](./README.md)
