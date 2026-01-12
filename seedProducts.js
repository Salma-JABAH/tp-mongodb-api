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
    }
  ]).toArray();

  res.json(stats);
});

/* ⚠️ TOUJOURS À LA FIN */
module.exports = router;
