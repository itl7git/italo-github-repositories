import { Routes, Route } from "react-router";
import { DefaultLayout } from "./layouts/DefaultLayout";
import { Home } from "./pages/Home";
import { RepositoryDetails } from "./pages/RepositoryDetails";

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<DefaultLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/repositories/:owner/:repo" element={<RepositoryDetails />} />
      </Route>
    </Routes>
  );
}
