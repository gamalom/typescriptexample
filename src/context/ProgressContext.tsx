import React, { createContext, useContext, useState, useEffect } from "react";
import { ProgressData, QuizResult } from "../types";

interface ProgressContextType {
  completedExamples: number[];
  bookmarkedExamples: number[];
  quizResults: QuizResult[];
  toggleCompleted: (id: number) => void;
  toggleBookmark: (id: number) => void;
  addQuizResult: (result: QuizResult) => void;
  getProgress: () => number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(
  undefined,
);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [progressData, setProgressData] = useState<ProgressData>(() => {
    const saved = localStorage.getItem("typescript-learning-progress");
    return saved
      ? JSON.parse(saved)
      : {
          completedExamples: [],
          bookmarkedExamples: [],
          quizResults: [],
        };
  });

  useEffect(() => {
    localStorage.setItem(
      "typescript-learning-progress",
      JSON.stringify(progressData),
    );
  }, [progressData]);

  const toggleCompleted = (id: number) => {
    setProgressData((prev) => ({
      ...prev,
      completedExamples: prev.completedExamples.includes(id)
        ? prev.completedExamples.filter((exId) => exId !== id)
        : [...prev.completedExamples, id],
    }));
  };

  const toggleBookmark = (id: number) => {
    setProgressData((prev) => ({
      ...prev,
      bookmarkedExamples: prev.bookmarkedExamples.includes(id)
        ? prev.bookmarkedExamples.filter((exId) => exId !== id)
        : [...prev.bookmarkedExamples, id],
    }));
  };

  const addQuizResult = (result: QuizResult) => {
    setProgressData((prev) => ({
      ...prev,
      quizResults: [...prev.quizResults, result],
    }));
  };

  const getProgress = () => {
    return Math.round((progressData.completedExamples.length / 100) * 100);
  };

  return (
    <ProgressContext.Provider
      value={{
        completedExamples: progressData.completedExamples,
        bookmarkedExamples: progressData.bookmarkedExamples,
        quizResults: progressData.quizResults,
        toggleCompleted,
        toggleBookmark,
        addQuizResult,
        getProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return context;
};
