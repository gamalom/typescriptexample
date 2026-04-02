import React from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Clock,
  Target,
  RefreshCw,
  Home,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { QuizResult as QuizResultType, QuizQuestion } from "../../types";
import { formatTime } from "../../utils/helpers";

interface QuizResultProps {
  result: QuizResultType;
  questions: QuizQuestion[];
  onRetry: () => void;
}

const QuizResult: React.FC<QuizResultProps> = ({
  result,
  questions,
  onRetry,
}) => {
  const percentage = Math.round((result.score / result.totalQuestions) * 100);
  const passThreshold =
    result.difficulty === "easy"
      ? 60
      : result.difficulty === "normal"
        ? 70
        : 80;
  const passed = percentage >= passThreshold;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Result Header */}
      <div
        className={`card text-center mb-8 ${
          passed
            ? "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-300 dark:border-green-700"
            : "bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-red-300 dark:border-red-700"
        }`}
      >
        <Trophy
          className={`w-20 h-20 mx-auto mb-4 ${
            passed ? "text-green-500" : "text-red-500"
          }`}
        />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {passed ? "Congratulations!" : "Keep Learning!"}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {passed
            ? "You passed the quiz successfully!"
            : "Don't worry, practice makes perfect!"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card text-center">
          <Target className="w-8 h-8 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {percentage}%
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Score</div>
        </div>
        <div className="card text-center">
          <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {result.score}/{result.totalQuestions}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Correct
          </div>
        </div>
        <div className="card text-center">
          <Clock className="w-8 h-8 mx-auto mb-2 text-blue-500" />
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatTime(result.timeTaken)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Time</div>
        </div>
      </div>

      {/* Question Review */}
      <div className="card mb-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Question Review
        </h3>
        <div className="space-y-4">
          {questions.map((question, index) => {
            const answer = result.answers[index];
            const isCorrect = answer?.isCorrect;

            return (
              <div
                key={question.id}
                className={`p-4 rounded-lg border-2 ${
                  isCorrect
                    ? "border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20"
                    : "border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20"
                }`}
              >
                <div className="flex items-start space-x-3">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {index + 1}. {question.question}
                    </p>
                    <div className="mt-2 text-sm">
                      <p className="text-gray-600 dark:text-gray-400">
                        Your answer:{" "}
                        <span
                          className={
                            isCorrect ? "text-green-600" : "text-red-600"
                          }
                        >
                          {question.options[answer?.selectedAnswer ?? -1] ||
                            "Not answered"}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-green-600">
                          Correct answer:{" "}
                          {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onRetry}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Try Again</span>
        </button>
        <Link
          to="/quiz"
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
        >
          <Home className="w-5 h-5" />
          <span>Back to Quiz Home</span>
        </Link>
      </div>
    </div>
  );
};

export default QuizResult;
