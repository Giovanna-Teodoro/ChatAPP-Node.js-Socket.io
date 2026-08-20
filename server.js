const io = require('socket.io')(3000)

io.on('connection', socket => {
    scoket.emit('chat-message','Hello World')

})