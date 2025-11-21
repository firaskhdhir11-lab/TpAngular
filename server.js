const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // Important barcha!
const app = express();

// 1. Autoriser Angular et lire JSON
app.use(cors());
app.use(express.json());

// 2. Connection MongoDB
// ⚠️ OD5OL L MONGODB ATLAS, ASNA3 CLUSTER, W JIB LIEN MTA3EK 7OTTOU LHNA ⚠️
// Ken ma3ndekch tawwa, tnajjem t5alli hadhi kima hiya amma les données mayetsajlouch b s7i7.
mongoose.connect("mongodb+srv://[TON USER]:[TON MOT DE PASSE]@[TON CLUSTER].mongodb.net/appareilsDB?retryWrites=true&w=majority")
  .then(() => console.log("✅ Connexion à MongoDB réussie !"))
  .catch(() => console.log("❌ Connexion à MongoDB échouée !"));

// 3. Modèle Appareil (Chnowa fih l'appareil)
const appareilSchema = mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, required: true }
});
const Appareil = mongoose.model("Appareil", appareilSchema);

// 4. Les Routes (API)

// GET: Tjib les appareils lkol
app.get("/api/appareils", (req, res) => {
  Appareil.find()
    .then(appareils => res.status(200).json(appareils))
    .catch(error => res.status(400).json({ error }));
});

// POST: Tzid appareil jdid
app.post("/api/appareils", (req, res) => {
  const appareil = new Appareil({ ...req.body });
  appareil.save()
    .then(() => res.status(201).json({ message: "Appareil enregistré !" }))
    .catch(error => res.status(400).json({ error }));
});

// 5. Démarrer Serveur
app.listen(3002, () => {
  console.log("Server ye5dem 3la port 3002...");
}); // ⬅️ 7ott 3002 f blast 3001