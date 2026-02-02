# 🚀 Guide de Déploiement sur Vercel

Vercel est la plateforme idéale pour déployer des applications React/Vite. Le déploiement est automatique et gratuit!

## 📋 Prérequis

- Un compte GitHub (gratuit)
- Un compte Vercel (gratuit) : https://vercel.com

## 🎯 Méthode 1 : Déploiement via GitHub (Recommandé)

### Étape 1 : Créer un Repository GitHub

1. **Allez sur GitHub** : https://github.com
2. **Créez un nouveau repository** :
   - Cliquez sur le bouton **"New"** ou **"+"** en haut à droite
   - Nom du repository : `aie-website` (ou autre nom)
   - Visibilité : **Private** ou **Public** (au choix)
   - **NE PAS** initialiser avec README, .gitignore ou license
   - Cliquez sur **"Create repository"**

### Étape 2 : Pousser le Code sur GitHub

Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit - AIE Website"

# Ajouter le repository distant (remplacez USERNAME et REPO)
git remote add origin https://github.com/USERNAME/REPO.git

# Pousser le code
git branch -M main
git push -u origin main
```

### Étape 3 : Connecter Vercel

1. **Allez sur Vercel** : https://vercel.com
2. **Connectez-vous** avec votre compte GitHub
3. **Cliquez sur "Add New Project"** ou **"Import Project"**
4. **Sélectionnez votre repository** `aie-website`
5. **Vercel détectera automatiquement** :
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

6. **Cliquez sur "Deploy"**

### Étape 4 : Attendre le Déploiement

- Vercel va :
  1. Installer les dépendances
  2. Builder le projet
  3. Déployer automatiquement
- Temps estimé : **2-3 minutes**

### Étape 5 : Votre Site est en Ligne! 🎉

- Vercel vous donnera une URL : `https://aie-website-xxx.vercel.app`
- Vous pouvez configurer un domaine personnalisé dans les settings

## 🎯 Méthode 2 : Déploiement Direct (Sans GitHub)

### Via Vercel CLI

1. **Installez Vercel CLI** :
```bash
npm install -g vercel
```

2. **Connectez-vous** :
```bash
vercel login
```

3. **Déployez** :
```bash
vercel
```

4. **Suivez les instructions** :
   - Project name: `aie-website`
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

5. **Pour déployer en production** :
```bash
vercel --prod
```

## ⚙️ Configuration Automatique

Le fichier `vercel.json` est déjà configuré avec :
- ✅ Routing pour React Router (toutes les URLs → index.html)
- ✅ Cache optimisé pour les assets
- ✅ Headers de performance
- ✅ Compression automatique

## 🔄 Déploiements Automatiques

Une fois connecté à GitHub :
- ✅ Chaque `git push` déclenche un déploiement automatique
- ✅ Les Pull Requests ont des previews automatiques
- ✅ Rollback facile en un clic
- ✅ Analytics et monitoring inclus

## 🌐 Domaine Personnalisé

Pour utiliser votre propre domaine :

1. **Dans Vercel Dashboard** :
   - Allez dans votre projet
   - Cliquez sur **"Settings"** → **"Domains"**
   - Ajoutez votre domaine : `votredomaine.com`

2. **Configurez le DNS** :
   - Vercel vous donnera les enregistrements DNS à ajouter
   - Ajoutez-les chez votre registrar de domaine
   - Attendez la propagation (quelques minutes à 24h)

## 📊 Avantages de Vercel

- ✅ **Gratuit** pour les projets personnels
- ✅ **Déploiement automatique** à chaque push
- ✅ **HTTPS automatique** (certificat SSL gratuit)
- ✅ **CDN global** (site ultra-rapide partout)
- ✅ **Preview deployments** pour chaque PR
- ✅ **Analytics** intégrés
- ✅ **Zero configuration** (détection automatique)
- ✅ **Rollback** en un clic
- ✅ **Logs en temps réel**

## 🔧 Variables d'Environnement

Si vous avez besoin de variables d'environnement :

1. Dans Vercel Dashboard → **Settings** → **Environment Variables**
2. Ajoutez vos variables (ex: API keys)
3. Elles seront disponibles pendant le build

## 📱 Commandes Utiles

```bash
# Déployer en production
vercel --prod

# Voir les logs
vercel logs

# Lister les déploiements
vercel ls

# Ouvrir le dashboard
vercel open
```

## 🆘 Dépannage

### Build échoue ?
- Vérifiez les logs dans Vercel Dashboard
- Assurez-vous que `npm run build` fonctionne localement

### Routes 404 ?
- Le fichier `vercel.json` gère déjà le routing
- Vérifiez qu'il est bien présent dans le repository

### Images ne s'affichent pas ?
- Vérifiez que les dossiers d'images sont dans le repository
- Vérifiez les chemins (doivent commencer par `/`)

## 🎯 Workflow Recommandé

1. **Développement local** : `npm run dev`
2. **Commit & Push** : `git push`
3. **Vercel déploie automatiquement** ✨
4. **Vérifiez sur l'URL de preview**
5. **Merge vers main** → Déploiement en production

## 📞 Support

- Documentation Vercel : https://vercel.com/docs
- Support : https://vercel.com/support
- Community : https://github.com/vercel/vercel/discussions

---

**Temps total** : 5-10 minutes pour le premier déploiement  
**Coût** : Gratuit (plan Hobby)  
**Performance** : Excellent (CDN global)  
**Maintenance** : Zéro (tout est automatique)
