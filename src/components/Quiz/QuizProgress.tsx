import React from "react";

interface QuizProgressProps {
  current: number;
  total: number;
  answeredCount: number;
}

const QuizProgress: React.FC<QuizProgressProps> = ({
  current,
  total,
  answeredCount,
}) => {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Question {current + 1} of {total}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {answeredCount} answered
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
        <div
          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default QuizProgress;
