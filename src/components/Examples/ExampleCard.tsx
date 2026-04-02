import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, BookmarkPlus, Bookmark, ArrowRight } from "lucide-react";
import { Example } from "../../types";
import { useProgress } from "../../context/ProgressContext";
import { getDifficultyColor } from "../../utils/helpers";
import Badge from "../Common/Badge";

interface ExampleCardProps {
  example: Example;
}

const ExampleCard: React.FC<ExampleCardProps> = ({ example }) => {
  const { completedExamples, bookmarkedExamples, toggleBookmark } =
    useProgress();
  const isCompleted = completedExamples.includes(example.id);
  const isBookmarked = bookmarkedExamples.includes(example.id);

  return (
    <div className="card hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            #{example.id}
          </span>
          {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(example.id);
          }}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          {isBookmarked ? (
            <Bookmark className="w-5 h-5 text-yellow-500 fill-current" />
          ) : (
            <BookmarkPlus className="w-5 h-5 text-gray-400" />
          )}
        </button>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
        {example.title}
      </h3>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
        {example.summary}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Badge variant="primary">{example.category}</Badge>
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(example.difficulty)}`}
          >
            {example.difficulty}
          </span>
        </div>

        <Link
          to={`/example/${example.id}`}
          className="flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium text-sm group-hover:translate-x-1 transition-transform"
        >
          Learn
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default ExampleCard;
