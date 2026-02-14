
// Permet au système de fournir des données statistiques en temps réel pour suivre l’activité du parking. == backend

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
// GET nombre de sessions actives
router.get('/active-count', async (req, res) => {
  try {
    // Vérifie qu'on peut accéder à MongoDB
    if (!ParkingSession) {
      return res.status(500).json({ message: 'ParkingSession model introuvable' });
    }

    // Compte toutes les sessions actives
    const count = await ParkingSession.countDocuments({ status: 'active' });
    console.log('Count actif:', count); // Debug
    res.json({ count });
  } catch (error) {
    console.error('Erreur active-count:', error); // Trace complète
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;
