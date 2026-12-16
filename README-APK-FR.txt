MBKD MULTITECH — APPLICATION ANDROID
=====================================

Ce projet Android transforme le site MBKD MULTITECH en application Android.
L'application fonctionne dans les deux modes :
- EN LIGNE : elle ouvre https://www.mbkdmultitech.com/ et utilise les services Cloudflare.
- HORS CONNEXION : elle affiche une page locale intégrée avec le catalogue de démonstration
  embarqué, les informations de contact et les coordonnées MBKD.

IMPORTANT
- Une connexion Internet est nécessaire pour les demandes de sourcing, la messagerie,
  l'administration, les mises à jour et les données en temps réel.
- Le catalogue hors connexion est une copie embarquée à la date de génération ; il ne se
  met pas à jour sans connexion et les prix doivent être confirmés.
- Le domaine www.mbkdmultitech.com doit être actif en HTTPS.
- Le backend Cloudflare (Pages Functions + D1 + secrets) doit être configuré
  pour que les demandes sourcing, l'administration et le chat fonctionnent.
- Cette application n'intègre pas les mots de passe administrateur.
- Ne partagez jamais ADMIN_PASSWORD ni SESSION_SECRET.

GÉNÉRER LE FICHIER APK
1. Installer Android Studio (version récente) sur Windows/Mac/Linux.
2. Ouvrir le dossier MBKD-MULTITECH-ANDROID dans Android Studio.
3. Laisser Android Studio synchroniser Gradle et installer Android SDK 35
   si demandé.
4. Menu Build > Build Bundle(s) / APK(s) > Build APK(s).
5. Le fichier se trouvera dans app/build/outputs/apk/debug/app-debug.apk.
6. Pour distribuer publiquement l'application, générer une version signée :
   Build > Generate Signed Bundle / APK > APK.

IDENTITÉ
Nom : MBKD MULTITECH
Application ID : com.mbkdmultitech.app
Version : 1.0.0
Site : https://www.mbkdmultitech.com/

FONCTIONS
- Affichage du site adaptatif sur téléphone Android quand Internet est disponible.
- Bascule vers un catalogue local lorsque le téléphone est hors connexion.
- JavaScript et stockage local activés pour le panier et les interactions.
- Navigation retour Android.
- Liens téléphoniques, e-mail, WhatsApp et liens externes ouverts par Android.
- Barre de progression de chargement.


IDENTITÉ VISUELLE VALIDÉE
- L'emblème fourni par le client est utilisé comme icône de lancement Android.
- Le même emblème est affiché sur l'écran de démarrage, sur fond bleu nuit.
- Nom affiché : MBKD MULTITECH.


PRÉCISION IMPORTANTE — LOGO FOURNI PAR LE CLIENT
Le fichier logo transmis par le client est utilisé tel quel, sans recadrage,
retouche, recoloration, ajout de fond, ni modification graphique.
Il sert d'icône de l'application et d'image sur l'écran de démarrage.
