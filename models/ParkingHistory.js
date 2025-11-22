// backend/models/ParkingHistory.js
const mongoose = require("mongoose");

const parkingHistorySchema = new mongoose.Schema({

  // ---- Informations sur le véhicule ----
  plate: { 
    type: String, 
    required: true 
  },

  vehicleType: { 
    type: String, 
    required: true 
  },

  // ---- Parking (multi-parking support) ----
  parking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Parking",
    required: true
  },

  // ---- Place de parking ----
  spot: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "ParkingSpot", 
    required: true 
  },

  // ---- Opérateur / utilisateur ayant validé l’entrée ----
  operator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",     // ça peut être superadmin, admin_parking, gestionnaire, opérateur
    required: false
  },

  // Code opérateur (si tu veux un code spécial)
  operatorCode: { 
    type: String 
  },

  // ---- Horodatage ----
  entryTime: { 
    type: Date, 
    default: Date.now 
  },

  exitTime: { 
    type: Date,
    default: null
  },

  // Durée totale (calculée)
  durationMinutes: {
    type: Number,
    default: null
  },

  // ---- Méthode d’entrée ----
  manual: { 
    type: Boolean, 
    default: false 
  },

  method: {
    type: String,
    enum: ["manual", "anpr", "mobileapp"],
    default: "manual"
  },

  // ---- Paiement ----
  price: {
    type: Number,
    default: 0
  },

  paid: {
    type: Boolean,
    default: false
  }

}, {
  timestamps: true
});

// ---------------------------
// Calcul automatique durée
// ---------------------------
parkingHistorySchema.pre("save", function (next) {
  if (this.exitTime) {
    const diffMs = this.exitTime - this.entryTime;
    this.durationMinutes = Math.round(diffMs / 60000);
  }
  next();
});

module.exports = mongoose.model("ParkingHistory", parkingHistorySchema);
