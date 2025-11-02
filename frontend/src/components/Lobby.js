import React, { useState, useEffect } from "react";
import socket from "../socket";

export default function Lobby({ setRoomId: setParentRoomId, setQuestions }) {
  const [joinCode, setJoinCode] = useState("");
  const [error, setError] = useState("");
  const [roomId, setRoomId] = useState(""); 
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    socket.on("roomCreated", (newRoomId) => {
      console.log("✅ Phòng tạo:", newRoomId);
      setRoomId(newRoomId);
    });

    socket.on("startMatch", (questions) => {
      console.log("🎮 Trận đấu bắt đầu:", questions);
      setQuestions(questions);
      setParentRoomId((prev) => prev || roomId || joinCode);
    });

    socket.on("errorMsg", (msg) => setError(msg));

    return () => {
      socket.off("roomCreated");
      socket.off("startMatch");
      socket.off("errorMsg");
    };
  }, [roomId, joinCode, setParentRoomId, setQuestions]);

  const createRoom = () => {
    socket.emit("createRoom");
  };

  const joinRoom = () => {
    if (!joinCode.trim()) {
      setError("Vui lòng nhập mã phòng!");
      return;
    }
    socket.emit("joinRoom", joinCode);
    setRoomId(joinCode);
  };

  const handleReady = () => {
    const roomToJoin = joinCode || roomId;
    if (!roomToJoin) {
      console.log("⚠️ Không có roomId để gửi ready!");
      return;
    }

    socket.emit("ready", roomToJoin);
    setIsReady(true);
    console.log("📢 Gửi tín hiệu ready cho phòng:", roomToJoin);
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-lg text-center">
      <h1 className="text-2xl font-bold mb-4">🎯 Đấu Trường Học Tập</h1>

      <button
        onClick={createRoom}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg m-2"
      >
        Tạo phòng
      </button>

      {/* ✅ Hiển thị mã phòng nếu đã tạo */}
      {roomId && (
        <div className="mt-3">
          <p className="text-lg font-semibold">
            Mã phòng của bạn: <span className="text-blue-600">{roomId}</span>
          </p>
          <p className="text-gray-500 text-sm">(Gửi mã này cho người khác để họ tham gia)</p>
        </div>
      )}

      <div className="mt-4">
        <input
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value)}
          placeholder="Nhập mã phòng..."
          className="border p-2 rounded mr-2"
        />
        <button
          onClick={joinRoom}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Vào phòng
        </button>
      </div>

      {roomId && (
        <button
          onClick={handleReady}
          disabled={isReady}
          className={`px-4 py-2 rounded-lg mt-4 text-white ${
            isReady ? "bg-gray-400" : "bg-yellow-500 hover:bg-yellow-600"
          }`}
        >
          {isReady ? "Đang chờ đối thủ..." : "Sẵn sàng"}
        </button>
      )}

      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
