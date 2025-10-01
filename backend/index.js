const dotenv = require("dotenv")
const connectDB = require('./src/DB/indexMongo.js')
const app = require('./app.js')
const http = require("http");
const {Server} = require('socket.io')

 dotenv.config( {
    path: './.env'
 })

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN, 
    methods: ["GET", "POST", "DELETE"],
  },
})

app.set("io", io)

io.on("connection", (socket) => {
  console.log(" User connected:", socket.id)

//   socket.on("disconnect", () => {
//     console.log(" User disconnected:", socket.id)
//   })
})


 connectDB()
 .then (() => {
    server.listen(process.env.PORT || 5000 , () => {
        console.log(` server is listening at the :: ${process.env.PORT}`)
    })
 })
 .catch((error) => {
    console.log(`server is failed to listening the port`,error)
 })


