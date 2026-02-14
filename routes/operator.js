<<<<<<< HEAD
/**   Ce fichier centralise toutes les fonctionnalités liées aux opérateurs :

Création de comptes opérateurs.

Enregistrement manuel des entrées de véhicules.

Consultation des sessions par opérateur.*/



=======
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
const express = require("express");
const router = express.Router();

const Operator = require("../models/Operator");
const Session = require("../models/Session");
const ParkingSpot = require("../models/ParkingSpot");
const ParkingHistory = require("../models/ParkingHistory");
<<<<<<< HEAD
//gérer les comptes des opérateurs qui vont enregistrer les entrées/sorties de véhicules.

=======
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786

// ===============================
// 🔹 1. Créer un opérateur
// ===============================
router.post("/create", async (req, res) => {
  try {
    const { name, username, password, parkingId } = req.body;

    if (!parkingId) {
      return res.status(400).json({ message: "parkingId requis" });
    }

    const exists = await Operator.findOne({ username });
    if (exists) {
      return res.status(400).json({ message: "Nom utilisateur déjà utilisé" });
    }

    const operator = new Operator({
      name,
      username,
      password,
      parkingId
    });

    await operator.save();

    res.json({ success: true, message: "Opérateur créé", operator });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});
<<<<<<< HEAD
//gérer les entrées “manuelles” pour les parkings non automatisés ou en cas de panne d’ANPR.
// 🔹 2. Entrée manuelle d’un véhicule (opérateur)
=======

// ==================================================
// 🔹 2. Entrée manuelle d’un véhicule (opérateur)
// ==================================================
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
router.post("/manual-entry", async (req, res) => {
  try {
    const { username, password, plate, vehicleType, parkingId, spotNumber } = req.body;

    // Vérifier opérateur
    const operator = await Operator.findOne({ username, parkingId });
    if (!operator) {
      return res.status(400).json({ message: "Opérateur non trouvé dans ce parking" });
    }

    if (operator.password !== password) {
      return res.status(400).json({ message: "Mot de passe incorrect" });
    }

    // Vérifier la place
    const spot = await ParkingSpot.findOne({ number: spotNumber, parkingId });
    if (!spot) {
      return res.status(400).json({ message: "Place introuvable" });
    }

    if (spot.isOccupied) {
      return res.status(400).json({ message: "Place déjà occupée" });
    }

    // Créer une session
    const session = new Session({
      vehicle: {
        plate,
        type: vehicleType
      },
      spaceNumber: spotNumber,
      entryTime: new Date(),
      status: "active",
      parkingId,
      operatorId: operator._id
    });

    await session.save();

    // Mettre la place en occupée
    spot.isOccupied = true;
    spot.currentPlate = plate;
    await spot.save();

    // Historique
    await ParkingHistory.create({
      plate,
      vehicleType,
      spot: spot._id,
      operatorCode: operator.username,
      manual: true
    });

    res.json({
      success: true,
      message: "Entrée manuelle enregistrée",
      session
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ============================================================
// 🔹 3. Lister les sessions d’un opérateur par parking
// ============================================================
router.get("/sessions/:username/:parkingId", async (req, res) => {
  try {
    const { username, parkingId } = req.params;

    const operator = await Operator.findOne({ username, parkingId });
    if (!operator) {
      return res.status(400).json({ message: "Opérateur introuvable pour ce parking" });
    }

    const sessions = await Session.find({ operatorId: operator._id });

    res.json({ success: true, sessions });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
