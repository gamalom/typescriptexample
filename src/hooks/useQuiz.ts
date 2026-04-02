import { useState } from "react";
import { QuizQuestion, QuizResult, QuizDifficulty } from "../types";

export const useQuiz = (
  questions: QuizQuestion[],
  difficulty: QuizDifficulty,
) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [startTime] = useState(Date.now());

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitQuiz = (): QuizResult => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const answers = questions.map((q, index) => ({
      questionId: q.id,
      selectedAnswer: selectedAnswers[index] ?? -1,
      isCorrect: selectedAnswers[index] === q.correctAnswer,
    }));

    const score = answers.filter((a) => a.isCorrect).length;

    setIsCompleted(true);

    return {
      score,
      totalQuestions: questions.length,
      answers,
      timeTaken,
      difficulty,
      completedAt: new Date(),
    };
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setIsCompleted(false);
  };

  return {
    currentQuestion,
    selectedAnswers,
    isCompleted,
    handleAnswer,
    nextQuestion,
    previousQuestion,
    submitQuiz,
    resetQuiz,
    progress: ((currentQuestion + 1) / questions.length) * 100,
  };
};
