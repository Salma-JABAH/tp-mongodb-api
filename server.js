require('dotenv').config();
const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const client = new MongoClient(process.env.MONGO_URI);

const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);


async function startServer() {
  await client.connect();
  console.log("MongoDB connecté");

  app.locals.db = client.db();

  app.listen(process.env.PORT, () =>
    console.log(`Serveur lancé sur le port ${process.env.PORT}`)
  );
}

startServer();
