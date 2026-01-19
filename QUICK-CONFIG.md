# ⚡ Configuration Rapide - 3 Étapes

Ce guide vous montre comment personnaliser les vignettes avant le déploiement en **3 minutes**.

---

## 📍 Étape 1: Éditez les Fichiers JSON

Les fichiers de configuration se trouvent dans `src/data/`:

```
src/data/
├── default-vignettes.json      ← Vos vignettes
├── default-mappings.json        ← Mappings options → positions
├── default-conflicts.json       ← Conflits philosophiques
└── default-relationships.json   ← Relations entre positions
```

### Ouvrir les fichiers

```bash
# Dans VS Code
code src/data/default-vignettes.json

# Ou dans n'importe quel éditeur de texte
notepad src/data/default-vignettes.json  # Windows
nano src/data/default-vignettes.json     # Linux/Mac
```

---

## 🎯 Étape 2: Personnalisez le Contenu

### Modifier une vignette existante

Éditez simplement le texte dans `default-vignettes.json`:

```json
{
  "id": "A",
  "title": "Mon Titre Personnalisé",  ← Changez ici
  "situation": "Ma situation...",      ← Et ici
  "question": "Ma question ?",         ← Et ici aussi
  ...
}
```

### Ajouter une nouvelle vignette

Ajoutez un nouvel objet à la fin de l'array dans `default-vignettes.json`:

```json
[
  { ... vignettes existantes ... },
  {
    "id": "E",
    "title": "Ma Nouvelle Vignette",
    "test": "Test philosophique personnalisé",
    "situation": "Description de la situation...",
    "question": "Votre question ?",
    "options": [
      {
        "id": "1",
        "label": "Option A",
        "text": "Explication de l'option A"
      },
      {
        "id": "2",
        "label": "Option B",
        "text": "Explication de l'option B"
      }
    ],
    "variableIsolee": "Votre variable isolée"
  }
]
```

**N'oubliez pas la virgule** avant le nouvel objet!

### Configurer les mappings

Dans `default-mappings.json`, associez chaque option à des positions philosophiques:

```json
{
  "A-1": ["N1"],        ← Vignette A, Option 1 → Position N1
  "A-2": ["N2"],        ← Vignette A, Option 2 → Position N2
  "E-1": ["N1", "N3"],  ← Votre nouvelle vignette!
  "E-2": ["N2", "N4"]
}
```

**Positions disponibles**: N1, N2, N3, N4, N5, N6

---

## ✅ Étape 3: Tester et Déployer

### Tester localement

```bash
# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:5173
# Vérifier que vos vignettes apparaissent
```

### Build et déployer

```bash
# Créer le build de production
npm run build

# Les fichiers JSON sont inclus dans le bundle
# Déployez sur Netlify/Vercel/GitHub Pages
```

---

## 🎨 Exemples Rapides

### Exemple 1: Changer le titre d'une vignette

**Avant:**
```json
"title": "Le Mathématicien Froid"
```

**Après:**
```json
"title": "Le Physicien Curieux"
```

### Exemple 2: Ajouter une 5e vignette

Dans `default-vignettes.json`, après la vignette D:

```json
  },  ← N'oubliez pas cette virgule après la vignette D!
  {
    "id": "E",
    "title": "Le Programmeur Éthique",
    "test": "Éthique de l'IA",
    "situation": "Un programmeur développe une IA capable de prendre des décisions morales...",
    "question": "L'IA peut-elle vraiment être morale ?",
    "options": [
      {
        "id": "1",
        "label": "Non",
        "text": "La moralité requiert une conscience et des émotions."
      },
      {
        "id": "2",
        "label": "Oui",
        "text": "Un système peut être moral s'il suit des principes éthiques cohérents."
      }
    ],
    "variableIsolee": "Nature de la moralité artificielle"
  }
]
```

Dans `default-mappings.json`:

```json
{
  "A-1": ["N1"],
  "A-2": ["N2"],
  ...
  "E-1": ["N5"],  ← Ajoutez ces deux lignes
  "E-2": ["N6"]
}
```

---

## 🔍 Validation JSON

**IMPORTANT**: JSON est très strict sur la syntaxe.

### Erreurs communes

❌ **Virgule en trop:**
```json
{
  "id": "A",
  "title": "Test",  ← Pas de virgule après le dernier champ!
}
```

✅ **Correct:**
```json
{
  "id": "A",
  "title": "Test"
}
```

❌ **Guillemets simples:**
```json
{'id': 'A'}  ← Utilisez des guillemets doubles!
```

✅ **Correct:**
```json
{"id": "A"}
```

### Outil de validation

Avant de déployer, validez votre JSON sur: https://jsonlint.com/

1. Copiez le contenu de votre fichier JSON
2. Collez dans JSONLint
3. Cliquez "Validate JSON"
4. Corrigez les erreurs s'il y en a

---

## 🆘 Problèmes Courants

### "Aucune vignette disponible"

**Cause**: Le fichier JSON est vide ou invalide.

**Solution**: Vérifiez que `default-vignettes.json` contient au moins une vignette.

### "Cannot find module './default-vignettes.json'"

**Cause**: Le fichier n'existe pas.

**Solution**: Créez le fichier dans `src/data/`.

### Le build échoue

**Cause**: JSON invalide.

**Solution**:
1. Validez sur https://jsonlint.com/
2. Vérifiez les virgules, guillemets, crochets

### Les mappings ne fonctionnent pas

**Cause**: Les clés ne correspondent pas aux IDs.

**Solution**: Vérifiez que les clés sont au format `{vignetteId}-{optionId}`.

Exemple: Si votre vignette a `"id": "E"` et l'option a `"id": "1"`, la clé doit être `"E-1"`.

---

## 📚 Documentation Complète

- **[CONFIGURATION.md](./CONFIGURATION.md)** - Guide détaillé avec tous les champs
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Instructions de déploiement
- **[README.md](./README.md)** - Aperçu général du projet

---

## 💡 Conseils Pro

1. **Sauvegardez vos JSON**: Avant de modifier, faites une copie de sauvegarde
2. **Testez localement**: Toujours tester avec `npm run dev` avant de déployer
3. **Validez systématiquement**: Utilisez JSONLint pour éviter les erreurs
4. **Versionnez vos changements**: Commitez vos modifications dans Git
5. **Éditeur avec support JSON**: VS Code, Sublime Text, etc. ont la coloration syntaxique

---

## 🎉 C'est Tout!

Vos vignettes personnalisées seront incluses dans le build et déployées automatiquement!

**Workflow complet:**
```bash
1. Éditez src/data/default-vignettes.json
2. Éditez src/data/default-mappings.json
3. npm run dev (tester)
4. npm run build (builder)
5. Déployez sur Netlify/Vercel/etc.
```
