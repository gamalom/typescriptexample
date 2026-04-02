import React from "react";
import { Link } from "react-router-dom";
import { Brain, Clock, Target, Trophy } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";

const QuizHome: React.FC = () => {
  const { quizResults } = useProgress();

  const quizOptions = [
    {
      difficulty: "easy",
      title: "Easy Quiz",
      description: "Basic TypeScript concepts for beginners",
      questions: 15,
      timeLimit: "No time limit",
      passScore: "60%",
      color: "green",
      topics: ["Basics", "Functions", "Simple Types"],
    },
    {
      difficulty: "normal",
      title: "Normal Quiz",
      description: "Intermediate concepts and practical usage",
      questions: 20,
      timeLimit: "30 sec/question",
      passScore: "70%",
      color: "yellow",
      topics: ["Objects", "Classes", "Generics"],
    },
    {
      difficulty: "hard",
      title: "Hard Quiz",
      description: "Advanced patterns and complex scenarios",
      questions: 25,
      timeLimit: "20 sec/question",
      passScore: "80%",
      color: "red",
      topics: ["Advanced Types", "Mapped Types", "Design Patterns"],
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "green":
        return "bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700 hover:bg-green-50 dark:hover:bg-green-900/50";
      case "yellow":
        return "bg-yellow-100 dark:bg-yellow-900/30 border-yellow-300 dark:border-yellow-700 hover:bg-yellow-50 dark:hover:bg-yellow-900/50";
      case "red":
        return "bg-red-100 dark:bg-red-900/30 border-red-300 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/50";
      default:
        return "";
    }
  };

  const getBestScore = (difficulty: string) => {
    const results = quizResults.filter((r) => r.difficulty === difficulty);
    if (results.length === 0) return null;
    return Math.max(
      ...results.map((r) => Math.round((r.score / r.totalQuestions) * 100)),
    );
  };

  return (
    <div>
      <div className="text-center mb-10">
        <Brain className="w-16 h-16 mx-auto text-primary-600 dark:text-primary-400 mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Test Your TypeScript Knowledge
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Choose a difficulty level and challenge yourself with questions
          covering various TypeScript concepts. Track your progress and improve
          your skills!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {quizOptions.map((quiz) => {
          const bestScore = getBestScore(quiz.difficulty);

          return (
            <div
              key={quiz.difficulty}
              className={`card border-2 transition-all ${getColorClasses(quiz.color)}`}
            >
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {quiz.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                  {quiz.description}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center">
                    <Target className="w-4 h-4 mr-2" />
                    Questions
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {quiz.questions}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Time Limit
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {quiz.timeLimit}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center">
                    <Trophy className="w-4 h-4 mr-2" />
                    Pass Score
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {quiz.passScore}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Topics covered:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quiz.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-1 text-xs bg-white dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {bestScore !== null && (
                <div className="mb-4 p-3 bg-white dark:bg-gray-800 rounded-lg text-center">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Best Score
                  </p>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {bestScore}%
                  </p>
                </div>
              )}

              <Link
                to={`/quiz/${quiz.difficulty}`}
                className="block w-full text-center py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
              >
                Start Quiz
              </Link>
            </div>
          );
        })}
      </div>

      {/* Recent Results */}
      {quizResults.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Results
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="py-2 text-left text-gray-600 dark:text-gray-400">
                    Difficulty
                  </th>
                  <th className="py-2 text-left text-gray-600 dark:text-gray-400">
                    Score
                  </th>
                  <th className="py-2 text-left text-gray-600 dark:text-gray-400">
                    Time
                  </th>
                  <th className="py-2 text-left text-gray-600 dark:text-gray-400">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {quizResults
                  .slice(-5)
                  .reverse()
                  .map((result, index) => (
                    <tr
                      key={index}
                      className="border-b dark:border-gray-700 last:border-0"
                    >
                      <td className="py-3 capitalize">{result.difficulty}</td>
                      <td className="py-3">
                        <span
                          className={`font-semibold ${
                            result.score / result.totalQuestions >= 0.7
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {result.score}/{result.totalQuestions} (
                          {Math.round(
                            (result.score / result.totalQuestions) * 100,
                          )}
                          %)
                        </span>
                      </td>
                      <td className="py-3">
                        {Math.floor(result.timeTaken / 60)}m{" "}
                        {result.timeTaken % 60}s
                      </td>
                      <td className="py-3">
                        {new Date(result.completedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizHome;
