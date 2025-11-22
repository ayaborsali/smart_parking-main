const express = require('express');
const router = express.Router();

const ParkingSession = require('../models/ParkingSession');
const ParkingSpace = require('../models/ParkingSpace');
const ParkingHistory = require('../models/ParkingHistory');
const { isOperator } = require('../middleware/auth');

/* =========================================================
   1️⃣ OPÉRATEUR → Voir uniquement LES PLACES LIBRES DE SON PARKING
   ========================================================= */
router.get('/places', isOperator, async (req, res) => {
  try {
    const parkingId = req.user.parkingId; // défini par middleware JWT

    const places = await ParkingSpace.find({
      status: 'libre',
      parkingId
    });

    if (!places.length) {
      return res.json({ message: 'Aucune place disponible dans ce parking' });
    }

    res.json({ success: true, places });

  } catch (error) {
    console.error('Erreur récupération places:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/* =========================================================
   2️⃣ Listes des SESSIONS ACTIVES d’un PARKING
   ========================================================= */
router.get('/sessions', isOperator, async (req, res) => {
  try {
    const parkingId = req.user.parkingId;

    const sessions = await ParkingSession.find({
      status: 'active',
      parkingId
    });

    if (!sessions.length) {
      return res.json({ message: 'Aucune session active dans ce parking' });
    }

    res.json({ success: true, sessions });

  } catch (error) {
    console.error('Erreur récupération sessions:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/* =========================================================
   3️⃣ Empêcher création de session par API opérateur
   ========================================================= */
router.post('/sessions', isOperator, (req, res) => {
  return res.status(403).json({
    message: "Accès interdit : l’opérateur ne peut pas créer une session via l’API."
  });
});

/* =========================================================
   4️⃣ Empêcher clôture d’une session via API opérateur
   ========================================================= */
router.put('/sessions/:id/end', isOperator, (req, res) => {
  return res.status(403).json({
    message: "Accès interdit : l’opérateur ne peut pas clôturer une session."
  });
});

/* =========================================================
   5️⃣ Entrée MANUELLE d’une voiture (sécurisé + cohérent)
   ========================================================= */
router.post('/operatorEntry', isOperator, async (req, res) => {
  const { code, number, plate, type } = req.body;

  const MANUAL_CODE = "1234"; // à mettre dans .env idéalement

  if (code !== MANUAL_CODE) {
    return res.status(401).json({ message: "Code manuel incorrect" });
  }

  try {
    const parkingId = req.user.parkingId;

    // Vérifier la place
    const space = await ParkingSpace.findOne({
      number,
      parkingId,
      status: 'libre'
    });

    if (!space) {
      return res.status(400).json({ message: "Place introuvable ou déjà occupée" });
    }

    // Création session
    const session = await ParkingSession.create({
      vehicle: {
        plate: plate.toUpperCase(),
        type
      },
      spaceNumber: number,
      entryTime: new Date(),
      status: 'active',
      parkingId,
      photos: { entry: null }
    });

    // Mise à jour place
    space.status = 'occupé';
    space.currentSessionId = session._id;
    space.currentPlate = plate.toUpperCase();
    await space.save();

    // Ajouter dans historique
    await ParkingHistory.create({
      plate,
      vehicleType: type,
      spot: space._id,
      operatorCode: req.user.username,
      manual: true
    });

    res.json({
      success: true,
      message: "Entrée manuelle enregistrée",
      session
    });

  } catch (error) {
    console.error("Erreur entrée manuelle:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
