import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AreaPage from "./pages/AreaPage";
import DesignSystem from "./pages/DesignSystem";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/:area" element={<AreaPage />} />
      </Route>
      <Route path="/design-system" element={<DesignSystem />} />
    </Routes>
  );
}

export default App;