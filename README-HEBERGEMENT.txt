MBKD MULTITECH — SITE WEB PREMIUM V6
===================================

Dossier du site statique :
- index.html : pages et structure du site
- styles.css : identité visuelle premium responsive
- app.js : interactions côté navigateur
- assets/ : logo, visuels et flyers
- data/ : catalogue de démonstration et fichier de travail

IDENTITÉ AFFICHÉE
Entreprise : MBKD MULTITECH
Adresse : Centre-ville, Pointe-Noire, derrière Ex-Bouda Bar, 39 rue Atali, République du Congo
Téléphone principal : +242 06 807 86 19
Téléphone secondaire : +242 05 706 05 36
Email : mbkdmultitech@gmail.com
Signature : Des solutions fiables, un partenaire de confiance.

MISE EN LIGNE AVEC CLOUDFLARE PAGES (SITE STATIQUE)
1. Décompresser l’archive.
2. Ouvrir Cloudflare Dashboard > Workers & Pages > Create > Pages.
3. Choisir l’importation directe des fichiers (Direct Upload) si disponible sur votre compte.
4. Téléverser le contenu du dossier MBKD-MULTITECH-SITE-WEB-APP, et non le ZIP parent.
5. Vérifier que index.html se trouve à la racine publiée.
6. Déployer, puis associer votre nom de domaine dans Custom domains.
7. Activer et vérifier HTTPS/SSL, puis tester sur téléphone et ordinateur.

IMPORTANT — FONCTIONNALITÉS ET LIMITES
- Le site est une vitrine statique : aucun serveur, base de données, espace client ou administration sécurisée n’est inclus.
- Le panier et certaines préférences sont conservés localement dans le navigateur (localStorage).
- Les formulaires ouvrent WhatsApp ou le logiciel de messagerie ; ils ne créent pas de dossier dans une base centrale.
- Le suivi de colis contient des exemples de démonstration fictifs. Il ne consulte aucun transporteur ni système logistique réel. Remplacer ces exemples par des références réelles ou connecter une API avant usage commercial.
- Le catalogue contient des données et tarifs à vérifier avant publication. Confirmer chaque prix, disponibilité, garantie, délai, spécification et condition de livraison avec MBKD MULTITECH.
- Les liens sociaux génériques doivent être remplacés par les URL officielles de l’entreprise.
- Les polices Google nécessitent une connexion Internet ; des polices système de secours sont prévues.

CONTRÔLES AVANT PUBLICATION
- Tester tous les boutons, liens WhatsApp, téléphone et email.
- Vérifier les coordonnées, tarifs, produits, photos et mentions légales.
- Remplacer les codes de suivi fictifs.
- Ajouter les véritables URL Facebook/TikTok.
- Configurer une adresse email de domaine si souhaité.

MISE A JOUR CATALOGUE DU 15/12/2026
- Ajout des camions-bennes HOWO 6x4 20 m3 et HOWO 8x4 NX 40 m3 avec prix rendu Pointe-Noire et échéancier de paiement indiqué sur les affiches.
- Ajout des groupes électrogènes Perkins 40 kVA avec ATS et Weichai 40 kVA.
- Conservation des deux fiches Cummins 40 kVA déjà présentes.
- Ajout des nouveaux visuels HOWO, groupes électrogènes et sourcing Chine-Congo dans le catalogue et la galerie des flyers.
- Ajout du filtre « Camions & transport » et des boutons d'ajout au devis.
- Les prix et caractéristiques sont reproduits selon les supports commerciaux fournis par MBKD MULTITECH et doivent être reconfirmés avant toute commande.


MODULE SOURCING CLIENT – AJOUT
- Ajout d'une page « DEMANDE DE SOURCING » accessible depuis le menu principal.
- Le client peut renseigner ses coordonnées, type de client, produits recherchés, catégorie, quantité, budget, origine souhaitée, spécifications, lieu de livraison, délai et services logistiques.
- À la validation, le site prépare un récapitulatif et ouvre WhatsApp vers le numéro MBKD +242 06 807 86 19. Le client doit encore appuyer sur « Envoyer ».
- Cette version reste un site statique : les demandes ne sont pas stockées dans une base de données ni dans un espace administrateur. Pour une réception automatique centralisée, connecter ensuite un backend ou un service de formulaires.
- Le formulaire de demande ne constitue pas une commande ferme ni un contrat d'achat. Le devis et les conditions doivent être validés séparément par MBKD MULTITECH.


ESPACE ADMINISTRATION SOURCING – CONFIGURATION CLOUDFLARE OBLIGATOIRE
Cette version ajoute un backend Cloudflare Pages Functions et une base Cloudflare D1.
Les demandes sont enregistrées côté serveur avec une référence SRC-AAAAMMJJ-XXXXXX.
L'administration permet connexion, consultation des 500 derniers dossiers, recherche,
filtrage par statut, affectation à un responsable, mise à jour du statut et notes internes.

AVANT MISE EN PRODUCTION
1. Créer une base Cloudflare D1 nommée mbkd-sourcing.
2. Exécuter schema.sql dans la console SQL de cette base.
3. Dans Cloudflare Pages > Settings > Functions > D1 database bindings, ajouter le binding
   nommé exactement DB et sélectionner la base mbkd-sourcing.
4. Dans Settings > Variables and Secrets, créer les secrets ADMIN_PASSWORD (mot de passe
   long et unique) et SESSION_SECRET (chaîne aléatoire d'au moins 32 caractères).
   Ne jamais mettre ces secrets dans index.html ou app.js.
5. Déployer le dossier complet avec les fonctions /functions via Git ou Wrangler.
   Le simple hébergement statique par glisser-déposer ne permet pas d'exécuter le backend.
6. Tester l'enregistrement d'une demande puis la connexion Administration.
7. Configurer une limitation des tentatives sur /api/admin/login et des sauvegardes D1.

STATUTS : Nouvelle, En analyse, Devis envoyé, En négociation, Commande confirmée,
Terminée, Annulée.
Sécurité : cookie de session HttpOnly, Secure, SameSite=Strict, expiration 8 heures.
Cette version utilise un compte administrateur commun. Comptes individuels, rôles Direction/
Conseiller, envoi automatique d'emails et pièces jointes ne sont pas encore inclus.
Prévoir une notice de confidentialité et des durées de conservation des données.
Renseigner le vrai database_id dans wrangler.toml uniquement si Wrangler est utilisé.


CONTRAT KING SOURCING ET ESPACE DE DISCUSSION EN LIGNE – AJOUT
- Le modèle « Contrat de prestation de sourcing et d'achat + CGV » est disponible depuis la page Demande de sourcing (fichier Word dans /docs).
- Le document reste un modèle : compléter les champs entre crochets et faire valider les clauses par un conseil juridique avant signature.
- Après création d'une demande, le client reçoit une référence SRC-AAAAMMJJ-XXXXXX et peut ouvrir sa discussion avec cette référence et le numéro de téléphone déclaré.
- Les messages sont enregistrés dans Cloudflare D1 et actualisés automatiquement environ toutes les 6 secondes côté client et administration.
- L'administration retrouve la conversation dans le détail de chaque dossier après connexion.
- IMPORTANT : après mise à jour, exécuter à nouveau schema.sql dans la base D1 existante (les instructions CREATE TABLE IF NOT EXISTS ajoutent la table sourcing_messages sans supprimer les dossiers existants).
- Le module de chat nécessite le déploiement des Pages Functions via Git ou Wrangler, le binding D1 nommé DB et une session administrateur configurée. Il ne fonctionne pas sur un hébergement purement statique / simple glisser-déposer.
- L'accès client est vérifié avec la référence du dossier et le numéro de téléphone enregistré. Ne partagez pas ces informations publiquement.
