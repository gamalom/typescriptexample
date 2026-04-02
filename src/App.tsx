import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProgressProvider } from "./context/ProgressContext";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import TableOfContentsPage from "./pages/TableOfContentsPage";
import ExamplesPage from "./pages/ExamplesPage";
import ExampleDetailPage from "./pages/ExampleDetailPage";
import QuizPage from "./pages/QuizPage";

function App() {
  return (
    <ProgressProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/table-of-contents"
              element={<TableOfContentsPage />}
            />
            <Route path="/examples" element={<ExamplesPage />} />
            <Route path="/example/:id" element={<ExampleDetailPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/quiz/:difficulty" element={<QuizPage />} />
          </Routes>
        </Layout>
      </Router>
    </ProgressProvider>
  );
}

export default App;
