//Il sert à structurer et stocker les informations des utilisateurs (nom, email, mot de passe, rôle, statut) dans MongoDB, pour pouvoir gérer l’authentification et les autorisations dans ton projet.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'operator', 'customer', 'gestionnaire','superadmin'],
    default: 'customer'
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);