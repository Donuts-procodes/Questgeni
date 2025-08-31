import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

export const generateQuizQuestions = async (topic, difficulty, count, token) => {
  const response = await axios.post(
    `${API_BASE_URL}/quizattempts/generate_questions/`,
    { topic, difficulty, number_of_questions: count },
    { headers: { Authorization: token } }
  );
  return response.data.questions;
};

export const createQuizAttempt = async (quizData, token) => {
  const response = await axios.post(`${API_BASE_URL}/quizattempts/`, quizData, {
    headers: { Authorization: token },
  });
  return response.data;
};

export const submitQuiz = async (quizAttemptId, token) => {
  const response = await axios.post(
    `${API_BASE_URL}/quizattempts/${quizAttemptId}/submit/`,
    {},
    { headers: { Authorization: token } }
  );
  return response.data;
};
