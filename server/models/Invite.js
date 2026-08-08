const mongoose = require("mongoose");

const inviteSchema = new mongoose.Schema({
    numeroInvitation: {
        type: String,
        required: true,
        unique: true
    },
    nom: {
        type: String,
        required: true
    },
    prenom: {
        type: String,
        required: true
    },
    nationalite: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    etablissement: {
        type: String,
        default: ""
    },
    statut: {
        type: String,
        required: true
    },
    telephone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    evenement: {
        type: String,
        default: "SOIRÉE LIPANDA 2026"
    },
    dateEvenement: {
        type: String,
        default: "15 Août 2026"
    },
    heure: {
        type: String,
        default: "20H30"
    },
    lieu: {
        type: String,
        default: "Salle de fête de la Marine"
    },
    present: {
        type: Boolean,
        default: false
    },
    dateInscription: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Invite", inviteSchema);