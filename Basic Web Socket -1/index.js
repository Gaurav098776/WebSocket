const express =  require('express')
const app = express()
const { join } = require('node:path')
const { createServer } = require('node:http')   // Importing createServer from http module
const { Server } = require('socket.io')    // Importing the Server class from socket

const server = createServer(app)
const io = new Server(server)       // this server constructor takes the HTTP server as an argument
// io is the main object for socket io

app.use('/', express.static(__dirname + '/public'))  // Serving a static HTML file   (html page and server ke beech connection using socket io)


server.listen(3000, () => {
    console.log('Server is running on port 3000')
})