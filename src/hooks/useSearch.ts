import { useState, useMemo } from "react";
import { Example } from "../types";

export const useSearch = (examples: Example[]) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  const filteredExamples = useMemo(() => {
    return examples.filter((example) => {
      const matchesSearch =
        searchQuery === "" ||
        example.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        example.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        example.keyPoints.some((point) =>
          point.toLowerCase().includes(searchQuery.toLowerCase()),
        );

      const matchesCategory =
        selectedCategory === "All" || example.category === selectedCategory;

      const matchesDifficulty =
        selectedDifficulty === "All" ||
        example.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [examples, searchQuery, selectedCategory, selectedDifficulty]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    filteredExamples,
  };
};
