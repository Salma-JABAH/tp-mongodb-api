# 🚀 TP Node.js / Express / MongoDB – API de Gestion de Produits

## 📌 Description

Ce projet est une **API REST** développée avec **Node.js**, **Express.js** et **MongoDB**, permettant la gestion et l’analyse d’un catalogue de produits.
Il a été réalisé dans le cadre d’un **travail pratique pédagogique**, avec pour objectif de maîtriser :

* La création d’API REST avec Express
* La connexion et la manipulation de MongoDB
* Les requêtes avancées (filtrage, recherche, tri, pagination)
* Le **framework d’agrégation MongoDB**
* La programmation asynchrone en JavaScript

Les données utilisées proviennent de l’API publique **DummyJSON**.

🔗 Source des données :
[https://dummyjson.com/docs/products](https://dummyjson.com/docs/products)

---

## 🎯 Objectifs du projet

* Initialiser un projet Node.js structuré
* Se connecter à une base de données MongoDB
* Importer des données externes (seeding)
* Implémenter une API REST conforme aux bonnes pratiques
* Exploiter les pipelines d’agrégation MongoDB pour l’analyse des données

📚 Références officielles :

* Node.js : [https://nodejs.org/en/docs](https://nodejs.org/en/docs)
* Express.js : [https://expressjs.com/](https://expressjs.com/)
* MongoDB : [https://www.mongodb.com/docs/](https://www.mongodb.com/docs/)

---

## 🧱 Architecture du projet

```
tp-mongodb-api/
│
├── routes/
│   └── products.js        # Routes API (produits & statistiques)
│
├── server.js              # Point d’entrée du serveur
├── seedProducts.js        # Script d’initialisation des données
├── .env                   # Variables d’environnement
├── package.json
└── README.md
```

📚 Bonnes pratiques Express :
[https://expressjs.com/en/advanced/best-practice-structure.html](https://expressjs.com/en/advanced/best-practice-structure.html)

---

## ⚙️ Technologies utilisées

* **Node.js** – Runtime JavaScript
  [https://nodejs.org/](https://nodejs.org/)
* **Express.js** – Framework web
  [https://expressjs.com/](https://expressjs.com/)
* **MongoDB** – Base de données NoSQL
  [https://www.mongodb.com/](https://www.mongodb.com/)
* **MongoDB Node.js Driver**
  [https://www.mongodb.com/docs/drivers/node/](https://www.mongodb.com/docs/drivers/node/)
* **dotenv** – Gestion des variables d’environnement
  [https://www.npmjs.com/package/dotenv](https://www.npmjs.com/package/dotenv)
* **nodemon** – Outil de développement
  [https://nodemon.io/](https://nodemon.io/)

---

## 🛠️ Installation et configuration

### 1️⃣ Cloner le projet

```bash
git clone https://github.com/votre-username/tp-mongodb-api.git
cd tp-mongodb-api
```

📚 Git documentation :
[https://git-scm.com/docs/git-clone](https://git-scm.com/docs/git-clone)

---

### 2️⃣ Installer les dépendances

```bash
npm install
```

📚 npm documentation :
[https://docs.npmjs.com/cli/v9/commands/npm-install](https://docs.npmjs.com/cli/v9/commands/npm-install)

---

### 3️⃣ Configuration des variables d’environnement

Créer un fichier `.env` à la racine du projet :

```env
MONGO_URI=mongodb://localhost:27017/tp_products
PORT=3000
```

📚 MongoDB Connection String :
[https://www.mongodb.com/docs/manual/reference/connection-string/](https://www.mongodb.com/docs/manual/reference/connection-string/)

---

## 🗄️ Initialisation de la base de données (Seeding)

Importer les produits depuis l’API DummyJSON :

```bash
npm run seed
```

Ce script :

* Se connecte à MongoDB
* Supprime les données existantes
* Insère les nouveaux produits

📚 insertMany MongoDB :
[https://www.mongodb.com/docs/manual/reference/method/db.collection.insertMany/](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertMany/)

---

## ▶️ Lancer le serveur

```bash
npm start
```

Le serveur sera accessible sur :
📍 `http://localhost:3000`

📚 nodemon :
[https://nodemon.io/](https://nodemon.io/)

---

## 🔗 Endpoints de l’API

### 📦 Récupération des produits

```http
GET /api/products
```

#### Paramètres disponibles :

* `page` : numéro de page
* `limit` : nombre d’éléments par page
* `category` : filtre par catégorie
* `search` : recherche par titre ou description
* `sort` : tri (ex: `price`, `-price`)

📚 MongoDB find & sort :
[https://www.mongodb.com/docs/manual/reference/method/db.collection.find/](https://www.mongodb.com/docs/manual/reference/method/db.collection.find/)

---

### 📊 Statistiques (Agrégation)

```http
GET /api/products/stats
```

Fonctionnalités :

* Statistiques par catégorie (moyenne, min, max)
* Top 5 produits les mieux notés et chers
* Analyse du stock et de la valeur par marque

📚 Aggregation Framework :
[https://www.mongodb.com/docs/manual/aggregation/](https://www.mongodb.com/docs/manual/aggregation/)

---

## ✅ Résultats

* API REST complète et fonctionnelle
* Requêtes performantes et dynamiques
* Exploitation avancée de MongoDB
* Structure claire et maintenable

---

## 📚 Références

* Node.js Documentation
  [https://nodejs.org/en/docs](https://nodejs.org/en/docs)
* Express.js Documentation
  [https://expressjs.com/](https://expressjs.com/)
* MongoDB Documentation
  [https://www.mongodb.com/docs/](https://www.mongodb.com/docs/)
* DummyJSON API
  [https://dummyjson.com/docs/products](https://dummyjson.com/docs/products)

---

## 👩‍💻 Auteur

**Salma Jabah**
Étudiante en ingénierie cybersécurité

