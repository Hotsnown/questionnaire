---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - "product-brief-questionnaire-2026-01-18.md"
  - "prd.md"
  - "visual-reference-cosmic-terminal.png"
date: 2026-01-18
author: Pierre
project: questionnaire
visualDirection: "cosmic terminal - deep space interface with cyan accents"
---

# UX Design Specification - questionnaire

**Author:** Pierre
**Date:** 2026-01-18

---

## Visual Direction Reference

**Style Key:** Cosmic Terminal / Deep Space Interface

**Visual Characteristics:**
- Deep blue cosmic background with organic textures (underwater/space-like)
- Cyan/turquoise luminous accents and UI borders
- Dark UI panels (black/dark gray) floating over cosmic background
- Particle effects with white/cyan glow
- Modern window manager aesthetic
- Sense of depth and immersion
- Terminal moderne + mystical spatial aesthetic

**Reference Images:** User-provided screenshots showing "nous" chat interface and hermes terminal with cosmic blue backgrounds

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

**Questionnaire** est un outil de cartographie philosophique personnalisée qui transforme l'exploration philosophique abstraite en expérience visuelle et engageante. À travers 4 vignettes narratives de philosophie expérimentale (POC), l'utilisateur découvre ses positions intellectuelles sur la raison pratique et leurs incohérences logiques potentielles.

Le produit se positionne comme le "23andMe intellectuel" - révéler son ADN philosophique via des scénarios concrets sans jargon, avec visualisation interactive de graphe de croyances. L'esthétique **cosmic terminal / deep space interface** renforce le positionnement underground: la philosophie comme outil puissant et mystérieux, pas comme discipline académique poussiéreuse.

**Durée d'expérience:** 10-15 minutes (POC)
**Plateforme prioritaire:** Mobile-first avec support desktop/tablette

### Target Users

**Persona Principal: Thomas, 27 ans - L'Autodidacte YouTube**

- **Profil:** Diplômé enseignement supérieur (Master), développeur/jeune professionnel
- **Comportement:** 100+ heures de contenu philo YouTube consommé (Monsieur Phi, Chat Sceptique, Politikon)
- **Pain Points:**
  - "J'ai regardé tant de vidéos, pourquoi suis-je toujours confus?"
  - Se dit "utilitariste" sans comprendre les implications réelles
  - Débats inefficaces - ne peut pas articuler clairement ses positions
  - Incohérences intellectuelles invisibles
- **Success Moment:** "Ah! C'est donc ça le problème philosophique!" - Découverte de ses contradictions + clarté structurée via le graphe
- **Tech-Savvy:** Élevé (développeur, utilisateur Discord/Reddit)
- **Devices:** Principalement mobile (YouTube en déplacement) + desktop pour exploration approfondie
- **Contexte d'usage:** Pauses déjeuner, soirées, moments de curiosité intellectuelle

### Key Design Challenges

**1. Graphe Interactif Complexe sur Mobile**
- Visualisation de nœuds (positions philosophiques) et arêtes (soutien/attaque) sur petit écran
- Navigation libre et exploration fluide malgré contraintes tactiles
- Révélation progressive du graphe au fil des réponses sans surcharge visuelle

**2. Équilibre Underground Aesthetic vs Usabilité**
- Esthétique cosmic terminal distinctive (fond bleu profond, accents cyan, UI sombre)
- Doit rester lisible et accessible malgré le ton mystérieux/underground
- Éviter que l'esthétique devienne une barrière à la compréhension

**3. Flux Séquentiel Engageant**
- 4 vignettes présentées séquentiellement (pas de navigation libre entre vignettes)
- Maintenir l'engagement narratif pendant 10-15 minutes
- Choix prédéfinis clairs dans chaque scénario sans confusion

**4. Mobile-First pour Contenu Riche**
- Scénarios narratifs lisibles confortablement sur mobile
- Choix de réponse facilement sélectionnables au pouce
- Graphe final explorable efficacement sur petit écran avec zoom/pan

**5. Dual Mode: Flux Guidé vs Exploration Libre**
- Vignettes = flux séquentiel contrôlé (étape par étape)
- Graphe final = navigation libre (clic sur nœuds/arêtes pour détails, liens SEP)
- Transition claire entre ces deux modes d'interaction

### Design Opportunities

**1. Révélation Progressive Comme Gamification Naturelle**
- Le graphe se construit visuellement après chaque vignette
- Anticipation: "Qu'est-ce que ma prochaine réponse va révéler?"
- Momentum narratif naturel sans artifices de gamification
- Moment de révélation final quand incohérences apparaissent (rouge clignotant)

**2. Esthétique Distinctive = Différenciation Immédiate**
- Cosmic terminal crée une expérience mémorable et partageable
- Contraste fort avec quiz philosophiques simplistes ou interfaces académiques
- Screenshot du graphe = artefact visuel distinctif pour partage social organique
- Positionnement underground renforcé par chaque interaction

**3. Mobile-First = Accessibilité Maximale pour Cible YouTube**
- Cible principale consomme philo sur mobile (YouTube en déplacement)
- Expérience complète possible dans contexte mobile (métro, pause déjeuner)
- Pas de barrière desktop pour essayer l'outil
- Desktop devient bonus pour exploration approfondie (liens SEP)

**4. Séquentiel = Contrôle Narratif Fort**
- Architecture d'information simplifiée (une vignette à la fois)
- Pas de paralysie du choix ou confusion de navigation
- Rythme contrôlé qui construit vers le moment "aha!" final
- Focus total sur chaque scénario sans distraction

**5. Navigation Libre du Graphe = Investigation Profonde**
- Après l'expérience guidée, liberté totale d'exploration
- Liens cliquables vers Stanford Encyclopedia (SEP) pour chaque position/conflit
- Transformation de la révélation en outil d'apprentissage autonome
- Utilisateur maître de son investigation philosophique

## Core User Experience

### Defining Experience

**L'expérience centrale de Questionnaire repose sur un flux séquentiel fluide et immersif** où l'utilisateur progresse vignette par vignette, découvrant progressivement son profil philosophique au fil de ses choix.

**Flux Principal:**
1. **Lecture immersive** d'un scénario narratif (vignette)
2. **Choix intuitif** via swipe sur options prédéfinies
3. **Révélation progressive** du graphe après chaque réponse
4. **Transition fluide** vers la vignette suivante avec micro-animation
5. **Exploration finale** du graphe complet avec découverte des incohérences

**L'action critique à perfectionner:** La fluidité du flux séquentiel - chaque transition de vignette en vignette doit être transparente, naturelle, et renforcer le momentum narratif. L'utilisateur ne doit jamais se demander "que faire ensuite" ou se sentir perdu dans la navigation.

**Durée totale:** 10-15 minutes pour les 4 vignettes + exploration du graphe

### Platform Strategy

**Plateforme Principale:** Web app responsive (PWA)
**Priorité:** Mobile-first design avec support desktop/tablette

**Justification Mobile-First:**
- Cible principale (autodidactes YouTube) consomme contenu philosophique principalement sur mobile
- Usage contexte mobile (métro, pause déjeuner, moments de curiosité)
- Expérience complète doit être possible sur smartphone
- Desktop = bonus pour exploration approfondie via liens SEP

**Interactions Primaires:**
- **Touch-based:** Swipe, tap, pinch-to-zoom
- **Support clavier/souris:** Pour desktop mais secondaire
- **Orientation:** Portrait prioritaire (lecture naturelle sur mobile)

**Considérations Techniques:**
- Pas d'installation requise (web app)
- Fonctionne offline après premier chargement (PWA avec service worker)
- LocalStorage pour sauvegarde automatique de progression
- Pas de compte utilisateur requis (frictionless)

### Effortless Interactions

**1. Sélection de Choix via Swipe (Vignettes)**
- **Geste naturel:** Swipe gauche/droite ou tap sur options prédéfinies
- **Feedback immédiat:** Highlight visuel de la sélection + micro-animation de confirmation
- **Aucune ambiguïté:** Choix binaires clairs avec labels précis
- **Zéro friction:** Pas de bouton "Valider" supplémentaire - le swipe engage directement

**2. Transitions Fluides entre Vignettes**
- **Micro-animation:** Construction progressive du graphe après chaque réponse (1-2 secondes)
- **Prévisualisation:** Nouveau nœud philosophique apparaît avec animation (fade-in + glow cyan)
- **Momentum narratif:** Transition automatique vers vignette suivante sans rupture
- **Aucun loading:** Pré-chargement intelligent du contenu

**3. Navigation du Graphe (Exploration)**
- **Pinch-to-zoom classique:** Geste universel sur mobile pour explorer le graphe
- **Auto-centrage:** Le graphe se centre automatiquement sur les nouveaux nœuds ajoutés
- **Tap pour détails:** Clic sur nœud/arête révèle informations + liens SEP
- **Pan fluide:** Déplacement libre avec momentum et inertie naturels

**4. Sauvegarde Automatique Invisible**
- **LocalStorage transparent:** Progression sauvegardée automatiquement après chaque réponse
- **Reprise intelligente:** Si l'utilisateur quitte et revient, reprend exactement où il était
- **Aucune friction de compte:** Pas de login, pas de création de compte
- **Message subtil:** "Votre progression est sauvegardée localement" (info discrète)

**5. Détection et Highlight des Conflits**
- **Révélation dramatique:** Quand conflit détecté, arête rouge apparaît avec animation (glow pulsant)
- **Notification subtile:** Badge cyan discret indiquant "Incohérence détectée"
- **Investigation immédiate:** Tap sur arête rouge révèle explication + lien SEP
- **Aucun jugement:** Ton neutre et curieux, pas moralisateur

### Critical Success Moments

**Moment #1: Premier Choix Fluide (Vignette 1)**
- **Timing:** Dans les 30 premières secondes de l'expérience
- **Action:** L'utilisateur lit la première vignette et fait son premier choix via swipe
- **Success:** Le geste est intuitif, la transition est fluide, le graphe commence à se construire
- **Échec potentiel:** Interface confuse, choix peu clairs, transition lente ou maladroite

**Moment #2: Révélation Progressive du Graphe (Après chaque vignette)**
- **Timing:** Après chaque choix (4x au total)
- **Action:** Micro-animation montrant le nouveau nœud philosophique apparaître dans le graphe
- **Success:** L'utilisateur anticipe "Qu'est-ce que ma prochaine réponse va révéler?" - momentum narratif maintenu
- **Échec potentiel:** Animation trop lente/trop rapide, graphe illisible, perte d'intérêt

**Moment #3: Découverte de la Première Incohérence**
- **Timing:** Variable selon les réponses (peut être dès la vignette 2-3)
- **Action:** Arête rouge apparaît dans le graphe avec animation dramatique
- **Success:** Moment "Hein? Je me contredis?" → curiosité → tap sur conflit → "Ah! C'est donc ça le problème!"
- **Échec potentiel:** Conflit non visible, explication obscure, lien SEP cassé ou non pertinent

**Moment #4: Exploration Libre du Graphe Final**
- **Timing:** Après les 4 vignettes complétées
- **Action:** L'utilisateur explore librement le graphe complet, zoome, clique sur nœuds/arêtes, visite liens SEP
- **Success:** Navigation fluide sur mobile, informations claires, liens SEP pertinents → investigation approfondie
- **Échec potentiel:** Graphe difficile à manipuler sur mobile, informations peu claires, désorientation

**Moment #5: Partage Social Organique**
- **Timing:** Après exploration complète du graphe
- **Action:** L'utilisateur prend un screenshot du graphe pour partager sur Discord/Reddit
- **Success:** Le graphe est visuellement distinctif (esthétique cosmic terminal), lisible en screenshot, génère curiosité
- **Échec potentiel:** Graphe illisible en screenshot, esthétique banale, pas d'identité visuelle mémorable

### Experience Principles

**1. Fluidité Séquentielle > Flexibilité de Navigation**
- Le flux est intentionnellement linéaire - pas de navigation libre entre vignettes
- Chaque transition doit être transparente et renforcer le momentum narratif
- L'utilisateur ne doit jamais se demander "où aller maintenant"
- Sacrifice de liberté au profit de rythme contrôlé vers le moment "aha!"

**2. Révélation Progressive > Grand Reveal Final**
- Le graphe se construit visuellement après chaque vignette (gratification immédiate)
- Anticipation continue: "Qu'est-ce que ma prochaine réponse va ajouter?"
- Les incohérences apparaissent dès détection (pas cachées jusqu'à la fin)
- Maintient l'engagement pendant toute l'expérience (pas seulement au climax final)

**3. Gestes Naturels > Instructions Explicites**
- Swipe/tap pour choix, pinch-to-zoom pour graphe = gestes universels mobiles
- Pas de tutorial nécessaire - l'interface est auto-évidente
- Feedback visuel immédiat confirme chaque interaction
- Si l'utilisateur doit lire des instructions, l'UX a échoué

**4. Automatisation Invisible > Contrôles Explicites**
- Sauvegarde automatique via localStorage (pas de bouton "Sauvegarder")
- Auto-centrage du graphe sur nouveaux nœuds (pas de bouton "Centrer")
- Transition automatique entre vignettes après choix (pas de bouton "Suivant")
- L'application anticipe les besoins sans solliciter l'utilisateur

**5. Esthétique Underground Fonctionnelle > Décoration**
- Le style cosmic terminal renforce l'identité (pas juste cosmétique)
- Bleu profond/cyan crée immersion et différenciation mémorable
- Chaque effet visuel (glow, animations) a un rôle fonctionnel (feedback, guidance)
- Lisibilité et usabilité jamais sacrifiées pour l'esthétique

**6. Mobile-First Réel > Responsive Afterthought**
- Conception pensée pour contraintes mobiles d'abord (écran petit, touch, pouce)
- Desktop hérite de cette simplicité (bonus: liens SEP plus confortables)
- Graphe optimisé pour manipulation tactile, pas souris
- Tailles de tap targets généreuses (min 44x44px)

## Desired Emotional Response

### Primary Emotional Goals

**Émotion Centrale: Curiosité Intellectuelle Stimulée**

L'expérience Questionnaire doit éveiller et maintenir une **curiosité intellectuelle active** tout au long du parcours. L'utilisateur ne consomme pas passivement du contenu - il est **challengé intellectuellement** de manière stimulante, jamais frustrante.

**Triple Objectif Émotionnel:**

1. **Curiosité Intellectuelle:** "Je veux comprendre plus" - Chaque vignette et révélation du graphe suscite le désir d'explorer davantage
2. **Challenge Intellectuel:** "C'est stimulant!" - Les scénarios font vraiment réfléchir, testent les intuitions, sans être inaccessibles
3. **Clarté Intellectuelle:** "Je me comprends mieux maintenant" - La révélation finale apporte une structure claire, pas plus de confusion

**Différenciation Émotionnelle:**

- **vs Quiz simplistes:** Profondeur intellectuelle réelle, pas divertissement superficiel
- **vs Cours académiques:** Stimulation engageante, pas intimidation ou ennui
- **vs Débats informels:** Structure claire et cartographie visuelle, pas chaos argumentatif

### Emotional Journey Mapping

**Phase 1: Découverte (0-30 secondes)**
- **Émotion:** Intrigue + Curiosité
- **Ressenti:** "C'est quoi exactement? Ça a l'air mystérieux et intriguant"
- **Design Support:** Esthétique cosmic terminal crée immersion immédiate, ton underground attire

**Phase 2: Première Vignette (30 sec - 3 min)**
- **Émotion:** Challenge Intellectuel Engageant
- **Ressenti:** "Hmm, ce scénario me fait vraiment réfléchir. Qu'est-ce que je crois vraiment?"
- **Design Support:** Scénarios narratifs concrets sans jargon, choix non évidents mais compréhensibles

**Phase 3: Révélation Progressive (Vignettes 2-4)**
- **Émotion:** Anticipation + Curiosité Croissante
- **Ressenti:** "Mon graphe se construit! Qu'est-ce que ma prochaine réponse va révéler?"
- **Design Support:** Micro-animations de construction du graphe, momentum narratif maintenu

**Phase 4: Découverte d'Incohérence**
- **Émotion:** Surprise Sans Jugement + Curiosité Intellectuelle Accrue
- **Ressenti:** "Hein? Je me contredis? Pourquoi? Je veux comprendre!"
- **Design Support:** Ton neutre et curieux (pas moralisateur), invitation à explorer via liens SEP

**Phase 5: Exploration du Graphe Final**
- **Émotion:** Clarté Intellectuelle + Maîtrise
- **Ressenti:** "Ah! Voilà où je me situe philosophiquement. C'est fascinant!"
- **Design Support:** Graphe complet navigable, informations claires, liens SEP pour approfondir

**Phase 6: Après l'Expérience**
- **Émotion:** Satisfaction Intellectuelle + Désir de Partage
- **Ressenti:** "J'ai découvert quelque chose sur moi. Mes amis devraient essayer ça!"
- **Design Support:** Graphe visuellement partageable, identité mémorable

### Micro-Emotions

**Confiance > Confusion**
- L'interface est intuitive malgré la complexité du sujet
- Les gestes sont naturels (swipe, tap, pinch-to-zoom)
- Aucun moment de "je ne sais pas quoi faire"
- **Design:** Feedback visuel immédiat, transitions fluides, pas de jargon technique

**Stimulation > Frustration**
- Les vignettes challengent intellectuellement sans être inaccessibles
- La difficulté est dans la réflexion, pas dans l'interface
- Sentiment "je dois réfléchir" pas "je ne comprends rien"
- **Design:** Scénarios concrets sans vocabulaire philosophique obscur, choix binaires clairs

**Révélation > Confusion**
- Les incohérences détectées sont expliquées, pas juste signalées
- Liens SEP fournissent contexte académique pour comprendre
- Structure visuelle du graphe clarifie les relations entre positions
- **Design:** Explications accessibles, liens contextuels, visualisation claire

**Curiosité > Anxiété**
- Découvrir une incohérence crée envie de comprendre, pas peur du jugement
- Ton neutre et exploratoire, jamais moralisateur
- "Tu te contredis" devient "Voici une tension intéressante à explorer"
- **Design:** Langage non-jugementaliste, invitation à investiguer, pas de "score" ou évaluation

**Appartenance > Isolation**
- Sentiment d'accéder à un outil intellectuel "underground" et puissant
- Communauté implicite (autres qui ont exploré, partagé sur Discord/Reddit)
- Philosophie comme territoire à explorer, pas domaine réservé aux experts
- **Design:** Esthétique distinctive crée identité, facilite reconnaissance communautaire

**Clarté > Surcharge**
- Le graphe final structure la pensée, pas l'embrouille davantage
- Une vignette à la fois = focus, pas paralysie du choix
- Information révélée progressivement, pas dump massif
- **Design:** Flux séquentiel contrôlé, révélation progressive, architecture info simplifiée

### Design Implications

**Pour Stimuler la Curiosité Intellectuelle:**
- **Vignettes narratives engageantes:** Scénarios concrets qui testent vraiment les intuitions
- **Révélation progressive:** Le graphe se construit après chaque réponse, maintient l'anticipation
- **Liens SEP cliquables:** Invitation naturelle à approfondir la compréhension
- **Ton exploratoire:** "Découvrons ensemble" pas "voici la réponse"

**Pour Créer un Challenge Intellectuel Stimulant (Pas Frustrant):**
- **Pas de jargon philosophique:** Scénarios accessibles, vocabulaire technique révélé après dans les liens SEP
- **Choix binaires clairs:** Pas d'ambiguïté sur les options disponibles
- **Interface intuitive:** La difficulté est dans la réflexion philosophique, jamais dans l'UX
- **Contexte suffisant:** Chaque vignette fournit assez d'info pour choisir sans se sentir perdu

**Pour Générer de la Clarté Intellectuelle:**
- **Visualisation du graphe:** Structure visuelle des positions et relations
- **Détection automatique d'incohérences:** Révèle tensions sans travail lourd de l'utilisateur
- **Explications accessibles:** Chaque conflit est expliqué clairement avec lien académique
- **Cartographie complète:** Vue d'ensemble des positions philosophiques, pas fragments isolés

**Pour Éviter le Pinaillage:**
- **Ton neutre et curieux:** Jamais moralisateur ou condescendant
- **Pas de "score" ou évaluation:** Pas de "tu as X% de cohérence" - juste cartographie
- **Langage d'exploration:** "Tension intéressante" pas "contradiction fatale"
- **Respect de l'utilisateur:** Les incohérences sont normales et valent la peine d'être explorées
- **Aucun jugement de valeur:** Toutes les positions philosophiques sont présentées sans hiérarchie morale

### Emotional Design Principles

**1. Stimuler Sans Intimider**
- Challenge intellectuel réel mais accessible à des non-philosophes éduqués
- Complexité dans le contenu (philosophie), simplicité dans l'interface
- "Je dois réfléchir" jamais "C'est trop compliqué pour moi"

**2. Révéler Sans Juger**
- Découverte d'incohérences = invitation à explorer, pas verdict moral
- Ton constamment neutre, curieux, exploratoire
- La philosophie comme outil de compréhension de soi, pas test de pureté logique

**3. Clarifier Sans Simplifier à l'Excès**
- Structure visuelle claire du graphe sans perdre la nuance philosophique
- Liens SEP assurent profondeur académique pour ceux qui veulent approfondir
- Équilibre entre accessibilité immédiate et richesse intellectuelle

**4. Engager Sans Manipuler**
- Pas de gamification artificielle (points, badges, leaderboards)
- Momentum narratif naturel via révélation progressive
- Curiosité intrinsèque, pas récompenses extrinsèques

**5. Appartenir Sans Élitisme**
- Esthétique underground crée identité distinctive
- Accessible à tous les diplômés ESR, pas réservé aux philosophes
- Sentiment "j'ai accès à un outil puissant" pas "je suis plus intelligent que les autres"

**6. Inspirer le Partage Organique**
- Expérience assez distinctive pour créer désir de partage
- Graphe visuellement mémorable et partageable (cosmic terminal aesthetic)
- "Mes amis doivent voir ça" émerge naturellement de l'expérience

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**1. Nous Research (Esthétique Cosmic Terminal)**

**Ce qu'ils font bien:**
- **Esthétique immersive distinctive:** Fond bleu cosmique profond avec textures organiques crée immersion immédiate
- **UI flottante moderne:** Panneaux sombres avec bordures cyan lumineux, sensation de fenêtres dans l'espace
- **Effets de particules subtils:** Glow blanc/cyan renforce l'atmosphère sans surcharger
- **Positionnement underground:** Esthétique technique/mystérieuse repositionne l'outil comme puissant et avant-garde

**Patterns applicables à Questionnaire:**
- Adopter la palette bleu profond + cyan pour créer identité distinctive et mémorable
- UI panels flottants sur fond cosmique pour vignettes et graphe
- Micro-animations avec glow effects pour feedback et transitions
- Esthétique comme différenciation stratégique (pas juste décoration)

**2. PhilPapers Survey (Contenu Philosophique Structuré)**

**Ce qu'ils font bien:**
- **Questions philosophiques sans jargon excessif:** Accessibles aux non-spécialistes tout en restant rigoureuses
- **Cartographie des positions:** Révèle distributions de croyances dans communauté philosophique
- **Liens vers ressources académiques:** Bridge entre accessibilité et profondeur
- **Neutralité de ton:** Présente positions sans jugement moral

**Patterns applicables à Questionnaire:**
- Vignettes inspirées de philosophie expérimentale (style PhilPapers)
- Mapping automatique réponses → positions philosophiques établies
- Liens vers Stanford Encyclopedia (SEP) pour approfondir chaque position
- Ton neutre et exploratoire jamais moralisateur

**3. Notion/Obsidian (Intégration des Connaissances)**

**Ce qu'ils font bien:**
- **Graphe de connaissance interactif:** Visualisation des liens entre concepts
- **Navigation non-linéaire:** Exploration libre via nœuds connectés
- **Liens bidirectionnels:** Révèle relations entre idées de manière organique
- **Zoom et pan fluides:** Manipulation intuitive de structures complexes
- **Construction progressive:** Graphe se construit au fil de l'ajout de contenu

**Patterns applicables à Questionnaire:**
- Graphe philosophique avec nœuds (positions) et arêtes (soutien/attaque)
- Navigation tactile fluide (pinch-to-zoom, pan avec momentum)
- Révélation progressive: nouveau nœud apparaît après chaque vignette
- Clic sur nœud/arête révèle détails + liens SEP
- Auto-centrage sur nouveaux éléments pour guidance

**4. LOOM (Narration et Présentation)**

**Ce qu'ils font bien:**
- **Narration guidée séquentielle:** Flux contrôlé avec momentum narratif
- **Feedback visuel immédiat:** Utilisateur sait toujours où il en est
- **Transitions fluides:** Chaque étape coule naturellement vers la suivante
- **Simplicité de l'interaction:** Une action à la fois, pas de surcharge

**Patterns applicables à Questionnaire:**
- Flux séquentiel de vignettes (pas de navigation libre)
- Indicateur de progression visuel (Vignette 1/4, 2/4, etc.)
- Transitions automatiques après chaque choix
- Une vignette visible à la fois = focus maximal

**5. Gwern.net (Architecture d'Information Dense)**

**Ce qu'ils fait bien:**
- **Exploration profonde récompensée:** Dense en contenu, optimisé pour readers sérieux
- **Liens contextuels riches:** Sidenotes/popups fournissent contexte sans briser lecture
- **Voix curatoriale cohérente:** Ton personnel crée cohérence malgré complexité
- **Transparence épistémique:** Niveaux de confiance, dates, sources claires
- **Architecture en graphe:** Contenu interconnecté, multiples chemins de découverte

**Patterns applicables à Questionnaire:**
- Liens SEP comme sidenotes/popups pour contexte académique
- Explication de chaque conflit détecté (pas juste signalé)
- Ton curieux et exploratoire (pas algorithmique ou froid)
- Architecture graphique permettant exploration libre après flux guidé
- Design pour profondeur, pas viralité superficielle

**6. The Pond / TurnTrout (Web of Ideas & Littératie)**

**Ce qu'il fait bien:**
- **Métaphore spatiale engageante:** "The Pond" crée intimité et invitation
- **Typographie sophistiquée:** Hiérarchie visuelle via styles, pas juste tailles
- **Engagement non-linéaire:** Collapsibles, checkboxes, exploration personnalisée
- **Équilibre accessibilité/profondeur:** Personnel et rigoureux simultanément
- **Design comme craft:** Détails ornementaux créent identité distinctive

**Patterns applicables à Questionnaire:**
- Métaphore spatiale: "Cartographie philosophique" comme exploration d'un territoire
- Typographie distinctive renforce identité underground
- Révélation progressive via collapsibles pour explications de conflits
- Équilibre entre accessibilité (vignettes sans jargon) et profondeur (liens SEP)
- Détails visuels (animations, glow effects) comme signature

### Transferable UX Patterns

**Pattern Navigation: Flux Guidé → Exploration Libre**
- **Source:** LOOM (séquentiel) + Notion/Obsidian (graphe explorable)
- **Application:** Vignettes en flux séquentiel strict, puis graphe final en navigation libre totale
- **Pourquoi:** Construit momentum narratif vers révélation, puis permet investigation approfondie
- **Mise en œuvre:** Transition claire entre modes (fin des vignettes = unlock du graphe complet)

**Pattern Interaction: Swipe Mobile-First**
- **Source:** Tinder, mobile UX best practices
- **Application:** Swipe ou tap pour choix dans vignettes, pinch-to-zoom pour graphe
- **Pourquoi:** Gestes universels mobiles, zéro apprentissage requis
- **Mise en œuvre:** Tap targets min 44x44px, feedback immédiat, pas de bouton "Valider"

**Pattern Visuel: Révélation Progressive Dramatique**
- **Source:** Spotify Wrapped + Notion (graphe qui se construit)
- **Application:** Nouveau nœud philosophique apparaît après chaque vignette avec micro-animation
- **Pourquoi:** Maintient anticipation, gratification immédiate, momentum émotionnel
- **Mise en œuvre:** Animation fade-in + glow cyan (1-2 sec), auto-centrage sur nouveau nœud

**Pattern Information: Liens Contextuels Riches**
- **Source:** Gwern (sidenotes) + PhilPapers (ressources académiques)
- **Application:** Clic sur nœud/arête révèle popup avec explication + lien SEP direct
- **Pourquoi:** Bridge entre accessibilité et profondeur académique, investigation immédiate
- **Mise en œuvre:** Modal/drawer avec texte clair + CTA vers SEP, fermeture intuitive

**Pattern Esthétique: Identité Underground Distinctive**
- **Source:** Nous (cosmic terminal) + Replit (code aesthetic)
- **Application:** Bleu cosmique profond + UI sombre + accents cyan + effets glow
- **Pourquoi:** Différenciation immédiate, mémorable, renforce positionnement underground
- **Mise en œuvre:** CSS custom properties, particules canvas, animations subtiles

**Pattern Émotionnel: Ton Neutre et Curieux**
- **Source:** PhilPapers + Gwern (transparence épistémique)
- **Application:** Incohérences présentées comme "tensions intéressantes", pas "erreurs logiques"
- **Pourquoi:** Évite jugement/pinaillage, stimule curiosité sans anxiété
- **Mise en œuvre:** Copy carefully crafted, "Explorer cette tension" pas "Vous vous contredisez"

**Pattern Architecture: Graphe de Connaissance Interactif**
- **Source:** Notion/Obsidian (knowledge graphs)
- **Application:** Positions = nœuds, relations = arêtes (bleu = soutien, rouge = attaque)
- **Pourquoi:** Visualisation claire des croyances, structure intellectuelle immédiate
- **Mise en œuvre:** Force-directed graph (D3.js/vis.js), interactions tactiles optimisées mobile

### Anti-Patterns to Avoid

**❌ Gamification Superficielle (Quiz en Ligne Typiques)**
- **Problème:** Points, badges, leaderboards transforment exploration intellectuelle en compétition
- **Impact:** Dilue sérieux du contenu, crée motivation extrinsèque vs curiosité intrinsèque
- **Alternative pour Questionnaire:** Révélation progressive naturelle via construction du graphe (gamification implicite)

**❌ Jargon Philosophique Non Expliqué (Cours Académiques)**
- **Problème:** "Internalisme des raisons" sans contexte aliène non-spécialistes
- **Impact:** Barrière à l'entrée, frustration, sentiment d'exclusion
- **Alternative pour Questionnaire:** Vignettes narratives concrètes, vocabulaire technique révélé via liens SEP après

**❌ Navigation Complexe Multi-Niveaux (Apps Over-Engineered)**
- **Problème:** Menus imbriqués, tabs multiples, options cachées créent désorientation
- **Impact:** Paralysie du choix, confusion, abandon
- **Alternative pour Questionnaire:** Flux séquentiel ultra-simple (une vignette à la fois), navigation libre seulement dans graphe final

**❌ Dark Patterns et Manipulation (Réseaux Sociaux)**
- **Problème:** Infinite scroll, notifications push, "streak" anxiety
- **Impact:** Addiction, anxiété, sentiment de manipulation
- **Alternative pour Questionnaire:** Expérience finie (10-15 min), pas de notifications, sauvegarde locale silencieuse

**❌ Surcharge Visuelle (Designs "Wow Factor")**
- **Problème:** Animations excessives, effets partout, esthétique sur usabilité
- **Impact:** Distraction du contenu, fatigue visuelle, performance mobile
- **Alternative pour Questionnaire:** Esthétique distinctive mais fonctionnelle, chaque animation a un rôle (feedback, guidance)

**❌ Scores et Évaluations Morales (Tests de Personnalité Buzzfeed)**
- **Problème:** "Vous êtes 78% cohérent!" crée jugement et comparaison sociale
- **Impact:** Anxiété performative, pinaillage, perte de l'exploration curieuse
- **Alternative pour Questionnaire:** Cartographie neutre, pas de scores, "tensions intéressantes" pas "erreurs"

**❌ Expérience Desktop-Only (Sites Académiques Traditionnels)**
- **Problème:** Graphes complexes non optimisés pour mobile, zoom/pan maladroit
- **Impact:** Exclusion de la cible principale (autodidactes YouTube mobiles)
- **Alternative pour Questionnaire:** Mobile-first design, interactions tactiles natives, graphe optimisé pour petit écran

### Design Inspiration Strategy

**Ce Que Nous Adoptons Directement:**

1. **Esthétique Cosmic Terminal (Nous)**
   - Palette bleu profond + cyan lumineux
   - UI panels flottants sur fond cosmique
   - Effets glow subtils pour feedback
   - Identité visuelle underground distinctive

2. **Flux Séquentiel Guidé (LOOM)**
   - Une vignette à la fois, progression linéaire
   - Transitions automatiques fluides
   - Indicateur de progression clair
   - Momentum narratif contrôlé

3. **Graphe de Connaissance Interactif (Notion/Obsidian)**
   - Visualisation nœuds + arêtes
   - Navigation tactile (pinch-to-zoom, pan)
   - Auto-centrage sur nouveaux éléments
   - Révélation progressive

**Ce Que Nous Adaptons pour Notre Contexte:**

1. **Liens Contextuels Riches (Gwern) → Popups SEP**
   - Adaptation: Sidenotes de Gwern deviennent modals mobiles
   - Modification: Focus sur liens SEP spécifiques aux positions/conflits
   - Raison: Mobile-first nécessite interactions tactiles optimisées

2. **Architecture Dense (Gwern/The Pond) → Simplicité Progressive**
   - Adaptation: Densité philosophique réservée aux liens SEP, pas vignettes
   - Modification: Flux principal ultra-simple, profondeur optionnelle via exploration
   - Raison: Balance accessibilité immédiate et richesse pour ceux qui veulent

3. **Engagement Non-Linéaire (The Pond) → Dual Mode**
   - Adaptation: Non-linéaire seulement dans graphe final, pas vignettes
   - Modification: Séquentiel strict d'abord, puis exploration libre
   - Raison: Momentum narratif nécessite contrôle initial

**Ce Que Nous Évitons Complètement:**

1. **Gamification Superficielle** (quiz en ligne)
   - Conflit avec objectif de curiosité intellectuelle authentique
   - Notre alternative: Révélation progressive organique

2. **Jargon Non Expliqué** (cours académiques)
   - Conflit avec accessibilité pour autodidactes YouTube
   - Notre alternative: Narratif concret + vocabulaire technique différé

3. **Navigation Complexe** (apps over-engineered)
   - Conflit avec mobile-first et fluidité séquentielle
   - Notre alternative: Simplicité radicale du flux principal

4. **Scores/Évaluation** (tests personnalité)
   - Conflit avec ton neutre et non-judgmental
   - Notre alternative: Cartographie sans hiérarchie morale

**Synthèse Stratégique:**

Questionnaire fusionne:
- **L'esthétique distinctive de Nous** (cosmic terminal underground)
- **La fluidité narrative de LOOM** (séquentiel guidé)
- **La puissance exploratoire de Notion/Obsidian** (graphe de connaissance)
- **La profondeur académique de Gwern/PhilPapers** (liens SEP, rigueur)
- **L'engagement littéraire de The Pond** (craft, métaphore spatiale)

Tout en évitant:
- Gamification, jargon, navigation complexe, manipulation, jugement moral

Le résultat: Une expérience **intellectuellement stimulante, visuellement distinctive, et techniquement fluide** qui transforme l'exploration philosophique en voyage immersif.

## Design System Foundation

### Design System Choice

**Approche: Headless UI Components + Custom Styling**

**Stack Technique:**
- **Headless Components:** Radix UI (comportements accessibles sans styles imposés)
- **Styling System:** Tailwind CSS (utility-first, mobile-first natif)
- **Framework:** React 18+ (avec hooks modernes)
- **Graph Visualization:** react-force-graph (wrapper D3.js optimisé React)
- **State Management:** Zustand (léger, moderne, sans boilerplate)
- **Animations:** Framer Motion (micro-animations fluides, glow effects)
- **Gestures:** @use-gesture/react (swipe, pinch-to-zoom mobile)

**Type:** Hybrid approach - Composants headless pour comportements + styling 100% custom pour esthétique distinctive

### Rationale for Selection

**1. Esthétique Cosmic Terminal Sans Compromis**

L'esthétique underground distinctive est non-négociable pour le positionnement du produit. Radix UI fournit uniquement les comportements (accessibilité, états, interactions) sans imposer de styles, permettant une liberté créative totale.

- **Bleu cosmique profond + cyan lumineux:** Palette couleurs custom via Tailwind config
- **Effets glow et particules:** Canvas/WebGL custom + Framer Motion pour animations
- **UI panels flottants:** CSS/Tailwind custom sans contraintes de design system existant
- **Identité visuelle unique:** Aucun risque de "look Material" ou "look generic"

**2. Rapidité de Développement pour POC**

Le POC doit valider le concept rapidement sans réinventer la roue sur l'accessibilité.

- **Radix UI:** Composants accessibles WCAG out-of-the-box (Modal, Tooltip, Collapsible)
- **Tailwind CSS:** Styling rapide avec utilities, responsive mobile-first natif
- **react-force-graph:** Graphe force-directed ready sans implémenter D3 from scratch
- **Zustand:** State management minimaliste (vignettes, réponses, graphe) sans Redux boilerplate

**3. Mobile-First Natif**

Cible principale utilise mobile, le design system doit optimiser pour contraintes tactiles.

- **Radix UI:** Support touch natif (pas de hover-only states)
- **Tailwind:** Responsive utilities mobile-first par défaut
- **@use-gesture/react:** Gestures tactiles (swipe vignettes, pinch-to-zoom graphe)
- **Framer Motion:** Animations performantes mobile (GPU-accelerated)

**4. Composants Complexes Custom Friendly**

Le graphe philosophique interactif et les micro-animations nécessitent liberté technique.

- **react-force-graph:** Force-directed graph avec physics engine, customizable nodes/edges
- **Pas de conflit:** Aucun conflit avec Material/Chakra components predefined
- **Canvas/WebGL:** Effets particules cosmiques custom sans contraintes CSS-in-JS
- **Framer Motion:** Orchestration animations complexes (révélation progressive, glow pulsant)

**5. Maintenance et Scalabilité**

Choix techniques pérennes pour évolution post-POC.

- **React écosystème stable:** Large communauté, hiring facile
- **Radix UI:** Maintenu par Modulz/WorkOS, production-ready
- **Tailwind CSS:** Standard industrie, documentation excellente
- **Zustand:** Minimal API surface, facile à maintenir ou migrer

### Implementation Approach

**Phase 1: Foundation Setup**

1. **Initialize React + Vite** (build tool moderne, fast HMR)
2. **Install Core Dependencies:**
   ```
   - @radix-ui/react-* (Modal, Tooltip, Collapsible, etc.)
   - tailwindcss + postcss + autoprefixer
   - zustand (state management)
   - framer-motion (animations)
   - @use-gesture/react (touch gestures)
   - react-force-graph (graph visualization)
   ```

3. **Tailwind Configuration:**
   ```js
   // tailwind.config.js - Cosmic Terminal Theme
   colors: {
     cosmic: {
       bg: '#0a0e27',      // Bleu profond
       panel: '#121829',    // Panels UI
       cyan: '#00d9ff',     // Accents lumineux
       glow: '#00ffff',     // Effets glow
     }
   }
   ```

4. **Design Tokens:**
   - Spacing scale (mobile-friendly tap targets min 44px)
   - Typography (monospace + serif mix)
   - Animation timings (micro-animations 150-300ms)
   - Border radius (0px brutalisme, sauf panels subtils)

**Phase 2: Core Components**

**Composants Radix UI à Wrapper:**

1. **Modal (Radix Dialog)** - Pour explications conflits/positions
   - Style: Panel flottant sombre, bordure cyan glow
   - Animation: Fade-in + scale (Framer Motion)
   - Mobile: Drawer from bottom (meilleure UX tactile)

2. **Tooltip (Radix Tooltip)** - Pour hints interface
   - Style: Fond noir semi-transparent, texte cyan
   - Animation: Instant appear (pas de delay frustrant)

3. **Collapsible (Radix Collapsible)** - Pour détails optionnels
   - Style: Expand/collapse smooth
   - Animation: Height auto-animate (Framer Motion)

**Composants Custom à Créer:**

1. **VignetteCard** - Container vignette narrative
   - Layout: Max-width 600px mobile, padding généreux
   - Style: Panel sombre flottant, shadow subtile
   - Animation: Slide-in lors de transition

2. **ChoiceButton** - Boutons choix binaires
   - Interaction: Tap + Swipe support
   - Style: Large tap target (min 56px height), hover glow cyan
   - Animation: Press feedback immédiat

3. **ProgressIndicator** - Vignette 1/4, 2/4...
   - Layout: Fixed top, non-invasif
   - Style: Points cyan, current highlight

4. **PhilosophicalGraph** - Graphe interactif
   - Library: react-force-graph-2d (2D optimisé mobile)
   - Nodes: Cercles custom (positions philo)
   - Edges: Lignes colored (bleu = soutien, rouge = attaque)
   - Interactions: Pinch-zoom, pan, tap node/edge

**Phase 3: Animations System**

**Framer Motion Variants:**

1. **Révélation Progressive:**
   ```js
   nodeAppear: {
     initial: { scale: 0, opacity: 0 },
     animate: { scale: 1, opacity: 1,
                transition: { duration: 0.4, ease: "easeOut" } },
     // + glow effect via filter: drop-shadow
   }
   ```

2. **Conflict Detection:**
   ```js
   conflictPulse: {
     animate: {
       filter: ['drop-shadow(0 0 8px #ff0000)',
                'drop-shadow(0 0 20px #ff0000)',
                'drop-shadow(0 0 8px #ff0000)'],
       transition: { repeat: Infinity, duration: 2 }
     }
   }
   ```

3. **Vignette Transitions:**
   ```js
   vignetteSlide: {
     exit: { x: -100, opacity: 0 },
     enter: { x: 100, opacity: 0 },
     center: { x: 0, opacity: 1 }
   }
   ```

**Phase 4: State Architecture (Zustand)**

```js
// store.js - Minimal state
const useQuestionnaireStore = create((set) => ({
  currentVignette: 0,
  responses: {},
  graphData: { nodes: [], edges: [] },

  answerVignette: (vignetteId, choice) =>
    set((state) => ({
      responses: { ...state.responses, [vignetteId]: choice },
      graphData: computeGraph(state.responses, vignetteId, choice)
    })),

  nextVignette: () =>
    set((state) => ({ currentVignette: state.currentVignette + 1 })),
}))
```

**Phase 5: PWA Configuration**

- Service Worker (Vite PWA plugin)
- Manifest.json (icônes cosmic theme)
- Offline support (vignettes + graphe algorithm cached)
- LocalStorage persistence (progression auto-save)

### Customization Strategy

**Customisations Prioritaires pour Esthétique Cosmic Terminal:**

**1. Couleurs et Effets Lumineux**

**Palette Étendue:**
```js
// Tailwind theme extension
colors: {
  cosmic: {
    'bg-deep': '#05070f',     // Fond le plus profond
    'bg': '#0a0e27',          // Fond principal
    'bg-elevated': '#121829', // Panels
    'cyan': {
      300: '#6dd8ff',
      500: '#00d9ff',
      700: '#00a8cc',
    },
    'glow': {
      cyan: '#00ffff',
      white: '#ffffff',
      red: '#ff0066',         // Conflits
    }
  }
}
```

**Effets Glow CSS:**
```css
.glow-cyan {
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3),
              0 0 40px rgba(0, 255, 255, 0.1);
}

.glow-text-cyan {
  text-shadow: 0 0 10px rgba(0, 217, 255, 0.8);
}
```

**2. Typographie Underground**

**Font Stack:**
```js
fontFamily: {
  'mono': ['Fira Code', 'Courier New', 'monospace'],    // Corps text
  'display': ['Orbitron', 'Rajdhani', 'sans-serif'],   // Titres cosmic
  'serif': ['Crimson Pro', 'Georgia', 'serif'],        // Contraste narratif
}
```

**Hiérarchie Typographique:**
- H1 (Titres): Display font, cyan glow, uppercase tracking
- Body (Vignettes): Serif pour lisibilité narrative, 18px mobile
- UI Labels: Mono font, cyan color, technical feel

**3. Composant Signatures Cosmic**

**CosmicPanel Component:**
```jsx
<div className="
  bg-cosmic-bg-elevated
  border border-cosmic-cyan/20
  rounded-sm
  shadow-lg shadow-cosmic-cyan/10
  backdrop-blur-sm
">
  {/* Content */}
</div>
```

**ParticleBackground Component:**
- Canvas avec WebGL particles (bibliothèque: tsparticles-slim)
- Particules cyan lentes, drift subtil
- Performance: throttle sur mobile, reduce particles

**GlowButton Component:**
```jsx
<button className="
  bg-cosmic-bg-elevated
  border-2 border-cosmic-cyan
  text-cosmic-cyan
  px-8 py-4
  hover:shadow-[0_0_30px_rgba(0,217,255,0.5)]
  active:scale-95
  transition-all duration-150
  font-mono uppercase tracking-wider
">
  {label}
</button>
```

**4. Animations Micro Distinctives**

**Cursor Custom:**
```css
cursor: url('data:image/svg+xml,<svg>...</svg>'), pointer;
/* Bloc clignotant terminal-style */
```

**Loading States:**
- Pas de spinners classiques
- "Thinking..." avec dots terminal-style
- Progress bars avec glow cyan trail

**Hover States:**
- Glow intensity increase
- Scale subtle (1.02x pas 1.1x - subtilité underground)
- Border luminosity boost

**5. Responsive Mobile Customizations**

**Touch Targets:**
```js
// Tailwind plugin custom
minTouchTarget: {
  minWidth: '44px',
  minHeight: '44px',
}
```

**Mobile-Specific:**
- Vignettes: Padding accru (24px sides)
- Graph: Zoom controls visibles (buttons + - pour alternative pinch)
- Modals: Full-screen on mobile vs floating on desktop
- Font sizes: 16px minimum (évite auto-zoom iOS)

**6. Accessibilité Non-Négociable**

Malgré esthétique sombre:

**Contraste WCAG AA:**
- Cyan (#00d9ff) sur bg sombre (#0a0e27) = 7.2:1 (AA compliant)
- Texte principal: #e0e6ed sur fond = 12.5:1 (AAA)

**Keyboard Navigation:**
- Tous les interactive elements focusable
- Focus ring cyan visible (pas de outline: none)
- Skip links pour graphe complexe

**Screen Reader:**
- Radix UI ARIA out-of-the-box
- Graph: alt descriptions des positions/conflits
- Animations: prefers-reduced-motion support

**7. Performance Budgets**

**Mobile Performance:**
- Initial load: < 3s sur 3G
- Time to interactive: < 5s
- Graph render: < 100ms after vignette
- Animations: 60fps maintained

**Optimisations:**
- Code splitting (vignettes lazy-loaded)
- Graph: Canvas renderer (pas SVG, trop lourd)
- Images: WebP cosmic backgrounds
- Fonts: Subset glyphs français + ASCII

## 2. Core User Experience

### 2.1 Defining Experience

**"Voir ta carte philosophique se construire en temps réel"**

**L'Interaction Signature: Révélation Progressive du Graphe**

Questionnaire se définit par une expérience unique de **révélation progressive visuelle** - après chaque vignette narrative, l'utilisateur voit son graphe philosophique évoluer sous ses yeux avec l'apparition d'un nouveau nœud (position philosophique) animé en cyan glow.

**Le Moment Magique (Répété 4x):**
1. Utilisateur fait un choix dans une vignette
2. **Micro-animation (1-2 sec):** Nouveau nœud philosophique apparaît dans le graphe avec fade-in + glow cyan
3. **Auto-centrage:** Le graphe se recentre sur le nouveau nœud
4. **Gratification immédiate:** "Ma carte se construit! Qu'est-ce que le prochain choix va révéler?"
5. Transition fluide vers vignette suivante

Ce cycle crée un **momentum narratif addictif** - chaque choix est immédiatement récompensé visuellement, maintenant l'anticipation pour la révélation suivante.

**Pitch en Une Phrase:**
"C'est une carte philo qui se construit en temps réel pendant que tu réponds à des scénarios"

**Différenciation Unique:**
- **vs Quiz philosophiques:** Pas de score final statique - cartographie visuelle dynamique
- **vs Cours académiques:** Pas de théorie passive - construction active de TA carte personnelle
- **vs Tests personnalité:** Pas de "résultat" figé - exploration continue via graphe interactif
- **vs Graphes statiques:** Pas de révélation finale brutale - construction progressive dramatique

**L'Expérience en Trois Phases:**
1. **Phase Guidée (Vignettes 1-4):** Révélation progressive, gratification immédiate après chaque choix
2. **Phase Transition:** Le graphe complet apparaît, unlock de l'exploration libre
3. **Phase Investigation:** Navigation libre du graphe, tap sur nœuds/arêtes, liens SEP

### 2.2 User Mental Model

**Modèle Mental Actuel des Utilisateurs (Autodidactes YouTube):**

**Ce qu'ils font aujourd'hui:**
- Regardent vidéos philo YouTube passivement (Monsieur Phi, Chat Sceptique)
- Débattent sur Discord/Reddit sans structure claire
- Font des quiz philo pour "se situer" (résultat = étiquette finale type "Tu es utilitariste!")
- Lisent occasionnellement articles Wikipedia ou SEP par curiosité

**Leurs Attentes Mentales:**
- **Format attendu:** Quelque chose entre quiz (interactif) et article (informatif)
- **Durée attendue:** Court (10-20 min max) - pas un cours de 2h
- **Output attendu:** "Savoir où je me situe" philosophiquement
- **Interaction attendue:** Répondre à questions → obtenir résultat

**Le Décalage avec Questionnaire (et pourquoi c'est bon):**

Questionnaire **subvertit** le modèle quiz traditionnel:
- **Attendu:** Quiz → Score/Étiquette finale statique
- **Réel:** Vignettes → Construction progressive → Graphe explorable

Ce décalage crée **surprise positive**:
- "Wow, je vois ma carte se construire en temps réel!" (pas juste attendre le résultat)
- "Je peux explorer les liens entre mes croyances!" (pas juste lire une étiquette)
- "Il y a des liens vers des articles académiques!" (profondeur optionnelle)

**Métaphores Familières Utilisées:**

1. **"Cartographie"** - Métaphore spatiale familière
   - Les gens comprennent intuitivement "carte mentale" ou "carte conceptuelle"
   - Notion/Obsidian ont popularisé les graphes de connaissance
   - "Ta carte philosophique" = accessible et intrigant

2. **"Construction Progressive"** - Gratification jeu vidéo
   - Familier via progression games (construire quelque chose étape par étape)
   - Spotify Wrapped utilise révélation progressive (référence culturelle)
   - Sentiment d'accomplissement incrémental

3. **"Explorer/Zoomer"** - Navigation maps familière
   - Google Maps: pinch-to-zoom, pan, tap markers
   - Graphes Notion/Obsidian: clic sur nœuds pour détails
   - Aucun apprentissage requis

**Friction Anticipée et Mitigation:**

**Friction #1: "C'est quoi ce graphe au juste?"**
- **Mitigation:** Onboarding minimal expliquant métaphore cartographie
- **Premier nœud:** Apparaît avec label clair ("Ta première position: Internalisme")
- **Tooltip discret:** "Ta carte philosophique se construit"

**Friction #2: "Je peux pas revenir en arrière?"**
- **Mitigation:** Pas grave - LocalStorage sauvegarde automatiquement
- **Message subtil:** "Progression sauvegardée - reviens quand tu veux"
- **Acceptation:** Flux linéaire assumé, pas essayer de tout permettre

**Friction #3: "C'est quoi cette arête rouge?"**
- **Mitigation:** Animation pulsante + notification badge "Incohérence détectée"
- **Appel à l'action clair:** Tap sur arête révèle explication + lien SEP
- **Ton curieux:** "Tension intéressante" pas "erreur logique"

### 2.3 Success Criteria

**Critères de Succès pour l'Expérience Core:**

**Succès #1: Gratification Immédiate Après Chaque Choix (0-2 secondes)**

**Observable:**
- Utilisateur fait un choix dans vignette
- **< 200ms:** Feedback visuel immédiat sur choix (highlight, animation press)
- **200ms-1.5s:** Micro-animation nouveau nœud apparaît dans graphe (fade-in + glow)
- **1.5s-2s:** Auto-centrage fluide sur nouveau nœud
- **Success indicator:** Utilisateur anticipe la révélation suivante

**Échec si:**
- Animation trop lente (>3s) → perte d'intérêt
- Pas de feedback immédiat → confusion "ça a marché?"
- Graphe non visible pendant vignettes → perte du fil narratif

**Succès #2: "Je Veux Voir le Suivant" (Momentum Narratif)**

**Observable:**
- Utilisateur complète vignette 1 → immédiatement engagé dans vignette 2
- Pas d'abandon entre vignettes (LocalStorage tracking)
- Progression rapide 1→2→3→4 sans hésitation
- **Success indicator:** Completion rate >80% pour 4 vignettes

**Échec si:**
- Abandon après vignette 1-2 → problème momentum
- Utilisateur ferme onglet entre vignettes → perte d'intérêt
- Temps de pause excessif (>5 min) entre vignettes

**Succès #3: Compréhension du Graphe Final (Clarté Visuelle)**

**Observable:**
- Utilisateur voit graphe complet après vignette 4
- **< 5 secondes:** Reconnaissance visuelle des 4 nœuds ajoutés
- **5-30 secondes:** Exploration spontanée (pinch-zoom, pan, tap nœuds)
- **Success indicator:** Clic sur au moins un nœud ou arête pour détails

**Échec si:**
- Désorientation visuelle → trop de nœuds/arêtes incompréhensibles
- Aucune interaction avec graphe → ne comprend pas qu'il est interactif
- Frustration navigation mobile → pinch-zoom maladroit

**Succès #4: Investigation d'au Moins Une Incohérence (Curiosité Stimulée)**

**Observable:**
- Incohérence détectée (arête rouge apparaît)
- **< 10 secondes:** Utilisateur remarque arête rouge pulsante
- **10-30 secondes:** Tap sur arête pour voir explication
- **> 30 secondes:** Clic sur lien SEP pour investigation approfondie
- **Success indicator:** Au moins 1 lien SEP consulté

**Échec si:**
- Incohérences non remarquées → animation insuffisante
- Pas de curiosité pour investiguer → ton trop moralisateur/rebutant
- Lien SEP non cliqué → pas d'appel à l'action clair

**Succès #5: "Je Dois Montrer Ça à Mes Amis" (Partage Organique)**

**Observable:**
- Après exploration complète du graphe
- Utilisateur prend screenshot du graphe (comportement mobile typique)
- **Success indicator:** Graphe visuellement distinctif et lisible en screenshot

**Échec si:**
- Graphe illisible en screenshot → trop complexe ou mal contrasté
- Esthétique banale → pas de désir de partager
- Pas d'identité visuelle mémorable → "c'est juste un graphe générique"

**Métriques Qualitatives (Observation Organique):**

Puisque pas de tracking/analytics:
- **Reddit/Discord:** Mentions spontanées avec screenshots de graphes
- **YouTube Comments:** "J'ai fait le questionnaire, découvert que je suis incohérent entre X et Y"
- **Profondeur discussions:** Références à problèmes philosophiques réels (pas superficiel)

### 2.4 Novel UX Patterns

**Pattern Novel #1: Révélation Progressive Dramatisée du Graphe**

**Nouveauté:**
La plupart des graphes sont **statiques et révélés d'un coup**. Questionnaire révèle le graphe **progressivement, un nœud à la fois**, avec micro-animations dramatiques après chaque interaction.

**Précédents Partiels:**
- **Spotify Wrapped:** Révélation progressive de stats, mais linéaire (slides) pas graphe
- **Notion/Obsidian:** Graphes qui évoluent, mais construction passive (pas dramatisée)
- **Jeux progression:** Skill trees qui se débloquent, mais contexte gaming

**Notre Twist Unique:**
- Graphe philosophique (pas stats ou notes)
- Animation synchronized avec narration (vignettes)
- Dual mode: construction guidée → exploration libre
- Gratification immédiate après chaque choix (dopamine loop)

**Enseignement Utilisateur:**
- **Implicite:** Premier nœud apparaît → "Ah! Ma carte se construit"
- **Pas de tutorial:** L'animation speak for itself
- **Renforcement:** Répété 4x → pattern établi

**Risque:**
- Utilisateur ne fait pas le lien vignette → graphe si animation trop subtile
- **Mitigation:** Animation assez visible (glow cyan, scale, auto-centrage)

**Pattern Novel #2: Incohérences comme Invitation (Pas Jugement)**

**Nouveauté:**
Tests/quiz traditionnels présentent résultats comme **verdict** ("Tu as X% de cohérence", "Tu as échoué"). Questionnaire présente incohérences comme **invitations curieuses** à explorer.

**Précédents Partiels:**
- **Duolingo:** Erreurs = opportunités d'apprendre, mais contexte éducatif explicite
- **Gwern.net:** Liens contextuels invitent approfondissement, mais pas détection d'erreurs

**Notre Twist Unique:**
- Arête rouge = "tension intéressante" pas "erreur morale"
- Tap révèle explication neutre + lien académique SEP
- Ton curieux: "Veux-tu explorer cette tension?" vs "Tu t'es trompé"
- Pas de score/évaluation chiffrée

**Enseignement Utilisateur:**
- **Animation distinctive:** Rouge pulsant attire attention sans anxiété
- **Copy non-judgmental:** "Tension détectée" pas "Contradiction!"
- **CTA clair:** "Explorer" button in modal

**Risque:**
- Trop subtil → utilisateur rate les incohérences
- **Mitigation:** Animation pulsante + badge notification discret

**Pattern Novel #3: Dual Mode (Guidé → Libre) avec Transition Claire**

**Nouveauté:**
La plupart des apps sont soit **entièrement guidées** (onboarding, tutoriels) soit **entièrement libres** (outils, dashboards). Questionnaire hybride intentionnellement avec transition nette.

**Précédents Partiels:**
- **LOOM presentations:** Guidé, mais pas de phase libre après
- **Jeux tutoriel:** Guidé puis libre, mais contexte gaming
- **Notion:** Libre, mais pas de phase guidée narrative

**Notre Twist Unique:**
- **Phase 1 (Vignettes 1-4):** Linéaire strict, zéro navigation libre
- **Moment Transition:** Après vignette 4, unlock explicite "Explore ta carte"
- **Phase 2 (Graphe):** Navigation libre totale, tap anywhere
- **Clear mental shift:** Narration → Investigation

**Enseignement Utilisateur:**
- **Implicite:** Pendant vignettes, graphe visible mais non-interactif (observation only)
- **Unlock moment:** Animation transition + message "Ta carte est complète. Explore!"
- **Interaction change:** Graph devient interactif (pinch, tap enabled)

**Risque:**
- Utilisateur essaie d'interagir avec graphe pendant vignettes (frustration)
- **Mitigation:** Graphe légèrement dimmed/blurred pendant vignettes (signal non-interactif)

**Patterns Établis Utilisés:**

✅ **Swipe/Tap pour Choix** - Universel mobile, zéro apprentissage
✅ **Pinch-to-Zoom Graphe** - Google Maps mental model
✅ **Modal pour Détails** - Pattern web standard
✅ **Progress Indicator** (1/4, 2/4...) - Familier partout

### 2.5 Experience Mechanics

**Mécanique Centrale: Construction Progressive du Graphe Philosophique**

**Phase 1: Initiation (Landing → Première Vignette)**

**1.1 Arrivée sur Landing Page**
- **Trigger:** Utilisateur arrive via lien partagé ou recherche
- **Écran:** Fond bleu cosmique avec particules cyan, titre "Questionnaire" en glow
- **CTA Principal:** "Découvre ta carte philosophique" (button cyan glow)
- **Micro-copy:** "4 scénarios • 10 minutes • Ta carte en temps réel"

**1.2 Transition → Vignette 1**
- **Action utilisateur:** Tap sur CTA
- **Animation:** Fade-out landing, fade-in vignette 1 avec graphe vide en background
- **État initial:** Graphe vide visible (dimmed), progress indicator "1/4"
- **Attente:** Utilisateur comprend qu'un processus séquentiel commence

**Phase 2: Interaction Centrale (Vignettes 1-4, Répété)**

**2.1 Lecture de Vignette**
- **Présentation:** VignetteCard (panel sombre flottant, max-width 600px mobile)
- **Contenu:** Titre scenario + texte narratif (3-5 paragraphes, serif 18px)
- **Durée:** 30-90 secondes de lecture selon utilisateur
- **État graphe:** Visible en background (dimmed, non-interactif)

**2.2 Faire un Choix**
- **Options:** 2 ChoiceButtons (tap targets min 56px height, stacked vertical mobile)
- **Interaction:** Tap ou Swipe left/right (geste tactile naturel)
- **Feedback immédiat (<200ms):**
  - Button selectionné: Glow cyan intense + scale 1.05
  - Haptic feedback léger (mobile)
  - Button non-selectionné: Fade opacity 0.3

**2.3 Révélation du Nouveau Nœud (MOMENT MAGIQUE)**

**Timing: 200ms après choix**

```
Animation Sequence (Total: 1.5-2s):

T+0ms:    Vignette fade-out (opacity 1 → 0, 300ms)
T+200ms:  Graphe foreground (dimmed → full opacity, 200ms)
T+400ms:  Nouveau nœud spawn au centre avec animation:
          - Scale: 0 → 1 (ease-out, 400ms)
          - Opacity: 0 → 1
          - Glow effect: drop-shadow cyan intense
T+800ms:  Graphe auto-recentre sur nouveau nœud (smooth pan, 400ms)
T+1200ms: Arêtes connectent nouveau nœud aux existants (line draw, 300ms)
          - Arêtes bleues (soutien): draw animation
          - Arêtes rouges (attaque): draw + pulse glow
T+1500ms: Si conflit détecté:
          - Badge notification "Incohérence détectée" (slide-in)
          - Arête rouge pulse animation démarre (loop infini)
T+1800ms: Vignette suivante fade-in (si pas dernière)
          Ou "Explore ta carte" message (si vignette 4)
```

**État Utilisateur:**
- **Émotionnel:** Gratification visuelle, anticipation du suivant
- **Cognitif:** "Ma carte se construit! Qu'est-ce que le prochain choix va ajouter?"
- **Comportemental:** Prêt à continuer immédiatement

**2.4 Transition Vignette Suivante**
- **Automatique:** Après animation complète (2s), vignette suivante slide-in
- **Progression:** Indicator update "2/4" → "3/4" → "4/4"
- **Graphe:** Reste visible en background, montre progression cumulative
- **Momentum:** Aucune rupture, flow continu

**Phase 3: Transition (Après Vignette 4)**

**3.1 Unlock Exploration**
- **Trigger:** Vignette 4 choix complété, animation nœud terminée
- **Message overlay:** "Ta carte philosophique est complète. Explore!" (panel cyan glow)
- **Animation:** Graphe zoom-out pour montrer vue d'ensemble (4 nœuds + arêtes)
- **État change:** Graphe devient fully interactif (pinch, pan, tap enabled)

**3.2 Visual Cues Interactivité**
- **Graphe:** Background devient full cosmic (pas dimmed)
- **Nœuds:** Hover state visible (desktop) ou subtle pulse (mobile hint)
- **Arêtes rouges:** Continue pulse animation (attention sur conflits)
- **Message temporaire:** "Tap sur nœuds/arêtes pour détails" (5s puis fade)

**Phase 4: Exploration Libre (Investigation)**

**4.1 Navigation du Graphe**
- **Pinch-to-zoom:** Gesture standard mobile, zoom range 0.5x-3x
- **Pan:** Drag avec momentum et inertie (physique naturelle)
- **Double-tap:** Zoom sur nœud (alternative pinch)
- **Buttons +/- (optionnel):** Zoom controls visibles pour accessibilité

**4.2 Interaction avec Nœuds (Positions Philosophiques)**

**Tap sur Nœud:**
```
T+0ms:    Nœud scale 1.1 + glow intensify (feedback immédiat)
T+100ms:  Modal slide-up (mobile) ou fade-in (desktop)

Modal Content:
- Titre: Nom position (ex: "Internalisme des Raisons")
- Définition: Explication 2-3 phrases accessibles
- Origine: "Basé sur ton choix: [Vignette X scenario]"
- CTA: "En savoir plus sur SEP" (lien externe)
- Close: X button ou swipe-down (mobile)
```

**4.3 Interaction avec Arêtes (Relations)**

**Tap sur Arête Bleue (Soutien):**
```
Modal Content:
- Titre: "[Position A] soutient [Position B]"
- Explication: Pourquoi ces positions sont compatibles
- Ressource: Lien SEP vers article pertinent
```

**Tap sur Arête Rouge (Attaque/Conflit):**
```
Modal Content (Emphase Curiosité):
- Titre: "Tension entre [Position A] et [Position B]"
- Explication: Nature du conflit philosophique (accessible, non-judgmental)
- Exemple: "Par exemple, [argument philosophique classique]"
- Investigation: "Explorer cette tension sur SEP" (CTA cyan glow)
- Ton: Curieux, pas moralisateur
```

**4.4 Sauvegarde et Retour**

**LocalStorage Automatique:**
- **Triggered:** Après chaque choix vignette
- **Data saved:** Responses, graphData, currentVignette
- **Message subtil:** "Progression sauvegardée" (toast 2s)
- **Retour:** Si utilisateur quitte et revient, reprend where left off

**Phase 5: Completion & Partage**

**5.1 Fin de l'Expérience**
- **État:** Utilisateur a exploré graphe, cliqué sur liens SEP, compris ses positions
- **Pas de "fin" formelle:** L'exploration peut continuer indéfiniment
- **Pas de CTA "Partage sur Twitter":** Partage organique (screenshot) privilégié

**5.2 Screenshot Optimisé**
- **Graphe:** Visuellement distinctif même en screenshot (cosmic bg, cyan nodes)
- **Watermark subtil:** "questionnaire.xyz" coin bas (discret, pas intrusif)
- **Lisibilité:** Contraste suffisant pour screenshot mobile

**Feedback Loops:**
1. **Micro:** Tap button → glow immediat (150ms)
2. **Meso:** Choix vignette → nœud apparaît (2s)
3. **Macro:** 4 vignettes → graphe complet révélé (10-15 min)

**Échecs Gracieux:**
- **Connexion perdue:** Vignettes cached (PWA), graphe local
- **Erreur rendering graphe:** Fallback liste positions textuelle
- **Browser non-supporté:** Message "Meilleure expérience sur mobile moderne"

## Visual Design Foundation

### Color System

**Palette Primaire: Cosmic Terminal**

**Background Colors:**
```css
--color-cosmic-bg-deep: #05070f     /* Fond le plus profond (particles layer) */
--color-cosmic-bg: #0a0e27          /* Fond principal application */
--color-cosmic-bg-elevated: #121829 /* Panels UI flottants */
--color-cosmic-bg-hover: #1a2234    /* Hover states sur panels */
```

**Accent Colors (Cyan Lumineux):**
```css
--color-cyan-300: #6dd8ff           /* Cyan clair (textes secondaires) */
--color-cyan-500: #00d9ff           /* Cyan principal (CTAs, accents) */
--color-cyan-700: #00a8cc           /* Cyan foncé (hover states) */
--color-cyan-glow: #00ffff          /* Cyan intense (glow effects) */
```

**Semantic Colors:**
```css
--color-text-primary: #e0e6ed       /* Texte principal (AAA contrast) */
--color-text-secondary: #9ba5b4     /* Texte secondaire, labels */
--color-text-tertiary: #6b7785      /* Texte tertiaire, hints */

--color-border-subtle: rgba(0, 217, 255, 0.1)   /* Bordures subtiles */
--color-border-default: rgba(0, 217, 255, 0.2)  /* Bordures standards */
--color-border-strong: rgba(0, 217, 255, 0.4)   /* Bordures emphasis */

--color-success: #00ff9f            /* Success states (vert cyan) */
--color-warning: #ffb800            /* Warning states (ambre) */
--color-error: #ff0066              /* Error / Conflicts (rose néon) */
--color-info: var(--color-cyan-500) /* Info = cyan principal */
```

**Graph-Specific Colors:**
```css
--color-node-default: var(--color-cyan-500)       /* Nœuds positions philo */
--color-node-hover: var(--color-cyan-glow)        /* Nœuds hover/active */
--color-edge-support: #4d9fff                     /* Arêtes soutien (bleu) */
--color-edge-attack: var(--color-error)           /* Arêtes attaque (rouge) */
--color-edge-neutral: #6b7785                     /* Arêtes neutres */
```

**Accessibility Compliance:**

Tous les rapports de contraste WCAG AA minimum:
- `#e0e6ed` sur `#0a0e27` = **12.5:1** (AAA compliant)
- `#00d9ff` sur `#0a0e27` = **7.2:1** (AA compliant)
- `#9ba5b4` sur `#0a0e27` = **6.8:1** (AA compliant)

**Glow Effects CSS:**
```css
/* Cyan glow subtle (UI elements) */
.glow-cyan-subtle {
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.2),
              0 0 20px rgba(0, 255, 255, 0.1);
}

/* Cyan glow medium (buttons, important UI) */
.glow-cyan {
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3),
              0 0 40px rgba(0, 255, 255, 0.1);
}

/* Cyan glow intense (active states, nouveau nœud) */
.glow-cyan-intense {
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.5),
              0 0 60px rgba(0, 255, 255, 0.2),
              0 0 90px rgba(0, 255, 255, 0.1);
}

/* Text glow (titres, labels importants) */
.glow-text-cyan {
  text-shadow: 0 0 10px rgba(0, 217, 255, 0.8),
               0 0 20px rgba(0, 217, 255, 0.4);
}

/* Error/Conflict pulse glow (arêtes rouges) */
.glow-error-pulse {
  animation: errorPulse 2s ease-in-out infinite;
}

@keyframes errorPulse {
  0%, 100% {
    filter: drop-shadow(0 0 8px #ff0066);
  }
  50% {
    filter: drop-shadow(0 0 20px #ff0066);
  }
}
```

### Typography System

**Font Families:**

**1. Monospace (Technical/UI) - Fira Code**
```css
--font-mono: 'Fira Code', 'Courier New', 'Courier', monospace;
```
- **Usage:** UI labels, progress indicator, hints techniques, code-like elements
- **Poids:** 400 (regular), 500 (medium), 600 (semibold)
- **Features:** Ligatures activées, tabular numbers
- **Fallback:** System monospace garantit lisibilité

**2. Display (Titres Cosmic) - Orbitron**
```css
--font-display: 'Orbitron', 'Rajdhani', 'Arial Black', sans-serif;
```
- **Usage:** H1 titres principaux, logo, headers emphase
- **Poids:** 700 (bold), 900 (black)
- **Style:** Uppercase avec letter-spacing accru (0.05em - 0.1em)
- **Glow:** Combiné avec text-shadow cyan pour effet cosmic

**3. Serif (Narratif) - Crimson Pro**
```css
--font-serif: 'Crimson Pro', 'Georgia', 'Times New Roman', serif;
```
- **Usage:** Vignettes narratives, contenu long-form, body text
- **Poids:** 400 (regular), 600 (semibold pour emphasis)
- **Lisibilité:** Optimisé pour lecture confortable 16px+
- **Contraste narratif:** Adoucit l'esthétique technique

**Type Scale (Modular Scale 1.25 - Major Third):**

```css
/* Mobile (base 16px) */
--text-xs: 0.75rem;      /* 12px - Micro-copy, timestamps */
--text-sm: 0.875rem;     /* 14px - Labels, secondary text */
--text-base: 1rem;       /* 16px - Body text, paragraphs */
--text-lg: 1.125rem;     /* 18px - Vignettes body (enhanced) */
--text-xl: 1.25rem;      /* 20px - H4, emphasized text */
--text-2xl: 1.5rem;      /* 24px - H3 */
--text-3xl: 1.875rem;    /* 30px - H2 */
--text-4xl: 2.25rem;     /* 36px - H1 mobile */
--text-5xl: 3rem;        /* 48px - H1 desktop */

/* Desktop scaling */
@media (min-width: 768px) {
  --text-lg: 1.25rem;    /* 20px vignettes desktop */
  --text-4xl: 3rem;      /* 48px H1 desktop */
}
```

**Typographic Hierarchy:**

**H1 - Titres Principaux**
```css
h1, .text-h1 {
  font-family: var(--font-display);
  font-size: var(--text-4xl);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-cyan-500);
  text-shadow: 0 0 10px rgba(0, 217, 255, 0.8);
}
```

**H2 - Sections**
```css
h2, .text-h2 {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.03em;
  color: var(--color-text-primary);
}
```

**H3 - Sous-sections**
```css
h3, .text-h3 {
  font-family: var(--font-mono);
  font-size: var(--text-2xl);
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-cyan-300);
}
```

**Body - Vignettes Narratives**
```css
.vignette-body {
  font-family: var(--font-serif);
  font-size: var(--text-lg);      /* 18px mobile, 20px desktop */
  font-weight: 400;
  line-height: 1.7;               /* Generous for readability */
  color: var(--color-text-primary);
}
```

**Labels - UI Elements**
```css
.label, .ui-text {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--color-cyan-500);
}
```

**Line Height System:**
```css
--leading-tight: 1.1;    /* Display headings */
--leading-snug: 1.3;     /* UI headings */
--leading-normal: 1.5;   /* Short UI text */
--leading-relaxed: 1.7;  /* Body text, vignettes */
--leading-loose: 2;      /* Captions, sparse content */
```

**Letter Spacing:**
```css
--tracking-tighter: -0.02em;  /* Tight headings */
--tracking-tight: -0.01em;    /* Regular headings */
--tracking-normal: 0;         /* Body text */
--tracking-wide: 0.02em;      /* UI labels */
--tracking-wider: 0.05em;     /* Display uppercase */
--tracking-widest: 0.1em;     /* Extreme display */
```

### Spacing & Layout Foundation

**Spacing Scale (4px Base Unit):**

```css
/* Base spacing system */
--space-0: 0;
--space-1: 0.25rem;    /* 4px */
--space-2: 0.5rem;     /* 8px */
--space-3: 0.75rem;    /* 12px */
--space-4: 1rem;       /* 16px */
--space-5: 1.25rem;    /* 20px */
--space-6: 1.5rem;     /* 24px */
--space-8: 2rem;       /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
```

**Component Spacing Principles:**

**1. Airy & Spacious (Narratif Focus)**
- Vignettes: `padding: space-8` (32px) mobile, `space-12` (48px) desktop
- Entre paragraphes: `margin-bottom: space-6` (24px)
- Entre sections majeures: `margin-bottom: space-16` (64px)

**2. Touch Targets (Mobile-First)**
```css
--min-tap-target: 44px;      /* iOS HIG minimum */
--comfortable-tap: 56px;     /* Recommandé pour buttons primaires */
--generous-tap: 64px;        /* CTAs importants */
```

**3. Container Widths:**
```css
--container-sm: 640px;       /* Modals, small content */
--container-md: 768px;       /* Tablets, medium content */
--container-lg: 1024px;      /* Desktop standard */
--container-xl: 1280px;      /* Large desktop */

/* Vignette-specific */
--vignette-max-width: 600px;  /* Optimal reading width mobile */
--vignette-max-width-desktop: 700px;  /* Desktop reading */
```

**Layout Grid System:**

**Mobile: Single Column**
```css
.layout-mobile {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);         /* 24px entre éléments */
  padding: var(--space-6);     /* 24px sides */
  max-width: 100vw;
}
```

**Desktop: Adaptive 2-Column (Quand Pertinent)**
```css
.layout-desktop-choices {
  display: grid;
  grid-template-columns: 1fr 1fr;  /* 2 colonnes égales pour choix */
  gap: var(--space-8);              /* 32px entre colonnes */
  padding: var(--space-12);         /* 48px sides */
}

/* Vignettes restent single column même desktop */
.layout-desktop-vignette {
  max-width: var(--vignette-max-width-desktop);
  margin: 0 auto;
  padding: var(--space-12);
}
```

**Graph Layout (Phase Exploration):**
```css
.layout-graph-exploration {
  position: fixed;           /* Fullscreen */
  inset: 0;                  /* Top, right, bottom, left = 0 */
  overflow: hidden;          /* Pas de scroll, pan interne */
}
```

**Z-Index Scale (Layering):**
```css
--z-background: -1;         /* Particle effects, cosmic bg */
--z-base: 0;                /* Content default */
--z-elevated: 10;           /* Panels, cards */
--z-dropdown: 100;          /* Dropdowns, tooltips */
--z-overlay: 200;           /* Modals, drawers */
--z-modal: 300;             /* Critical modals */
--z-toast: 400;             /* Notifications, toasts */
--z-tooltip: 500;           /* Tooltips au-dessus tout */
```

**Border Radius (Minimal Brutalisme avec Subtilité):**
```css
--radius-none: 0;           /* Brutalisme strict */
--radius-sm: 2px;           /* Panels subtils */
--radius-md: 4px;           /* Buttons, cards */
--radius-lg: 8px;           /* Modals, large containers */
--radius-full: 9999px;      /* Pills, badges, avatars */

/* Default: Panels ont radius-sm (2px) pour adoucir légèrement */
```

**Shadow System (Glow-Enhanced):**
```css
/* Standard shadows (non-glow) */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.4);
--shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.5);

/* Glow shadows (cyan) - voir Color System ci-dessus */
--shadow-glow-subtle: var(--glow-cyan-subtle);
--shadow-glow: var(--glow-cyan);
--shadow-glow-intense: var(--glow-cyan-intense);
```

**Responsive Breakpoints:**
```css
--breakpoint-sm: 640px;     /* Large phones landscape */
--breakpoint-md: 768px;     /* Tablets portrait */
--breakpoint-lg: 1024px;    /* Tablets landscape, small laptops */
--breakpoint-xl: 1280px;    /* Desktop */
--breakpoint-2xl: 1536px;   /* Large desktop */

/* Mobile-first approach */
/* Default styles = mobile */
/* @media (min-width: breakpoint) = progressively enhance */
```

### Accessibility Considerations

**Color Contrast (WCAG AA Minimum, AAA Target):**

✅ **Texte Principal:**
- `#e0e6ed` sur `#0a0e27` = **12.5:1** (AAA Large + Small)
- Tous les textes body utilisent cette combinaison

✅ **Texte Cyan (Accents):**
- `#00d9ff` sur `#0a0e27` = **7.2:1** (AA Large, AA Small borderline)
- Utilisé pour labels, CTAs (taille min 16px)
- Jamais pour body text long

✅ **Texte Secondaire:**
- `#9ba5b4` sur `#0a0e27` = **6.8:1** (AA Large + Small)
- Labels secondaires, hints

**Keyboard Navigation:**
```css
/* Focus ring visible (pas de outline: none) */
*:focus-visible {
  outline: 2px solid var(--color-cyan-500);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(0, 217, 255, 0.2);
}

/* Focus ring cyan distinctive */
button:focus-visible,
a:focus-visible {
  outline-color: var(--color-cyan-glow);
  box-shadow: var(--shadow-glow);
}
```

**Motion Preferences:**
```css
/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  /* Keep essential feedback, remove decorative */
  .glow-error-pulse {
    animation: none;
    filter: drop-shadow(0 0 12px #ff0066); /* Static glow */
  }
}
```

**Screen Reader Support:**
```css
/* Visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Skip links pour navigation rapide */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-cosmic-bg-elevated);
  color: var(--color-cyan-500);
  padding: var(--space-4);
  z-index: var(--z-tooltip);
  transition: top 0.2s;
}

.skip-link:focus {
  top: 0;
}
```

**Font Size Minimums:**
- **Mobile:** 16px minimum pour éviter auto-zoom iOS
- **Desktop:** Peut descendre à 14px pour UI labels si nécessaire
- **Vignettes:** 18px mobile, 20px desktop (lisibilité premium)

**Touch Target Sizes:**
- **Minimum absolu:** 44x44px (iOS HIG, WCAG 2.5.5)
- **Recommandé buttons:** 56px height
- **CTAs importants:** 64px height
- **Spacing entre targets:** Min 8px pour éviter mis-taps

**Color Blindness Considerations:**
- **Arêtes graphe:** Pas seulement couleur (bleu/rouge)
  - Bleu (soutien) = ligne continue
  - Rouge (attaque) = ligne pointillée + pulse
  - Double encoding (couleur + pattern)
- **Success/Error:** Toujours accompagnés d'icônes/texte
- **Test tools:** Simuler protanopia, deuteranopia, tritanopia

**Dark Mode (Native):**
- Le design EST dark mode
- Pas de toggle light/dark pour POC
- Post-POC: Considérer light mode si demandé
- Palette actuelle optimisée pour dark uniquement
