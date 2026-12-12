
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import DictionaryPage from "./pages/DictionaryPage";
import CombinationDetailPage from "./pages/CombinationDetailPage";
import ColorsPage from "./pages/ColorsPage";
import ColorDetailPage from "./pages/ColorDetailPage";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/dictionary" replace />}
        />

        <Route
          path="/dictionary"
          element={<DictionaryPage />}
        />

        <Route
          path="/dictionary/:id"
          element={<CombinationDetailPage />}
        />

        <Route
          path="/colors"
          element={<ColorsPage />}
        />

        <Route
          path="/colors/:slug"
          element={<ColorDetailPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/dictionary" replace />}
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
