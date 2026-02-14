//Il sert à structurer et stocker les alertes (success, warning, error) dans la base de données MongoDB avec des champs comme type, message, date et statut lu/non lu.
const mongoose = require('mongoose');
const alertSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['success', 'warning', 'error'] },
  message: { type: String, required: true },
  timestamp: { type: Date, required: true, default: Date.now },
  read: { type: Boolean, default: false }
});
module.exports = mongoose.model('Alert', alertSchema);
