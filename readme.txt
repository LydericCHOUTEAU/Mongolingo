Mongolingo
==========

Application web ludique pour apprendre MongoDB à travers des quiz, dans l'esprit de Duolingo.

# Installation (Ubuntu)

1. Installer Node.js et npm
2. Installer MongoDB
3. Cloner ce projet
4. Configurer la connexion MongoDB dans `code/backend/.env` (voir `code/backend/.env.example`)
5. Installer les dépendances :
   - `cd code/backend && npm install`
   - `cd code/frontend && npm install`
6. Lancer le backend :
   - `cd code/backend && npm start`
7. Dans un autre terminal, lancer le frontend :
   - `cd code/frontend && npm run dev`

# Démonstration vidéo
- https://youtu.be/nXtEgoCGbU0

# Structure du projet
- code/frontend : application React avec Vite
- code/backend : API Node.js/Express
- schemas : schémas JSON des collections
- demo-data : données de démonstration (JSON/BSON)
- backups : exemples de sauvegardes

# Auteurs
- Lydéric CHOUTEAU
