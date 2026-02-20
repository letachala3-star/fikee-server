const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

io.on('connection', (socket) => {
    socket.on('join-room', (roomId) => { socket.join(roomId); });
    socket.on('signal', (data) => { socket.to(data.roomId).emit('signal', data); });
    socket.on('mouse-move', (data) => { socket.to(data.roomId).emit('mouse-move', data); });
});

server.listen(process.env.PORT || 3000, () => console.log('Server is running'));