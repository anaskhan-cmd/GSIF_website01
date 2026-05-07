import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import SAS from "./pages/SAS";
import ResearchNetwork from "./pages/ResearchNetwork";
import ResearchNetworkInstitution from "./pages/ResearchNetworkInstitution";
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="sas" element={<SAS />} />
          <Route path="research-network" element={<ResearchNetwork />} />
          <Route path="research-network-institution" element={<ResearchNetworkInstitution />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
