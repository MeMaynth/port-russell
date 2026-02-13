const express = require("express")
const mongoose = require("mongoose")
const session = require("express-session")
const cors = require("cors")
const path = require("path")

const app = express()

// Connexion MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/port-russell")
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.error("Erreur MongoDB :", err))

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(session({
  secret: "port-russell-secret",
  resave: false,
  saveUninitialized: false
}))

// Routes
app.use("/users", require("./routes/users.routes"))
app.use("/catways", require("./routes/catways.routes"))
app.use("/reservations", require("./routes/reservations.routes"))
app.use("/login", require("./routes/auth.routes"))

// Pages statiques
app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"))
})

// Lancement serveur
app.listen(3000, () => console.log("⚓ Port-Russell API sur http://localhost:3000"))
