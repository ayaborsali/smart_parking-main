const mongoose = require("mongoose");

const parkingSpotSchema = new mongoose.Schema(
{
    number: {
        type: String,
        required: true,
        unique: true
    },

    zone: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ["voiture", "camion", "moto"],
        required: true
    },

    // état de la place
    status: {
        type: String,
        enum: ["libre", "occupé", "réservé", "hors-service"],
        default: "libre"
    },

    // plaque du véhicule si occupée
    currentPlate: {
        type: String,
        default: null
    },

    // session active si occupé
    currentSessionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Session",
        default: null
    },

    // infos de réservation
    reservation: {
        plate: { type: String, default: null },
        vehicleType: { type: String, enum: ["voiture", "camion", "moto"], default: null },
        expiresAt: { type: Date, default: null }
    }
},
{ timestamps: true }
);

// mise à jour automatique updatedAt
parkingSpotSchema.pre("save", function (next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model("ParkingSpot", parkingSpotSchema);
