const express = require("express");
const Parking = require("../models/Parking");
const User = require("../models/User");
const authMiddleware = require("../middlewares/auth");

const router = express.Router();

/**
 * SUPERADMIN : créer un parking + assigner un gestionnaire
 */
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { name, address, managerId } = req.body;

    // Vérifier rôle superadmin
    if (req.user.role !== "superadmin") {
      return res.status(403).json({ message: "Accès réservé au SuperAdmin" });
    }

    // Vérifier si gestionnaire existe
    const manager = await User.findOne({ _id: managerId, role: "gestionnaire" });
    if (!manager) {
      return res.status(400).json({ message: "Gestionnaire invalide" });
    }

    // Créer parking
    const newParking = await Parking.create({
      name,
      address,
      managerId,
      createdBy: req.user._id
    });

    // Affectation du parking au gestionnaire
    manager.parkingId = newParking._id;
    manager.parkings = [newParking._id];
    await manager.save();

    return res.status(201).json({
      message: "Parking créé avec succès",
      parking: newParking
    });

  } catch (error) {
    console.error("Erreur création parking:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
