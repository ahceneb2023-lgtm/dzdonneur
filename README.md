# DzDonneur — Algérie Don de Sang

Plateforme solidaire et bénévole pour mettre en relation les donneurs de sang volontaires et les familles/hôpitaux ayant un besoin urgent dans les 58 Wilayas algériennes.

## Stack

- **Frontend :** React 19 + TypeScript + Vite + Tailwind CSS v4
- **Backend :** Node.js + Express + SQLite (better-sqlite3)
- **API :** RESTful

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le backend (port 3001)
npm run server

# Lancer le frontend (port 3000, dans un autre terminal)
npm run dev
```

## Fonctionnalités

- Recherche de donneurs par Wilaya et groupe sanguin
- Compatibilité sanguine (donneur universel O-, receveur universel AB+)
- Appels d'urgence avec suivi des poches collectées
- Enregistrement de nouveaux donneurs
- Interface bilingue français/arabe
- Design responsive mobile-first

## API

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/donors | Liste des donneurs |
| POST | /api/donors | Ajouter un donneur |
| GET | /api/emergencies | Liste des appels d'urgence |
| POST | /api/emergencies | Créer un appel d'urgence |
| PATCH | /api/emergencies/:id/increment | Incrémenter les poches |

## Licence

Apache-2.0
