import { WebSocketServer } from "ws";
// const webSocket = require('ws');
const wss = new WebSocketServer({port : 8080});

console.log('WebSocket Server running at ws://localhost:8080');
wss.on('connection', (socket) => {
    console.log("New Client is connected");

    socket.send("Welcome! You are connected to WebSocket Server");

    socket.on('message', (message) => {
        console.log('Received Message from client', message.toString());

        socket.send("Server Echo:" + message);
    });
    socket.on('close', () => {
        console.log('Client is disconnected');
        
    })
});