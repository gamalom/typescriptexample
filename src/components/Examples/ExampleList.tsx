import React from "react";
import { Example } from "../../types";
import ExampleCard from "./ExampleCard";

interface ExampleListProps {
  examples: Example[];
}

const ExampleList: React.FC<ExampleListProps> = ({ examples }) => {
  if (examples.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No examples found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {examples.map((example) => (
        <ExampleCard key={example.id} example={example} />
      ))}
    </div>
  );
};

export default ExampleList;
