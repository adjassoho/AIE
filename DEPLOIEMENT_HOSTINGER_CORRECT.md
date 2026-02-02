# Guide de Déploiement Correct sur Hostinger

## ⚠️ IMPORTANT : Ne PAS utiliser la détection automatique de framework

Hostinger essaie de détecter le framework, mais nous avons déjà buildé le projet. Il faut uploader directement les fichiers.

## 🚀 Méthode Correcte de Déploiement

### Option 1 : Via File Manager (Recommandé)

1. **Connectez-vous à Hostinger hPanel**
   - Allez sur https://hpanel.hostinger.com

2. **Ouvrez le File Manager**
   - Cliquez sur "File Manager" dans le menu
   - Naviguez vers le dossier `public_html`

3. **Supprimez les fichiers existants** (si nécessaire)
   - Sélectionnez tous les fichiers dans `public_html`
   - Cliquez sur "Delete"

4. **Uploadez le ZIP**
   - Cliquez sur "Upload" en haut à droite
   - Sélectionnez `aie-website-deploy.zip`
   - Attendez la fin de l'upload

5. **Extrayez le ZIP**
   - Clic droit sur `aie-website-deploy.zip`
   - Sélectionnez "Extract"
   - Choisissez "Extract Here" ou le dossier `public_html`
   - Supprimez le fichier ZIP après extraction

6. **Vérifiez la structure**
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

### Option 2 : Via FTP (Alternative)

1. **Obtenez vos identifiants FTP**
   - Dans hPanel, allez dans "FTP Accounts"
   - Notez : Host, Username, Password, Port

2. **Utilisez un client FTP** (FileZilla recommandé)
   - Téléchargez FileZilla : https://filezilla-project.org
   - Connectez-vous avec vos identifiants

3. **Uploadez les fichiers**
   - Extrayez `aie-website-deploy.zip` sur votre ordinateur
   - Uploadez tout le contenu vers `public_html/`

## ❌ Ce qu'il NE FAUT PAS faire

- ❌ Ne pas utiliser "Git Deployment" ou "Deploy from GitHub"
- ❌ Ne pas utiliser la détection automatique de framework
- ❌ Ne pas uploader le dossier `src/` ou `node_modules/`
- ❌ Ne pas uploader `package.json` ou fichiers de config

## ✅ Ce qu'il FAUT uploader

Uniquement le contenu du dossier `dist/` :
- ✅ index.html
- ✅ .htaccess
- ✅ dossier assets/
- ✅ tous les dossiers d'images (Incubation, Journée d_inspiration, etc.)

## 🔧 Si vous voyez toujours l'erreur

1. **Ignorez la page de détection de framework**
   - Fermez cette page
   - Allez directement dans File Manager

2. **Ou créez un nouveau site**
   - Dans hPanel, créez un nouveau site web
   - Choisissez "Empty Website" ou "Site vide"
   - Puis suivez les étapes ci-dessus

## 📝 Alternative : Upload Manuel Fichier par Fichier

Si le ZIP ne fonctionne pas :

1. Extrayez `aie-website-deploy.zip` sur votre ordinateur
2. Dans File Manager, uploadez les fichiers un par un ou par petits groupes
3. Commencez par :
   - index.html
   - .htaccess
   - Le dossier assets/
4. Puis uploadez les dossiers d'images

## 🎯 Test Final

Une fois uploadé, visitez votre domaine :
- https://votredomaine.com

Le site devrait s'afficher immédiatement sans erreur.

## 💡 Astuce

Si Hostinger continue à afficher la page de détection :
1. Allez dans "Websites" dans hPanel
2. Cliquez sur votre site
3. Cherchez "Clear Cache" ou "Vider le cache"
4. Rafraîchissez votre navigateur (Ctrl + F5)

---

**Important** : Vous uploadez un site **déjà buildé**, pas un projet à builder. C'est pour ça qu'il ne faut pas utiliser la détection automatique de framework.
