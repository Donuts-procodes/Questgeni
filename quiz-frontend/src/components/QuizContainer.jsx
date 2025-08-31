import React, { useState, useEffect } from "react";
import Question from "./Question";
import { submitQuiz } from "../api/quizApi";

const QuizContainer = ({ questions, quizAttemptId, token, deadlineSeconds }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(deadlineSeconds);

  useEffect(() => {
    if (isSubmitted || secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((secs) => secs - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isSubmitted, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [secondsLeft, isSubmitted]);

  const handleSelect = (optionIdx) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIdx;
    setAnswers(newAnswers);
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const goPrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleSubmit = async () => {
    if (isSubmitted) return;
    try {
      const result = await submitQuiz(quizAttemptId, token);
      setScore(result.score);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (isSubmitted)
    return (
      <div className="question-card" style={{textAlign: 'center'}}>
        <h2>Quiz Completed!</h2>
        <p>Your Score: {score?.toFixed(2)}%</p>
      </div>
    );

  return (
    <div>
      <div className="status-bar">
        <span>Time Left: {formatTime(secondsLeft)}</span>
        <span>
          Question {currentIndex + 1} / {questions.length}
        </span>
      </div>
      <Question
        questionData={questions[currentIndex]}
        selectedOption={answers[currentIndex]}
        onSelect={handleSelect}
      />
      <div className="button-group">
        <button onClick={goPrev} disabled={currentIndex === 0} className="btn-secondary">
          Previous
        </button>
        {currentIndex < questions.length - 1 ? (
          <button onClick={goNext} className="btn-primary">
            Next
          </button>
        ) : (
          <button onClick={handleSubmit} className="btn-primary">
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizContainer;
