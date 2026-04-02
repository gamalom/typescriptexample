import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Circle,
  Bookmark,
} from "lucide-react";
import { Example } from "../../types";
import { useProgress } from "../../context/ProgressContext";
import { categories, getDifficultyColor } from "../../utils/helpers";

interface TableOfContentsProps {
  examples: Example[];
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ examples }) => {
  const [openCategories, setOpenCategories] = useState<string[]>(
    categories.map((c) => c.name),
  );
  const { completedExamples, bookmarkedExamples } = useProgress();

  const toggleCategory = (categoryName: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((c) => c !== categoryName)
        : [...prev, categoryName],
    );
  };

  const getExamplesForCategory = (category: {
    name: string;
    exampleRange: [number, number];
  }) => {
    return examples.filter(
      (e) =>
        e.id >= category.exampleRange[0] && e.id <= category.exampleRange[1],
    );
  };

  const getCategoryProgress = (category: {
    exampleRange: [number, number];
  }) => {
    const categoryExamples = examples.filter(
      (e) =>
        e.id >= category.exampleRange[0] && e.id <= category.exampleRange[1],
    );
    const completed = categoryExamples.filter((e) =>
      completedExamples.includes(e.id),
    ).length;
    return Math.round((completed / categoryExamples.length) * 100);
  };

  return (
    <div className="space-y-4">
      {categories.map((category) => {
        const isOpen = openCategories.includes(category.name);
        const categoryExamples = getExamplesForCategory(category);
        const progress = getCategoryProgress(category);

        return (
          <div key={category.name} className="card overflow-hidden">
            {/* Category Header */}
            <button
              onClick={() => toggleCategory(category.name)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{category.icon}</span>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-medium text-primary-600 dark:text-primary-400">
                    {progress}%
                  </div>
                  <div className="text-xs text-gray-500">
                    {
                      categoryExamples.filter((e) =>
                        completedExamples.includes(e.id),
                      ).length
                    }{" "}
                    / {categoryExamples.length}
                  </div>
                </div>
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                )}
              </div>
            </button>

            {/* Examples List */}
            {isOpen && (
              <div className="border-t dark:border-gray-700">
                {categoryExamples.map((example) => {
                  const isCompleted = completedExamples.includes(example.id);
                  const isBookmarked = bookmarkedExamples.includes(example.id);

                  return (
                    <Link
                      key={example.id}
                      to={`/example/${example.id}`}
                      className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 border-b last:border-b-0 dark:border-gray-700 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600" />
                        )}
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          #{example.id}
                        </span>
                        <span className="text-gray-900 dark:text-white">
                          {example.title}
                        </span>
                        {isBookmarked && (
                          <Bookmark className="w-4 h-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(example.difficulty)}`}
                      >
                        {example.difficulty}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TableOfContents;
