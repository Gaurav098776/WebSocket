const express =  require('express')
const app = express()

const { createServer } = require('node:http')   // Importing createServer from http module
const { Server } = require('socket.io')    // Importing the Server class from socket

const server = createServer(app)
const io = new Server(server)       // this server constructor takes the HTTP server as an argument
// io is the main object for socket io

const connect = require('./config/db-config')

const Group =  require('./model/group')
const Chat =  require('./model/chat')


app.set('view engine', 'ejs')  //middleware to set the view engine to EJS

// app.use('/', express.static(__dirname + '/public')) 

app.use(express.json())
app.use(express.urlencoded({extended: true}))



 // Serving a static HTML file   (html page and server ke beech connection using socket io)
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


   socket.on('join_room', (data) =>{
    console.log('Joining a room',  data.roomid);
    socket.join(data.roomid)  // joining a room
   })

   socket.on('new_msg',async(data)=>{  // listening for new_msg event from client
    console.log('data',data);
    const chat =  await Chat.create({
      roomid: data.roomid,
      sender: data.sender,
      content:  data.message

    })
    io.to(data.roomid).emit('msg_rcvd', data)    // broadcasting the message to all connected clients
    // socket.broadcast.emit('msg_rcvd', data)   // sending the message back to the same client
   })
   
});

app.get('/chat/:roomid/:user', async(req, res) => {
  const group =  await Group.findById(req.params.roomid)
  console.log(group.name);
  const chats =  await Chat.find({roomid: req.params.roomid})
  console.log('chats',chats);
  
  res.render('index', {roomid: req.params.roomid, user: req.params.user, groupname: group.name, previousmsgs: chats})
})

app.get('/group',  async(req, res) =>{
  res.render('group')
})
app.post('/group',  async(req, res) =>{
  console.log(req.body);
  await Group.create({
    name: req.body.name
  })
  res.redirect('/group')
})




server.listen(3001, async() => {
    console.log('Server is running on port 3000')
    await  connect()
    console.log('DB connected')
    
})