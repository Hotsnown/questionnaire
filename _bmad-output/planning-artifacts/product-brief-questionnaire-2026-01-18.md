---
stepsCompleted: [1, 2, 3, 4, 5]
inputDocuments:
  - "style-guide-interface.md"
  - "demo-scenario-vignettes.md"
  - "bmm-workflow-status.yaml"
date: 2026-01-18
author: Pierre
project: questionnaire
---

# Product Brief: questionnaire

<!-- Content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

**Questionnaire** est un outil de cartographie philosophique personnalisée qui révèle les positions intellectuelles d'un individu et leurs incohérences logiques à travers des vignettes narratives de philosophie expérimentale. Destiné aux diplômés de l'enseignement supérieur et aux curieux intellectuels, le produit transforme l'exploration philosophique abstraite en une expérience engageante, visuelle et partageable.

Le POC initial se concentre sur 4 vignettes testant les positions sur la raison pratique (Internalisme, Humeanisme, Causalisme, Eudaimonia), avec une vision long terme d'étendre à des centaines de vignettes couvrant tous les domaines de la philosophie analytique. L'interface adopte une esthétique unique fusionnant terminal de hacker des années 90 et grimoire d'alchimiste moderne, positionnant la philosophie comme un outil puissant et underground plutôt qu'académique et poussiéreux.

---

## Core Vision

### Problem Statement

Les personnes intéressées par la philosophie s'auto-attribuent des étiquettes ("je suis kantien", "je suis utilitariste") et discutent de positions philosophiques **sans comprendre les implications réelles** de ces positions ni **comment elles s'articulent dans le paysage philosophique global**. Ils ne réalisent pas les contradictions potentielles entre leurs propres croyances et manquent d'une cartographie claire de leurs positions intellectuelles.

Les solutions actuelles - cours académiques, manuels, quiz en ligne simplistes, ou débats informels - n'offrent ni l'engagement nécessaire, ni la personnalisation, ni surtout **un moyen simple d'identifier les crux (points de rupture logique) sans travail personnel considérable**, et encore moins de les partager sans se lancer dans des débats interminables.

### Problem Impact

**Pour l'audience cible (diplômés ESR, curieux intellectuels):**

- Ils maintiennent des croyances philosophiques incohérentes sans s'en rendre compte
- Ils passent à côté d'une compréhension profonde d'eux-mêmes et de leur système de pensée
- Ils ne peuvent pas communiquer efficacement leur profil intellectuel
- La philosophie reste inaccessible malgré leur intérêt, coincée entre vulgarisation simpliste et jargon académique impénétrable

**Le coût de l'inaction:** Une génération de penseurs éduqués qui parlent de philosophie "dans tous les sens" sans structure, sans cohérence, et sans conscience de leurs propres contradictions intellectuelles.

### Why Existing Solutions Fall Short

**Quiz philosophiques en ligne:** Trop simplistes, donnent une étiquette finale sans révéler les implications ou contradictions. Aucune profondeur analytique.

**Cours académiques / Manuels:** Trop théoriques, non personnalisés, ne créent pas d'introspection guidée. Barrière du jargon.

**PhilPapers / PhilSurvey:** Excellentes ressources académiques mais pas conçues pour le grand public éduqué. Pas d'engagement, pas de personnalisation.

**Débats informels / Forums:** Les gens débattent mais ne voient jamais leurs propres contradictions mappées visuellement. Aucun système pour identifier les crux de manière structurée.

**Le chaînon manquant:** Aucune solution n'offre simultanément l'engagement (narratif, visuel, interactif), la personnalisation (profil unique basé sur intuitions réelles), et la révélation automatique des incohérences logiques dans un format partageable.

### Proposed Solution

**Questionnaire** utilise des **vignettes narratives** issues de la philosophie expérimentale pour tester les intuitions des utilisateurs sans jargon philosophique. Chaque vignette présente une situation concrète avec des choix exclusifs, mappant automatiquement les réponses vers des positions philosophiques établies.

**Le mécanisme clé:**

1. **Input:** Vignettes narratives engageantes (ex: "Le Mathématicien Froid", "Le Robot Mélomane")
2. **Processing:** Mapping automatique réponses → positions philosophiques (Internalisme, Humeanisme, etc.)
3. **Analysis:** Détection d'incohérences via graphe de relations philosophiques (inspiré des travaux de cartographie historique type Önduygu)
4. **Output:** Visualisation de graphe interactif montrant les positions, les liens de soutien/attaque, et les contradictions en temps réel

**POC Initial:** 4 vignettes sur la raison pratique

**Vision Long Terme:** Centaines de vignettes couvrant tous les domaines de la philosophie analytique (métaphysique, épistémologie, éthique, philosophie de l'esprit, etc.), permettant un profil philosophique complet, évolutif et de plus en plus précis.

**Positionnement:** "23andMe intellectuel" - découvrir son ADN philosophique de manière engageante, visuelle et partageable.

### Key Differentiators

**1. Approche Narrative Sans Jargon**
- Vignettes concrètes testant vraiment les intuitions, pas le vocabulaire philosophique
- Accessible aux non-spécialistes tout en restant rigoureuse

**2. Détection Automatique d'Incohérences**
- Algorithme basé sur les relations historiques entre positions philosophiques
- Révèle les contradictions sans travail personnel lourd de l'utilisateur

**3. Visualisation Interactive & Partageable**
- Graphe de croyances avec nœuds (positions) et arêtes (implications/conflits)
- Profil philosophique instantanément partageable - évite les débats infinis

**4. Esthétique Unique & Positionnement Underground**
- Fusion terminal hacker années 90 + grimoire alchimiste moderne
- Brutalisme, monospace, vert phosphore, glitch effects
- Positionne la philosophie comme un "outil puissant et interdit" plutôt qu'académique

**5. Barrière à l'Entrée via Volume + Qualité**
- La curation de centaines de vignettes bien conçues représente un travail considérable
- First-mover avec cette combinaison unique (philo expérimentale + détection auto + visualisation + esthétique distinctive)

**6. Évolutivité & Mise à Jour**
- Le graphe peut être enrichi et mis à jour au fil du temps
- Profil philosophique qui s'affine avec de nouvelles vignettes

---

## Target Users

### Primary User Segment: YouTube Philosophy Viewers

**Persona: Thomas, 27 ans - L'Autodidacte YouTube**

**Background:**
- Diplômé de l'enseignement supérieur (Master en ingénierie informatique)
- Développeur web dans une startup
- Auto-éducation philosophique via YouTube (Monsieur Phi, Chat Sceptique, Politikon)
- A consommé 100+ heures de contenu philosophique vulgarisé sur 2-3 ans

**Comportement & Motivations:**
- Regarde des vidéos de philosophie pendant pauses déjeuner et soirées
- Commente occasionnellement pour demander des clarifications
- Débat de philosophie avec ses amis sur Discord
- Cherche à structurer sa pensée et comprendre ses propres positions

**Pain Points:**
- **Confusion persistante:** "J'ai regardé tant de vidéos, mais pourquoi suis-je toujours aussi confus?"
- **Rétention floue:** "Qu'est-ce que j'ai vraiment retenu de tout ce contenu?"
- **Incohérence invisible:** Se dit "utilitariste" ou "kantien" sans comprendre les implications réelles
- **Manque de structure:** Ne sait pas où il se situe dans le paysage philosophique global
- **Débats inefficaces:** Ne peut pas articuler clairement ses positions lors de discussions

**Success Criteria:**
- Moment "aha!": "Ah! **C'est donc ça** le problème philosophique!"
- Clarté soudaine sur ses propres positions et leurs implications
- Découverte de ses incohérences intellectuelles ("Je me contredisais sans le savoir!")
- Capacité à investiguer et comprendre les tensions via ressources académiques
- Profil philosophique partageable avec confiance

**Démographie:**
- Âge: 20-35 ans
- Éducation: Licence/Master (pas nécessairement en philosophie)
- Profil: Jeunes professionnels, étudiants, autodidactes intellectuellement curieux
- Communauté: Actifs dans les commentaires YouTube, forums Reddit r/philosophy, Discord

### Secondary Users

N/A pour le POC initial. Le focus est exclusivement sur les viewers YouTube auto-éduqués en philosophie.

### User Journey

**Étape 1: Découverte**
- Thomas découvre Questionnaire via recommandation dans sa communauté (YouTube, Reddit, Discord)
- Canal d'acquisition non critique pour le POC - focus sur l'expérience une fois arrivé

**Étape 2: Première Expérience (Onboarding)**
- Arrive sur une interface **ésotérique et cosmique** (bleu profond, textures organiques, ambiance grimoire alchimiste)
- Immersion immédiate dans l'esthétique "terminal hacker + grimoire" - pas de barrière académique
- Présentation des 4 vignettes narratives du POC (raison pratique)
- Durée: ~10-15 minutes pour compléter les vignettes
- Expérience: Engagement narratif, pas de jargon technique

**Étape 3: Core Usage**
- Répond aux vignettes une par une ("Le Mathématicien Froid", "Le Robot Mélomane", etc.)
- Choix binaires clairs pour chaque situation
- Feedback immédiat: Le graphe se construit progressivement

**Étape 4: Success Moment (Le "Aha!")**
- **Moment magique:** Thomas voit son graphe de croyances complet avec:
  - Nœuds représentant ses positions (Internalisme, Humeanisme, etc.)
  - Liens de soutien (bleu) et d'attaque (rouge)
  - **Incohérences détectées visuellement** (conflits en rouge clignotant)
- **Révélation:** "Ah! C'est donc ça le problème entre internalisme et humeanisme!"
- **Investigation approfondie:** Liens cliquables vers **Stanford Encyclopedia of Philosophy (SEP)** pour chaque position et conflit détecté
- **Compréhension structurée:** Transformation de la confusion en clarté - "Voilà où je me situe philosophiquement"

**Étape 5: Partage & Long-terme**
- Thomas partage son graphe de profil philosophique avec ses amis Discord
- Utilise son profil comme référence pour mieux comprendre les vidéos YouTube
- Retour potentiel lors de l'ajout de nouvelles vignettes (hors POC)

---

## Success Metrics

### User Success (POC)

**Indicateur Principal de Compréhension:**
- **Exploration approfondie:** L'utilisateur clique sur les liens vers la Stanford Encyclopedia of Philosophy (SEP) pour investiguer les positions philosophiques et les conflits détectés
- **Moment "Aha!":** "C'est donc ça le problème philosophique!" - Transformation de la confusion en clarté structurée
- **Comportement Idéal:** Exploration du graphe de croyances + investigation académique via ressources SEP pour comprendre en profondeur ses propres positions et incohérences

**Principe Fondamental:**
- **Pas de tracking/analytics** - Respect total de la vie privée de l'utilisateur
- Aucun logging des comportements ou données personnelles
- L'outil ne collecte ni ne surveille les interactions utilisateur
- Cohérent avec le positionnement "underground" et la philosophie de confidentialité

### Business Objectives (POC)

**Validation Organique via Signaux Sociaux:**

Le succès du POC sera mesuré qualitativement via l'observation de discussions organiques sur des forums et plateformes tiers (sans lien direct avec le questionnaire):

**Canaux de Signal:**
- **Reddit:** r/philosophy, r/askphilosophy - mentions spontanées, discussions de profils
- **Discord:** Serveurs de communautés philosophiques - partage de graphes, débats sur incohérences découvertes
- **YouTube:** Commentaires sous vidéos de vulgarisation philo (Monsieur Phi, Chat Sceptique, Politikon, etc.)
- **Twitter/X:** Discussions philosophiques, partage de screenshots de graphes
- **Forums académiques:** Discussions spontanées sur l'outil

**Indicateurs Qualitatifs de Succès:**
1. **Émergence de conversations organiques** montrant que les utilisateurs ont découvert et exploré leurs incohérences philosophiques
2. **Profondeur des discussions** - Les gens discutent-ils des problèmes philosophiques réels (ex: "L'argument from queerness de Mackie") vs superficialité?
3. **Partage de profils** - Screenshots de graphes partagés avec discussions sur les positions et conflits détectés
4. **Recommandations peer-to-peer** - "Essayez ce questionnaire, j'ai découvert que j'étais incohérent entre X et Y"
5. **Qualité du bouche-à-oreille** - Nature des références (enthousiastes, analytiques) vs critiques constructives

**Succès POC = Preuve de Concept Technique + Signal Social Organique:**
- L'outil existe, fonctionne comme prévu (4 vignettes, mapping, graphe, détection d'incohérences, liens SEP)
- Des discussions spontanées émergent sur des plateformes tierces montrant compréhension réelle et valeur perçue

### Key Performance Indicators

**Pour le POC (Qualitatifs, Sans Metrics):**

**KPI 1: Qualité de l'Expérience de Compréhension**
- L'interface permet-elle l'exploration fluide du graphe?
- Les liens SEP sont-ils pertinents et bien intégrés?
- Les vignettes testent-elles vraiment les intuitions sans jargon?

**KPI 2: Signaux Organiques de Valeur**
- Observation de mentions spontanées sur forums tiers dans les 1-3 mois post-lancement
- Nature des discussions: Profondeur philosophique vs buzz superficiel
- Partage viral organique (screenshots, recommandations) sans promotion active

**KPI 3: Validation Technique**
- POC fonctionnel avec les 4 vignettes de raison pratique
- Algorithme de mapping réponses → positions fonctionne correctement
- Détection d'incohérences opérationnelle (ex: conflit Externalisme/Humeanisme)
- Visualisation de graphe interactive et esthétiquement conforme (terminal hacker + grimoire)
- Intégration des liens SEP pour toutes les positions et conflits

**Vision Long Terme (Post-POC):**
- Extension à des centaines de vignettes (tous domaines philo analytique)
- Maintien du principe "no tracking" - vie privée comme valeur fondamentale
- Croissance organique via communauté et bouche-à-oreille
- Signal de succès: Questionnaire devient une référence dans la communauté philo YouTube francophone

---

## MVP Scope

### Core Features (POC/MVP)

**Fonctionnalités Essentielles:**

1. **4 Vignettes Narratives de Raison Pratique**
   - Le Mathématicien Froid (Internalisme vs Externalisme)
   - Le Robot Mélomane (Humien vs Kantien)
   - L'Assassin Nerveux (Causalisme vs Anti-causalisme)
   - Le Tyran Épanoui (Subjectivisme vs Objectivisme)
   - Format: Situations concrètes sans jargon, choix binaires clairs

2. **Système d'Édition Facile des Vignettes**
   - Capacité d'itérer rapidement sur le contenu des vignettes
   - Modification facilitée pour tester et affiner les scénarios
   - Crucial pour amélioration continue du POC

3. **Interface Esthétique Terminal Hacker + Grimoire Alchimiste**
   - Ambiance ésotérique et cosmique (bleu profond, textures organiques)
   - Brutalisme: 0px border-radius, lignes techniques
   - Typographie: Monospace (corps) + Serif/Pixel (titres)
   - Palette: Noir obsidienne + Vert phosphore/Cyan + Orange ambre
   - Micro-animations: Glitch effects, pas de fade-ins
   - Curseur bloc clignotant

4. **Algorithme de Mapping Réponses → Positions Philosophiques**
   - Mapping automatique des choix utilisateur vers positions (N1-N6)
   - Logique de détection basée sur règles philosophiques établies
   - Transparent et déterministe

5. **Visualisation Interactive du Graphe de Croyances**
   - Nœuds: Positions philosophiques (Internalisme, Humeanisme, etc.)
   - Arêtes: Relations de soutien (bleu) et d'attaque (rouge)
   - Construction progressive du graphe au fur et à mesure des réponses
   - Interface explorable et interactive

6. **Détection et Affichage des Incohérences**
   - Algorithme basé sur relations historiques entre positions philosophiques
   - Conflits visuellement marqués (rouge clignotant)
   - Explication textuelle des tensions détectées
   - Exemple: Conflit Externalisme/Humeanisme ("The Argument from Queerness")

7. **Intégration des Liens Stanford Encyclopedia of Philosophy (SEP)**
   - Liens cliquables pour chaque position philosophique
   - Liens vers articles SEP pour chaque conflit détecté
   - Permet investigation approfondie et apprentissage autonome
   - Transformation du graphe en point de départ pour exploration académique

8. **Responsive Design Multi-plateforme**
   - Fonctionnement sur desktop, tablette, et mobile
   - Adaptation de l'interface selon le device
   - Expérience cohérente sur tous les formats

**Durée d'Expérience POC:** 10-15 minutes pour compléter les 4 vignettes + exploration du graphe

### Out of Scope for MVP

**Fonctionnalités Intentionnellement Exclues du POC:**

- ❌ Comptes utilisateur / Authentification
- ❌ Sauvegarde du profil pour y revenir plus tard
- ❌ Export du graphe (PDF, image, formats externes)
- ❌ Partage social intégré (boutons Twitter/Discord/etc.)
- ❌ Comparaison de profils entre utilisateurs
- ❌ Vignettes supplémentaires au-delà des 4 initiales de raison pratique
- ❌ Traduction en anglais ou autres langues
- ❌ Toggle mode sombre/clair
- ❌ Analytics ou tracking de quelque nature que ce soit
- ❌ Système de contribution communautaire (pour l'instant)
- ❌ Backend de persistence de données
- ❌ Features d'accessibilité avancées (screen readers, navigation clavier complète)

**Rationale:** Le POC se concentre exclusivement sur la validation du concept core: "Est-ce que les gens comprennent vraiment leurs positions philosophiques et leurs incohérences via les vignettes narratives et la visualisation du graphe?"

Tout le reste est différé jusqu'à validation de cette hypothèse fondamentale.

### MVP Success Criteria

**Critère de Succès Principal:**

**"Les gens comprennent vraiment"** - Validation utilisateur qualitative

**Indicateurs de Validation:**

1. **Comportement de Compréhension Observable:**
   - Les utilisateurs cliquent sur les liens SEP pour investiguer
   - Temps d'exploration du graphe significatif (pas d'abandon immédiat)
   - Verbalisations du type "Ah! C'est donc ça le problème!"

2. **Signal Social Organique:**
   - Émergence de discussions sur forums tiers montrant compréhension réelle
   - Partage de screenshots avec commentaires substantiels sur les incohérences découvertes
   - Conversations philosophiques approfondies (pas juste "j'ai fait le test")

3. **Validation Technique:**
   - POC fonctionnel sur desktop/tablette/mobile
   - Pas de bugs bloquants dans le parcours utilisateur
   - Interface esthétiquement conforme (terminal hacker + grimoire)
   - Algorithmes de mapping et détection opérationnels

**Décision Go/No-Go Post-POC:**

Si les utilisateurs démontrent une **compréhension réelle** (vs simple amusement superficiel), alors:
- ✅ Validation du concept → Procéder à l'extension (plus de vignettes, autres domaines)
- ❌ Pas de compréhension démontrée → Pivoter ou arrêter

Le POC n'est PAS un succès si les gens disent juste "cool" sans démontrer qu'ils ont compris les enjeux philosophiques.

### Future Vision (Post-POC Success)

**Vision Long Terme (2-3 ans):**

**1. Extension Massive du Contenu**
- **Des centaines de vignettes** couvrant tous les domaines de la philosophie analytique:
  - Métaphysique (identité personnelle, composition, modalités, etc.)
  - Épistémologie (scepticisme, justification, connaissance, etc.)
  - Éthique (conséquentialisme, déontologie, éthique des vertus, etc.)
  - Philosophie de l'esprit (conscience, intentionnalité, réductionnisme, etc.)
  - Philosophie du langage, logique, métaphilosophie, etc.
- **Base de données enrichie** de relations philosophiques (soutien/attaque) inspirée des travaux de cartographie historique
- **Profils philosophiques complets et nuancés** grâce à la densité des vignettes

**2. Profils Évolutifs et Mise à Jour**
- **Système de mise à jour du graphe** quand nouvelles vignettes ajoutées
- Profils qui se raffinent au fil du temps avec accumulation de réponses
- Détection d'incohérences de plus en plus sophistiquée avec graphe dense

**3. Contribution Communautaire (Avec Curation)**
- Système permettant à la communauté de proposer des vignettes
- **Curation stricte** pour maintenir la qualité et la rigueur philosophique
- Validation par pairs ou experts avant intégration
- Crowdsourcing intelligent du contenu tout en gardant les standards élevés

**4. Expansion Internationale**
- **Version anglaise** pour marché anglophone
- Adaptation culturelle des vignettes si nécessaire
- Portée internationale tout en gardant l'esprit du projet

**5. Positionnement Stratégique**
- **Devenir LA référence** pour cartographie philosophique personnelle
- "Le 23andMe intellectuel" reconnu dans la communauté philosophique
- **Partenariats avec créateurs YouTube philo** (Monsieur Phi, Chat Sceptique, etc.)
- Intégration dans l'écosystème de vulgarisation philosophique francophone

**6. Maintien des Principes Fondamentaux**
- **Pas de tracking** - Vie privée comme valeur non-négociable
- Croissance organique via communauté et bouche-à-oreille
- Positionnement underground/outil puissant maintenu
- Esthétique distinctive préservée

**Philosophie d'Expansion:**
"On verra après le POC" - Croissance organique guidée par les signaux utilisateurs réels, pas par un plan rigide. Le POC valide le concept, puis l'expansion se fait progressivement en fonction de ce qui résonne avec la communauté.
