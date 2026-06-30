Markdown
# 📚 Go Fullstack - Mon Vieux Grimoire (Version Boutique)

> **Note :** Ce projet a été réalisé dans le cadre du cours OpenClassrooms *"Passez au Full Stack avec Node.js, Express et MongoDB"*. L'application front-end (un magasin en ligne simple) étant fournie par la formation, l'objectif principal était de concevoir et développer de A à Z l'intégralité de l'API back-end.

## 📝 Description du projet

Ce projet met en œuvre une architecture **Full-Stack** complète où le serveur gère de manière dynamique la persistance des données, la sécurité et le traitement des fichiers médias pour une application de commerce en ligne (gestion d'articles en vente).

### Objectifs d'apprentissage atteints :
* 🌐 **Création d'un serveur web** robuste et évolutif avec Express.
* 🛠 **Développement d'une API REST** connectée à une base de données NoSQL (MongoDB) via Mongoose.
* 🔒 **Sécurisation des données** (hachage des mots de passe avec bcrypt) et authentification par Token (JWT).
* 📁 **Gestion des fichiers utilisateurs** pour permettre le téléchargement (upload) et la suppression d'images de produits avec Multer.

---

## ✨ Features

✔ **Authentification utilisateur :** Création de compte et connexion sécurisées (`bcrypt`, `mongoose-unique-validator`).
✔ **Autorisation JWT :** Sécurisation des routes sensibles via un middleware d'authentification par JSON Web Tokens.
✔ **Opérations CRUD complètes :** Création, lecture, modification et suppression d'articles de vente.
✔ **Upload d'images :** Gestion et stockage local des images d'illustration des produits via un middleware Multer.
✔ **Persistance des données :** Base de données cloud MongoDB avec gestion des schémas de données via Mongoose.
✔ **Gestion des CORS :** Configuration des headers de sécurité pour permettre les requêtes cross-origin entre le front et le back.

---

## 🛠 Tech Stack

* **Front-end :** HTML, JavaScript, CSS (Fourni par OpenClassrooms), servi localement via `http-server`.
* **Back-end :** Node.js, Express (v5.x)
* **Base de données :** MongoDB, Mongoose (v9.x)
* **Sécurité & Authentification :** JWT (`jsonwebtoken`), `bcrypt`
* **Gestion des médias :** Multer
* **Configuration :** Dotenv

---

## 📁 Structure du Projet

```text
go-fullstack-v3-fr/          <-- Racine du projet (Contient le Front-end)
├── assets/                  <-- Style et scripts du Front-end
├── index.html               <-- Page principale du Front-end
├── package.json             <-- Package JSON du Front-end (http-server)
└── backend/                 <-- Dossier de l'API Back-end
    ├── controllers/         <-- Logique métier (stuff, user)
    ├── images/              <-- Stockage des images uploadées
    ├── middlewares/         <-- Auth, configuration Multer
    ├── models/              <-- Modèles de données Mongoose (Thing, User)
    ├── routes/              <-- Définition des routes de l'API
    ├── .env                 <-- Variables d'environnement (Non partagé)
    ├── app.js               <-- Configuration de l'application Express
    ├── package.json         <-- Dépendances et scripts de l'API
    └── server.js            <-- Point d'entrée du serveur Node
🚀 Installation & Démarrage
Prérequis
Assurez-vous d'avoir installé Node.js sur votre machine.

1. Clonage et configuration du projet
Bash
git clone <URL_DE_TON_REPO_GITHUB>
cd go-fullstack-v3-fr
2. Configuration et Lancement de l'API (Back-end)
Naviguez dans le dossier backend et installez les dépendances :

Bash
cd backend
npm install
Créez un fichier .env dans le dossier backend/ et ajoutez-y votre chaîne de connexion MongoDB :

Extrait de code
MONGODB_URI=your_mongodb_connection_string
Lancez le serveur d'API (en mode développement avec nodemon) :

Bash
npm run dev
L'API tourne et écoute les requêtes.

3. Lancement du Magasin (Front-end)
Ouvrez un nouveau terminal, retournez à la racine du projet (go-fullstack-v3-fr) et installez la dépendance de service :

Bash
npm install
Démarrez le serveur local pour le front-end :

Bash
npm start
L'application web s'ouvre automatiquement sur http://localhost:4200 et est connectée à votre API locale.

🛣 API Endpoints
Authentification (/api/auth)
POST /api/auth/signup - Inscription d'un nouvel utilisateur (création de compte).

POST /api/auth/login - Connexion d'un utilisateur (génère et renvoie un token JWT).

Articles / Produits (/api/stuff)
GET /api/stuff - Récupérer la liste complète des articles (Requiert authentification).

GET /api/stuff/:id - Récupérer les détails d'un article spécifique (Requiert authentification).

POST /api/stuff - Ajouter un nouvel article avec upload d'image (Requiert authentification + Multer).

PUT /api/stuff/:id - Modifier un article existant (Requiert authentification + Multer).

DELETE /api/stuff/:id - Supprimer un article et son image associée (Requiert authentification).

🧠 Ce que j'ai appris
En développant ce projet, j'ai renforcé mes compétences sur :

L'implémentation de routes et de contrôleurs selon l'architecture MVC (Modèle-Vue-Contrôleur) côté back-end.

La manipulation et le filtrage des requêtes HTTP à l'aide des middlewares Express.

La sécurisation d'accès aux ressources via l'extraction et la vérification de tokens JWT reçus dans les headers.

La gestion des fichiers physiques sur le disque du serveur avec Multer (création de noms uniques, gestion des extensions).

La communication asynchrone entre un client indépendant (http-server) et une API REST distante grâce à la bonne configuration des règles CORS.

📜 Credits
Projet réalisé dans le cadre de la formation OpenClassrooms : "Passez au Full Stack avec Node.js, Express et MongoDB".

Enseignants : Will Alexander & Benjamin Dasnois.