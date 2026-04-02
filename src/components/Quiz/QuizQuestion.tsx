import React from "react";
import { QuizQuestion as QuizQuestionType } from "../../types";
import CodeBlock from "../Examples/CodeBlock";

interface QuizQuestionProps {
  question: QuizQuestionType;
  selectedAnswer: number | undefined;
  onSelectAnswer: (answerIndex: number) => void;
  showResult?: boolean;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  selectedAnswer,
  onSelectAnswer,
  showResult = false,
}) => {
  return (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        {question.question}
      </h3>

      {question.codeSnippet && (
        <div className="mb-6">
          <CodeBlock code={question.codeSnippet} />
        </div>
      )}

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = index === question.correctAnswer;

          let optionStyle =
            "border-gray-300 dark:border-gray-600 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20";

          if (isSelected && !showResult) {
            optionStyle =
              "border-primary-500 bg-primary-50 dark:bg-primary-900/30";
          } else if (showResult) {
            if (isCorrect) {
              optionStyle = "border-green-500 bg-green-50 dark:bg-green-900/30";
            } else if (isSelected && !isCorrect) {
              optionStyle = "border-red-500 bg-red-50 dark:bg-red-900/30";
            }
          }

          return (
            <button
              key={index}
              onClick={() => !showResult && onSelectAnswer(index)}
              disabled={showResult}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${optionStyle}`}
            >
              <div className="flex items-center space-x-3">
                <span
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold ${
                    isSelected
                      ? "bg-primary-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1 text-gray-900 dark:text-white">
                  {option}
                </span>
                {showResult && isCorrect && (
                  <span className="text-green-600 font-semibold">
                    ✓ Correct
                  </span>
                )}
                {showResult && isSelected && !isCorrect && (
                  <span className="text-red-600 font-semibold">✗ Wrong</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
            Explanation:
          </h4>
          <p className="text-blue-700 dark:text-blue-300">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;
