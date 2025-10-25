const express =  require('express')
const app = express()

const { createServer } = require('node:http')   // Importing createServer from http module
const { Server } = require('socket.io')    // Importing the Server class from socket

const server = createServer(app)
const io = new Server(server)       // this server constructor takes the HTTP server as an argument
// io is the main object for socket io

app.use('/', express.static(__dirname + '/public'))  // Serving a static HTML file   (html page and server ke beech connection using socket io)
io.on('connection', (socket) => {   // when a new connection is made, this callback function is executed(recieve event connection)
  console.log('a user connected', socket.id);


   socket.on('disconnect', () => {
    console.log('user disconnected');
  });

//   socket.on('from_client', ()=>{      // listening on from_client event
//     console.log('event recieved from client');  //“When this event happens, do this.”
//   })

//   setInterval(()=>{              // sending event to the client after every 3 seconds on the established connection(io.on)
//     socket.emit('form_server')
//   },3000)
   socket.on('chat_msg',(data)=>{console.log(`data from client is ${data}`)})

   socket.on('new_msg',(data)=>{  // listening for new_msg event from client
    io.emit('msg_rcvd', data)    // broadcasting the message to all connected clients
    // socket.broadcast.emit('msg_rcvd', data)   // sending the message back to the same client
   })
   
});

server.listen(3000, () => {
    console.log('Server is running on port 3000')
})