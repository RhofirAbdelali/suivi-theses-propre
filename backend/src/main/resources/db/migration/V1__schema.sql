CREATE TABLE utilisateurs (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  nom VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL
);

CREATE TABLE laboratoires (
  id BIGSERIAL PRIMARY KEY,
  code VARCHAR(30) NOT NULL UNIQUE,
  nom VARCHAR(200) NOT NULL
);

CREATE TABLE equipes (
  id BIGSERIAL PRIMARY KEY,
  nom VARCHAR(200) NOT NULL,
  laboratoire_id BIGINT NOT NULL REFERENCES laboratoires(id)
);

CREATE TABLE enseignants (
  id BIGSERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  grade VARCHAR(50),
  equipe_id BIGINT REFERENCES equipes(id)
);

CREATE TABLE doctorants (
  id BIGSERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  sujet VARCHAR(500),
  statut VARCHAR(30) NOT NULL,
  encadrant_id BIGINT REFERENCES enseignants(id),
  equipe_id BIGINT REFERENCES equipes(id),
  date_candidature DATE NOT NULL,
  annee_premiere_inscription INTEGER
);

CREATE TABLE inscriptions (
  id BIGSERIAL PRIMARY KEY,
  doctorant_id BIGINT NOT NULL REFERENCES doctorants(id) ON DELETE CASCADE,
  annee_universitaire VARCHAR(9) NOT NULL,
  date_inscription DATE NOT NULL,
  CONSTRAINT uq_inscription UNIQUE (doctorant_id, annee_universitaire)
);

CREATE TABLE changements_sujet (
  id BIGSERIAL PRIMARY KEY,
  doctorant_id BIGINT NOT NULL REFERENCES doctorants(id) ON DELETE CASCADE,
  ancien_sujet VARCHAR(500),
  nouveau_sujet VARCHAR(500) NOT NULL,
  motif VARCHAR(500),
  date_changement DATE NOT NULL
);

CREATE TABLE publications (
  id BIGSERIAL PRIMARY KEY,
  doctorant_id BIGINT NOT NULL REFERENCES doctorants(id) ON DELETE CASCADE,
  titre VARCHAR(300) NOT NULL,
  type VARCHAR(20) NOT NULL,
  support VARCHAR(200),
  annee INTEGER NOT NULL
);
