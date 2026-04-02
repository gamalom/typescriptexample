import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckSquare } from "lucide-react";
import { QuizDifficulty, QuizResult } from "../types";
import { useQuiz } from "../hooks/useQuiz";
import { useProgress } from "../context/ProgressContext";
import { easyQuestions } from "../data/quizEasy";
import { normalQuestions } from "../data/quizNormal";
import { hardQuestions } from "../data/quizHard";
import QuizHome from "../components/Quiz/QuizHome";
import QuizQuestion from "../components/Quiz/QuizQuestion";
import QuizProgress from "../components/Quiz/QuizProgress";
import QuizResultComponent from "../components/Quiz/QuizResult";

const QuizPage: React.FC = () => {
  const { difficulty } = useParams<{ difficulty?: string }>();
  const navigate = useNavigate();
  const { addQuizResult } = useProgress();
  const [result, setResult] = useState<QuizResult | null>(null);

  // Get questions based on difficulty
  const getQuestions = () => {
    switch (difficulty) {
      case "easy":
        return easyQuestions;
      case "normal":
        return normalQuestions;
      case "hard":
        return hardQuestions;
      default:
        return [];
    }
  };

  const questions = getQuestions();
  const {
    currentQuestion,
    selectedAnswers,
    isCompleted,
    handleAnswer,
    nextQuestion,
    previousQuestion,
    submitQuiz,
    resetQuiz,
    progress,
  } = useQuiz(questions, (difficulty as QuizDifficulty) || "easy");

  // If no difficulty selected, show quiz home
  if (!difficulty) {
    return <QuizHome />;
  }

  // If quiz completed, show results
  if (isCompleted && result) {
    return (
      <QuizResultComponent
        result={result}
        questions={questions}
        onRetry={() => {
          resetQuiz();
          setResult(null);
        }}
      />
    );
  }

  const handleSubmit = () => {
    const quizResult = submitQuiz();
    setResult(quizResult);
    addQuizResult(quizResult);
  };

  const currentQ = questions[currentQuestion];

  if (!currentQ) {
    return <QuizHome />;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate("/quiz")}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Quiz Selection
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">
          {difficulty} Quiz
        </h1>
      </div>

      <QuizProgress
        current={currentQuestion}
        total={questions.length}
        answeredCount={selectedAnswers.filter((a) => a !== undefined).length}
      />

      <QuizQuestion
        question={currentQ}
        selectedAnswer={selectedAnswers[currentQuestion]}
        onSelectAnswer={handleAnswer}
      />

      <div className="flex justify-between mt-6">
        <button
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
          className="flex items-center px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Previous
        </button>

        {currentQuestion === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="flex items-center px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
          >
            <CheckSquare className="w-5 h-5 mr-2" />
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="flex items-center px-4 py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium"
          >
            Next
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        )}
      </div>

      {/* Question Navigation */}
      <div className="mt-8 card">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Question Navigator
        </h3>
        <div className="flex flex-wrap gap-2">
          {questions.map((_, index) => {
            const isAnswered = selectedAnswers[index] !== undefined;
            const isCurrent = index === currentQuestion;

            return (
              <button
                key={index}
                onClick={() => {
                  // Navigate to question
                  while (currentQuestion > index) previousQuestion();
                  while (currentQuestion < index) nextQuestion();
                }}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                  isCurrent
                    ? "bg-primary-600 text-white"
                    : isAnswered
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                }`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
