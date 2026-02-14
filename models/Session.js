//Il sert à structurer et stocker les informations d’une session de stationnement (véhicule, place, horaires, paiement, photos, durée) dans MongoDB, afin de suivre chaque session via Mongoose.

//Session = version simplifiée, légère, autonome, utile pour tests ou historique simple.
const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
{
  // Informations sur le véhicule
  vehicle: {
    id: { type: String, default: null },
    plate: { type: String, required: true },
    type: { type: String, enum: ['voiture', 'camion', 'moto'], required: true }
  },

  // Numéro de la place occupée
  spaceNumber: { 
    type: String, 
    required: true 
  },

  // Horodatage
  entryTime: { 
    type: Date, 
    default: Date.now 
  },

  exitTime: { 
    type: Date, 
    default: null 
  },

  // Statut de la session
  status: { 
    type: String, 
    enum: ['active', 'terminé', 'payé'], 
    default: 'active' 
  },

  // Paiement
  amount: { 
    type: Number, 
    default: 0 
  },

  paymentMethod: { 
    type: String, 
    enum: ['espèces', 'carte', 'mobile_money', 'portefeuille', null],
    default: null
  },

  // Photos ANPR (plaques)
  photos: {
    entry: { type: String, default: null },
    exit: { type: String, default: null }
  },

  // Durée du stationnement en minutes
  duration: { 
    type: Number, 
    default: 0 
  }
},
{ timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
