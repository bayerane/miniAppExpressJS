# Mini Application de Gestion des Clients

Une application web complète développée avec `Express.js` pour la gestion des clients d'une petite entreprise. Ce projet offre une interface utilisateur intuitive et une API REST complète.

## Fonctionnalités
### Interface Web

- **Page d'accueil** : Présentation de l'application et des fonctionnalités
- **Gestion des clients** : Interface pour ajouter, consulter et supprimer des clients
- **Page à propos** : Documentation et informations techniques

### API REST

- **`GET /api/clients`** : Récupère la liste complète des clients
- **`POST /api/clients`** : Ajoute un nouveau client
- **`DELETE /api/clients/:id`** : Supprime un client par son ID

## Installation et Démarrage
### Prérequis

- `Node.js` (version 20.16.0)
- `npm` (version 10.8.1)

### Installation

1. **Cloner ou télécharger le projet**
```bash
# Cloner le projet
git clone https://github.com/usdscommunity/c2-backend-semaine1-codechallenge-bayerane.git
cd c2-backend-semaine1-codechallenge-bayerane
```
2. **Initialiser le projet**
```bash
npm init -y
```
3. **Installer les dépendances**
```bash
npm install --save-dev nodemon #actualiser le server automatiquement
npm install express@4.18.2 #installation des dependances(version stable) du framework express
npm audit fix #pour fixer les vulnérabilités
```
4. **Démarrer le serveur**
```bash
# Mode production
npm start

# Mode développement
npm run dev
```
5. **Accéder à l'application**
- **`Interface web`** : http://localhost:3000
- **`API`** : http://localhost:3000/api/clients

## Structure du Projet

```bash
c2-backend-semaine1-codechallenge-bayerane/
├── server.js              # Serveur Express principal
├── package.json           # Configuration du projet
├── README.md             # Documentation
└── public/               # Fichiers statiques
    ├── index.html        # Page d'accueil
    ├── clients.html      # Page de gestion des clients
    ├── about.html        # Page à propos
    └── style.css         # Feuille de style
```

## Documentation API
### Récupérer tous les clients

```bash
curl http://localhost:3000/api/clients
```

#### Réponse :

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Jean Dupont",
      "email": "jean.dupont@example.com"
    }
  ],
  "count": 1
}
```

### Ajouter un nouveau client

```bash
curl -X POST -H "Content-Type: application/json" \
-d '{"name":"Marie Martin","email":"marie.martin@example.com"}' \
http://localhost:3000/api/clients
```

#### Réponse:

```json
{
  "success": true,
  "message": "Client ajouté avec succès",
  "data": {
    "id": 2,
    "name": "Marie Martin",
    "email": "marie.martin@example.com"
  }
}
```

### Supprimer un client

```bash
curl -X DELETE http://localhost:3000/api/clients/1
```

#### Réponse :

```json
{
  "success": true,
  "message": "Client supprimé avec succès",
  "data": {
    "id": 1,
    "name": "Jean Dupont",
    "email": "jean.dupont@example.com"
  }
}
```

## Tests
### Tests via Navigateur

- Accédez à `http://localhost:3000/clients`
- Utilisez le formulaire pour ajouter des clients
- Consultez la liste des clients mise à jour automatiquement
- Supprimez des clients avec le bouton `"Supprimer"`

### Tests via curl

```bash
# Tester la récupération des clients
curl http://localhost:3000/api/clients

# Tester l'ajout d'un client
curl -X POST -H "Content-Type: application/json" \
-d '{"name":"Test Client","email":"test@example.com"}' \
http://localhost:3000/api/clients

# Tester la suppression d'un client (remplacez 1 par l'ID du client)
curl -X DELETE http://localhost:3000/api/clients/1
```

## Validation et Gestion d'Erreurs
### Validation des Données

- **Name** : Obligatoire, non vide
- **Email** : Obligatoire, format email valide, unique

### Codes d'Erreur

- **`400 Bad Request`** : Données manquantes ou invalides
- **`404 Not Found`** : Client non trouvé pour suppression
- **`500 Internal Server Error`** : Erreur serveur

### Exemples d'Erreurs

```bash
# Tentative d'ajout sans email
curl -X POST -H "Content-Type: application/json" \
-d '{"name":"Test Sans Email"}' \
http://localhost:3000/api/clients

# Réponse :
{
  "success": false,
  "error": "Les champs nom et email sont requis"
}
```

## Fonctionnalités Avancées
### Sécurité

- Validation côté serveur
- Échappement des caractères HTML
- Prévention des emails dupliqués

### Interface Utilisateur

- Design responsive
- Messages de statut en temps réel
- Confirmation avant suppression
- Chargement dynamique des données

### API

- Réponses JSON structurées
- Gestion d'erreurs complète
- Codes de statut HTTP appropriés

## Technologies Utilisées

- **Backend** : `Node.js`, `Express.js`
- **Frontend** : `HTML5`, `CSS3`, `JavaScript (Vanilla)`
- **Stockage** : Mémoire (données perdues au redémarrage)
- **API** : `REST` avec `JSON`

## Notes Importantes

- **Stockage temporaire** : Les données sont stockées en mémoire et seront perdues au redémarrage du serveur
- **Port par défaut** : Le serveur démarre sur le port `3000` (configurable via la variable d'environnement PORT)
- **Développement** : Pour le développement, installez `nodemon` : `npm install --save-dev nodemon`

## Support
Pour toute question ou problème :

- Vérifiez que `Node.js` est installé
- Assurez-vous que le port `3000` est libre
- Consultez les logs du serveur pour les erreurs