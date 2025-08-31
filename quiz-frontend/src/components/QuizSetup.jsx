import React, { useState } from "react";

const difficulties = ["Easy", "Medium", "Hard"];

const QuizSetup = ({ onStart }) => {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState(difficulties[0]);
  const [count, setCount] = useState(10);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      onStart({ topic, difficulty, count: Number(count) });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container fade-in">
      <h2>Setup Your Quiz</h2>

      <label>
        Topic:
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
          placeholder="E.g. Renewable Energy"
        />
      </label>

      <label>
        Difficulty:
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          {difficulties.map((dif) => (
            <option key={dif} value={dif}>
              {dif}
            </option>
          ))}
        </select>
      </label>

      <label>
        Number of Questions (1-50):
        <input
          type="number"
          min="1"
          max="50"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          required
        />
      </label>

      <button type="submit" className="btn-primary">
        Start Quiz
      </button>
    </form>
  );
};

export default QuizSetup;
