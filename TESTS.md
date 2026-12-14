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
