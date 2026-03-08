const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");

const socketHandler = require("./socket/socketHandler");
const authRoutes = require("./routes/auth");

const app = express();

const server = http.createServer(app);

const io = socketIo(server);

require("./db");

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

app.use(express.static("public"));

socketHandler(io);

server.listen(3000,()=>{
console.log("Server running");
});