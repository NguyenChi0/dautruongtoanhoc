//frontend/src/components/Room.js
import React, { useState, useEffect } from "react";
import socket from "../socket";
import Question from "./Question";

export default function Room({ roomId, questions }) {
  const [scores, setScores] = useState({});
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    socket.on("updateScore", (newScores) => setScores(newScores));
  }, []);

  const handleAnswer = (answer) => {
    socket.emit("answer", { roomId, questionIndex: current, answer });
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg text-center w-96">
      <h2 className="text-xl font-bold mb-2">Phòng: {roomId}</h2>
      <Question data={questions[current]} onAnswer={handleAnswer} />
      <div className="mt-4">
        <h3 className="font-semibold">Điểm số:</h3>
        {Object.entries(scores).map(([id, score]) => (
          <p key={id}>{id.slice(0, 5)}: {score}</p>
        ))}
      </div>
    </div>
  );
}
