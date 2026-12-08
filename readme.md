# Portfolio personnel

## Versions

* Front
   * Angular 17
* Back
   * Dotnet 8
   * EF Core 8.0.23
   * Npgsql.EntityFrameworkCore.PostgreSQL 8.0.8
* Docker
   * Postgres 18.1

## Installing

### Docker
1. Depuis la racine : `docker compose -f docker/compose.yaml up -d`

### Back
1. `dotnet tool run dotnet-ef database update`

2. `dotnet format api.sln` : pour mettre un bon format

### Front

Angular 17 nécessite Node.js 18.13+ ou 20.9+; utiliser Node.js 20. Dans `front/` et `back-office/`, installer avec `npm ci --legacy-peer-deps`.

## Running 

### Docker
Depuis la racine : `docker compose -f docker/compose.yaml up -d`

### Back
`dotnet run`

### Front

`npm run start`

### Contact

L'API envoie les messages du formulaire par SMTP. Configurer les variables d'environnement suivantes côté API avant d'activer l'envoi :

* `Smtp__Host`, `Smtp__Port` et `Smtp__Sender`
* `Contact__Recipient`
* `Smtp__Username` et `Smtp__Password` si le serveur SMTP exige une authentification
* `Smtp__EnableSsl` (activé par défaut; ne le désactiver que pour un serveur de confiance)

Sans ces paramètres, l'API renvoie une erreur explicite et le formulaire affiche un état d'échec.

### Synchronisation GitHub

Configurer `GithubToken` comme variable d'environnement ou secret .NET, jamais dans les fichiers versionnés. Le jeton doit permettre la lecture des dépôts à synchroniser.

### Administration et Keycloak

L'interface d'administration et les écritures de l'API nécessitent un jeton Keycloak. Configurer un realm, un client public `portfolio-admin` (Authorization Code avec PKCE, redirection vers `http://localhost:4201/*`) et le rôle de realm `portfolio-admin`. L'API valide l'émetteur et l'audience `portfolio-api`; ajouter cette audience aux jetons du client via un mapper Keycloak.

L'URL, le realm et l'identifiant de client sont configurés dans `back-office/src/environments/environment.ts` pour le développement et `environment.prod.ts` pour la production. Remplacer les URL `*.monapp.com` de production par celles du déploiement. Côté API, définir `Keycloak__Authority` (URL HTTPS du realm) et `Keycloak__Audience`. Les lectures publiques restent anonymes; les créations, suppressions, synchronisations GitHub et générations de CV exigent le rôle `portfolio-admin`. Ne pas exposer l'API publiquement avant d'avoir configuré Keycloak.

La génération de CV nécessite `pdflatex`. L'image API l'installe avec les paquets LaTeX français et utilise `resume_template/`; construire depuis la racine avec `docker build -f api/dockerfile -t portfolio-api .`. Configurer aussi `PGHOST`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, les origines CORS et les paramètres Keycloak/SMTP au lancement.

## Fonctionnalités CV

L'export PDF propose un rendu classique ou stylisé et permet de choisir les projets, expériences, diplômes et compétences à inclure. La génération utilise le template LaTeX et `pdflatex`.

## Suivi

Les tâches restantes, décisions produit et validations à exécuter sont regroupées dans [TODO.md](TODO.md).