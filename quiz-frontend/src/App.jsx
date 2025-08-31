import React, { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import Login from "./components/Login";
import QuizSetup from "./components/QuizSetup";
import QuizContainer from "./components/QuizContainer";
import { generateQuizQuestions, createQuizAttempt } from "./api/quizApi";

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [quizSetup, setQuizSetup] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [quizAttemptId, setQuizAttemptId] = useState(null);
  const [loading, setLoading] = useState(false);

  const startQuiz = async ({ topic, difficulty, count }) => {
    if (!token) {
      alert("Please login first!");
      return;
    }
    setLoading(true);
    try {
      const generatedQuestions = await generateQuizQuestions(topic, difficulty, count, token);
      setQuestions(generatedQuestions);

      const quizData = {
        topic,
        difficulty,
        number_of_questions: count,
        status: 'in_progress',
        deadline_seconds: 600,
      };

      const createdAttempt = await createQuizAttempt(quizData, token);
      setQuizAttemptId(createdAttempt.id);
      setQuizSetup({ topic, difficulty, count });
    } catch (error) {
      console.error("Failed to start quiz", error);
      alert("Error generating quiz. Please try again.");
    }
    setLoading(false);
  };

  if (!user) {
    return (
      <ThemeProvider>
        <div className="app-container">
          <header className="header">
            <h1>AI Quiz App</h1>
            <ThemeToggle />
          </header>
          <Login setUser={setUser} setToken={setToken} />
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="app-container fade-in">
        <header className="header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h1>AI Quiz App</h1>
          <ThemeToggle />
          <button
            onClick={() => {
              setUser(null);
              setToken(null);
              setQuestions([]);
              setQuizSetup(null);
              setQuizAttemptId(null);
            }}
            className="btn-primary slide-in-left"
          >
            Logout
          </button>
        </header>

        {!quizSetup && !loading && <QuizSetup onStart={startQuiz} />}

        {loading && <p>Loading quiz questions...</p>}

        {questions.length > 0 && quizAttemptId && !loading && (
          <QuizContainer
            questions={questions}
            quizAttemptId={quizAttemptId}
            token={token}
            deadlineSeconds={600}
          />
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
