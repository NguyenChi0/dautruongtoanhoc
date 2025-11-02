// server/questions.js
const allQuestions = [
  { question: "2 + 3 = ?", options: ["4", "5", "6"], correct: "5" },
  { question: "5 × 2 = ?", options: ["7", "10", "8"], correct: "10" },
  { question: "9 - 6 = ?", options: ["2", "3", "4"], correct: "3" },
  { question: "4 × 4 = ?", options: ["12", "16", "20"], correct: "16" },
  { question: "10 ÷ 2 = ?", options: ["3", "5", "6"], correct: "5" },
  { question: "1 + 7 = ?", options: ["7", "8", "9"], correct: "8" },
];

function getRandomQuestions(n) {
  return allQuestions.sort(() => 0.5 - Math.random()).slice(0, n);
}

module.exports = { getRandomQuestions };
