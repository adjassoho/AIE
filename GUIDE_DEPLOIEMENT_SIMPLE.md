# 🚀 Guide de Déploiement Simple - Hostinger

## 📦 Fichier à Utiliser
**`aie-website-hostinger.zip`** (17.9 MB)

## ✅ Étapes Simples

### 1️⃣ Connexion
- Allez sur https://hpanel.hostinger.com
- Connectez-vous avec vos identifiants

### 2️⃣ File Manager
- Dans le menu, cliquez sur **"File Manager"**
- Vous verrez le dossier **`public_html`**
- Cliquez dessus pour l'ouvrir

### 3️⃣ Nettoyage (si nécessaire)
- Si `public_html` contient déjà des fichiers :
  - Sélectionnez-les tous (Ctrl+A)
  - Cliquez sur **"Delete"** (Supprimer)
  - Confirmez

### 4️⃣ Upload
- Cliquez sur le bouton **"Upload"** en haut à droite
- Sélectionnez **`aie-website-hostinger.zip`**
- Attendez que la barre de progression atteigne 100%

### 5️⃣ Extraction
- Une fois uploadé, vous verrez le fichier ZIP dans `public_html`
- **Clic droit** sur `aie-website-hostinger.zip`
- Sélectionnez **"Extract"** (Extraire)
- Choisissez **"Extract Here"** ou le dossier actuel
- Attendez la fin de l'extraction

### 6️⃣ Nettoyage Final
- Supprimez le fichier `aie-website-hostinger.zip` (plus besoin)
- Vous devriez maintenant voir :
  ```
  public_html/
  ├── .htaccess
  ├── index.html
  ├── assets/
  ├── Incubation/
  ├── Journée d_inspiration 2/
  ├── Journées d_inspiration 1/
  ├── Nos_partenaire/
  └── [autres fichiers]
  ```

### 7️⃣ Test
- Ouvrez votre navigateur
- Allez sur votre domaine : **https://votredomaine.com**
- Le site devrait s'afficher immédiatement ! 🎉

## ⚠️ IMPORTANT

**NE PAS** utiliser la page "Deploy from GitHub" ou "Framework Detection"
**UTILISER** uniquement le **File Manager** classique

## 🆘 En cas de problème

### Le site ne s'affiche pas ?
1. Videz le cache : **Ctrl + F5**
2. Vérifiez que tous les fichiers sont dans `public_html`
3. Vérifiez que `.htaccess` est présent

### Erreur 404 sur les pages ?
- Le fichier `.htaccess` doit être présent
- Il gère le routing React Router

### Images ne s'affichent pas ?
- Vérifiez que les dossiers d'images sont bien uploadés
- Vérifiez les permissions (755 pour dossiers, 644 pour fichiers)

## 📞 Support
Si problème persistant, contactez le support Hostinger via le chat dans hPanel

---

**Taille du ZIP** : 17.9 MB  
**Contenu** : Site web complet prêt à l'emploi  
**Temps d'upload estimé** : 1-3 minutes (selon connexion)
