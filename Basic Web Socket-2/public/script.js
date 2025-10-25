console.log('welcome to socket io');
const socket = io();        // new websocket connection to the server


// let btn = document.getElementById('btn')
// btn.addEventListener('click', ()=>{
//     socket.emit('from_client')   // sending event to the server on button click  (emit is use to send event-----''from_client'' is the name of event)
// })

socket.on('form_server', ()=>{    // listening on form_server event
    let div = document.getElementById('form_server')
    let p = document.createElement('p')
    p.textContent = 'recieve event from server'
    div.appendChild(p)
});


let btn = document.getElementById('btn')
btn.addEventListener('click', ()=>{
    // socket.emit('from_client')   // sending event to the server on button click  (emit is use to send event-----''from_client'' is the name of event)
    socket.emit('chat_msg','gaurav')
})
