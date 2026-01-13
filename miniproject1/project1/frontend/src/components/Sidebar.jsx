import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside style={{ width: "220px", background: "#f0f0f0", padding: "20px" }}>
      <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <Link to="/">Dashboard Home</Link>
        <Link to="/create-player">Create Player</Link>
        {/* Add more links like Reports, Player Profiles here */}
      </nav>
    </aside>
  );
};

export default Sidebar;
