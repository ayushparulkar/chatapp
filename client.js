const socket = io();

const username = prompt("Enter username");
const room = "general";

socket.emit("joinRoom",{username,room});

function sendMessage(){

const msg = document.getElementById("msg").value;

socket.emit("chatMessage",msg);

}

socket.on("message",(data)=>{

const li = document.createElement("li");

li.textContent = `${data.user}: ${data.text}`;

document.getElementById("messages").appendChild(li);

});

document.getElementById("msg").addEventListener("keypress",()=>{

socket.emit("typing",username);

});

socket.on("typing",(name)=>{

document.getElementById("typing").innerText = name + " is typing...";

setTimeout(()=>{
document.getElementById("typing").innerText="";
},2000);

});
