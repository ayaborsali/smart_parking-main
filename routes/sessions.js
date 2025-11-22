// routes/sessions.js
const express = require('express');
const router = express.Router();
const ParkingSession = require('../models/ParkingSession');

/**
 * =========================================================
 *  GET → Récupérer les sessions (admin uniquement)
 *  - Filtrage via /sessions?status=active
 *  - Renvoie les 10 dernières sessions
 * =========================================================
 */
router.get('/sessions', async (req, res) => {
  try {
    const { status } = req.query;

    // Appliquer filtre si "status" fourni
    const filter = status ? { status } : {};

    const sessions = await ParkingSession.find(filter)
      .populate('spaceId', 'number')   // récupère "number" (ex: A01)
      .limit(10)
      .sort({ startTime: -1 });

    res.json({ sessions });
  } catch (error) {
    console.error('Erreur GET /sessions :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
