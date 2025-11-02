//frontend/src/App.js
import React, { useState } from "react";
import Lobby from "./components/Lobby";
import Room from "./components/Room";

export default function App() {
  const [roomId, setRoomId] = useState(null);
  const [questions, setQuestions] = useState([]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-200 to-purple-200">
      {!roomId ? (
        <Lobby setRoomId={setRoomId} setQuestions={setQuestions} />
      ) : (
        <Room roomId={roomId} questions={questions} />
      )}
    </div>
  );
}
