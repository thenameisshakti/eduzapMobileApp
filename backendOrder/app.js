const express = require("express")
const cors = require("cors")
const cookieParser = require('cookie-parser')
const getEnv = require('./config.js')
const app = express() 


app.use(cors({
    origin: getEnv("CORS_ORIGIN").split(","), // ✅ supports multiple origins
    credentials: true
}))

app.use(express.json({ limit:"16kb" }))
app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))
app.use(express.static("public"))

app.use(cookieParser())

const orderRoute = require('./routes/orders.js')
app.use('/api/v1/orders',orderRoute)



module.exports = app
