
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
import SearchPage from "./pages/SearchPage";
import FavoritesPage from "./pages/FavoritesPage";
import CollectionsPage from "./pages/CollectionsPage";
import CollectionDetailPage from "./pages/CollectionDetailPage";
import RecentlyViewedPage from "./pages/RecentlyViewedPage";
import SavedColorsPage from "./pages/SavedColorsPage";
import StudioPage from "./pages/StudioPage";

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

        <Route path="/search" element={<SearchPage />} />

        <Route path="/favorites" element={<FavoritesPage />} />

        <Route path="/collections" element={<CollectionsPage />} />

        <Route
          path="/collections/:id"
          element={<CollectionDetailPage />}
        />

        <Route path="/recently-viewed" element={<RecentlyViewedPage />} />

        <Route path="/saved-colors" element={<SavedColorsPage />} />

        <Route path="/studio" element={<StudioPage />} />

        <Route
          path="*"
          element={<Navigate to="/dictionary" replace />}
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
