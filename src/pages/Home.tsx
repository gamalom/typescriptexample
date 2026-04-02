import React from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  BookOpen,
  Brain,
  Trophy,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { categories } from "../utils/helpers";
import ProgressBar from "../components/Common/ProgressBar";

const Home: React.FC = () => {
  const { getProgress, completedExamples, quizResults } = useProgress();
  const progress = getProgress();

  const features = [
    {
      icon: BookOpen,
      title: "100 Examples",
      description:
        "Comprehensive examples covering all TypeScript concepts from basics to advanced patterns.",
    },
    {
      icon: CheckCircle,
      title: "Key Takeaways",
      description:
        "Each example includes a summary and key points for quick reference and memorization.",
    },
    {
      icon: Brain,
      title: "3-Level Quiz",
      description:
        "Test your knowledge with Easy, Normal, and Hard quizzes tailored to your skill level.",
    },
    {
      icon: Trophy,
      title: "Progress Tracking",
      description:
        "Track your learning progress, bookmark examples, and review your quiz results.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center py-12 mb-12">
        <Code2 className="w-20 h-20 mx-auto text-primary-600 dark:text-primary-400 mb-6" />
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Master TypeScript
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          Learn TypeScript through 100 practical examples, from basics to
          advanced patterns. Complete with summaries, key points, and
          interactive quizzes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/table-of-contents"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            Start Learning
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center justify-center px-8 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
          >
            Take Quiz
            <Brain className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>

      {/* Progress Section */}
      <div className="card mb-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Your Progress
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {completedExamples.length} of 100 examples completed
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {progress}%
            </div>
            <div className="text-sm text-gray-500">Complete</div>
          </div>
        </div>
        <ProgressBar progress={progress} showLabel={false} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {completedExamples.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Completed
            </div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {100 - completedExamples.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Remaining
            </div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {quizResults.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Quizzes Taken
            </div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {quizResults.length > 0
                ? Math.round(
                    (quizResults.reduce(
                      (acc, r) => acc + r.score / r.totalQuestions,
                      0,
                    ) /
                      quizResults.length) *
                      100,
                  )
                : 0}
              %
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Avg Score
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Why Learn With Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="card text-center">
                <Icon className="w-12 h-12 mx-auto text-primary-600 dark:text-primary-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Explore Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category.name}
              to="/table-of-contents"
              className="card hover:shadow-lg transition-all group"
            >
              <div className="flex items-start space-x-4">
                <span className="text-4xl">{category.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {category.description}
                  </p>
                  <p className="text-primary-600 dark:text-primary-400 text-sm mt-2">
                    Examples {category.exampleRange[0]}-
                    {category.exampleRange[1]}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/table-of-contents"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 font-semibold"
          >
            View All Categories
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
