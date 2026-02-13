const express = require("express")
const Catway = require("../models/Catway")
const router = express.Router()

// GET all catways
router.get("/", async (req, res) => res.json(await Catway.find()))

// CREATE catway
router.post("/", async (req, res) => res.json(await Catway.create(req.body)))

// UPDATE catway
router.put("/:id", async (req, res) =>
  res.json(await Catway.updateOne({ catwayNumber: req.params.id }, req.body))
)

// DELETE catway
router.delete("/:id", async (req, res) =>
  res.json(await Catway.deleteOne({ catwayNumber: req.params.id }))
)

module.exports = router
