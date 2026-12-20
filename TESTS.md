# Contrôles réalisés
- Validation de la syntaxe JavaScript Worker et client.
- Exécution du schéma SQL et réexécution non destructive.
- Parcours d'intégration automatisé : authentification admin et population, création de plusieurs membres, filiation et blocage des cycles, refus d'accès sans abonnement, déclaration et confirmation, isolation des familles, droits administratifs, unicité des références, cotisations avec le montant du serveur, séparation des abonnements et contributions, publication et configuration KV, déconnexion.
- Tests avec SQLite et mocks KV/R2. Pas de test sur compte Cloudflare ni de paiement réel.

## Correctif V1.0.1
- Connexion avec Origin absent ou null : acceptée avec jeton de formulaire et cookie concordants.
- Origine étrangère et jeton manquant : refusés.
- Formulaires authentifiés sans Origin : jeton de session obligatoire.
- Bucket R2 renommé bouakromedia, binding city_r2 inchangé.

## Mise à jour V1.1.0
- Vérification du parcours d’authentification et d’abonnement, validation des paiements et isolation des accès.
- Vérification des chemins, dimensions et intégration des deux photos fournies.
- CSS responsive et largeur totale, sans changement de la base.
- Rendu navigateur non vérifié : Chromium indisponible dans cet environnement.

## Mise à jour V1.2.0
- Tests de connexion, noms du chef et code membre, récupération, mémorisation de session, TOTP valide/invalide/réutilisé et révocation lors du changement de secret.
- Les deux scénarios de tests automatisés passent sur le simulateur D1 local. L’activation TOTP sur Cloudflare reste à effectuer par le responsable de la plateforme.

## Correctif V1.2.1
Tests locaux réussis avec un adaptateur D1 strict rejetant les bind vides : tableau de bord d’une base vide, tableau peuplé, erreur simulée sur un seul indicateur sans bloquer la page, contrôle d’accès et paiements. Le message précis de l’erreur sur Cloudflare en production n’a pas été fourni.

## V1.3.0
Migration additive, tableaux familiaux et liens, création de branche et biographie, fait/événement, recherche et archive, livre, arbre, export CSV, refus d'accès inter-famille et population, proposition et validation : tests d'intégration sur SQLite local. Pas de validation du déploiement Cloudflare réel.

## V1.3.1
Format court automatique, unicité des codes créés, collision simulée, non-réattribution des codes courts réservés, ancien format compatible, renouvellement et invalidation des sessions, casse et vérification du nom, limitation par famille. Quatre scénarios d'intégration locaux réussis.

## V1.3.2
Tests locaux : formulaire en quatre sections et sélection de fichiers multiples, refus de faux PDF, enregistrement et rattachement R2/D1, consultation PDF, page DOCX, téléchargement avec nom original, confidentialité y compris accès direct, ajout ultérieur sans perte et blocage après archivage. Les cinq scénarios d'intégration réussissent. Vérification visuelle navigateur non réalisable dans cet environnement (exécutable Chromium absent).

## V1.3.3
Six scénarios passent : nouvelle structure de fiche, biographies existantes, import multiple de PDF/PNG/DOCX, refus de fichiers invalides et des lots excédant dix documents, compatibilité de l'ancien formulaire d'import, stockage et liens R2, consultation et téléchargement administratifs, partage des seules images choisies, refus de téléchargement explicite en tant que membre, refus d'accès aux documents privés et aux utilisateurs non autorisés. La vérification visuelle dans le navigateur reste à effectuer (Chromium absent dans l'environnement de test).

## V1.3.4 — Relations familiales
- Migration 0003 réexécutable sur base existante, sans suppression des liens ni membres.
- Filiation directe, relations inverses, cycle et doublons refusés ; affichage des liens déduits et de l'adoption dans la généalogie.
- Types personnalisés et relations inverses, suppression des deux côtés, accès population interdit aux tiers.
- À vérifier sur l'installation Cloudflare : formulaire sur mobile, filtre catégorie, recherche par matricule, sélection des justificatifs et déploiement de la migration.

## V1.3.5 — Fiche famille professionnelle
- Vérifier la création d'une famille puis sa modification, le retour approprié, le compteur et l'accès aux membres, l'impression de l'histoire intégrale et le rejet d'une famille inexistante.
- Vérifier le formulaire sur écran étroit et large.

## V1.3.6 — Connexion Population
- Saisie avec espaces, tirets, accents et apostrophes typographiques ; code court et ancien code hexadécimal ; persistance du HMAC existant.
- Refus du mauvais chef, d'un matricule public, d'un code erroné et d'une famille archivée.
- Limitation des tentatives commune aux variantes normalisées du chef, contrôle des accès et de l'abonnement inchangés ; aide à la connexion sans divulguer les identifiants ni leur empreinte.

## V1.3.7 — Diagnostic et matricule
- Connexion par chef ou matricule avec le même code ; identifiant manquant, matricule d'un autre membre/code erroné refusés.
- Limites de tentatives communes aux deux méthodes ; famille archivée refusée.
- Diagnostic admin, absence de divulgation du code ou de son empreinte, refus à un compte population et à une requête CSRF invalide, absence de modification du code ou de la session existante.

## V1.3.8 — Recensement
- `tests/census.test.mjs` utilise une base SQLite D1 simulée avec transactions; stockage R2 simulé.
- Accueil et formulaire public, vérification CSRF, refus d'origine externe et déclaration sans accord, dépôt multiple PDF privé, aucune création avant validation.
- Contrôle champ par champ et document par document, sauvegarde des décisions, rejet du dossier et blocage de la double intégration.
- Création de famille et de membre, maintien d'un seul membre en cas de doublon exact, réutilisation de la famille malgré différences de casse et espaces, ajout de liens ascendant/descendant et conjoint entre familles par matricule, accès à la déclaration validée sur fiche administrative.
- Migration 0004 réexécutable. Tester sur Cloudflare en environnement de prévisualisation avant utilisation réelle.

## V1.3.9 — Suivi par numéro
- Vérifier les statuts avant décision, après sauvegarde d’une décision, après validation et après rejet. Vérifier les références V1.3.8, la casse et les espaces.
- Vérifier qu’un numéro inconnu, mal formé ou ambigu ne dévoile aucun dossier; absence de nom, document et motif interne dans les résultats; en-têtes no-store.
- Refus CSRF et origine étrangère; limitation indépendante des dépôts; aucune création de dossier par le suivi.

## V1.3.10 — Recensement enrichi
- Présence unique des champs, identité séparée et nom complet dérivé, âge calculé ou estimé, validation des coordonnées GPS, choix multiples sans doublon.
- Réception des informations dans le contrôle administratif, refus d'une identité partiellement validée, intégration du nom complet et des informations approuvées, exclusion des informations rejetées de la fiche, confidentialité du suivi public.
- Compatibilité des anciens dossiers et des formulaires V1.3.8/9 testée par les parcours précédents.

## V1.3.11 — Réorganisation et saisie conditionnelle
- 15 sections, valeurs modifiables par défaut, suppression des seuls champs publics non reconduits, maintien des informations historiques.
- Contrôles serveur CMU, GPS, listes structurées et patrimoine; maximum 10 fichiers et 5 Mo par fichier; pièces identifiées par catégorie.
- Validation administrative, intégration des déclarations et rapprochement du grand-parent via le parent, confidentialité des pièces et du suivi.

## V1.3.12 — Présentation
- Test automatisé : présence des 15 rubriques, ancres uniques, grille des 13 sections de saisie et conservation des champs uniques et conditionnels.
- Contrôle manuel à effectuer sur le déploiement de prévisualisation : largeur des champs à 1440, 800 et 390 pixels, affichage des champs CMU, ajout/retrait de conjoints et enfants, navigation par le sommaire.

## V1.3.13 — Histoire
- Accès public à la page et 11 ancres uniques (introduction, neuf chapitres et conclusion).
- Conservation des publications existantes et exclusion des publications privées/archivées.
- Conservation des pages individuelles et des autres rubriques publiques.
- Vérification manuelle après déploiement : lecture ordinateur/mobile, sommaire, tableau et impression.

## V1.3.14 — Éditeur de l'histoire
- Contrôler le texte original, les onze rubriques, le retrait de la note et la conservation du tableau.
- Tester la page de gestion, le chargement du texte préexistant, la modification, la publication puis une deuxième modification après l'enregistrement initial en D1.
- Vérifier les refus sans session, avec CSRF incorrect, champ obligatoire vide et version périmée. Vérifier que le HTML saisi est échappé.
- À vérifier visuellement après déploiement : présentation justifiée, sommaire, boutons de mise en forme et édition sur mobile.

## V1.3.15 — Remplacement fidèle du texte
- Comparaison de toutes les lignes non vides du document source et des titres/textes préchargés dans l'éditeur ; aucune reformulation ni omission.
- Vérifier les huit ancres, les listes et le gras/italique, la persistance des modifications et l'absence des anciennes mentions.
- Une édition précédemment enregistrée sous l'ancienne clé D1 est conservée mais ne masque pas le nouveau document.

## V1.3.16 — Recensement unique et gestion
- Blocage de l'ancienne création directe et validation depuis un dossier réel, distribution du code, origine de la fiche.
- Contrôle des droits par défaut et par membre, modification de téléphone/résidence, absence d'abonnement pour la fiche personnelle, refus des champs et comptes non autorisés, révocation des permissions.
- Téléchargement des documents propres validés, refus des documents rejetés, archivage/restauration.
- Rectification d'un dossier approuvé et sauvegarde de la déclaration initiale, corbeille des dossiers et familles, révocation des sessions lors de l'archive du membre.
- Modification et suppression d'une cotisation vide / déclaration de paiement en attente, refus de supprimer une cotisation liée à un paiement ou un paiement confirmé, archivage et republication de l'Histoire.
- Vérifier visuellement après déploiement puis configurer les autorisations générales et individuelles sur de vrais comptes de test (aucune donnée personnelle réelle n'a servi aux tests).

## V1.4.0
Deux nouveaux tests de parcours vérifient les statistiques, le registre paginé et son export, la vue du village, les champs spécifiques, le vote unique, l'assistance privée, la validation de rectification sensible, le suivi de complément confidentiel et le journal financier (référence unique, contrôle et contre-écriture). Les 21 tests précédents restent exécutés. Exécution locale par `npm test`.

## V1.4.1
Le nouveau test de parcours couvre la navigation invité/administrateur/population, l'accès au recensement, les boutons accessibles selon le rôle, la présence du menu connecté, le retour à l'accueil sans réinitialisation de cookie, la protection de la déconnexion et la fin effective de la session uniquement après déconnexion volontaire dans le parcours testé. 24 tests réussis.

## V1.4.2
Nouveau test serveur : fenêtre fermée par défaut, onglet approprié sélectionné sur lien direct, deux formulaires séparés, ouverture avec destination autorisée, réouverture après erreur de connexion sans afficher les secrets, et absence de fenêtre de connexion dans l'accueil authentifié. 25 tests réussis. Le test visuel Playwright n'a pas pu démarrer (Chromium absent) ; la validation graphique sur les tailles d'écran reste à faire.

## V1.4.3
Test dédié au mot du chef : visibilité publique et connectée, accès administratif, confirmation obligatoire, contrôle CSRF, publication D1, texte échappé et affichage de la version approuvée. 26 tests réussis.

## V1.4.4
27 tests réussis avec Node.js 24. La nouvelle régression vérifie les trois zones de la bannière, l'absence des anciennes sections, la navigation, le lien WhatsApp, le sceau dans l'en-tête d'impression et les assets Cloudflare. Les tests d'accès, de publication, de recensement, de rapports et de sécurité précédents sont conservés. Vérification graphique et de l'impression réelle à réaliser après déploiement.

## V1.4.5
28 tests réussis. Contrôles ajoutés : absence des trois mentions sur l'accueil, structure des colonnes, emplacement du footer après le contenu, accès aux services et présentation du tableau de bord Population. Aucun changement de la sécurité ou des données. Vérification du rendu à effectuer sur le site déployé.

## V1.4.6
29 tests réussis, dont vérification du portrait unique PNG RGBA, de sa route statique, et des styles des colonnes ouvertes. Le canal alpha contient des pixels entièrement transparents et opaques. Contrôle graphique final à faire après déploiement.

## V1.4.7
30 tests réussis avec Node.js 24 (dont les 29 tests de régression précédents). Contrôles supplémentaires : version de la feuille CSS, présence des deux images d’origine et des accès, bouton de contact unique dans le footer public, styles du dégradé et des frises, grille et règles mobiles. Syntaxe Worker et client vérifiée. Les assets PNG/JPG, les migrations, le schéma SQL et wrangler.toml sont inchangés. Le rendu visuel sur navigateur réel n'a pas été vérifié : l'exécutable Chromium local est absent. Aucun déploiement réel.

## V1.4.8
30 tests automatisés réussis. Vérification du bouton WhatsApp unique après le footer, de sa position fixe en CSS, des dimensions compactes et de la conservation de la grille, du portrait, du logo et des accès. Syntaxe JavaScript vérifiée. Rendu visuel à contrôler sur le site après déploiement.

## V1.4.9
31 tests automatisés réussis sous Node.js 24 : vérification des deux boutons et de leurs positions dans le HTML, de l’absence des raccourcis dans les accueils connectés, du statut HTTP 200 des deux pages publiques sans connexion et de la protection des événements privés. Vérification visuelle réelle à effectuer après déploiement.

## V1.4.10
31 tests automatisés réussis : les deux accès sans connexion figurent dans le menu public, sans duplication dans la bannière ; les deux titres sont présents dans l’ordre demandé. Les tests de confidentialité des publications et de sessions restent validés. Le rendu visuel définitif et le site en production restent à vérifier après déploiement.

## V1.4.11
32 tests automatisés réussis : syntaxe Worker, régressions existantes, vérification des limites de hauteur du portrait et des règles adaptatives. Aucun test de rendu navigateur local : le binaire Chromium est indisponible. Vérifier l'absence de défilement sur les dimensions de fenêtre réellement utilisées après déploiement.

## V1.4.12
33 tests réussis : séparation du formulaire et du suivi, lien de bannière, consultation publique de la nouvelle route, conservation du jeton de formulaire, refus d'une référence invalide, compatibilité de l'ancien POST de suivi, conservation du nombre de dossiers et protections précédentes. Rendu visuel et production non vérifiés.

## V1.4.13
33 tests réussis, dont vérification de l'absence des deux boutons dans la zone de suivi et conservation de l'accès Accueil dans le menu. Rendu en production non vérifié.

## V1.4.14
34 tests automatisés réussis, notamment la présence d'Accueil dans la navigation publique, la suppression du lien de la page courante, les autres liens conservés et l'accès de retour au recensement depuis le suivi. Rendu en production non vérifié.

## V1.4.15
34 tests réussis, dont vérification de l'absence du bouton Accueil sur les accueils public et connectés et de sa présence sur les autres pages. Rendu en production non vérifié.

## V1.4.16
35 tests réussis : absence du menu latéral, présence des six groupes et 30 destinations administratives uniques et des trois groupes et 13 destinations Population, contrôle d'accès existant, lien Accueil et groupe actif. Syntaxe Worker/client validée. Les interactions et la disposition dans un navigateur réel restent à vérifier après déploiement.

## V1.4.17
36 tests réussis, dont vérification de l'ordre logo/menu/déconnexion dans un même en-tête, styles adaptatifs et arrondis, regroupements et droits d'accès existants. Rendu réel et interactions visuelles à vérifier après déploiement.

## V1.4.18
37 tests réussis, dont vérification des styles partagés, de l'indication du groupe actif et des régressions précédentes. Rendu visuel en production à vérifier.

## V1.4.19
37 tests réussis, dont absence de la bannière institutionnelle pour les deux rôles connectés, maintien des services, du mot du chef public et de son éditeur administratif. Rendu en production non vérifié.

## V1.4.20
38 tests réussis : redirection après connexion ordinaire ou mémorisée, retour de l'accueil vers le tableau de bord, sept services, ordre des sections, indicateurs et accès rapides, statistiques anciennes préservées, déconnexion et protection des accès. Syntaxe du Worker vérifiée. Le navigateur local n'a pas pu démarrer ; le rendu visuel et le déploiement Cloudflare restent à vérifier.
