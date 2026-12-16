MBKD MULTITECH - COMPLEMENT DU PROJET ANDROID

Ce paquet ajoute les dossiers app/, site-source/ et .github/workflows/.
Il ne remplace pas les fichiers Gradle déjà présents à la racine du dépôt.

IMPORTANT AVANT COMPILATION
1. Vérifier que le build.gradle racine utilise le plugin Android com.android.application
   (version compatible avec Gradle installé) et que settings.gradle inclut :app.
2. Copier les vrais fichiers du site déjà présents à la racine du dépôt
   (index.html, styles.css, app.js, catalog.json et images/logo) dans site-source/.
   Les fichiers HTML/CSS/JS de ce paquet sont une base provisoire, pas une copie du site
   de production ni du catalogue complet de 1 000 produits.
3. Dans app/build.gradle, le module utilise le plugin com.android.application.
4. Le workflow GitHub Actions lance `gradle assembleDebug` et publie l'APK comme artefact.

Pour téléverser : décompresser ce ZIP sur l'ordinateur, puis ajouter les dossiers
app, site-source et .github à la racine du dépôt GitHub. Ne pas téléverser le dossier
parent mbkd-multitech-android-complement lui-même.
