# Guide de Déploiement sur Hostinger

## 📦 Fichiers Préparés

Le fichier **`aie-website-deploy.zip`** contient tous les fichiers nécessaires pour le déploiement.

## 🚀 Étapes de Déploiement

### 1. Connexion à Hostinger
- Connectez-vous à votre compte Hostinger
- Accédez au **hPanel** (panneau de contrôle)

### 2. Accès au Gestionnaire de Fichiers
- Dans le hPanel, cliquez sur **"Gestionnaire de fichiers"** ou **"File Manager"**
- Naviguez vers le dossier **`public_html`** (c'est le dossier racine de votre site)

### 3. Nettoyage (si nécessaire)
- Si `public_html` contient déjà des fichiers, supprimez-les ou sauvegardez-les
- Assurez-vous que le dossier est vide avant de continuer

### 4. Upload du ZIP
- Cliquez sur **"Upload"** ou **"Télécharger"**
- Sélectionnez le fichier **`aie-website-deploy.zip`**
- Attendez que l'upload soit terminé

### 5. Extraction
- Une fois uploadé, faites un clic droit sur **`aie-website-deploy.zip`**
- Sélectionnez **"Extract"** ou **"Extraire"**
- Extrayez le contenu dans **`public_html`**
- Supprimez le fichier ZIP après extraction

### 6. Vérification
Votre structure de fichiers dans `public_html` devrait ressembler à :
```
public_html/
├── .htaccess
├── index.html
├── assets/
│   ├── index-[hash].css
│   └── index-[hash].js
├── Incubation/
├── Journée d_inspiration 2/
├── Journées d_inspiration 1/
├── Nos_partenaire/
└── [autres fichiers images]
```

### 7. Configuration du Domaine
- Dans le hPanel, allez dans **"Domaines"**
- Assurez-vous que votre domaine pointe vers le dossier `public_html`
- Si vous utilisez un sous-domaine, configurez-le pour pointer vers `public_html`

### 8. Test
- Visitez votre domaine (ex: `https://votredomaine.com`)
- Testez toutes les pages :
  - Page d'accueil
  - LYFE Innovation
  - PriMI 2024
  - Journées d'Inspiration
  - Journées d'Incubation
- Vérifiez que la navigation fonctionne correctement

## ⚙️ Fichiers Importants

### `.htaccess`
Ce fichier est crucial pour :
- **Routing React Router** : Redirige toutes les URLs vers `index.html`
- **Compression GZIP** : Réduit la taille des fichiers pour un chargement plus rapide
- **Cache Control** : Améliore les performances en mettant en cache les ressources

### `index.html`
Point d'entrée de l'application React

### `assets/`
Contient les fichiers CSS et JavaScript compilés et optimisés

## 🔧 Dépannage

### Problème : Page blanche
- Vérifiez que tous les fichiers sont bien extraits
- Vérifiez les permissions des fichiers (644 pour les fichiers, 755 pour les dossiers)
- Consultez les logs d'erreur dans le hPanel

### Problème : Erreur 404 sur les routes
- Vérifiez que le fichier `.htaccess` est présent
- Vérifiez que `mod_rewrite` est activé (généralement activé par défaut sur Hostinger)

### Problème : Images ne s'affichent pas
- Vérifiez que tous les dossiers d'images sont bien uploadés
- Vérifiez les chemins dans le code (doivent commencer par `/`)

### Problème : CSS/JS ne se charge pas
- Videz le cache de votre navigateur (Ctrl + F5)
- Vérifiez que les fichiers dans `assets/` sont présents

## 📊 Performances

Le site est optimisé avec :
- ✅ Code minifié et compressé
- ✅ Images optimisées
- ✅ Lazy loading des composants
- ✅ Compression GZIP activée
- ✅ Cache navigateur configuré

## 🔄 Mises à Jour Futures

Pour mettre à jour le site :
1. Exécutez `npm run build` localement
2. Créez un nouveau ZIP du dossier `dist/`
3. Répétez les étapes 4-5 ci-dessus
4. Videz le cache si nécessaire

## 📞 Support

En cas de problème :
- Contactez le support Hostinger via le hPanel
- Vérifiez la documentation Hostinger : https://support.hostinger.com
- Consultez les logs d'erreur dans le hPanel

---

**Date de préparation** : ${new Date().toLocaleDateString('fr-FR')}
**Version** : 1.0.0
