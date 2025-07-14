const { count } = require('console');
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Servir les fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Base de données pour stocker les clients en mémoire
let clients = [
    { id: 1, name: 'Jean Dupont', email: 'djean@gmail.com' },
    { id: 2, name: 'Marie Martin', email: 'mmarie@gmail.com' }
];

// Compteur pour générer des IDs uniques
let nextId = 3;

/********************** ROUTES POUR SERVIR LES PAGES HTML************************/

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/clients', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'clients.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// API REST pour la gestion des clients
// GET /api/clients - Récupérer la liste des clients
app.get('/api/clients', (req, res) => {
    try {
        res.json({
            success: true,
            data: clients,
            count: clients.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur serveur lors de la récupération des clients'
        });
    }
});

// POST /api/clients - Ajoute un nouveau client
app.post('/api/clients', (req, res) => {
    try {
        const { name, email} = req.body;

        // Validation des données requises
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                error: 'Nom et email sont requis'
            });
        }

        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                error: 'Email invalide'
            });
        }

        // Vérifier si l'email existe déjà
        const existingClient = clients.find(client => client.email === email);
        if (existingClient) {
            return res.status(400).json({
                success: false,
                error: 'Un client avec ce email existe déjà'
            });
        }

        // Créer le nouveau client
        const newClient = {
            id: nextId++,
            name: name.trim(),
            email: email.trim().toLowerCase()
        };

        clients.push(newClient);
        res.status(201).json({
            success: true,
            message: 'Client ajouté avec succés',
            data: newClient
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur serveur lors de l\'ajout du client'
        });
    }
});

// DELETE /api/clients/:id - Supprime un client par son ID
app.delete('/api/clients/:id', (req, res) => {
    try {
        const clientId = parseInt(req.params.id);

        // Vérifier si le client existe
        if(isNaN(clientId)) {
            return res.status(400).json({
                success: false,
                error: 'ID de client invalide'
            });
        }

        // Trouver l'index du client
        const clientIndex = clients.findIndex(client => client.id === clientId);
        if (clientIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Client non trouvé'
            });
        }

        // Supprimer le client
        const deletedClient = clients.splice(clientIndex, 1)[0];
        res.json({
            success: true,
            message: 'Client supprimé avec succés',
            data: deletedClient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur serveur lors de la suppression du client'
        });
    }
});

// Middleware pour les routes non trouvées
app.use('*',(req, res) => {
    res.status(404).json({
        success: false, 
        error: 'Page non trouvée'
    });
});

// Middleware de gestion des erreurs globales
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Erreur interne du serveur'
    });
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`Serveur démaré sur http://localhost:${PORT}`);
});