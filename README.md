# BOUAKRO DIGITAL — V1.2.1
Portail de gestion du village de BOUAKRO (Diabo, Côte d’Ivoire). Source autonome HTML/CSS et Worker JavaScript, sans compilation front-end.

## 1. Préparation Cloudflare
- Prérequis : compte Cloudflare disposant des droits sur les ressources fournies, Node.js et npm pour le déploiement en ligne de commande.
- D1 : city_d1, identifiant 1d3c42a7-40dd-43a5-b7fe-fe2e45b1ed04
- KV : city_kv, identifiant bf7a90b53d0f4839a5e8a1ad06c1b837
- R2 : créer un bucket privé nommé bouakromedia. Ne pas activer l’accès public. Binding city_r2.
- Les bindings exacts figurent dans wrangler.toml. Les identifiants sont des références de ressources et ne remplacent pas l'autorisation de votre compte.

## 2. Installation
Décompresser le ZIP et ouvrir le dossier bouakro dans un terminal.

    npm install
    npx wrangler login
    npx wrangler r2 bucket create bouakromedia
    npx wrangler pages project create bouakro-digital
    npx wrangler d1 migrations apply city_d1 --remote
    npx wrangler pages deploy public --project-name bouakro-digital

Si les ressources/projets existent déjà, ne pas les recréer. Avant d'appliquer la migration à une base existante, faire une sauvegarde D1. Les tables préfixées bk_ sont créées sans DROP ni DELETE. Vérifier l'absence de collision avec un ancien schéma bk_. Autre méthode : exécuter schema.sql dans la console D1 (ne pas exécuter les deux méthodes inutilement).
Dans Cloudflare Pages, vérifier les bindings D1, KV et R2 et les associer aux ressources ci-dessus pour chaque environnement utilisé. Le fichier _worker.js doit être à la racine du dossier public déployé. Ne pas déployer le dossier migrations comme ressources statiques.

## 3. Secrets obligatoires (avant première connexion)
Dans Pages > Settings > Variables and Secrets (Production), créer :
- ADMIN_EMAIL : votre adresse électronique.
- ADMIN_PASSWORD : mot de passe fort, aléatoire, au moins 16 caractères. Ne pas le mettre dans le code, le ZIP ou Git.
- CODE_PEPPER : valeur secrète aléatoire, au moins 32 caractères, à conserver durablement dans un coffre. Génération locale possible : node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
Ces valeurs sont lues uniquement côté Worker. Configurer les variables dans Preview aussi si vous utilisez un aperçu. Redéployer après configuration. Aucun mot de passe par défaut.

Accéder à l'adresse Pages, cliquer Super Administrateur, saisir votre email et mot de passe. L'authentification de la V1 repose sur un secret Cloudflare et des sessions D1. Pour un usage réel avec des dossiers sensibles, effectuer un audit sécurité, activer la double authentification administrateur décrite ci-dessous et organiser la protection des données avant le recensement.

## 4. Utilisation
1. Créer une famille et indiquer le chef.
2. Ajouter les membres. Un matricule permanent est attribué et un code secret de 32 caractères est généré une seule fois à l'écran. Remettre ce code en privé. Ne pas utiliser le matricule comme mot de passe.
3. Dans la fiche, ajouter les relations parent/enfant/conjoint. La relation inverse est calculée. L'arbre de descendance se consulte depuis la fiche ou le registre généalogique. Les cycles sont rejetés.
4. Renseigner les biographies, les faits, photos et actes en PDF. Les fichiers sont privés dans R2. La V1 accepte JPEG, PNG, WebP et PDF, 10 Mo/fichier ; les PDF sont réservés au Super Administrateur. Les images ne sont partagées qu'avec autorisation explicite.
5. Après consentement vérifié ou autorisation d'un représentant, cocher l'autorisation de consultation familiale dans la fiche. Un abonné ne voit que lui-même, ses descendants consentants et ses conjoints consentants. La fiche d'un tiers ne divulgue pas ses coordonnées. Les événements privés et données sensibles restent administratifs.
6. Le membre ouvre l'onglet Population et renseigne le nom du chef de famille + son propre code.
7. Les fonctions d'impression (et PDF via le navigateur) sont réservées à l'administration. Le filigrane, les restrictions CSS et le contrôle d'accès empêchent les impressions dans l'interface et dissuadent les reproductions, mais une capture d'écran ou une copie technique des pixels ne peut pas être garantie impossible sur le web.
8. L'archivage est réversible depuis Corbeille. Les données sont conservées.

## 5. Wave : abonnement ET cotisations
Lien marchand fourni : https://pay.wave.com/m/M_ci_Enx-2JNAklk-/c/ci/?amount=
- Abonnement mensuel : 1 100 F CFA, durée 30 jours.
- Abonnement annuel : 10 500 F CFA, durée 365 jours.
- Cotisation : le Super Administrateur ouvre une activité depuis Cotisations Wave (+ Créer), ou depuis un dossier de la chefferie via le bouton dédié. Il définit le montant par versement, l'objectif et la date limite.
- Le lien Wave est construit avec le montant de l'activité. Le membre peut participer aux cotisations même sans abonnement actif. Il saisit ensuite la référence Wave. Ne pas transmettre le code d'accès à Wave.
- Le statut reste En attente jusqu'à contrôle du compte marchand par l'administrateur. Vérifier le montant, la référence et la réception réelle (ne pas se fier à une capture).
- Aucun webhook ni API Wave n'est fourni : validation manuelle obligatoire.
- La base interdit les références dupliquées (y compris changement de casse). La confirmation d'un abonnement prolonge atomiquement sa durée dans D1. La validation d'une cotisation ne prolonge jamais un abonnement. Les recettes sont distinctes sur le tableau de bord et dans la trésorerie.
- La date limite de collecte est informative : utiliser Clôturer pour fermer le paiement. Les déclarations en attente ne sont pas des recettes confirmées.
- Ne pas déduire de l'ouverture du lien qu'un paiement a réussi.

## 6. Sauvegardes
Créer des sauvegardes D1 avant toute migration et régulièrement. Exemple :

    npx wrangler d1 export city_d1 --remote --output sauvegarde-bouakro.sql

Conserver aussi une copie privée des objets R2 et les paramètres KV. Protéger les exports chiffrés et limiter strictement leur accès. Tester la restauration dans une base distincte, jamais sur la base de production sans sauvegarde. Préserver CODE_PEPPER : sa perte rend les codes existants inutilisables ; une rotation impose de les réémettre.

## 7. Vérification et périmètre
Lancer npm test avec Node.js 22.13+ (tests utilisant SQLite natif). Les tests emploient un adaptateur D1 local et des doubles KV/R2, pas vos ressources de production. Le déploiement réel, les paiements en argent réel et les droits Cloudflare restent à vérifier.

V1 opérationnelle au niveau du code : connexion, fiches, relations et arbre de descendants, faits, fichiers R2, listes imprimables, archives, espace population, formulaires Wave distincts, validation manuelle, registres par activité, publication publique et paramètres KV.

Les modules sectoriels (foncier, projets, chefferie, quartiers, ménages, infrastructures, économie, éducation, solidarité, associations, événements, histoire, documents, courriers, demandes et trésorerie) sont des registres structurés partageant un moteur de gestion. Ils ne constituent pas encore des applications métiers approfondies (cartographie GPS, comptabilité complète en partie double, historique automatique des mandats, suivi budgétaire détaillé, livre de village automatisé, cartes QR, intégration SMS/WhatsApp, exports Excel ne sont pas inclus). Le rapport individuel est la fiche consolidée imprimable. Les rapports PDF sont réalisés par la fonction d'impression du navigateur. La durée d'abonnement retenue en V1 est de 30/365 jours, pas des mois calendaires. Pas de données fictives dans le schéma.

Avant déploiement à grande échelle : validation de conformité locale, consentements explicites et documentés, revue sécurité, test d'accès avec plusieurs familles, test de fichiers réels, test de charge, plan de sauvegarde et de continuité.

## Mise à jour V1.1.0
Nouvelle présentation pleine largeur et accueil institutionnel avec les deux photographies fournies du chef du village. Les deux fichiers JPEG sont des ressources publiques et ne concernent pas le stockage R2 privé des dossiers des membres. Le menu administratif peut être replié sur ordinateur. Aucun changement du schéma D1, des paramètres KV, de R2 ou des paiements Wave. Conserver les secrets existants.


## Mise à jour V1.2.0 — Connexion et double authentification
### Super Administrateur
- Adresse électronique, mot de passe, bouton Afficher/Masquer.
- Se souvenir de moi : session persistante de 7 jours au maximum. Sans cette option, session de navigateur limitée côté serveur à 8 heures. Ne pas l'utiliser sur un appareil partagé.
- Mot de passe oublié : page de récupération via le responsable Cloudflare. Il faut modifier ADMIN_PASSWORD et redéployer. Aucun envoi automatique, aucun dévoilement du mot de passe.
- Double authentification TOTP : à activer selon la procédure ci-dessous. Une fois le secret renseigné, le code à six chiffres est obligatoire à chaque nouvelle connexion administrateur. Le code expire selon un intervalle de 30 secondes (tolérance d'un intervalle pour le décalage d'horloge), et un code déjà accepté ne peut pas être réutilisé.
- Après cette mise à jour les anciennes sessions administratives sont invalidées ; reconnectez-vous. Une modification des identifiants ou du secret TOTP révoque les sessions administratives précédentes.

### Activation TOTP
1. Dans un terminal local ouvert dans le dossier du projet, exécutez : `node scripts/generate-totp-secret.mjs`.
2. Conservez la clé aléatoire Base32 obtenue en lieu sûr ; ne publiez pas cette clé dans GitHub ni dans une conversation.
3. Dans une application d'authentification TOTP (par exemple Google Authenticator, Microsoft Authenticator en mode autre compte, ou Aegis), ajoutez un compte manuellement avec la même clé. Nom du compte : BOUAKRO DIGITAL. Type : basé sur le temps (TOTP), SHA-1, 6 chiffres, intervalle de 30 secondes.
4. Dans Cloudflare Pages > projet Bouakro > Settings > Variables and Secrets, créez le secret ADMIN_TOTP_SECRET avec cette clé et redéployez. Les trois secrets ADMIN_EMAIL, ADMIN_PASSWORD et CODE_PEPPER restent inchangés.
5. Ouvrez l'espace Super Administrateur et saisissez l'adresse, le mot de passe et le code à six chiffres en cours. Ne jamais partager le secret ou les codes.
6. Gardez un accès sûr et indépendant à votre compte Cloudflare. Si le téléphone est perdu, générez une nouvelle clé et configurez le nouveau téléphone puis remplacez le secret dans Cloudflare et redéployez.
Le secret TOTP n'est pas préconfiguré dans l'archive, afin de ne pas bloquer l'accès administratif existant. L'activation est recommandée avant tout traitement de dossiers privés. Le stockage de l'anti-rejeu réutilise la table bk_settings. Pas de migration SQL nécessaire.

### Population
- Nom et prénoms du chef de famille et code unique du membre, vérifiés conjointement en D1.
- Bouton Accéder à mon espace.
- Code d'identification oublié : page de récupération auprès de la chefferie. Après vérification de l'identité, générer un nouveau code depuis la fiche membre : l'ancien code et les sessions précédentes sont révoqués.
- Aucun service SMTP ou SMS n'est configuré ; les récupérations ne sont pas envoyées automatiquement par e-mail.

Les photos, la présentation pleine page, les ressources D1/KV/R2 et la gestion Wave restent inchangées.

## Correctif V1.2.1 — Tableau de bord
Les indicateurs sont calculés séparément avec des requêtes D1 statiques sans bind vide. Les registres et liens rapides restent accessibles même si un indicateur est indisponible ; aucun montant manquant n’est artificiellement affiché à zéro. Si un indicateur reste indisponible, consulter les logs Cloudflare pour la ligne [BOUAKRO dashboard] correspondante. Aucun changement du schéma D1 ni des secrets.

## Mise à jour V1.3.0 — Registre familial
**IMPORTANT — Migration obligatoire avant redéploiement :**
1. Sauvegarder D1. Conserver la base city_d1, son identifiant, city_kv, le bucket bouakromedia et les secrets existants.
2. Dans Cloudflare > Stockage et bases de données > D1 > city_d1 > Console, copier le contenu SQL du fichier migrations/0002_familles.sql, exécuter. Le fichier ne crée que de nouvelles tables et un index; il peut être exécuté plusieurs fois. Ne pas coller une commande npx dans la console SQL.
3. Décompresser l'archive et mettre à jour les fichiers à la racine du dépôt GitHub déjà lié à Pages. Framework : Aucun. Commande de build : vide. Répertoire de sortie : public. Relancer le déploiement.
4. Se connecter comme Super Administrateur > Familles > cliquer sur une famille > Vue d'ensemble.
5. Fiche membre > Compléter la fiche pour ajouter biographie, génération, branche et autres informations. Le registre familial offre ses propres tableaux de bord, branches, faits, événements, archives, galerie R2, chronologie, arbre repliable, rapports imprimables et CSV compatible Excel, et un livre familial simplifié.
6. Les nouveaux faits sont privés par défaut; leur partage individuel exige un membre rattaché et une case explicite. Les données d’identité et biographies enrichies ne sont pas partagées entre membres. Les archives médias importées depuis la galerie familiale sont administratives; l'import individuel historique permet les images partagées avec les mêmes règles d'autorisation existantes.
7. La délégation de rôle permet aux administrateurs familiaux et contributeurs enregistrés, avec abonnement actif, de soumettre des propositions que le superadmin peut approuver (création d'un fait privé) ou refuser. Elle ne donne pas des droits complets d'administration directe, ni accès aux tiers. Les lecteurs gardent le rôle population. Aucun export ni impression pour la population. Les captures d'écran ne peuvent pas être empêchées de manière absolue dans un navigateur.
8. D1 reste la source de vérité; Wave reste le lien marchand existant avec validation manuelle de chaque paiement. Aucune modification des montants, des codes d'identification ou de la sécurité TOTP.

Limites de cette version : livre familial simplifié (impression navigateur, pas de moteur PDF dédié); export CSV, pas de fichier XLSX natif; pas de notifications automatiques, de génération d'invitations, d'administration familiale autonome, ni de réglage fin des autorisations par module. Limites techniques : descriptions complémentaires jusqu'à 100 000 caractères par champ; galerie 10 fichiers/10 Mo par import; arbre limité en profondeur et taille. Les médias classés sont archivés et masqués, pas supprimés du stockage R2. Aucun test de déploiement sur votre compte Cloudflare réel.

## V1.3.1 — Codes de connexion courts
- Nouveau format automatique : trois chiffres aléatoires, BK, quatre chiffres aléatoires (exemple fictif : 458BK2600). Les zéros initiaux sont conservés.
- Contrôle de l'unicité dans D1 et réservation permanente des nouveaux codes courts dans bk_settings, sans stockage en clair. Les codes courts renouvelés à partir de cette version ne sont pas réattribués (tant que les paramètres et le secret CODE_PEPPER sont conservés).
- Les anciens codes de 32 caractères fonctionnent encore. Pour les remplacer, ouvrir Population > fiche du membre > Administration du compte > Générer un nouveau code. L'ancien code et les sessions associées sont révoqués. Le code est affiché une seule fois.
- Les codes sont insensibles à la casse. Le nom du chef de famille reste obligatoire.
- Le format contient 10 millions de combinaisons et est moins résistant aux essais que le format long. Les contrôles de tentatives sont maintenus par IP (10 par période de 15 minutes) et renforcés par nom de chef normalisé (50 par période de 15 minutes). Ne communiquer le code qu'au membre concerné.
- Aucune migration supplémentaire n'est requise si la migration V1.3 est déjà en place. Mettre à jour le dépôt et redéployer Pages. Conserver city_d1, city_kv, bouakromedia et les secrets existants.

## V1.3.2 — Dossiers administratifs et documents justificatifs
- Le formulaire de création/modification des faits individuels et des autres registres administratifs partageant ce formulaire est organisé en quatre sections alignées, avec grille responsive et description justifiée dans la fiche.
- Le bloc Documents justificatifs accepte plusieurs PDF, DOCX ou images JPEG/PNG/WebP. Maximum : 10 fichiers et 10 Mo au total pour chaque envoi. Les formats sont contrôlés côté serveur ; aucune prévisualisation n'exécute de documents Word.
- Les pièces jointes sont conservées dans R2 (bouakromedia), avec leur lien vers le dossier dans la table D1 bk_media existante. Après enregistrement, ouvrir la fiche : Consulter ouvre un PDF ou une image dans un nouvel onglet ; pour DOCX, la page du document donne accès au téléchargement et à l'ouverture dans un logiciel compatible. Télécharger conserve le nom du fichier et demande son téléchargement au navigateur.
- Les pièces jointes des dossiers restent privées, même lorsque le fait ou le registre lui-même est partagé. Elles sont accessibles uniquement au Super Administrateur ; le lien direct ne contourne pas l'authentification. Un dossier archivé ne rend plus ses pièces jointes accessibles. Les fichiers déjà enregistrés sont conservés lors d'une modification.
- Aucun changement SQL pour les installations V1.3 déjà initialisées. Conserver la base D1, le bucket R2, KV et les secrets. Déployer la nouvelle archive sur le dépôt Pages existant.

## V1.3.3 — Fiche individuelle et bibliothèque de médias
- Fiche individuelle entièrement réorganisée avec en-tête d'identité, indicateurs de relations/faits/médias cliquables, navigation par rubriques, état civil en groupes alignés, biographies justifiées, tableaux d'archives, relations et chronologie, et administration du compte.
- La section Photographies et documents comprend une galerie de vignettes cliquables, une liste des documents avec nom et taille et un formulaire d'import multiple. Formats : PDF, Word DOCX, JPEG, PNG, WebP ; au maximum 10 fichiers et 10 Mo au total par envoi. Importer d'autres lots reste possible. Le titre est facultatif ; le nom original est conservé.
- Le Super Administrateur peut consulter et télécharger tous les fichiers de la fiche via leurs liens sécurisés. Les PDF et images s'ouvrent directement ; un DOCX s'ouvre dans un logiciel compatible après téléchargement. Les liens ne sont pas publics.
- Les photos sont privées par défaut. L'option de partage familial concerne uniquement les images et ne donne accès qu'aux comptes déjà autorisés selon les règles existantes. Aucun bouton de téléchargement n'est proposé à la population et le lien de téléchargement explicite est refusé côté serveur. Comme auparavant, un navigateur ne peut empêcher totalement les captures d'écran ou la sauvegarde d'une image affichée.
- Les fichiers existants, les profils, les dossiers, les codes courts, les abonnements, D1, KV, R2 et Wave sont conservés. Aucune migration SQL supplémentaire pour les installations V1.3 déjà initialisées. Redéployer le ZIP dans le dépôt Pages existant.

## V1.3.4 — Relations familiales enrichies

### Mise à jour impérative de D1, sans effacement
1. Sauvegarder la base existante city_d1. Si V1.3 n'est pas encore installée, appliquer d'abord migrations/0002_familles.sql.
2. Dans Cloudflare > Stockage et bases de données > D1 > city_d1 > Console, copier puis exécuter le contenu de migrations/0003_relations_familiales.sql. Ce script peut être exécuté à nouveau : il crée seulement trois nouvelles tables et un index, sans modifier les anciennes relations.
3. Remplacer les fichiers du dépôt GitHub par ceux de cette archive et redéployer Cloudflare Pages (framework : Aucun ; répertoire de sortie : public ; pas de commande de compilation).
4. Conserver les identifiants, bindings et secrets existants (city_d1, city_kv, bouakromedia), les médias et les données financières. Ne pas recréer la base.

### Gestion des relations
- Super Administrateur > Population > fiche individuelle > Relations familiales. Sélectionner une catégorie, rechercher le membre par nom, famille ou matricule public BK-M-…, puis choisir le type. Le type désigne la personne sélectionnée par rapport au membre dont la fiche est ouverte. Les libellés sont adaptés au sexe renseigné sur la fiche ; si inconnu, un libellé neutre est utilisé.
- Huit catégories : filiation directe, fratrie, parenté collatérale, relations conjugales, alliance, adoption/tutelle, parenté coutumière et autres. Plusieurs relations sont possibles. Le formulaire accepte aussi la nature biologique, légale, coutumière ou sociale, la date facultative, des observations et une pièce justificative déjà importée sur la fiche.
- Le lien inverse est affiché automatiquement sur l'autre fiche, sans double saisie ; retirer une relation enregistrée la retire des deux fiches. Les liens réciproques identiques et les auto-relations sont refusés. La filiation directe conserve sa protection D1 contre les cycles.
- Les liens directs parent/enfant alimentent automatiquement les arbres d'ascendance et de descendance. Les époux et conjoints en cours sont affichés sur les arbres. Les liens d'adoption sont indiqués séparément, sans les assimiler à une filiation biologique. Les autres relations sont conservées dans les fiches.
- Les grands-parents, arrière-grands-parents, petits-enfants, arrière-petits-enfants, fratries, oncles/tantes, neveux/nièces et cousins proches peuvent être déduits de la filiation déclarée ; les déductions sont signalées et ne constituent pas des enregistrements séparés. On ne déduit pas une demi-fratrie lorsqu'un seul parent est connu, ni une relation coutumière ou une alliance sans saisie explicite. La filiation ancienne peut être non précisée : les déductions ne constituent pas une preuve d'état civil.
- Dans Paramètres > Types de relations, le Super Administrateur peut ajouter des types personnalisés avec leur libellé inverse.
- Seuls les liens directs parent/enfant et conjoint/époux conservent le mécanisme de consultation familiale existant. Les liens additionnels, les déductions et les justificatifs n'élargissent pas les autorisations ; les déductions et notes sont réservées à l'administration. Les anciens liens restent valides.
- Les relations historiques d'une personne décédée restent consultables tant que sa fiche n'est pas archivée. Les relations conjugales actuelles multiples restent possibles. Les codes de connexion confidentiels ne sont pas utilisés pour rechercher un membre.
- Les tests automatisés utilisent SQLite et des adaptateurs D1/KV/R2 simulés ; le déploiement Cloudflare réel n'a pas été effectué.

## V1.3.5 — Présentation de la fiche famille
- Nouveau formulaire de création et de modification : bandeau d'identité, compteur des membres, deux colonnes alignées pour l'identification et les coordonnées, histoire sur toute la largeur avec texte justifié, boutons regroupés et retour à la liste ou au tableau de bord.
- Membres rattachés : compteur, tableau lisible (matricule, nom, sexe, statut), accès direct et ajout d'un membre pour une famille enregistrée. État vide explicite lors de la création.
- Fiche enregistrée imprimable : informations et histoire intégrales sous forme de texte (sans champs de formulaire coupés). Après une modification, enregistrer les changements avant d'imprimer. Le formulaire de création reste imprimable pour une fiche non encore enregistrée.
- Correction du chemin d'enregistrement des modifications : la fiche de modification envoie désormais le formulaire à son propre endpoint.
- Aucun changement SQL supplémentaire si la migration 0003 de V1.3.4 est déjà appliquée. Conserver les données et les ressources existantes ; redéployer l'archive.

## V1.3.6 — Correctif connexion Population
- Le nom à renseigner est celui du chef de la famille rattachée au membre, tel qu'il figure dans le registre. Les variantes d'accents, de casse, d'espaces, d'apostrophes typographiques et de tirets sont normalisées. Les codes courts (trois chiffres + BK + quatre chiffres) et anciens codes hexadécimaux sont conservés ; les espaces et tirets de présentation sont ignorés. Le matricule BK-M-… n'est pas un code de connexion.
- Les refus d'identifiants reviennent au formulaire Population avec un rappel des deux informations nécessaires, sans révéler laquelle est incorrecte. Le code dispose d'un bouton Afficher/Masquer.
- Super Administrateur > Population > fiche du membre > Administration du compte : nom du chef à saisir, matricule, présence d'un code et état de la famille. À la création ou au renouvellement, la fiche d'identifiants affiche le code une seule fois ainsi que le chef de famille exact.
- Si les informations saisies sont correctes mais que l'ancien code est refusé, vérifier que CODE_PEPPER n'a pas été modifié, que la famille et le membre sont actifs, et utiliser si nécessaire Générer un nouveau code après vérification de l'identité du membre. Le renouvellement révoque l'ancien code et les sessions du membre. Ne pas communiquer les secrets du projet ni les codes en public.
- Les tests locaux confirment le fonctionnement des codes existants compatibles, le refus des identifiants erronés, les limitations de tentatives, le contrôle d'archivage et les droits d'accès. Ils ne permettent pas d'établir la cause exacte d'un refus dans la base de production.
- Aucune migration SQL supplémentaire pour une installation V1.3.5. Conserver city_d1, les autres bindings, les données et surtout CODE_PEPPER ; redéployer les fichiers du projet.

## V1.3.7 — Connexion Population par matricule et diagnostic
- Deux méthodes de saisie sont acceptées : le nom complet du chef de famille **ou** le matricule public du membre (par exemple BK-M-000001), avec le code confidentiel du même membre. Le matricule ne remplace jamais le code. Le code seul ne donne pas accès.
- La nouvelle méthode permet la connexion même si le nom du chef a été changé ou mal saisi. Les codes existants et les anciens codes hexadécimaux restent compatibles. Les deux méthodes partagent le compteur de tentatives de la famille et la limite par IP.
- Super Administrateur > Population > fiche du membre > Administration du compte > Vérifier le code sans le remplacer. Saisir le code communiqué par le membre avec son accord. Le diagnostic compare son empreinte à celle enregistrée, affiche le résultat et indique l'état de la famille. Le code et l'empreinte ne sont pas réaffichés ni inscrits au journal. La vérification est protégée par le rôle administrateur, le CSRF et une limitation de tentatives ; elle ne crée aucune session Population et ne renouvelle pas le code.
- Si le code est reconnu, utiliser le matricule indiqué dans la fiche et ce code. Si non reconnu, vérifier le dernier code remis et que le secret CODE_PEPPER d'origine est conservé ; si nécessaire renouveler le code pour ce membre uniquement, après vérification de son identité. Une famille archivée ne peut ni se connecter ni recevoir un nouveau code via la fiche.
- La V1.3.7 n'ajoute aucune migration SQL. Déployer sur le projet existant avec les mêmes bindings et secrets. Les tests s'exécutent localement sur une base simulée ; la vérification d'un code de production nécessite la nouvelle version déployée et l'accès à sa fiche.

## V1.3.8 — Recensement public et validation administrative
### Mise à jour d'un site existant
1. Sauvegarder la base D1 existante (et conserver les sauvegardes des documents R2).
2. Dans Cloudflare > Stockage et bases de données > D1 > city_d1 > Console, exécuter le contenu de **migrations/0004_recensement.sql**. Le script est additif, réexécutable et ne supprime aucune donnée. Si la version en production est antérieure à V1.3.4, appliquer également les migrations précédentes manquantes dans l'ordre.
3. Mettre à jour le dépôt GitHub lié à Cloudflare Pages avec les fichiers de cette archive. Le dossier de sortie reste `public`. Conserver les bindings `city_d1`, `city_kv`, `city_r2` et les secrets de connexion existants, notamment `CODE_PEPPER`. Attendre le déploiement réussi.
4. Tester le bouton Recensement de l'accueil, soumettre une déclaration fictive, vérifier qu'elle arrive dans Super Administrateur > Recensements, puis la rejeter après essais. Ne pas utiliser de données réelles pour les tests.

### Utilisation
- Une fiche gratuite par personne, accessible sans identifiant. Informations facultatives, sauf les champs essentiels signalés. Le déclarant doit être la personne concernée ou représenter légalement celle-ci.
- Pièces facultatives : un portrait et d'autres documents (PDF, DOCX, JPEG, PNG, WebP), dix fichiers et 10 Mo au total. Une référence de dépôt est fournie. Le formulaire limite les tentatives par IP à 30 par heure.
- Dans Super Administrateur > Recensements, rechercher par nom, chef de famille ou référence, filtrer les dossiers, consulter chaque déclaration, télécharger les justificatifs, enregistrer une décision distincte pour chaque champ et chaque pièce, ou refuser le dossier avec un motif.
- Valider et intégrer : toutes les données non vides doivent être acceptées ou rejetées; le nom de la personne et le chef de famille sont indispensables. Le système propose une famille en comparant les noms complets normalisés, avec le nom de la famille comme critère complémentaire. Si aucune ne correspond, proposer la création; si plusieurs correspondent, l'administrateur choisit. Il peut également sélectionner une famille existante autre que celle proposée après vérification.
- Sélectionner un membre existant ou en créer un. Un doublon de même nom et date de naissance dans la famille sélectionnée bloque la création. Les champs approuvés seuls complètent la fiche; les documents approuvés seuls rejoignent ses médias privés. Les autres champs approuvés sont accessibles depuis la section administrative de la fiche individuelle; le dossier de contrôle conserve la déclaration originale et ses décisions. Le nouveau code Population s'affiche une seule fois à l'administrateur; le recensement ne modifie pas les abonnements ni le partage familial.
- Les déclarations de père, mère, conjoint et enfants validées alimentent les relations et l'arbre après rapprochement exact et unique des noms complets. Les liens entre familles exigent un matricule concordant ou une déclaration réciproque validée. Saisir les enfants et conjoints un par ligne, éventuellement sous la forme NOM PRÉNOMS | BK-M-000001. Les liens sont réévalués quand un membre rejoint sa famille. Un homonyme, un lien incompatible ou une personne non encore enregistrée reste à vérifier; ne jamais déduire une filiation du seul nom du chef. Pour des cas non résolus, utiliser les relations de la fiche membre après vérification.
- Le dossier est traité une seule fois; les pièces rejetées ne sont pas copiées dans la fiche membre. Tous les documents restent privés côté administration, y compris les dossiers rejetés. Les documents déposés sont téléchargés pour consultation plutôt qu'exécutés dans la page. Prévoir une politique de conservation et de suppression des dossiers refusés ainsi que des droits d'accès adaptés avant tout recensement réel.
- Tests locaux via `npm test`. Le déploiement et les essais sur les bindings Cloudflare de production restent à effectuer.

## V1.3.9 — Suivi public du recensement
- Sur la page Recensement, la rubrique « Suivre mon recensement » permet de saisir le numéro d’enregistrement remis au dépôt (REC- suivi de 12 caractères hexadécimaux). Les références déjà émises en V1.3.8 sont reconnues, indépendamment de la casse.
- Le statut est lu directement dans D1 : en attente de vérification, en cours de vérification (au moins une décision enregistrée), validé, rejeté. Les dates de dépôt et de traitement, si disponibles, sont affichées. Un numéro absent ou ambigu produit un message invitant à vérifier la référence ou à contacter la chefferie.
- Le suivi ne crée ni compte ni nouveau dossier. Les noms, justificatifs, motifs internes du rejet, codes de connexion et informations privées ne sont jamais affichés. Les références sont transmises dans le corps d’un POST, avec contrôle CSRF et limitation séparée de 30 vérifications par IP et par heure. Les pages ne doivent pas être mises en cache.
- **Aucune nouvelle migration SQL** si la migration 0004 de V1.3.8 a été exécutée. Mettre à jour le dépôt existant et redéployer Pages, sans modifier les bindings ni les secrets. Les anciens dossiers sont conservés.

## V1.3.10 — Formulaire de recensement enrichi
- Identité détaillée avec nom de famille et prénoms séparés pour les nouveaux dossiers. Le nom complet est recomposé uniquement pour le registre, les recherches et la généalogie. Les anciens dossiers conservent leur nom complet d'origine, sans découpage automatique.
- L'âge est calculé lorsqu'une date de naissance est renseignée. En l'absence de cette date, un âge estimé est facultatif.
- Rubriques complétées : situation administrative, filiation, résidence, santé et accompagnement social, caractéristiques du logement, vie communautaire, patrimoine foncier, contact d'urgence et besoins prioritaires à choix multiples. Les rubriques historiques (ménage, études, activités, déclarant) restent disponibles. Le champ de photographie et le dépôt multiple de pièces restent uniques.
- Chaque information déclarée est examinée dans le dossier d'administration. Le nom et les prénoms (ou le nom complet des anciens dossiers) ainsi que le chef de famille doivent être validés pour l'intégration. Les autres informations validées sont consultables dans la section Recensement de la fiche individuelle administrative; les champs refusés ne sont pas intégrés. Les données sanitaires, patrimoniales, religieuses et GPS restent facultatives et non publiques. Aucun accès GPS automatique n'est demandé.
- Le suivi V1.3.9 par numéro d'enregistrement reste compatible avec les anciens et nouveaux dossiers. Aucune migration SQL supplémentaire après 0004 : les champs supplémentaires utilisent le stockage JSON déjà prévu. Mettre à jour les fichiers du dépôt et redéployer. Les essais automatisés utilisent D1/R2 simulés; vérifier le résultat sur Cloudflare avant usage réel.

## V1.3.11 — Fiche individuelle réorganisée et saisie intelligente
- Les 15 rubriques suivent la structure demandée. Préremplissage modifiable : IVOIRIENNE, COTE D’IVOIRE, BOUAKRO. Le nom du chef reste indispensable au rattachement, comme auparavant. Les anciennes informations retirées du formulaire sont conservées et consultables dans les dossiers historiques et les fiches administratives.
- Portrait dans l'identité; recto/verso de la pièce d'identité et acte de naissance dans la situation administrative; numéro et recto/verso CMU affichés seulement pour « Oui ». Les fichiers spécifiques sont identifiés par un préfixe de catégorie dans leur nom, sans nouvelle colonne SQL.
- Les listes de conjoints et enfants utilisent des lignes ajoutables et supprimables (nom et matricule facultatif). GPS : latitude et longitude distinctes, enregistrées ensemble après validation. Les adhésions communautaires affichent le nom si Oui; les listes de parcelles et d'exploitations affichent leur localisation lorsque le type est renseigné et différent d'Aucune. Les conditions sont contrôlées côté serveur pour les nouvelles fiches; aucune géolocalisation automatique.
- Les grands-parents déclarés sont examinés comme les autres informations. Après validation, leur lien est constitué au travers du père ou de la mère déjà rapproché, lorsque le grand-parent correspond à un membre unique de la famille du parent, sans conflit de sexe, de dates ni de filiation. Aucune filiation directe grand-parent/enfant n'est créée. Les absences, conflits et homonymes restent à vérifier.
- Maximum 10 fichiers toutes rubriques confondues (portrait inclus), 5 Mo par fichier, soit au maximum 50 Mo de pièces. PDF, DOCX, JPEG, PNG et WebP; le portrait doit être une image. Toutes les pièces sont facultatives. Les autres modules conservent leurs propres limites.
- Les nouveaux champs et les fichiers sont soumis au contrôle administratif; les informations approuvées rejoignent la section administrative de la fiche individuelle. Le suivi public reste limité au statut et aux dates, sans informations personnelles. Les nouveaux fichiers restent privés.
- Mise à jour additive : **aucune nouvelle migration SQL** si 0004 est déjà appliquée. Conserver bindings et secrets, redéployer le dossier public. Les tests utilisent D1/R2 simulés; vérifier les fichiers volumineux et les contrôles dans le site Cloudflare avant exploitation.

## V1.3.12 — Présentation professionnelle de la page de recensement
- Grille responsive : trois colonnes sur ordinateur, deux sur tablette, une sur mobile. Largeurs adaptées aux champs, alignements des contrôles et espaces homogènes.
- Quinze rubriques numérotées, sommaire avec accès direct, formulaires de filiation, documents, suivi et déclaration réorganisés visuellement.
- Aucune modification des données, des règles d'intégration, de l'accès administratif ou des migrations. Déployer les fichiers du dossier `public/` sur le projet Pages existant. Si la migration 0004 a déjà été appliquée, aucune requête SQL supplémentaire.

## V1.3.13 — Histoire de Diabo
- Ajout du document historique fourni par le responsable du projet à la page publique `/histoire`, avec introduction, neuf chapitres, sous-sections, tableau des limites historiques rapportées et conclusion.
- Sommaire avec ancres, présentation responsive et styles d'impression. Les autres publications historiques validées restent affichées à la suite du document.
- Le document est intégré dans le Worker (et non dans D1) : il ne s'ajoute pas en tant que fiche administrable et nécessite un redéploiement pour toute modification.
- Le texte est présenté comme récit transmis, dont les dates et limites territoriales ne sont pas indépendamment vérifiées. Aucune migration SQL nouvelle.

## V1.3.14 — Histoire : présentation et édition administrative
- Présentation éditoriale justifiée, sommaire adapté à la largeur de l'écran, espacement des chapitres et tableau harmonisés. Suppression de la note d'avertissement ajoutée en V1.3.13.
- Depuis le compte Super Administrateur : **Histoire → Modifier l'article**. Le titre, le sous-titre, les onze titres de rubrique et leurs contenus peuvent être modifiés séparément. Des outils de mise en forme (gras, sous-titre, liste) sont disponibles. Le contenu des tableaux utilise des lignes séparées par des barres verticales.
- Le bouton **Enregistrer et publier** sauvegarde l'article dans la table D1 existante `bk_settings` sous la clé `bk:public:history-article`. Les modifications s'affichent sur `/histoire` et sont conservées lors des futurs redéploiements. Le document d'origine est préchargé tant qu'aucune édition n'a été enregistrée. Cette évolution remplace l'article statique de la V1.3.13.
- Écriture réservée au compte Super Administrateur, CSRF, contrôle de concurrence, validation des tailles, échappement des textes et journalisation. Les publications historiques ordinaires restent indépendantes. Aucune nouvelle migration SQL n'est nécessaire sur une base déjà initialisée.

## V1.3.15 — Remplacement intégral de l'histoire
- Le nouveau document fourni remplace entièrement l'article principal de la page `/histoire`. Ses huit rubriques, leurs intitulés et leur contenu sont reproduits sans correction ni reformulation. Le fichier `HISTOIRE-SOURCE.md` conserve une copie exacte de la source ; les caractères de mise en forme Markdown sont rendus comme du gras, de l'italique et des listes.
- La page conserve sa présentation justifiée, le sommaire et le bouton d'édition administrative. Le Super Administrateur peut modifier les huit rubriques depuis Histoire → Modifier l'article.
- L'article est désormais enregistré dans `bk_settings` sous `bk:public:history-article:v1315`. L'ancienne clé reste intacte pour conserver l'ancienne version ; son contenu ne remplace plus le nouveau document. Les éditions ultérieures de cette version restent persistantes.
- Aucune nouvelle migration SQL. Redéployer le dossier `public/` sur le projet Pages existant.

## V1.3.16 — Recensement unique, espace personnel et administration des données
### Inscription et accès
- Le bouton **Nouveau recensement** de Population, du tableau de bord et des familles renvoie au formulaire public. La création directe de membre, y compris via un POST vers l'ancienne route, est bloquée. Seule l'intégration d'un dossier validé crée un nouveau membre et délivre ses identifiants. Les dossiers historiques et leurs comptes ne sont pas effacés.
- La liste Population affiche l'origine (Recensement validé / Fiche antérieure). À la validation, le Super Administrateur peut cocher le consentement vérifié à la consultation familiale.
- Un membre issu d'un recensement validé peut consulter sa propre fiche et **Mes informations** sans abonnement. L'abonnement et les restrictions de consentement continuent de protéger les fiches des autres membres. Les documents validés du propre recensement sont téléchargeables depuis Mes informations ; pièces rejetées, archivées et étrangères restent inaccessibles.
### Autorisations de modification
- **Paramètres → Permissions de modification** : autorisations générales, par champ, organisées par rubrique. Aucune modification personnelle n'est autorisée par défaut.
- **Population → fiche individuelle → Autorisations** : appliquer les permissions générales ou définir des droits propres à cette personne.
- **Population → Mes informations** : consulter les renseignements validés, actualiser les champs autorisés. Les changements sont contrôlés côté serveur et journalisés. Les valeurs actualisées sont stockées séparément de la déclaration initiale ; les colonnes correspondantes de la fiche membre sont actualisées.
- L'identité officielle, la filiation, le rattachement familial, les références d'état civil et les justificatifs sont sous contrôle administratif. Pour les rectifier, utiliser la fiche membre et/ou Recensements → Modifier la déclaration. Une rectification du chef déclaré ne déplace pas automatiquement le membre et ne supprime pas ses liens : vérifier les rattachements dans Population et Généalogie.
### Administration, suppression et restauration
- Les modules administratifs ordinaires conservent les actions Modifier / Archiver et restauration. Les recensements disposent désormais de Modifier la déclaration et Supprimer (corbeille), y compris après traitement. Un dossier archivé disparaît du suivi public, sans effacer le membre déjà intégré. La première déclaration avant correction est sauvegardée.
- Les familles peuvent être archivées après archivage ou réaffectation de leurs membres actifs. Les branches sans données rattachées peuvent être supprimées. Relations et liens restent gérés depuis les fiches individuelles. La corbeille inclut désormais familles, recensements, dossiers ordinaires, archives et médias familiaux et fichiers archivés.
- Les fichiers validés/importés disposent d'une action Gérer : corriger le nom affiché, archiver et restaurer, sans effacer le fichier R2. Les noms des fichiers restent privés.
- Histoire : l'article principal peut être modifié, retiré de la publication puis republié.
- Cotisations : correction de titre, description, montant des futurs versements, objectif et échéance ; suppression seulement si aucun paiement. Les paiements en attente peuvent être corrigés (référence et observation) ou supprimés. Les paiements déjà traités restent immuables pour éviter de fausser les comptes et les abonnements ; une cotisation avec historique peut être clôturée, non effacée. Les rapports et le tableau de bord sont des vues calculées, pas des dossiers à effacer. Le journal des opérations reste protégé.
- Les archives ordinaires sont réversibles. Aucun effacement de masse ni suppression irréversible des registres familiaux n'est exécuté. Les nouveaux paramètres utilisent les tables existantes (`bk_settings`, `bk_members`, `bk_member_details`, `bk_census`). Pas de migration supplémentaire si 0004 est appliquée.

## V1.4.0 — Corrections du cahier des charges (16 décembre 2026)

Cette mise à jour conserve le schéma D1, les bindings D1/KV/R2 et les anciennes données.
**Aucune migration SQL supplémentaire** par rapport à la V1.3.16. Les informations de cette version sont enregistrées dans les tables existantes, notamment `bk_settings`. Si votre installation n'a pas encore les migrations des versions précédentes, suivez d'abord leurs instructions. Avant tout déploiement, effectuez une sauvegarde D1 et conservez l'ancienne publication Pages.

- Tableau de bord : nouvelles cartes démographiques et graphiques professionnels/scolaires issus des membres recensés ; catégories d'âge sans recouvrement : 0–4, 5–17, 18–49, 50 et plus.
- Population : sélection par défaut des membres issus d'un recensement validé ; filtre historique pour retrouver les anciennes fiches, photo, matricule, famille, quartier, résidence, dates, sexe, profession, statut ; recherche, tris, pages configurables et CSV.
- Recensement : demande de complément avec motif administratif obligatoire ; suivi public limité au statut, sans données privées. Le traitement et la résolution des compléments restent administratifs.
- Rectifications : modifications de données sensibles (GPS, santé, patrimoine, mariage, religion, etc.) autorisées par champ puis soumises à l'administrateur. L'administrateur consulte les demandes dans Pilotage > Rectifications. Les demandes en attente ne remplacent pas les valeurs enregistrées. Une demande sensible en attente par personne ; pas de modifications concurrentes de la même valeur lors de l'approbation.
- Vue du village : nouvelle page publique, aperçu sur l'accueil, rubrique d'édition administrative ; agrégats réels et liens de localisation des dossiers GPS réservés à l'administrateur.
- Registres : champs spécialisés, références internes uniques, pièces R2, statuts ou catégories adaptés selon le module.
- Projets : marquer un dossier publié « Projet à voter » pour afficher Je vote. Connexion par matricule ou chef de famille et code, puis avis accord/regret par personne recensée, une seule fois. Le détail des événements et projets est accessible après identification ; l'accueil présente les publications. Aucun vote avant authentification.
- Solidarité : demandes privées enregistrées dans le registre, depuis Assistance communautaire dans l'accueil après identification.
- Trésorerie : journal distinct des anciens dossiers manuels. Recettes/dépenses contrôlées, référence unique, états en attente/confirmé/refusé, écritures inverses de correction, paiements Wave confirmés inclus automatiquement. Filtre caisse et période, solde calculé, export CSV et impression. Le journal n'est pas un relevé bancaire réel. Toute écriture historique manuelle doit être rapprochée avant reprise.
- Rapports : sélection de registres, recherche et dates (selon la présence de dates dans le registre), impression navigateur/PDF et CSV compatible tableur. Limite de 10 000 lignes par rapport.
- Journal d'audit : recherche par acteur, action et période, export administrateur.

Voir `SUIVI-CAHIER-DES-CHARGES.md` pour les limites fonctionnelles. Le texte du cahier des charges est joint dans l'archive. Les tests locaux ne remplacent pas une recette sur une copie de votre base Cloudflare.

## V1.4.1 — Navigation et maintien de la connexion (17 décembre 2026)

- Visiteur : bouton Recensement sur l'accueil ; bouton Accueil sur la fiche de recensement, le suivi et la confirmation. Les formulaires de connexion restent disponibles, et les informations publiques affichées sur l'accueil demeurent consultables en lecture seule.
- Après connexion, l'accueil / affiche le menu complet du rôle (administrateur ou population), les raccourcis des services et le bouton Se déconnecter, sans formulaire de connexion ni redirection automatique vers le tableau de bord.
- Le bouton Accueil est accessible dans le menu latéral, la barre supérieure des espaces privés et l'en-tête des pages publiques. La navigation ne modifie ni n'efface le cookie de session. Le formulaire de recensement possède son propre cookie indépendant.
- La connexion réussie conserve sa destination existante (tableau de bord, ou lien de retour autorisé). L'accès direct à l'accueil ne ferme pas la session. La déconnexion volontaire reste protégée par POST et CSRF. Les expirations et révocations de session de sécurité restent applicables.
- Aucun changement du schéma D1 ; aucun changement des bindings Cloudflare. Les 24 tests passent.

## V1.4.2 — Accueil professionnel et dialogue de connexion (17 décembre 2026)

- Accueil public : présentation institutionnelle pleine largeur, portrait du chef conservé, boutons Connexion et Recensement dans l'en-tête et dans la présentation.
- Connexion : fenêtre modale centrée, largeur adaptative, champs alignés, fond assombri ; deux onglets Population et Super Administrateur, sans rechargement avec JavaScript. Fermeture par croix, Échap ou clic en dehors. Les liens directs `/?connexion=population` et `/?connexion=admin` restent disponibles en accès alternatif, et réouvrent la fenêtre.
- Les erreurs d'authentification réaffichent la fenêtre, le type de compte et la destination autorisée, sans restituer les secrets. Les identifiants confidentiels sont effacés à la fermeture de la fenêtre. Le mécanisme CSRF, la double authentification et le contrôle des sessions restent actifs.
- Le menu de l'utilisateur connecté et les accès publics de V1.4.1 sont conservés. Aucune nouvelle migration.
- 25 tests automatisés locaux réussis (HTML et logique d'authentification). L'essai graphique automatisé n'a pas pu démarrer faute de binaire Chromium dans l'environnement ; vérifier le rendu et la fenêtre sur ordinateur et téléphone lors du déploiement.

## V1.4.3 — Mot du chef du village

- Section dédiée à l'accueil, public et connecté, avec portrait en tenue traditionnelle, texte justifié et mise en page adaptable.
- Le message initial est une proposition de rédaction, identifiée comme telle. Pour publier le message approuvé : Paramètres > Mot du chef du village, saisir ou modifier le texte, confirmer son approbation par le chef puis publier. Le texte est enregistré dans D1 (table existante `bk_settings`) et affiché sur l'accueil. Les modifications sont journalisées.
- La présentation existante de l'accueil reste inchangée et modifiable via Paramètres > Présentation publique. Aucun changement SQL nécessaire.
- 26 tests automatisés réussis. Le rendu visuel reste à vérifier après déploiement.

## V1.4.4 — Accueil institutionnel et sceau officiel

- La bannière publique et connectée comporte trois colonnes sur fond vert forêt : présentation, photo authentique et mot du chef. Sur les écrans étroits, les colonnes se réorganisent. Les photographies originales sont conservées sans retouche ; le cadre de présentation est transparent, sans bordure.
- Les boutons Connexion et Recensement restent accessibles dans la navigation publique. Les sections Vue du village et Actualités et initiatives ont été retirées de l'accueil, mais leurs modules et pages dédiées restent accessibles selon les autorisations existantes.
- Le sceau fourni est intégré à l'en-tête, au dialogue de connexion, au pied de page institutionnel, à la couverture du livre familial et à l'en-tête d'impression commun (fiches, dossiers, rapports et PDF générés par le navigateur). Les exports CSV sont conservés au format tabulaire, qui ne prend pas en charge les images ; les fichiers importés sont conservés à l'identique. Les restrictions d'impression de l'espace Population restent en vigueur.
- Le bouton WhatsApp ouvre https://wa.me/2250777041790 et est masqué à l'impression.
- Le texte fourni est la proposition initiale à valider via **Paramètres > Mot du chef du village**. La description publique et le message déjà personnalisés dans KV/D1 restent prioritaires afin de ne pas écraser les données existantes. Pour publier la nouvelle rédaction si un message antérieur est déjà approuvé, la saisir dans ce panneau, confirmer l'approbation de la chefferie et publier.
- Aucune migration SQL ni modification des bindings D1, KV et R2. Remplacer le code de la version précédente et redéployer le projet Cloudflare Pages sans réinitialiser les bases.
- 27 tests automatisés réussis. Le rendu visuel sur ordinateur et mobile reste à vérifier après déploiement : le binaire Chromium n'est pas disponible dans l'environnement de test.

## V1.4.5 — Accueil pleine page et présentation des espaces membres
- Les trois mentions supprimées ne sont plus affichées dans la bannière. Les textes personnalisés éventuellement stockés dans KV restent conservés ; la description n'est plus affichée à cet emplacement.
- Le message fourni reste visible sur l'accueil sans la mention de proposition. La confirmation et le statut de validation restent dans Paramètres > Mot du chef du village ; le texte approuvé enregistré est toujours prioritaire.
- La bannière est étendue à la largeur de la page et à sa hauteur utile, avec cadres discrets, alignements centrés et texte justifié. Les colonnes se réorganisent sur petits écrans ; le pied de page reste naturellement à la fin du contenu, au bas de la fenêtre lorsqu'il est court.
- Accueil connecté et tableau de bord Population : identité, matricule, abonnement et accès aux services regroupés dans des cartes alignées, avec descriptions. Tous les liens restent soumis aux permissions et restrictions existantes.
- Aucune migration SQL. Les ressources d'origine, dont le sceau et les photos, et les bindings D1/KV/R2 sont conservés.
- 28 tests automatisés réussis. Vérification graphique réelle à réaliser après déploiement (navigateur local indisponible).

## V1.4.6 — Colonnes ouvertes et portrait transparent
- Suppression des bordures, fonds et ombres des trois colonnes de la bannière publique et connectée. La bannière vert forêt, le titre centré et les paragraphes justifiés restent inchangés.
- Le même portrait PNG à fond transparent est utilisé à toutes les tailles d'écran. L'image originale JPG est conservée. Le détourage a été réalisé par édition assistée par IA à partir du portrait officiel ; des détails peuvent légèrement différer du fichier d'origine.
- Le portrait s'adapte à la largeur disponible sans déformation ni rectangle de fond. L'ancienne photographie alternative reste disponible dans les ressources et la prévisualisation administrative.
- Aucun changement D1, KV, R2 ni migration. 29 tests automatisés réussis, incluant le format PNG RGBA et la route statique du portrait.

## V1.4.7 — Nouvelle présentation institutionnelle de l’accueil
- Maquette de l’accueil reproduite en HTML/CSS : pleine largeur sans cadre, dégradé vert forêt, titres serif dorés et blancs, frises géométriques discrètes et trois zones ouvertes.
- Reprise du sceau, du portrait PNG et du message dynamique déjà présents, sans remplacer ni retoucher les fichiers d’images de la V1.4.6.
- En-tête et bande républicaine repensés, contact WhatsApp intégré au pied de page public. Recensement et dialogue de connexion restent accessibles.
- Adaptation tablette (deux colonnes puis le message) et téléphone (une colonne). L’accueil connecté conserve son menu, ses services et son accès au tableau de bord.
- Aucun changement du schéma ou des bindings D1/KV/R2. Aucune migration à appliquer pour cette mise à jour. Déployer le dossier public sur le projet Cloudflare Pages existant.
- La feuille de styles est versionnée dans le HTML pour faciliter le rafraîchissement après la mise à jour.

## V1.4.8 — Tailles compactes et WhatsApp flottant
- Conservation de la maquette V1.4.7 (fond vert en dégradé, frises, trois colonnes et portrait transparent).
- Retour aux dimensions typographiques de la V1.4.6 pour les titres, le slogan, le mot du chef, les informations et les boutons de l’en-tête. Logo et pied de page compactés pour conserver les proportions.
- Le bouton WhatsApp est de nouveau indépendant du pied de page et ancré en bas à droite de l’écran. Le numéro et le lien restent identiques.
- Aucun changement D1/KV/R2, aucune migration. Déployer le dossier public sur le projet existant.

## V1.4.9 — Accès publics à l’histoire et aux nouvelles
- Bouton doré « Histoire de Diabo », centré sous le slogan de la colonne gauche, vers /histoire.
- Bouton doré « Nouvelles du village », centré sous le mot du chef dans la colonne droite, vers /evenements.
- Les deux raccourcis sont réservés à l’accueil des visiteurs non connectés ; les espaces connectés et leurs accès existants sont conservés.
- Les pages de consultation publique restent accessibles sans compte. Les règles relatives aux publications privées et à la consultation des détails sont inchangées.
- Aucune migration SQL ni modification des bindings. Déployer le dossier public sur le projet Cloudflare Pages existant.

## V1.4.10 — Menu public et titres du chef
- Les boutons « Histoire de Diabo » (/histoire) et « Nouvelles du village » (/evenements) sont déplacés dans le menu principal public, également affiché sur les pages publiques pour les visiteurs non connectés. Les deux boutons ne figurent plus dans la bannière.
- Le portrait affiche dans l’ordre : KOUAKOU AMANI DENIS ; Chef de terre de Diabo ; Chef du village de Bouakro. Les titres figurent également dans l'aperçu administratif.
- Les menus des utilisateurs connectés et les règles de consultation existantes sont conservés.
- Aucun changement D1/KV/R2 ni migration SQL. Déployer uniquement le dossier public dans le projet Pages existant.

## V1.4.11 — Accueil compact selon la hauteur de l'écran
- Le portrait de l’accueil public est réduit : maximum de 42 % de la hauteur de la fenêtre, plafonné à 420 px et ajusté aux fenêtres basses. Le fichier d'image d'origine et les proportions sont conservés.
- Sur écran horizontal de 960 px de largeur ou plus, les trois colonnes, l'en-tête, les frises et le pied de page sont dimensionnés pour limiter le défilement. La hauteur reste naturelle pour ne jamais masquer le mot du chef, notamment si son texte est long ou zoomé.
- Les téléphones conservent leur mise en page verticale et le défilement nécessaire. Le portrait ne dépasse pas 280 px sur petits écrans.
- Les menus et titres V1.4.10 sont inchangés. Aucune migration ni modification D1/KV/R2.

## V1.4.12 — Recensement et suivi indépendant
- Les trois textes de la bannière de /recensement sont centrés ; la phrase de présentation devient « Remplissez une fiche par personne. Le service est gratuit ».
- Le bouton « Suivre mon recensement » est placé dans la bannière et mène à /recensement/suivi. Le formulaire de recherche n'est plus intégré à la fiche individuelle.
- La nouvelle page permet de vérifier l'état d'un dossier avec le numéro REC existant, sans compte. La confirmation de dépôt renvoie aussi vers cette page.
- La protection CSRF, la limitation des recherches et la confidentialité restent en vigueur. Les anciens formulaires de suivi ouverts avant la mise à jour restent compatibles lors de leur envoi.
- Aucun changement du schéma ni des bindings D1/KV/R2. Aucune migration.

## V1.4.13
- Suppression des boutons « Nouveau recensement » et « Accueil » sous le formulaire de suivi (/recensement/suivi), y compris après vérification. Les liens du menu supérieur et les autres fonctionnalités sont conservés. Aucune migration SQL.

## V1.4.14 — Menu public contextuel
- Accueil reste visible dans la navigation publique, même sur la page d'accueil.
- Les boutons d'histoire, de nouvelles et de recensement disparaissent lorsque le visiteur consulte la rubrique correspondante. Les autres liens demeurent accessibles.
- Sur la page indépendante de suivi, le bouton Recensement reste visible pour revenir à la fiche individuelle.
- Les autres liens des menus publics authentifiés suivent la même logique ; leurs espaces de gestion restent inchangés.
- Aucune migration SQL ni modification des bindings.

## V1.4.15
- Le bouton « Accueil » disparaît lorsque l'utilisateur se trouve déjà sur l'accueil, qu'il soit connecté ou non. Il reste disponible sur les autres pages.
- Le menu contextuel de la V1.4.14 est conservé. Aucune migration SQL.

## V1.4.16 — Menu principal horizontal regroupé
- Le menu vertical des espaces connectés est remplacé par une barre horizontale à groupes déroulants. Six catégories administratives (Pilotage, Village, Développement, Mémoire et documents, Finances, Administration) conservent les 30 destinations existantes. Trois groupes Population conservent ses 13 accès.
- Un seul panneau ouvert à la fois, fermeture au clic extérieur ou sur Échap ; les menus utilisent des éléments détails natifs utilisables au clavier. Les éléments longuement libellés reviennent à la ligne.
- La grille adapte le nombre de colonnes à la largeur disponible : pas de défilement horizontal ni de zone de menu défilante. Le contenu de la page conserve son défilement normal. Le groupe courant est mis en évidence.
- Accueil est absent lorsque l'utilisateur est déjà sur l'accueil ; ailleurs, il est accessible dans la barre. Aucun changement du menu public ni des autorisations.
- Les références CSS et JS sont versionnées. Aucun changement de D1/KV/R2 ni migration.

## V1.4.17 — Menu horizontal intégré à l’en-tête
- La disposition de référence est reprise dans les espaces connectés : logo et nom à gauche, barre de groupes vert forêt au centre, déconnexion à droite. Les boutons et sous-menus présentent des coins arrondis.
- À partir de 1100 px, la navigation est organisée en une seule ligne de groupes. Sur les petits écrans, elle se dispose sous l'identité et la déconnexion, sans défilement horizontal.
- Le libellé du compte reste disponible aux technologies d’assistance mais n'encombre plus visuellement l'en-tête. Le choix des groupes, les destinations et autorisations sont conservés.
- Aucune modification des bases ni migration SQL.

## V1.4.18 — Harmonisation du menu horizontal
- Palette vert forêt uniforme, texte blanc cassé, bordures vertes et discrète bordure dorée pour le groupe actif ou ouvert.
- Boutons Accueil, groupes et Déconnexion : même typographie, hauteur minimale et arrondi (14 px), compacts sur petits écrans. Sous-menus harmonisés et lisibles.
- La disposition V1.4.17, les groupes, les liens et les autorisations restent inchangés. Aucun changement de base ni migration SQL.

## V1.4.19 — Accueil réservé aux visiteurs
- La bannière institutionnelle (portrait, slogan et mot du chef) est réservée aux visiteurs non connectés.
- Tous les utilisateurs connectés (administration et Population) retrouvent directement les services de leur espace et le raccourci vers leur tableau de bord.
- L'administration conserve l'éditeur du mot du chef via Paramètres → Mot du chef du village. Le message enregistré, les données et les autorisations restent inchangés.
- Aucune migration SQL.

## V1.4.20 — Tableau de bord unifié du Super Administrateur
- Toute connexion administrative réussie dirige vers /admin/dashboard. La racine / redirige aussi vers cette page pour les sessions administratives actives.
- Le tableau de bord réunit l'accueil personnalisé, les sept services du village, les trois indicateurs financiers, les statistiques de profession et de niveau d'études et les accès rapides.
- Les anciens indicateurs administratifs restent consultables en bas de page, dans une section repliable. Les montants et statistiques proviennent toujours des requêtes D1 existantes.
- Le bouton de déconnexion du Super Administrateur est une commande compacte de couleur framboise, nommée pour les technologies d'assistance. La navigation reste horizontale et adaptative ; l'accueil n'est pas proposé sur le tableau de bord lui-même.
- Les espaces Population et public sont conservés. Aucune migration SQL.
