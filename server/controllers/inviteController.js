const Invite = require("../models/Invite");
const generateTicketNumber = require("../utils/generateTicketNumber");

// Enregistrer un invité
exports.createInvite = async (req, res) => {
    try {
        const numeroInvitation = await generateTicketNumber();

        const invite = new Invite({
            numeroInvitation,
            ...req.body
        });

        await invite.save();

        res.status(201).json({
            success: true,
            message: "Invitation créée avec succès.",
            invite
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Liste des invités
exports.getInvites = async (req, res) => {
    try {
        const invites = await Invite.find().sort({
            dateInscription: -1
        });
        res.status(200).json({
            success: true,
            invites
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};