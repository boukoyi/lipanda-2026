const Invite = require("../models/Invite");

async function generateTicketNumber() {

    const total = await Invite.countDocuments();

    const numero = String(total + 1).padStart(6, "0");

    return `LIPANDA-2026-${numero}`;

}

module.exports = generateTicketNumber;