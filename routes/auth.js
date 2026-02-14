const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

const JWT_SECRET = "A_CHANGER_IMMEDIATEMENT"; // important

/**
 * 🔐 LOGIN – Connexion utilisateur
=======
const bcrypt = require('bcryptjs'); // Utilisé uniquement si tu stockes tes mots de passe hashés
const router = express.Router();

/**
 * 🔐 Route login (connexion utilisateur)
>>>>>>> ebb913748dce1becd18dd7d0641c19645ce0c786
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Tentative de connexion:', email);

    // 🔎 Chercher utilisateur
    const user = await User.findOne({ email }).populate('parkingId');

    // Vérifier existence utilisateur
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }


    // 🚫 Compte désactivé
    // Vérifier si compte actif

    if (user.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'Compte désactivé'
      });
    }

    // Vérification du mot de passe
    // Si mots de passe en clair :
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Mot de passe incorrect'
      });
    }

    // Si tu veux utiliser bcrypt (mots de passe hashés), remplace la condition par :
    // const isMatch = await bcrypt.compare(password, user.password);
    // if (!isMatch) { ... }

    // Connexion OK
    return res.json({
      success: true,
      message: 'Connexion réussie !',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role // opérateur, gestionnaire, admin, etc.
      }
    });

  } catch (error) {
    console.error('Erreur login:', error);
    return res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
});

/**
 * 🔍 Vérifier si un utilisateur existe déjà
 */
router.post('/check-user', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    return res.json({
      exists: !!user,
      name: user?.name
    });
  } catch (error) {
    console.error('Erreur check-user:', error);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
