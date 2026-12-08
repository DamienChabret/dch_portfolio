# TODO — Portfolio

Légende : **À faire** = absent ou incomplet; **À préciser** = décision produit nécessaire. Les tâches sont regroupées par résultat attendu. Les tests doivent accompagner chaque fonctionnalité, et non être reportés à la fin.

## Fait pendant cette passe

- [x] Enregistrer les URLs d’images saisies lors de la création d’un projet.
- [x] Ne retirer un élément des listes du back-office qu’après confirmation de la suppression par l’API; afficher une erreur si elle échoue.
- [x] Aligner le contrôle « Objet » du formulaire de contact avec son nom dans le formulaire réactif.
- [x] Vérifier le statut HTTP avant de considérer la création ou la suppression d’un projet comme réussie.
- [x] Ajouter des tests ciblés pour le contrôle « Objet » et l’envoi des URLs d’images du formulaire projet.
- [x] Ajouter l’envoi de contact configurable par SMTP, la validation des champs et les états de succès/erreur.
- [x] Ajouter l’édition des projets, expériences, diplômes, compétences et outils dans l’API et le back-office.
- [x] Protéger les écritures, la synchronisation GitHub et la génération de CV avec le rôle Keycloak `portfolio-admin`.
- [x] Rendre la synchronisation GitHub idempotente et afficher ses erreurs.
- [x] Remplacer l’accueil vide du back-office par une page d’accueil.
- [x] Ajouter la sélection de données réelles et deux styles de CV PDF via LaTeX; désactiver `shell-escape` lors de la compilation.
- [x] Installer les dépendances LaTeX dans l’image Docker de l’API et documenter la configuration de déploiement.
- [x] Vérifier les builds Angular avec Node 20; ils passent. Node 22 n’est pas pris en charge par Angular 17.
- [x] Exécuter les suites Angular avec Chrome Headless : 14 tests côté public et 20 côté administration.

## 1. Fiabiliser les parcours existants

- [x] **Contact :** envoi SMTP configurable, validation côté front/API et états de succès/échec. Il reste à fournir le destinataire et les identifiants SMTP au déploiement.
- [x] **Édition :** modification des projets, expériences, diplômes, compétences et outils dans l’API et le back-office.
- [x] **Images des projets :** enregistrer les URLs fournies et les afficher dans les cartes et la page de détail.
- [ ] **À vérifier — Erreurs réseau :** les erreurs sont contrôlées dans les opérations modifiées et affichées dans les parcours admin concernés; auditer le reste des services publics et admin.
- [ ] **À préciser — Navigation publique :** décider si le lien « Mon CV » mène à un document public; décider si le footer et une page de confidentialité sont requis. L’accueil du back-office existe désormais.

## 2. Générer et publier un CV

- [x] **Format :** génération de PDF en LaTeX avec un style classique ou stylisé; seules les sorties PDF sont prévues.
- [ ] **À préciser — Contenu :** la sélection couvre projets, expériences, diplômes et compétences; décider si certifications/langues sont à inclure et définir l’ordre des sections.
- [ ] **À préciser — Modèles et visibilité :** décider comment créer/choisir un modèle, si les descriptions peuvent être adaptées pour un CV sans modifier les données source, et quelles données privées sont exclues.
- [x] **Génération et back-office :** génération API à partir des données sélectionnées, téléchargement du PDF et nettoyage du répertoire temporaire; compilation protégée par `-no-shell-escape`.
- [x] **Sélection dans le back-office :** charger les projets, expériences, diplômes et compétences réels; afficher les erreurs de génération.
- [ ] **Validation CV :** les deux variantes compilent avec des sections vides et avec des données et caractères spéciaux via le service dans l’image API; vérifier une erreur de compilation et le téléchargement via l’API authentifiée.
- [ ] **À préciser — Publication :** définir ce que signifie « installer un CV depuis le front » (lien public, document actif, ou sélection d’un modèle) et qui peut effectuer cette action.

## 3. Compléter les données du portfolio

- [ ] **À préciser — Expériences :** définir les champs à conserver parmi entreprise, lieu, contrat, domaine/thème, dates, descriptions, notes publiques/privées, documents et liens utiles; calculer les durées plutôt que les stocker si elles sont dérivables.
- [ ] **À préciser — Scolarité :** décider si le parcours scolaire est une entité distincte d’une expérience de contexte « éducation »; définir dates, établissement/lieu, statut, visibilité et documents.
- [ ] **À préciser — Diplômes :** définir les champs et le lien avec un ou plusieurs parcours scolaires, ainsi que les justificatifs associés.
- [ ] **À faire — Certifications :** créer la gestion des certifications avec statut, date, organisme, lien, fichier justificatif, technologies/thème/type après validation du modèle.
- [ ] **À préciser — Taxonomies :** décider si compétences, outils, technologies et thèmes partagent des catalogues ou restent des champs libres; définir leurs relations avec projets, expériences et certifications.
- [ ] **À préciser — Visibilité :** définir quelles données sont publiques, privées ou réservées au back-office et appliquer la même règle dans l’API, le site et les CV.

## 4. Sécurité et cohérence des données

- [x] **Accès :** Keycloak protège le back-office et les opérations d’écriture/synchronisation/génération par le rôle `portfolio-admin`; les lectures publiques restent anonymes.
- [ ] **À préciser — Données personnelles :** établir les menaces et les données à protéger avant de choisir chiffrement au repos, chiffrement applicatif ou contrôle d’accès. Une donnée qui doit être utilisée ne peut pas être « chiffrée pour ne jamais être déchiffrable ».
- [ ] **À faire — Validation :** harmoniser les champs requis, formats, limites, cohérence des dates et réponses d’erreur dans l’API.
- [x] **Synchronisation GitHub :** éviter les doublons lors des synchronisations répétées et afficher les erreurs.
- [ ] **À préciser — Synchronisation GitHub :** décider si une prévisualisation et une sélection des dépôts sont nécessaires.

## 5. Données de démarrage, tests et exploitation

- [ ] **À préciser — Données initiales :** choisir CSV ou un autre format, le schéma, l’emplacement, le chargement (initialisation ou commande explicite) et le comportement lors d’une seconde importation.
- [ ] **À faire — Tests :** ajouter des tests de comportement pour l’API, les formulaires, les opérations CRUD, les relations, la synchronisation GitHub et la génération de CV.
- [ ] **À faire — Environnements :** Node 20 pour Angular 17 est documenté; confirmer les URL API de production et les origines CORS pour le déploiement.
- [ ] **À préciser — Déploiement :** l’image Docker de l’API existe; décider si des images frontend, une CI/CD, des migrations automatisées et une procédure de sauvegarde/restauration sont nécessaires.
- [ ] **À évaluer — Architecture :** ne renommer ou réorganiser les dossiers que si cela facilite les fonctionnalités planifiées; garder les changements séparés et couverts par des tests.
