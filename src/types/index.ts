export type DifficultyLevel = "beginner" | "intermediate" | "advanced";
export type QuizDifficulty = "easy" | "normal" | "hard";

export interface Example {
  id: number;
  title: string;
  category: string;
  difficulty: DifficultyLevel;
  summary: string;
  keyPoints: string[];
  code: string;
  explanation: string;
  commonMistakes: string[];
  proTip: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: QuizDifficulty;
  category: string;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  answers: {
    questionId: number;
    selectedAnswer: number;
    isCorrect: boolean;
  }[];
  timeTaken: number;
  difficulty: QuizDifficulty;
  completedAt: Date;
}

export interface ProgressData {
  completedExamples: number[];
  bookmarkedExamples: number[];
  quizResults: QuizResult[];
  lastVisited?: number;
}

export interface Category {
  name: string;
  description: string;
  exampleRange: [number, number];
  icon: string;
}
