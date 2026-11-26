const { Server } = require("socket.io");
const http = require('http');

const server = http.createServer();
const io = new Server(server, {
  cors: { origin: "*" }
});

const PORT = process.env.PORT || 3000;

io.on("connection", (socket) => {
  console.log("Пользователь подключился:", socket.id);

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });

  socket.on("offer", (data) => { socket.broadcast.emit("offer", data); });
  socket.on("answer", (data) => { socket.broadcast.emit("answer", data); });
  socket.on("ice-candidate", (data) => { socket.broadcast.emit("ice-candidate", data); });

  socket.on("disconnect", () => {
    console.log("Пользователь отключился");
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});