import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Clients from "./pages/Clients";
import ClientCall from "./pages/ClientCall";
import AreaPage from "./pages/AreaPage";
import DesignSystem from "./pages/DesignSystem";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/clients" element={<Clients />} />  
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="/clients/:id/call" element={<ClientCall />} />
        <Route path="/:area" element={<AreaPage />} />
      </Route>
    
    </Routes>
  );
}

export default App;