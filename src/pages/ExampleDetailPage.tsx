import React from "react";
import { useParams, Navigate } from "react-router-dom";
import { examples } from "../data/examples";
import ExampleDetail from "../components/Examples/ExampleDetail";

const ExampleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const exampleId = parseInt(id || "0", 10);

  const example = examples.find((e) => e.id === exampleId);
  const prevExample = examples.find((e) => e.id === exampleId - 1);
  const nextExample = examples.find((e) => e.id === exampleId + 1);

  if (!example) {
    return <Navigate to="/examples" replace />;
  }

  return (
    <ExampleDetail
      example={example}
      prevExample={prevExample}
      nextExample={nextExample}
    />
  );
};

export default ExampleDetailPage;
