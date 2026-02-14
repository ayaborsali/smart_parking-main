//Il sert à structurer et stocker toutes les informations d’une session de parking (place, véhicule, opérateur, entrée/sortie, paiement, durée, photos, méthode d’entrée) dans MongoDB pour pouvoir gérer et suivre chaque session via Mongoose.

//ParkingSession = session complète et détaillée, prête pour une vraie application multi-parking avec opérateurs et calculs automatiques.
const mongoose = require('mongoose');

const parkingSessionSchema = new mongoose.Schema({

  // ---- Parking (support multi-parking) ----
  parking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Parking",
    required: true
  },

  // ---- Alias lisible (pour frontend / API publique) ----
  parkingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Parking"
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

},
{maxHours: 2} ,
{
  timestamps: true
}
);

// ===============================
//   CALCUL AUTOMATIQUE DURÉE
// ===============================
parkingSessionSchema.pre("save", function (next) {

  // Sync automatique parkingId <—> parking
  if (!this.parkingId) {
    this.parkingId = this.parking;
  }

  // Durée automatique
  if (this.exitTime) {
    const durationMs = this.exitTime - this.entryTime;
    this.duration = Math.round(durationMs / 60000); // minutes
  }

  next();
});

module.exports = mongoose.model('ParkingSession', parkingSessionSchema);
