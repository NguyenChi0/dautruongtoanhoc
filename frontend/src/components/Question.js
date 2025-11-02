//frontend/src/components/Question.js
export default function Question({ data, onAnswer }) {
  if (!data) return <p>Đang tải câu hỏi...</p>;
  return (
    <div>
      <h3 className="text-lg mb-2">{data.question}</h3>
      {data.options.map((opt) => (
        <button
          key={opt}
          onClick={() => onAnswer(opt)}
          className="block w-full bg-blue-200 hover:bg-blue-400 p-2 my-1 rounded-lg"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
