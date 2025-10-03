// import React, { useEffect } from 'react';
// import { io } from 'socket.io-client';
// import './App.css'

// const socket = io('http://localhost:2002')

// function App() {


//   useEffect(() => {
     
//       socket.on('connect', () => {
//       console.log(`🟢 Connected to server: ${socket.id}`);
//       console.log(socket)

//       socket.on("acknowledge", (arg) => {
//         console.log("message from server ",arg)
//       })
//     })
//   },[])

//   // const disconnect =() => {
//   //   socket.disconnect()
//   //   console.log("🛑 server is disconnected")
//   //   console.log(socket)
//   // }

//   const addRequest =()  => {
//     console.log("clicked")
//     socket.emit("add", "request has been seen by frontend")
   
//   }

//   const deleteRequest =() => {
//     console.log('clicked')
//     console.log(socket)
//   }
    
  
    
  

//   return ( 
//     <>
//     <h1>Socket.IO Connection example</h1>
//     <button 
   
//     className='text-white font-bold bg-blue-500 hover:bg-blue600 active:bg-black p-2 m-3 rounded-md'>Click to disconnect</button>
//      <button 
//     onClick={addRequest}
//     className='text-white font-bold bg-blue-500 hover:bg-blue600 active:bg-black p-2 m-3 rounded-md'>add request</button>
//      <button 
//     onClick={deleteRequest}
//     className='text-white font-bold bg-blue-500 hover:bg-blue600 active:bg-black p-2 m-3 rounded-md'>delete request</button>
    
//     </>
//   )
// }

// export default App;
