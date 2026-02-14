const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

const JWT_SECRET = "A_CHANGER_IMMEDIATEMENT"; // important

/**
 * 🔐 LOGIN – Connexion utilisateur
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Tentative de connexion:', email);

    // 🔎 Chercher utilisateur
    const user = await User.findOne({ email }).populate('parkingId');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    // 🚫 Compte désactivé
    if (user.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'Compte désactivé'
      });
    }

    // 🔑 Vérification du mot de passe
    // ⚠️ Si tu stockes en clair :
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Mot de passe incorrect'
      });
    }

    
    // ✅ Générer token JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        parkingId: user.parkingId ? user.parkingId._id : null
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 🟢 Réponse complète
    return res.json({
      success: true,
      message: "Connexion réussie !",

      token: token, // 👉 Le frontend doit le stocker

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        parkingId: user.parkingId ? user.parkingId._id : null,
        parkingName: user.parkingId ? user.parkingId.name : null
      }
    });

  } catch (error) {
    console.error("Erreur login:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur"
    });
  }
});

/**
 * 🔍 Vérifie si un utilisateur existe déjà
 */
router.post('/check-user', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    return res.json({
      exists: !!user,
      name: user?.name || null
    });

  } catch (error) {
    console.error("Erreur check-user:", error);
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
