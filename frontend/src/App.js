import { BrowserRouter, Route, Routes } from "react-router-dom";

import AppShell from "@/components/AppShell";
import { FilterProvider } from "@/context/FilterContext";
import AnalyticsPage from "@/pages/AnalyticsPage";
import CategoriesPage from "@/pages/CategoriesPage";
import CompanyDetailPage from "@/pages/CompanyDetailPage";
import ComparePage from "@/pages/ComparePage";
import ExplorePage from "@/pages/ExplorePage";
import HomePage from "@/pages/HomePage";
import SkillMappingPage from "@/pages/SkillMappingPage";

function App() {
  return (
    <BrowserRouter>
      <FilterProvider>
        <AppShell>
          <Routes>
            <Route element={<HomePage />} path="/" />
            <Route element={<ExplorePage />} path="/explore" />
            <Route element={<CategoriesPage />} path="/categories" />
            <Route element={<ComparePage />} path="/compare" />
            <Route element={<SkillMappingPage />} path="/skill-mapping" />
            <Route element={<AnalyticsPage />} path="/analytics" />
            <Route element={<CompanyDetailPage />} path="/company/:companyId" />
          </Routes>
        </AppShell>
      </FilterProvider>
    </BrowserRouter>
  );
}

export default App;
