const express = require("express")
const Reservation = require("../models/Reservation")
const router = express.Router()

// GET all reservations
router.get("/", async (req, res) => res.json(await Reservation.find()))

// CREATE reservation
router.post("/", async (req, res) => res.json(await Reservation.create(req.body)))

// DELETE reservation by ID
router.delete("/:id", async (req, res) =>
  res.json(await Reservation.findByIdAndDelete(req.params.id))
)

module.exports = router
