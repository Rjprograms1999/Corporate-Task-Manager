import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/shared/Navbar";
import AlphaDashboard from "./pages/AlphaDashboard";
import BetaDashboard from "./pages/BetaDashboard";

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-700">
          <Navbar />
          <Routes>
            <Route path="/alpha" element={<AlphaDashboard />} />
            <Route path="/beta/:teamName" element={<BetaDashboard />} />
            <Route path="/" element={<AlphaDashboard />} /> {/* Default route */}
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
