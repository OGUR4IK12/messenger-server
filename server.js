const { Server } = require("socket.io");
const http = require('http');

const server = http.createServer();
const io = new Server(server, {
  cors: { origin: "*" }
});

const PORT = process.env.PORT || 3000;

io.on("connection", (socket) => {
  console.log("Пользователь подключился:", socket.id);

  // Теперь сервер принимает объект с именем и текстом
  socket.on("chat message", (data) => {
    io.emit("chat message", data); // Пересылаем всем (и имя, и текст)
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
