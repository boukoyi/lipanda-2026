const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const inviteRoutes = require("./routes/inviteRoutes");

// 1. Charger les variables d'environnement
dotenv.config();

// 2. Connexion à la base de données
connectDB();

// 3. Initialisation de l'application Express
const app = express();

// 4. Middlewares de sécurité et parsing JSON
app.use(cors());
app.use(express.json());

// 5. Intégration des routes API
app.use("/api/invites", inviteRoutes);

// 6. Route de test
app.get("/", (req, res) => {
    res.send("Bienvenue sur l'API Lipanda");
});

// 7. Démarrage du serveur (compatible Render / réseau local)
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log("Serveur démarré sur le port " + PORT);
});