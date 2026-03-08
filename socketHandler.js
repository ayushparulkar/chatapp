let users = [];

module.exports = (io)=>{

io.on("connection",(socket)=>{

console.log("User connected");

socket.on("joinRoom",({username,room})=>{

socket.join(room);

users.push({id:socket.id,username,room});

io.to(room).emit("message",{
user:"system",
text:`${username} joined the room`
});

});

socket.on("chatMessage",(msg)=>{

const user = users.find(u=>u.id === socket.id);

io.to(user.room).emit("message",{
user:user.username,
text:msg,
time:new Date()
});

});

socket.on("typing",(username)=>{

socket.broadcast.emit("typing",username);

});

socket.on("disconnect",()=>{

users = users.filter(u=>u.id !== socket.id);

});

});

};
