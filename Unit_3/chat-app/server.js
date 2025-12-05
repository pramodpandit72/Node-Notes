import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname + "/public"));

app.use("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("chatMessage", (msg) => {
        console.log("Message:", msg);

        io.emit("chatMessage", {
            user: socket.id,
            text: msg,
        });
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected:", socket.id);
    });
});

server.listen(3200, () => {
    console.log("Server is Running on port 3200");
});
