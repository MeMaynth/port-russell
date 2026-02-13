const express = require("express")
const session = require("express-session")
const cors = require("cors")
const path = require("path")

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(session({
  secret: process.env.JWT_SECRET,
  resave: false,
  saveUninitialized: false
}))

app.use(express.static(path.join(__dirname, "public")))

app.use("/login", require("./routes/auth.routes"))
app.use("/users", require("./routes/users.routes"))
app.use("/catways", require("./routes/catways.routes"))

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"))
})

module.exports = app
