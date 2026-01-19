# Guide de Déploiement - Questionnaire Philosophique

Ce guide vous explique comment déployer l'application **gratuitement** sur différentes plateformes.

## 🚀 Options de Déploiement Gratuit

### Option 1: Netlify (Recommandé - Le plus simple)

**Avantages:**
- Déploiement en 1 clic
- HTTPS automatique
- Domaine gratuit (.netlify.app)
- Builds automatiques à chaque push Git
- 100 GB de bande passante/mois gratuit

**Étapes:**

1. **Créez un compte sur [Netlify](https://www.netlify.com)**

2. **Connectez votre repository:**
   - Cliquez sur "Add new site" > "Import an existing project"
   - Connectez votre compte GitHub/GitLab/Bitbucket
   - Sélectionnez votre repository

3. **Configuration automatique:**
   - Netlify détecte automatiquement Vite
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Cliquez sur "Deploy site"

4. **Votre site est en ligne!**
   - URL: `https://[nom-aleatoire].netlify.app`
   - Personnalisable dans Site settings > Domain management

**Configuration (déjà créée):**
Le fichier `netlify.toml` est déjà configuré pour vous.

---

### Option 2: Vercel (Excellent pour React)

**Avantages:**
- Optimisé pour React/Vite
- Edge Network mondial
- HTTPS automatique
- Domaine gratuit (.vercel.app)

**Étapes:**

1. **Créez un compte sur [Vercel](https://vercel.com)**

2. **Importez votre projet:**
   - Cliquez sur "Add New" > "Project"
   - Connectez GitHub/GitLab/Bitbucket
   - Sélectionnez votre repository

3. **Configuration automatique:**
   - Vercel détecte automatiquement Vite
   - Framework Preset: Vite
   - Cliquez sur "Deploy"

4. **Votre site est en ligne!**
   - URL: `https://[nom-projet].vercel.app`

**Configuration (déjà créée):**
Le fichier `vercel.json` est déjà configuré pour vous.

---

### Option 3: GitHub Pages (Gratuit avec GitHub)

**Avantages:**
- 100% gratuit
- Hébergé directement depuis votre repo GitHub
- HTTPS automatique
- Parfait pour projets open-source

**Étapes:**

1. **Poussez votre code sur GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USERNAME/questionnaire.git
   git push -u origin main
   ```

2. **Activez GitHub Pages:**
   - Allez dans votre repository GitHub
   - Settings > Pages
   - Source: "GitHub Actions"

3. **Le workflow s'active automatiquement:**
   - Le fichier `.github/workflows/deploy.yml` est déjà configuré
   - À chaque push sur `main`, l'app se déploie automatiquement

4. **Votre site est en ligne!**
   - URL: `https://VOTRE-USERNAME.github.io/questionnaire/`

**Note:** Si vous utilisez un custom domain ou un sous-répertoire, ajustez `base` dans `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/questionnaire/', // Pour GitHub Pages
  // ou
  base: '/', // Pour custom domain
  // ...
})
```

---

### Option 4: Cloudflare Pages (Ultra Rapide)

**Avantages:**
- CDN mondial ultra-rapide
- Builds illimités
- HTTPS automatique
- Domaine gratuit (.pages.dev)

**Étapes:**

1. **Créez un compte sur [Cloudflare Pages](https://pages.cloudflare.com)**

2. **Connectez votre repository:**
   - Cliquez sur "Create a project"
   - Connectez GitHub/GitLab
   - Sélectionnez votre repository

3. **Configuration:**
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Cliquez sur "Save and Deploy"

4. **Votre site est en ligne!**
   - URL: `https://[nom-projet].pages.dev`

---

## 🔧 Configuration Locale Avant Déploiement

### 1. Vérifiez que le build fonctionne:
```bash
npm run build
npm run preview
```

### 2. Testez en local:
Ouvrez http://localhost:4173 et vérifiez que tout fonctionne.

### 3. Variables d'environnement:
L'app fonctionne entièrement côté client avec localStorage, donc aucune variable d'environnement n'est nécessaire.

---

## 📦 Ce qui est Inclus dans le Build

- **Application React** compilée et optimisée
- **PWA (Progressive Web App)** - fonctionne hors ligne
- **Service Worker** pour le cache
- **Manifest** pour l'installation sur mobile
- **Optimisations:**
  - Code splitting automatique
  - Tree shaking
  - Minification CSS/JS
  - Compression gzip

**Taille du build:** ~387 KB (123 KB gzippé)

---

## 🎯 Domaine Personnalisé (Optionnel)

### Sur Netlify:
1. Site settings > Domain management
2. Add custom domain
3. Suivez les instructions DNS

### Sur Vercel:
1. Project settings > Domains
2. Add Domain
3. Configurez les DNS records

### Sur GitHub Pages:
1. Settings > Pages > Custom domain
2. Ajoutez votre domaine
3. Configurez le CNAME chez votre registrar

---

## 🔒 HTTPS

Toutes les plateformes fournissent **HTTPS automatiquement** avec certificats SSL gratuits via Let's Encrypt.

---

## 🚨 Dépannage

### Le site affiche une page blanche:
- Vérifiez que `base` dans `vite.config.ts` est correct
- Vérifiez les logs de build sur la plateforme

### Les routes ne fonctionnent pas:
- Vérifiez que les redirects sont configurés (netlify.toml / vercel.json)
- Pour GitHub Pages, le workflow gère automatiquement le routing

### Le build échoue:
- Vérifiez que Node version = 18 minimum
- Lancez `npm ci` pour une installation propre
- Vérifiez les logs d'erreur de la plateforme

---

## 📊 Comparaison des Plateformes

| Plateforme | Facilité | Performance | Bande Passante | Build Time |
|------------|----------|-------------|----------------|------------|
| **Netlify** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 100 GB/mois | ~1-2 min |
| **Vercel** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 100 GB/mois | ~1 min |
| **GitHub Pages** | ⭐⭐⭐⭐ | ⭐⭐⭐ | Illimité | ~2-3 min |
| **Cloudflare** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Illimité | ~1-2 min |

**Recommandation:** Netlify ou Vercel pour la simplicité maximale.

---

## ✅ Checklist de Déploiement

- [ ] Code poussé sur GitHub/GitLab
- [ ] `npm run build` fonctionne localement
- [ ] Compte créé sur la plateforme choisie
- [ ] Repository connecté
- [ ] Premier déploiement réussi
- [ ] URL partageable reçue
- [ ] App testée sur l'URL de production

---

## 🎉 Votre App Est En Ligne !

Une fois déployée, vous pouvez:
- Partager l'URL avec quiconque
- L'installer comme PWA sur mobile/desktop
- Mettre à jour en pushant sur Git (déploiement automatique)
- Voir les analytics de visite (selon la plateforme)

---

## 📞 Support

En cas de problème:
- Netlify: https://answers.netlify.com
- Vercel: https://vercel.com/support
- GitHub Pages: https://docs.github.com/pages
- Cloudflare: https://community.cloudflare.com
