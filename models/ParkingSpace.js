const mongoose = require('mongoose');

const parkingSpaceSchema = new mongoose.Schema({

  // ---- Support multi-parking ----
  parking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Parking",
    required: true
  },

  // ---- Alias public pour frontend : parkingId ----
  parkingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Parking"
  },



  // ---- Numéro de place (ex: A033) ----
  number: {
    type: String,
    required: true
  },

  // ---- Type de véhicule accepté ----
  type: {
    type: String,
    enum: ['voiture', 'camion', 'moto'],
    required: true
  },

  // ---- Zone (A / B / C…) ----
  zone: {
    type: String,
    required: true
  },

  // ---- Statut ----
  status: {
    type: String,
    enum: ['libre', 'occupé', 'réservé'],

    enum: ['libre', 'occupé', 'réservé', 'hors-service'],
    default: 'libre'
  },

  // ---- Session en cours ----
  currentSession: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ParkingSession',
    default: null
  },

  // ---- Réservation ----
  reservation: {
    plate: { type: String },
    vehicleType: { type: String, enum: ['voiture', 'camion', 'moto'] },
    expiresAt: { type: Date }
  }

}, {
  timestamps: true  // gère createdAt + updatedAt automatiquement
});

// ---- Mise à jour automatique du "updatedAt" ----
parkingSpaceSchema.pre('save', function(next) {

  // synchroniser parkingId = parking
  if (!this.parkingId) {
    this.parkingId = this.parking;
  }


  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('ParkingSpace', parkingSpaceSchema);
