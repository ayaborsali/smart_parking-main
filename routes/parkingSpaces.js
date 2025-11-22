// routes/parkingSpaces.js
const express = require('express');
const router = express.Router();
const ParkingSpace = require('../models/ParkingSpace');
const { isOperator } = require('../middleware/auth');

/**
 * ========================================================
 *  1️⃣ GET → Récupérer toutes les places (admin seulement)
 * ========================================================
 */
router.get('/', async (req, res) => {
  try {
    const spaces = await ParkingSpace.find().sort({ number: 1 });
    res.json(spaces);
  } catch (error) {
    console.error("Erreur récupération places :", error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/**
 * ========================================================
 *  2️⃣ GET → Récupérer une place par son numéro (A01, B12…)
 * ========================================================
 */
router.get('/number/:number', async (req, res) => {
  try {
    const space = await ParkingSpace.findOne({ number: req.params.number });

    if (!space)
      return res.status(404).json({ error: 'Place non trouvée' });

    res.json(space);
  } catch (error) {
    console.error("Erreur get place :", error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/**
 * ========================================================
 *  3️⃣ PUT → Modifier une place (admin + opérateur)
 *      ✔ L’opérateur peut modifier seulement status et voiture
 * ========================================================
 */
router.put('/:id', isOperator, async (req, res) => {
  try {
    const allowedFields = ["status", "voiture"];
    const updates = {};

    // Empêcher de modifier des champs sensibles
    for (const key of Object.keys(req.body)) {
      if (allowedFields.includes(key)) {
        updates[key] = req.body[key];
      }
    }

    updates.updatedAt = new Date();

    const space = await ParkingSpace.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!space) return res.status(404).json({ error: 'Place non trouvée' });

    res.json(space);
  } catch (error) {
    console.error("Erreur update place :", error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/**
 * ========================================================
 *  4️⃣ POST → Générer les places automatiquement (Admin)
 * ========================================================
 */
router.post('/generate-spaces', async (req, res) => {
  try {
    const { totalSpaces } = req.body;

    const existing = await ParkingSpace.find();
    if (existing.length > 0)
      return res.status(400).json({ error: 'Places déjà générées' });

    const newSpaces = [];
    const zones = ['A', 'B', 'C', 'D', 'E'];

    for (let i = 0; i < totalSpaces; i++) {
      const zone = zones[i % zones.length];

      newSpaces.push({
        number: `${zone}${(i + 1).toString().padStart(2, '0')}`,
        type: 'voiture',
        status: 'libre',
        voiture: null,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    await ParkingSpace.insertMany(newSpaces);

    res.json({ message: `${totalSpaces} places générées` });
  } catch (error) {
    console.error("Erreur génération places :", error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
