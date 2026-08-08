document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("inviteForm");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Récupération sécurisée des valeurs
        const getValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value : "";
        };

        const formData = {
            nom: getValue("nom"),
            prenom: getValue("prenom"),
            nationalite: getValue("nationalite"),
            genre: getValue("genre"),
            etablissement: getValue("etablissement"),
            statut: getValue("statut"),
            telephone: getValue("telephone"),
            email: getValue("email")
        };

        try {
            const response = await fetch("https://lipanda-2026.onrender.com/api/invites", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                localStorage.setItem("ticketData", JSON.stringify(data.invite));
                window.location.href = "ticket.html";
            } else {
                alert("Erreur Serveur (500) : " + (data.message || "Impossible de traiter la demande"));
            }
        } catch (error) {
            console.error("Détail de l'erreur :", error);
            alert("Erreur de connexion : Vérifiez la console F12 pour plus de détails.");
        }
    });
});