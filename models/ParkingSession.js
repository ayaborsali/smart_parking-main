// server/models/ParkingSession.js
const mongoose = require('mongoose');

const parkingSessionSchema = new mongoose.Schema({

  // ---- Parking (support multi-parking) ----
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

  // ---- Informations véhicule ----
  vehicle: {
    plate: { type: String, required: true, uppercase: true },
    type: { type: String, enum: ['voiture', 'camion', 'moto'], required: true }
  },

  // Garder compatibilité (dans le cas où tu veux afficher le numéro façon "A033")
  spaceNumber: { 
    type: String 
  },

  // ---- Opérateur (admin parking, gestionnaire ou opérateur) ----
  operator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false
  },

  operatorCode: { type: String },

  // ---- Entrée & Sortie ----
  entryTime: { 
    type: Date, 
    required: true, 
    default: Date.now 
  },

  exitTime: { 
    type: Date, 
    default: null 
  },

  // ---- Statuts ----
  status: { 
    type: String, 
    enum: ['active', 'terminé', 'payé'], 
    default: 'active' 
  },

  // ---- Paiement ----
  amount: { type: Number, default: 0 },

  paymentMethod: { 
    type: String, 
    enum: ['espèces', 'carte', 'mobile_money', 'portefeuille'],
    default: null
  },

  paid: { 
    type: Boolean, 
    default: false 
  },

  // ---- Photos ANPR ----
  photos: {
    entry: { type: String },
    exit: { type: String }
  },

  // ---- Durée (min) ----
  duration: { 
    type: Number, 
    default: null 
  },

  // ---- Méthode d'entrée (manuel / ANPR / mobile) ----
  method: {
    type: String,
    enum: ["manual", "anpr", "mobileapp"],
    default: "manual"
  }

}, {
  timestamps: true
});

// ===============================
//   CALCUL AUTOMATIQUE DURÉE
// ===============================
parkingSessionSchema.pre("save", function (next) {
  if (this.exitTime) {
    const durationMs = this.exitTime - this.entryTime;
    this.duration = Math.round(durationMs / 60000); // minutes
  }
  next();
});

module.exports = mongoose.model('ParkingSession', parkingSessionSchema);
