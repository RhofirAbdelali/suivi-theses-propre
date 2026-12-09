# Suivi des thèses

Une application web pour suivre les doctorants d'une école doctorale : inscriptions chaque année, dossiers, soutenances, publications et quelques statistiques. Je l'ai faite pour m'entraîner sur Spring Boot et React. Toutes les données de démonstration sont inventées.

## Ce que ça fait

- Dossier de chaque doctorant, avec inscription annuelle et attestation d'inscription en PDF.
- Changement de statut : retrait provisoire, retrait définitif, soutenance.
- Changement de sujet de thèse, avec le motif.
- Publications rattachées à chaque doctorant.
- Laboratoires, équipes, enseignants et encadrants.
- Import et export CSV de la liste des doctorants.
- Tableau de bord avec des chiffres par statut, par équipe et par année.
- Trois rôles : administrateur, encadrant, doctorant. Connexion par jeton JWT, et les droits sont vérifiés côté API.

## Captures

| | |
|---|---|
| ![Connexion](docs/ecran-connexion.png) | ![Tableau de bord](docs/ecran-tableau-de-bord.png) |
| ![Liste des doctorants](docs/ecran-doctorants.png) | ![Dossier d'un doctorant](docs/ecran-dossier.png) |
| ![Inscriptions](docs/ecran-inscriptions.png) | ![Parcours](docs/ecran-parcours.png) |
| ![Publications](docs/ecran-publications.png) | ![Laboratoires](docs/ecran-laboratoires.png) |
| ![Aide et rôles](docs/ecran-aide.png) | ![Version mobile](docs/ecran-mobile.png) |

## Technologies

- Backend : Java 11, Spring Boot 2.7, Spring Security, JPA, Flyway, OpenPDF, Swagger.
- Base de données : H2 par défaut, PostgreSQL avec Docker Compose.
- Frontend : React 18, Vite, Vitest.
- Docker Compose et GitHub Actions.

## Lancer le projet

Sans Docker :

```bash
# backend (H2, données de démo), sur http://localhost:8080
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=demo

# frontend, sur http://localhost:5173
cd frontend
npm install
npm run dev
```

Avec Docker :

```bash
docker compose up --build
```

Le site est sur http://localhost:3000 et l'API sur http://localhost:8080 (Swagger : `/swagger-ui.html`).

## Tests

```bash
cd backend && mvn test
cd frontend && npm test
```

La CI lance les tests, construit les images Docker, puis vérifie avec `docker compose` que la connexion, la liste, les statistiques et le PDF fonctionnent, et que l'API refuse l'accès sans jeton.

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|---|---|---|
| Administrateur | admin@demo.test | Admin123! |
| Encadrant | encadrant@demo.test | Encadrant123! |
| Doctorant | doctorant@demo.test | Doctorant123! |

## Limites

Les données sont fictives et aucun email n'est envoyé. Le projet n'a pas été audité pour un usage en production.
