const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const { getRandomQuestions } = require("./questions");

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

let rooms = {};         // roomId -> { players: [], scores: {}, questions: [] }
let readyPlayers = {};  // roomId -> Set(socket.id)

io.on("connection", (socket) => {
  console.log("⚡ A user connected:", socket.id);

  // === TẠO PHÒNG ===
  socket.on("createRoom", () => {
    const roomId = Math.random().toString(36).substring(2, 7);
    rooms[roomId] = { players: [socket.id], scores: {}, questions: [] };
    socket.join(roomId);
    socket.emit("roomCreated", roomId);
    console.log(`📦 Phòng ${roomId} được tạo bởi ${socket.id}`);
  });

  // === VÀO PHÒNG ===
  socket.on("joinRoom", (roomId) => {
    const room = rooms[roomId];
    if (!room) return socket.emit("errorMsg", "Phòng không tồn tại!");
    if (room.players.length >= 2)
      return socket.emit("errorMsg", "Phòng đã đủ người!");

    room.players.push(socket.id);
    socket.join(roomId);
    console.log(`📢 ${socket.id} vào phòng ${roomId}`);
    console.log("👥 Người trong phòng:", room.players);
  });

  // === READY ===
  socket.on("ready", (roomId) => {
  const room = rooms[roomId];
  if (!room) return;

  // đảm bảo socket này nằm trong phòng
  socket.join(roomId);

  if (!readyPlayers[roomId]) readyPlayers[roomId] = new Set();
  readyPlayers[roomId].add(socket.id);
  console.log(`✅ ${socket.id} ready trong phòng ${roomId}`);

  // chỉ bắt đầu khi đủ 2 người
  if (room.players.length === 2 && readyPlayers[roomId].size === 2) {
    const questions = getRandomQuestions(5);
    room.questions = questions;
    io.to(roomId).emit("startMatch", questions);
    console.log(`🎮 Bắt đầu trận đấu trong phòng ${roomId}`);
  }
});


  // === TRẢ LỜI ===
  socket.on("answer", ({ roomId, questionIndex, answer }) => {
    const room = rooms[roomId];
    if (!room) return;

    const correct = room.questions[questionIndex].correct;
    if (!room.scores[socket.id]) room.scores[socket.id] = 0;
    if (answer === correct) room.scores[socket.id] += 10;

    io.to(roomId).emit("updateScore", room.scores);
  });

  // === NGẮT KẾT NỐI ===
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

server.listen(4000, () => console.log("🚀 Server running on port 4000"));
