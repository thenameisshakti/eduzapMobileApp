const express = require("express")
const cors = require("cors")
const cookieParser = require('cookie-parser')
const app = express() 

app.use(cors({
    origin: process.env.CORS_ORIGIN.split(","),
    credentials: true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))
app.use(express.static("public"))

app.use(cookieParser())

const resRoute = require("./src/routes/response.js")
const userRoute = require('./src/routes/user.js')
app.use("/api/v1/response",resRoute)
app.use('/api/v1/users', userRoute)

module.exports = app