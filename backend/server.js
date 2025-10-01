// require("dotenv").config()
// const express = require('express');
// const http = require('http');
// const cors = require('cors');
// const { Server } = require('socket.io');

// const app = express();
// app.use(cors());

// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: {
//     origin: process.env.CORS_ORIGIN, 
  
//   }
// });

// io.on('connection', (socket) => {
//   console.log(`🔌 User connected: ${socket.id}`);

//   socket.on("add", (arg) => {
//     console.log("❗️ server sided - ", arg)
//     socket.emit("acknowledge","seerver has acknowledge it")
//   })

//   socket.on("disconnect" , () => {
//     console.log("❗️ disconnected ",socket.id)
//   })
// });

// server.listen(2002, () => {
//   console.log('✅ Server running on port 2002');
// });
