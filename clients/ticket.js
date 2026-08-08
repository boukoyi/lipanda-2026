document.addEventListener("DOMContentLoaded", () => {
    const ticketDataString = localStorage.getItem("ticketData");

    if (!ticketDataString) {
        alert("Aucune donnée de ticket trouvée.");
        window.location.href = "index.html";
        return;
    }

    const ticket = JSON.parse(ticketDataString);

    // Remplissage dynamique des données
    document.getElementById("nom").textContent = ticket.nom || "";
    document.getElementById("prenom").textContent = ticket.prenom || "";
    document.getElementById("nationalite").textContent = ticket.nationalite || "";
    document.getElementById("genre").textContent = ticket.genre || "";
    document.getElementById("etablissement").textContent = ticket.etablissement || "-";
    document.getElementById("statut").textContent = ticket.statut || "";
    document.getElementById("telephone").textContent = ticket.telephone || "";
    document.getElementById("email").textContent = ticket.email || "";
    document.getElementById("numero").textContent = ticket.numeroInvitation || "";

    // Génération du QR Code
    const qrContainer = document.getElementById("qrcode");
    if (qrContainer && ticket.numeroInvitation) {
        qrContainer.innerHTML = "";
        new QRCode(qrContainer, {
            text: ticket.numeroInvitation,
            width: 130,
            height: 130,
            colorDark: "#000000",
            colorLight: "#ffffff"
        });
    }

    // Gestion du téléchargement direct (Fonctionne sur PC et Téléphone)
    const downloadBtn = document.getElementById("download");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            const element = document.getElementById("ticket");

            downloadBtn.textContent = "Téléchargement en cours...";
            downloadBtn.disabled = true;

            // Utilisation de html2canvas pour capturer fidèlement le ticket
            html2canvas(element, {
                scale: 3, // Haute résolution
                useCORS: true,
                backgroundColor: "#ffffff",
                logging: false
            }).then((canvas) => {
                // Création d'un lien de téléchargement invisible
                const imageLink = document.createElement("a");
                imageLink.href = canvas.toDataURL("image/png");
                imageLink.download = `Ticket_${ticket.numeroInvitation}.png`;
                
                // Déclenchement du téléchargement (compatible mobile et desktop)
                document.body.appendChild(imageLink);
                imageLink.click();
                document.body.removeChild(imageLink);

                // Réinitialisation du bouton
                downloadBtn.textContent = "Télécharger le Ticket";
                downloadBtn.disabled = false;
            }).catch((error) => {
                console.error("Erreur lors de la capture :", error);
                alert("Une erreur est survenue lors du téléchargement.");
                downloadBtn.textContent = "Télécharger le Ticket";
                downloadBtn.disabled = false;
            });
        });
    }
});