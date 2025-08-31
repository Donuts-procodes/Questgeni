import React from "react";

const Question = ({ questionData, selectedOption, onSelect }) => {
  const { question, options } = questionData;

  return (
    <div className="question-card fade-in">
      <div className="question-text">{question}</div>
      <div>
        {options.map((opt, idx) => (
          <button
            key={idx}
            className={`option-btn ${selectedOption === idx ? "selected" : ""}`}
            onClick={() => onSelect(idx)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;
