import React from "react";
import { BookOpen } from "lucide-react";
import TableOfContents from "../components/TableOfContents/TableOfContents";
import { examples } from "../data/examples";
import { useProgress } from "../context/ProgressContext";
import ProgressBar from "../components/Common/ProgressBar";

const TableOfContentsPage: React.FC = () => {
  const { getProgress } = useProgress();

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <BookOpen className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Table of Contents
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Explore all 100 TypeScript examples organized by category. Click on
          any example to learn.
        </p>
        <ProgressBar progress={getProgress()} className="max-w-md" />
      </div>

      <TableOfContents examples={examples} />
    </div>
  );
};

export default TableOfContentsPage;
