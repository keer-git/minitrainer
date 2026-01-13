import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

// Pages
import DashboardHome from "./pages/DashboardHome";
import CreatePlayer from "./pages/CreatePlayer";

// CSS
import "./components/styles/layout.css";
import "./pages/styles/page.css";

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/create-player" element={<CreatePlayer />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
