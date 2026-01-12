const express = require('express');
const router = express.Router();

/* ============================
   ROUTE 1 : /api/products
   ============================ */
router.get('/', async (req, res) => {
  const db = req.app.locals.db;
  const products = await db.collection('products').find().limit(10).toArray();
  res.json(products);
});

router.get('/test', (req, res) => {
    res.send("ROUTE OK");
  });
  
/* ============================
   ROUTE 2 : /api/products/stats
   ============================ */
router.get('/stats', async (req, res) => {
const db = req.app.locals.db;

const stats = await db.collection('products').aggregate([
    {
    $group: {
        _id: "$category",
        totalProducts: { $sum: 1 },
        averagePrice: { $avg: "$price" },
        maxPrice: { $max: "$price" },
        minPrice: { $min: "$price" }
    }
    },
    { $sort: { averagePrice: -1 } },
    {
    $project: {
        _id: 0,
        categoryName: "$_id",
        totalProducts: 1,
        averagePrice: 1,
        maxPrice: 1,
        minPrice: 1
    }
    }
]).toArray();

res.json(stats);
});
router.get('/top-rated', async (req, res) => {
    const db = req.app.locals.db;
  
    const products = await db.collection('products').aggregate([
      { $match: { price: { $gt: 500 } } },
      { $sort: { rating: -1 } },
      { $limit: 5 },
      { $project: { _id: 0, title: 1, price: 1, rating: 1 } }
    ]).toArray();
  
    res.json(products);
  });
  
router.get('/brand-stock', async (req, res) => {
const db = req.app.locals.db;

const brands = await db.collection('products').aggregate([
    {
    $group: {
        _id: "$brand",
        totalStock: { $sum: "$stock" },
        totalValue: {
        $sum: { $multiply: ["$price", "$stock"] }
        }
    }
    }
]).toArray();

res.json(brands);
});


/* ⚠️ TOUJOURS À LA FIN */
module.exports = router;
