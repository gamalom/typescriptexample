import { Category } from "../types";

export const categories: Category[] = [
  {
    name: "Basics",
    description: "Fundamental TypeScript concepts and syntax",
    exampleRange: [1, 10],
    icon: "📚",
  },
  {
    name: "Functions",
    description: "Function types, parameters, and overloading",
    exampleRange: [11, 20],
    icon: "⚡",
  },
  {
    name: "Objects & Interfaces",
    description: "Object types, interfaces, and type composition",
    exampleRange: [21, 35],
    icon: "🔷",
  },
  {
    name: "Classes",
    description: "Object-oriented programming with TypeScript",
    exampleRange: [36, 50],
    icon: "🏗️",
  },
  {
    name: "Generics",
    description: "Reusable components with type parameters",
    exampleRange: [51, 60],
    icon: "🔄",
  },
  {
    name: "Advanced Types",
    description: "Utility types, mapped types, and conditionals",
    exampleRange: [61, 75],
    icon: "🚀",
  },
  {
    name: "Modules & Namespaces",
    description: "Code organization and module systems",
    exampleRange: [76, 82],
    icon: "📦",
  },
  {
    name: "Async TypeScript",
    description: "Promises, async/await, and error handling",
    exampleRange: [83, 88],
    icon: "⏱️",
  },
  {
    name: "React + TypeScript",
    description: "Type-safe React components and hooks",
    exampleRange: [89, 95],
    icon: "⚛️",
  },
  {
    name: "Real-World Patterns",
    description: "Design patterns and practical applications",
    exampleRange: [96, 100],
    icon: "💼",
  },
];

export const getCategoryForExample = (id: number): string => {
  const category = categories.find(
    (cat) => id >= cat.exampleRange[0] && id <= cat.exampleRange[1],
  );
  return category?.name || "Unknown";
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case "beginner":
    case "easy":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    case "intermediate":
    case "normal":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    case "advanced":
    case "hard":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
  }
};
