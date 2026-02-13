const express = require("express")
const bcrypt = require("bcrypt")
const User = require("../models/User")
const router = express.Router()

router.post("/", async (req, res) => {
  const user = await User.findOne({ email: req.body.email })
  if (!user) return res.status(401).send("Utilisateur inconnu")

  const ok = await bcrypt.compare(req.body.password, user.password)
  if (!ok) return res.status(401).send("Mot de passe incorrect")

  req.session.user = user
  res.json(user)
})

router.get("/logout", (req, res) => {
  req.session.destroy()
  res.send("Déconnecté")
})

module.exports = router
