import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProjectsPage from "./pages/ProjectsPage";
import AddProjectPage from "./pages/AddProjectPage";

function App() {
  return (
    <Router>
      <nav
        style={{
          padding: "1rem",
          backgroundColor: "#1976d2",
          color: "white",
        }}
      >
        <Link to="/" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>
          Home
        </Link>
        <Link to="/projects" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>
          Projects
        </Link>
        <Link to="/add" style={{ color: "white", textDecoration: "none" }}>
          Add Project
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1 style={{ textAlign: "center", marginTop: "50px" }}>Welcome to Project Management Tool</h1>} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/add" element={<AddProjectPage />} />
      </Routes>
    </Router>
  );
}

export default App;
