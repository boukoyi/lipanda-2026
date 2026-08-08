const express = require("express");
const router = express.Router();
const Invite = require("../models/Invite"); // Vérifie bien que le chemin vers le modèle est correct

// 1. ROUTE DE CRÉATION D'INVITATION (C'est celle qui manquait !)
router.post("/", async (req, res) => {
    try {
        const { nom, prenom, nationalite, genre, etablissement, statut, telephone, email } = req.body;

        // Génération d'un numéro d'invitation unique
        const numeroInvitation = "LIP-" + Math.floor(100000 + Math.random() * 900000);

        const newInvite = new Invite({
            nom, prenom, nationalite, genre, etablissement, statut, telephone, email,
            numeroInvitation
        });

        await newInvite.save();
        res.status(201).json({ success: true, invite: newInvite });
    } catch (err) {
        console.error("Erreur serveur lors de la création :", err);
        res.status(500).json({ success: false, message: "Erreur interne du serveur" });
    }
});

// 2. ROUTE DE VÉRIFICATION PAR QR CODE
router.get("/verify/:numero", async (req, res) => {
    try {
        const invite = await Invite.findOne({ numeroInvitation: req.params.numero });

        if (!invite) {
            return res.status(404).json({ success: false, message: "❌ Ticket Invalide / Non trouvé !" });
        }

        if (invite.estPresent) {
            return res.status(400).json({ success: false, message: "⚠️ Attention : Ticket DÉJÀ UTILISÉ !", invite });
        }

        invite.estPresent = true;
        await invite.save();

        res.json({ success: true, message: "✅ Ticket Valide ! Entrée autorisée.", invite });
    } catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
});

module.exports = router;