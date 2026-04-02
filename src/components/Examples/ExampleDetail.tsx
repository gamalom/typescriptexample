import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  Circle,
  Bookmark,
  BookmarkPlus,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  AlertTriangle,
  Star,
} from "lucide-react";
import { Example } from "../../types";
import { useProgress } from "../../context/ProgressContext";
import { getDifficultyColor } from "../../utils/helpers";
import CodeBlock from "./CodeBlock";
import Badge from "../Common/Badge";

interface ExampleDetailProps {
  example: Example;
  prevExample?: Example;
  nextExample?: Example;
}

const ExampleDetail: React.FC<ExampleDetailProps> = ({
  example,
  prevExample,
  nextExample,
}) => {
  const {
    completedExamples,
    bookmarkedExamples,
    toggleCompleted,
    toggleBookmark,
  } = useProgress();

  const isCompleted = completedExamples.includes(example.id);
  const isBookmarked = bookmarkedExamples.includes(example.id);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
          <Link to="/examples" className="hover:text-primary-600">
            Examples
          </Link>
          <span>/</span>
          <span>{example.category}</span>
          <span>/</span>
          <span>#{example.id}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {example.title}
            </h1>
            <div className="flex items-center space-x-3">
              <Badge variant="primary">{example.category}</Badge>
              <span
                className={`px-3 py-1 text-sm font-semibold rounded-full ${getDifficultyColor(example.difficulty)}`}
              >
                {example.difficulty}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => toggleBookmark(example.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                isBookmarked
                  ? "bg-yellow-50 border-yellow-300 text-yellow-700 dark:bg-yellow-900 dark:border-yellow-700 dark:text-yellow-300"
                  : "border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              {isBookmarked ? (
                <Bookmark className="w-5 h-5 fill-current" />
              ) : (
                <BookmarkPlus className="w-5 h-5" />
              )}
              <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
            </button>

            <button
              onClick={() => toggleCompleted(example.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                isCompleted
                  ? "bg-green-50 border-green-300 text-green-700 dark:bg-green-900 dark:border-green-700 dark:text-green-300"
                  : "border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              {isCompleted ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <Circle className="w-5 h-5" />
              )}
              <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
          <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
          Summary
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {example.summary}
        </p>
      </div>

      {/* Key Points */}
      <div className="card mb-6 bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <Star className="w-5 h-5 mr-2 text-primary-500" />
          Key Points to Remember
        </h2>
        <ul className="space-y-2">
          {example.keyPoints.map((point, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-primary-500 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Code Example */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Code Example
        </h2>
        <CodeBlock code={example.code} />
      </div>

      {/* Explanation */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Explanation
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {example.explanation}
        </p>
      </div>

      {/* Common Mistakes */}
      <div className="card mb-6 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
          Common Mistakes to Avoid
        </h2>
        <ul className="space-y-2">
          {example.commonMistakes.map((mistake, index) => (
            <li key={index} className="flex items-start">
              <span className="text-red-500 mr-3">✗</span>
              <span className="text-gray-700 dark:text-gray-300">
                {mistake}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pro Tip */}
      <div className="card mb-8 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border-purple-200 dark:border-purple-800">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
          💡 Pro Tip
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">
          {example.proTip}
        </p>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t dark:border-gray-700">
        {prevExample ? (
          <Link
            to={`/example/${prevExample.id}`}
            className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <div className="text-left">
              <div className="text-xs text-gray-500">Previous</div>
              <div className="text-sm">{prevExample.title}</div>
            </div>
          </Link>
        ) : (
          <div></div>
        )}

        {nextExample ? (
          <Link
            to={`/example/${nextExample.id}`}
            className="flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium text-right"
          >
            <div className="text-right">
              <div className="text-xs text-gray-500">Next</div>
              <div className="text-sm">{nextExample.title}</div>
            </div>
            <ArrowRight className="w-5 h-5" />
          </Link>
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
};

export default ExampleDetail;
