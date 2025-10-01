const express = require("express")
const cors = require("cors")
<<<<<<< HEAD
const cookieParser = require('cookie-parser')
const app = express() 

app.use(cors({
    origin: process.env.CORS_ORIGIN.split(","),
=======
const app = express() 

app.use(cors({
    origin: process.env.CORS_ORIGIN,
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
    credentials: true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))
app.use(express.static("public"))

<<<<<<< HEAD
app.use(cookieParser())

const resRoute = require("./src/routes/response.js")
const userRoute = require('./src/routes/user.js')
app.use("/api/v1/response",resRoute)
app.use('/api/v1/users', userRoute)
=======
const resRoute = require("./src/routes/response.js")
app.use("/api/v1/response",resRoute)
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be

module.exports = app