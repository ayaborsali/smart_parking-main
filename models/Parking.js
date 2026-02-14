//Il sert à structurer et stocker les informations des parkings (nom, adresse, créateur, gestionnaire, nombre de places, statut) dans MongoDB pour pouvoir les gérer facilement via Mongoose.
const ParkingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  
  // Le superadmin crée le parking => crééPar = superadmin._id
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // Le gestionnaire choisi
  managerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // Pour futures extensions
  totalPlaces: { type: Number, default: 0 },
  status: { type: String, enum: ["active", "inactive"], default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("Parking", ParkingSchema);
