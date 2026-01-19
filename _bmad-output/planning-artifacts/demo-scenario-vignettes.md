# Scénario de Démo - Les 4 Vignettes Philosophiques

**Date:** 2026-01-18
**Projet:** questionnaire
**Focus POC:** Débat sur la raison pratique

---

## Vue d'Ensemble

Ce document décrit le scénario de démonstration complet pour le POC initial du questionnaire philosophique, axé sur le débat de la raison pratique.

**Pipeline:**
1. **Input:** 4 vignettes narratives → Réponses utilisateur
2. **Processing:** Mapping réponses → Positions philosophiques
3. **Output:** Réseau dirigé de croyances + Détection d'incohérences

---

## Étape 1: Les Vignettes (L'Input)

Les 4 vignettes sont conçues pour isoler les variables clés du débat **sans jargon philosophique**.

### Vignette A: Le Mathématicien Froid
**Test:** Internalisme vs Externalisme (Williams / Nagel)

**Situation:**
> Sur une planète lointaine, une espèce très intelligente, les "Logicos", possède un livre sacré contenant des vérités indéniables. L'une de ces vérités est : "Il est impératif d'aider un Logico blessé". Xarg, un Logico, lit cette phrase. Il comprend parfaitement la grammaire et le sens des mots. Il est d'accord pour dire que la phrase est vraie. Cependant, il ne ressent absolument aucune envie d'aider le blessé devant lui et passe son chemin calmement.

**Question:** Selon vous, Xarg a-t-il vraiment compris que c'était un impératif ?

**Options:**
- **Option 1 (Non):** S'il avait vraiment compris que c'était un impératif, il aurait été motivé (au moins un peu) à agir.
- **Option 2 (Oui):** Il a compris l'impératif intellectuellement, mais cela n'a juste pas déclenché de désir chez lui.

**Variable isolée:** Internalisme du Jugement

**Mapping:**
- Option 1 → **Internalisme** (Lien nécessaire entre juger "je dois" et être motivé)
- Option 2 → **Externalisme** (On peut reconnaître une raison morale sans être motivé)

---

### Vignette B: Le Robot Mélomane
**Test:** Théorie Humienne vs Kantienne (Hume / Kant)

**Situation:**
> Un robot ultra-perfectionné, Alpha, est programmé pour deux choses : survivre et calculer des probabilités. Alpha n'a aucune programmation lui disant "aimer la musique". Un jour, Alpha calcule que s'il écoute du Mozart, sa batterie durera 2% plus longtemps (fait objectif). Il ne veut pas écouter de musique (il n'a pas de module de plaisir), mais il sait que cela sert son but de survie.

**Question:** Alpha a-t-il une "raison" d'écouter Mozart ?

**Options:**
- **Option 1 (Oui):** Le fait que la musique aide sa survie est une raison suffisante, peu importe ce qu'il "ressent" ou "veut" à l'instant T.
- **Option 2 (Non):** Si Alpha n'a pas de désir ou de passion préexistante pour la musique (ou pour l'efficacité), le calcul froid ne lui donne aucune raison de bouger.

**Variable isolée:** Source de la Normativité

**Mapping:**
- Option 1 → **Rationalisme / Kantisme** (La raison dicte l'action, impératif hypothétique dérivé d'une structure rationnelle)
- Option 2 → **Instrumentalisme Humien** (La raison est esclave des passions ; pas de désir = pas de raison)

---

### Vignette C: L'Assassin Nerveux
**Test:** Causes vs Raisons (Davidson vs Anscombe)

**Situation:**
> Léo veut tuer son oncle pour hériter. Il a un plan précis : tirer avec un fusil à midi. À 11h55, Léo est caché. Il pense très fort "Je vais le tuer". Cette pensée le rend tellement nerveux que sa main tremble, il glisse, son doigt appuie par accident sur la gâchette... et le coup part, tuant son oncle pile à midi.

**Question:** Léo a-t-il agi intentionnellement ?

**Options:**
- **Option 1 (Oui/Partiellement):** Il avait la croyance et le désir de le tuer, et ce désir a causé la mort. C'est une action.
- **Option 2 (Non):** Ce qui s'est passé est un accident physique, pas une action dirigée par sa volonté, même si le résultat est celui voulu.

**Variable isolée:** Chaînes Causales Déviantes

**Mapping:**
- Option 1 → **Théorie Causale de l'Action (Davidson)** (Les raisons sont des causes, même si la chaîne est bizarre)
- Option 2 → **Anti-Causalisme / Téléologie (Anscombe/Winch)** (L'action requiert une structure de sens, pas juste une causalité mécanique)

---

### Vignette D: Le Tyran Épanoui
**Test:** Eudaimonia (Aristote vs Modernes)

**Situation:**
> Maximus est un dictateur cruel. Il a éliminé tous ses ennemis, possède des richesses infinies et jouit d'une excellente santé. Il dort très bien la nuit, se sent puissant, joyeux et satisfait de sa vie jusqu'à sa mort paisible à 90 ans.

**Question:** Diriez-vous que Maximus a eu une vie "heureuse" (une vie réussie) ?

**Options:**
- **Option 1 (Oui):** Il a obtenu ce qu'il voulait et se sentait bien. C'est ça, le bonheur.
- **Option 2 (Non):** Sa vie était moralement défectueuse ; on ne peut pas parler de véritable épanouissement humain dans la cruauté.

**Variable isolée:** Objectivité du Bien

**Mapping:**
- Option 1 → **Subjectivisme / Hédonisme** (Le bonheur est un état psychologique)
- Option 2 → **Objectivisme Aristotélicien** (Le bonheur est Eudaimonia, une activité conforme à la vertu)

---

## Étape 2: Le Réseau Dirigé (L'Output)

Une fois les réponses collectées, le système construit un graphe avec nœuds (positions) et arêtes (implications/conflits).

### Les Nœuds (Positions)

| ID | Position | Description |
|----|----------|-------------|
| **N1** | Internalisme Moral | Le jugement motive |
| **N2** | Externalisme Moral | La raison est hors de nous |
| **N3** | Humeanisme | La raison est esclave des passions |
| **N4** | Kantisme/Rationalisme | La raison est autonome |
| **N5** | Théorie Causale | Raisons = Causes |
| **N6** | Anti-Causalisme | Raisons ≠ Causes |

### Les Arêtes (Implications et Conflits)

#### Axe de la Motivation

**Règles de mapping:**
- [Vignette A = Option 1] → Soutient **N1** (Internalisme)
- [Vignette B = Option 2] → Soutient **N3** (Humeanisme)

**Relation forte:**
- **N3 → N1** (Soutien fort)
  - Si seule la passion motive, alors un jugement moral (froid) ne peut pas motiver sans désir préexistant

#### Axe de l'Action

**Règles de mapping:**
- [Vignette C = Option 1] → Soutient **N5** (Théorie Causale)
- [Vignette C = Option 2] → Soutient **N6** (Anti-Causalisme)

**Conflit:**
- **N6 ⚔️ N5** (Attaque directe)

#### L'Incohérence "Kantienne" (Point de Rupture)

**Exemple de scénario incohérent:**

Un utilisateur répond:
- Vignette A: **Option 2** → Externalisme (N2)
- Vignette B: **Option 2** → Humeanisme (N3)

**Analyse du système:**
> ⚠️ **TENSION DÉTECTÉE:** Si vous êtes Humeaniste (N3), vous pensez que la raison est inerte sans passion. Or, si vous êtes Externaliste (N2), vous affirmez que des raisons morales existent indépendamment de nous.
>
> **Le conflit:** Comment des raisons externes (N2) peuvent-elles exister si la raison n'a pas de pouvoir moteur (N3) ?
>
> **Référence philosophique:** "The Argument from Queerness" (Mackie)

---

## Étape 3: Visualisation Finale

### Composants de l'Interface

**Nœud Central:**
- Sujet: "Pouvoir de la Raison"
- État: Rouge si conflit détecté

**Liens visuels:**
- **Entrée 1:** Vignette A → Lien Bleu vers "Externalisme"
- **Entrée 2:** Vignette B → Lien Bleu vers "Psychologie Humienne"

**Feedback utilisateur:**
- Lien rouge clignotant avec message:
  > 🚨 **INCOHÉRENCE DÉTECTÉE:** Comment une raison peut-elle être externe si elle ne peut pas motiver ?

### Référence Visuelle

L'interface doit ressembler au screenshot fourni avec:
- Graphe de positions (nœuds colorés)
- Liens directionnels (flèches)
- Zone détail latérale montrant:
  - Niveau de confiance (indice de cohérence)
  - Réponses associées
  - Explication du conflit

---

## Synthèse du Modèle de Données (POC)

```
Vignettes (4)
  ↓
Réponses Utilisateur (Options 1 ou 2 par vignette)
  ↓
Mapping vers Positions (N1-N6)
  ↓
Construction du Graphe (Nœuds + Arêtes)
  ↓
Analyse des Conflits (Règles logiques)
  ↓
Visualisation + Feedback
```

---

## Notes Techniques

**Algorithme de détection d'incohérences:**
1. Mapper chaque réponse → Position(s)
2. Construire le graphe dirigé avec relations (Soutien/Attaque)
3. Analyser les chemins contradictoires
4. Calculer un indice de cohérence
5. Générer feedback utilisateur ciblé

**Référence académique:** https://www.denizcemonduygu.com/philo/ (synthèse relations attaques/soutiens en histoire de la philo)
