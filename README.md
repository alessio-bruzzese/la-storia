# Pizzeria La Storia

Site vitrine d'une pizzeria de Vitrolles, avec un espace admin pour que le restaurant mette à jour son menu et ses horaires sans toucher au code.

**Site en ligne : [la-storia-vitrolles.com](https://la-storia-vitrolles.com)**

![Page d'accueil](docs/accueil.jpg)

## Fonctionnalités

**Site public**
- Menu par catégories
- Horaires du jour et statut ouvert ou fermé
- Bannière d'information pour les événements
- Présentation, contact et plan d'accès
- Affichage adapté au mobile

**Espace admin**
- Ajout, modification et suppression des plats
- Gestion des catégories, des horaires et de la bannière

## Technologies

- **React 18**, **TypeScript**, **Vite**
- **Tailwind CSS**
- **Firebase** : Firestore pour les données, Authentication pour l'admin
- **React Router**
- Hébergement sur **Vercel**

Les horaires, la bannière et les catégories sont synchronisés en temps réel avec Firestore.

## Organisation

```
src/
├── components/   mise en page, éléments d'interface, connexion admin
├── context/      état de connexion
├── data/         menu par défaut
├── hooks/        lecture et écriture des données Firestore
├── lib/          configuration Firebase et calcul des horaires
└── pages/        accueil, menu, à propos, admin
```

## Lancer le projet

Il faut Node.js et un projet Firebase.

```bash
npm install
npm run dev
```

Créez d'abord un fichier `.env` avec la configuration de votre projet Firebase :

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

## Droits

Code publié pour consultation. Tous droits réservés, y compris sur le nom, le logo et les photos de La Storia.
