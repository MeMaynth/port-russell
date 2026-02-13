const express = require("express")
const bcrypt = require("bcrypt")
const User = require("../models/User")
const router = express.Router()

// GET all users
router.get("/", async (req, res) => {
  const users = await User.find()
  res.json(users)
})

// GET user by email
router.get("/:email", async (req, res) => {
  const user = await User.findOne({ email: req.params.email })
  res.json(user)
})

// CREATE user
router.post("/", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10)
  const user = await User.create({ ...req.body, password: hash })
  res.json(user)
})

// UPDATE user by email
router.put("/:email", async (req, res) => {
  const result = await User.updateOne({ email: req.params.email }, req.body)
  res.json(result)
})

// DELETE user by email
router.delete("/:email", async (req, res) => {
  const result = await User.deleteOne({ email: req.params.email })
  res.json(result)
})

module.exports = router
